import { buildings } from "../data/buildings";
import { tracedPaths } from "../data/tracedPaths";
import { buildingPerimeterPaths } from "./buildingPerimeter";
import { offsetPolygon } from "./polygonOffset";
import { UNITS_PER_FOOT } from "./scale";

// Grid resolution: each cell is this many scene units (~18 ft) across.
export const CELL_SIZE = 6;
// A path is walkable within this many scene units of its traced
// centerline (~15 ft on each side -- a generous sidewalk width).
const PATH_BUFFER = 5;
// Extra clearance kept between a walkable cell and a building wall.
const BUILDING_CLEARANCE = 2;
// Margin of empty cells kept around the data's own bounding box.
const GRID_PADDING = 20;

export type WalkabilityGrid = {
    originX: number;
    originZ: number;
    cols: number;
    rows: number;
    cellSize: number;
    // Every non-building cell is walkable (this is a grid-with-obstacles,
    // not a paths-only network): OSM's crowd-sourced sidewalk tracing has
    // real coverage gaps, and real students cut across open ground when
    // there's no mapped path. `onPath` marks the preferred, cheaper-to-
    // traverse cells near a traced sidewalk; pathfinding costs more to
    // cross a cell that isn't on one, so routes hug real sidewalks where
    // they exist and only cross open ground to bridge a gap.
    walkable: Uint8Array;
    onPath: Uint8Array;
};

type AABB = { minX: number; maxX: number; minZ: number; maxZ: number };
// A building's unwalkable zone: an AABB for a plain rectangular
// footprint, or that same AABB (for a cheap reject test) plus the
// building's own outline -- clearance-expanded -- for a shaped one, so a
// notch or chamfer reads as open ground rather than unwalkable building.
type Obstacle = AABB & { polygon?: [number, number][] };

function boundsOf(polygon: [number, number][]): AABB {
    const xs = polygon.map((p) => p[0]);
    const zs = polygon.map((p) => p[1]);
    return { minX: Math.min(...xs), maxX: Math.max(...xs), minZ: Math.min(...zs), maxZ: Math.max(...zs) };
}

function pointInPolygon(x: number, z: number, polygon: [number, number][]): boolean {
    let inside = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const [xi, zi] = polygon[i];
        const [xj, zj] = polygon[j];
        const crosses = zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi;
        if (crosses) {
            inside = !inside;
        }
    }
    return inside;
}

function buildingObstacles(): Obstacle[] {
    const obstacles: Obstacle[] = [];
    for (const building of buildings) {
        if (building.parts) {
            for (const part of building.parts) {
                const polygon = offsetPolygon(part.points, BUILDING_CLEARANCE);
                obstacles.push({ ...boundsOf(polygon), polygon });
            }
            continue;
        }
        if (building.subFootprints) {
            for (const sub of building.subFootprints) {
                const halfW = (sub.sizeFeet[0] * UNITS_PER_FOOT) / 2 + BUILDING_CLEARANCE;
                const halfD = (sub.sizeFeet[1] * UNITS_PER_FOOT) / 2 + BUILDING_CLEARANCE;
                const x = building.position[0] + sub.offsetFeet[0] * UNITS_PER_FOOT;
                const z = building.position[1] + sub.offsetFeet[1] * UNITS_PER_FOOT;
                obstacles.push({ minX: x - halfW, maxX: x + halfW, minZ: z - halfD, maxZ: z + halfD });
            }
            continue;
        }
        if (building.footprintShape) {
            const halfW = (building.footprintFeet[0] * UNITS_PER_FOOT) / 2;
            const halfD = (building.footprintFeet[1] * UNITS_PER_FOOT) / 2;
            const [x, z] = building.position;
            const outline = building.footprintShape.map(
                ([fx, fz]) => [x + fx * halfW, z + fz * halfD] as [number, number]
            );
            const polygon = offsetPolygon(outline, BUILDING_CLEARANCE);
            obstacles.push({ ...boundsOf(polygon), polygon });
            continue;
        }
        const halfW = (building.footprintFeet[0] * UNITS_PER_FOOT) / 2 + BUILDING_CLEARANCE;
        const halfD = (building.footprintFeet[1] * UNITS_PER_FOOT) / 2 + BUILDING_CLEARANCE;
        const [x, z] = building.position;
        obstacles.push({ minX: x - halfW, maxX: x + halfW, minZ: z - halfD, maxZ: z + halfD });
    }
    return obstacles;
}

function pointInsideAnyBox(x: number, z: number, obstacles: Obstacle[]): boolean {
    for (const obstacle of obstacles) {
        if (x < obstacle.minX || x > obstacle.maxX || z < obstacle.minZ || z > obstacle.maxZ) {
            continue;
        }
        if (!obstacle.polygon || pointInPolygon(x, z, obstacle.polygon)) {
            return true;
        }
    }
    return false;
}

// Distance from point p to the segment a->b.
function distanceToSegment(px: number, pz: number, ax: number, az: number, bx: number, bz: number): number {
    const dx = bx - ax;
    const dz = bz - az;
    const lengthSq = dx * dx + dz * dz;
    if (lengthSq === 0) {
        return Math.hypot(px - ax, pz - az);
    }
    let t = ((px - ax) * dx + (pz - az) * dz) / lengthSq;
    t = Math.max(0, Math.min(1, t));
    const projX = ax + t * dx;
    const projZ = az + t * dz;
    return Math.hypot(px - projX, pz - projZ);
}

function buildGrid(): WalkabilityGrid {
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;

    for (const path of tracedPaths) {
        for (const [x, z] of path.points) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (z < minZ) minZ = z;
            if (z > maxZ) maxZ = z;
        }
    }
    for (const building of buildings) {
        const [x, z] = building.position;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (z < minZ) minZ = z;
        if (z > maxZ) maxZ = z;
    }

    minX -= GRID_PADDING;
    minZ -= GRID_PADDING;
    maxX += GRID_PADDING;
    maxZ += GRID_PADDING;

    const cols = Math.ceil((maxX - minX) / CELL_SIZE);
    const rows = Math.ceil((maxZ - minZ) / CELL_SIZE);
    const walkable = new Uint8Array(cols * rows).fill(1);
    const onPath = new Uint8Array(cols * rows);

    // Carve out building footprints: every other cell is open ground and
    // walkable, just costlier than a traced sidewalk (see onPath below).
    const obstacles = buildingObstacles();
    for (let row = 0; row < rows; row++) {
        const cz = minZ + (row + 0.5) * CELL_SIZE;
        for (let col = 0; col < cols; col++) {
            const cx = minX + (col + 0.5) * CELL_SIZE;
            if (pointInsideAnyBox(cx, cz, obstacles)) {
                walkable[row * cols + col] = 0;
            }
        }
    }

    // Mark cells within PATH_BUFFER of any traced path segment as
    // on-path. Rasterizing per-segment over its own local bounding box
    // keeps this cheap even for a few hundred segments. Building
    // perimeter loops get the same treatment, so the apron sidewalk
    // ringing each building is just as cheap to route along as a real
    // traced sidewalk.
    function markOnPath(lines: [number, number][][]) {
        for (const line of lines) {
            for (let i = 0; i < line.length - 1; i++) {
                const [ax, az] = line[i];
                const [bx, bz] = line[i + 1];
                const segMinCol = Math.max(0, Math.floor((Math.min(ax, bx) - PATH_BUFFER - minX) / CELL_SIZE));
                const segMaxCol = Math.min(cols - 1, Math.ceil((Math.max(ax, bx) + PATH_BUFFER - minX) / CELL_SIZE));
                const segMinRow = Math.max(0, Math.floor((Math.min(az, bz) - PATH_BUFFER - minZ) / CELL_SIZE));
                const segMaxRow = Math.min(rows - 1, Math.ceil((Math.max(az, bz) + PATH_BUFFER - minZ) / CELL_SIZE));

                for (let row = segMinRow; row <= segMaxRow; row++) {
                    const cz = minZ + (row + 0.5) * CELL_SIZE;
                    for (let col = segMinCol; col <= segMaxCol; col++) {
                        const cx = minX + (col + 0.5) * CELL_SIZE;
                        if (distanceToSegment(cx, cz, ax, az, bx, bz) <= PATH_BUFFER) {
                            onPath[row * cols + col] = 1;
                        }
                    }
                }
            }
        }
    }
    markOnPath(tracedPaths.map((path) => path.points));
    markOnPath(buildingPerimeterPaths);

    return { originX: minX, originZ: minZ, cols, rows, cellSize: CELL_SIZE, walkable, onPath };
}

export const grid = buildGrid();

export function worldToCell(grid: WalkabilityGrid, x: number, z: number): [number, number] {
    const col = Math.floor((x - grid.originX) / grid.cellSize);
    const row = Math.floor((z - grid.originZ) / grid.cellSize);
    return [col, row];
}

export function cellToWorld(grid: WalkabilityGrid, col: number, row: number): [number, number] {
    return [grid.originX + (col + 0.5) * grid.cellSize, grid.originZ + (row + 0.5) * grid.cellSize];
}

export function isWalkableCell(grid: WalkabilityGrid, col: number, row: number): boolean {
    if (col < 0 || col >= grid.cols || row < 0 || row >= grid.rows) {
        return false;
    }
    return grid.walkable[row * grid.cols + col] === 1;
}

export function isOnPathCell(grid: WalkabilityGrid, col: number, row: number): boolean {
    if (col < 0 || col >= grid.cols || row < 0 || row >= grid.rows) {
        return false;
    }
    return grid.onPath[row * grid.cols + col] === 1;
}

// Finds the nearest walkable cell to a world point by searching
// outward in expanding square rings, for snapping a building's own
// position (inside its footprint, so never walkable) onto the network.
export function nearestWalkableCell(grid: WalkabilityGrid, x: number, z: number): [number, number] | null {
    const [startCol, startRow] = worldToCell(grid, x, z);
    if (isWalkableCell(grid, startCol, startRow)) {
        return [startCol, startRow];
    }

    const maxRadius = Math.max(grid.cols, grid.rows);
    for (let radius = 1; radius <= maxRadius; radius++) {
        for (let dc = -radius; dc <= radius; dc++) {
            for (let dr = -radius; dr <= radius; dr++) {
                if (Math.max(Math.abs(dc), Math.abs(dr)) !== radius) {
                    continue;
                }
                const col = startCol + dc;
                const row = startRow + dr;
                if (isWalkableCell(grid, col, row)) {
                    return [col, row];
                }
            }
        }
    }
    return null;
}
