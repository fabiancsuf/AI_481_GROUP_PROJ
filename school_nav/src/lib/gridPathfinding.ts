import { grid, worldToCell, cellToWorld, isWalkableCell, isOnPathCell, nearestWalkableCell } from "./grid";
import { UNITS_PER_FOOT } from "./scale";

type Cell = [number, number];

// Crossing open ground costs this many times more than crossing a cell
// near a traced sidewalk, so A* strongly prefers real paths but can
// still bridge a gap in OSM's (incomplete) sidewalk coverage.
const OFF_PATH_MULTIPLIER = 4;

function cellKey(col: number, row: number): number {
    return row * grid.cols + col;
}

function heuristic(a: Cell, b: Cell): number {
    const dx = Math.abs(a[0] - b[0]);
    const dz = Math.abs(a[1] - b[1]);
    // Octile distance: admissible for 8-directional movement with
    // cardinal cost 1 and diagonal cost sqrt(2).
    return Math.max(dx, dz) + (Math.SQRT2 - 1) * Math.min(dx, dz);
}

const NEIGHBORS: [number, number, number][] = [
    [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
    [1, 1, Math.SQRT2], [1, -1, Math.SQRT2], [-1, 1, Math.SQRT2], [-1, -1, Math.SQRT2],
];

// One A* iteration, recorded for the "Explore A*" visualization: the
// node popped as current this iteration, plus every neighbor cell that
// was (re)opened while expanding it. Replaying these in order lets a
// viewer reconstruct the open/closed sets at any point in the search
// without the algorithm itself tracking anything extra.
export type AStarStep = {
    current: Cell;
    opened: Cell[];
};

// A* over the walkability grid. Diagonal moves are only allowed when
// both adjacent cardinal cells are also walkable, so the path never
// cuts across the corner of an obstacle.
//
// `trace`, when passed, is appended to in place with one AStarStep per
// iteration -- purely an observation hook for the visualization layer;
// omitting it (the normal routing path) costs nothing extra and changes
// no behavior.
function findGridCellPath(start: Cell, goal: Cell, trace?: AStarStep[]): Cell[] | null {
    const startKey = cellKey(start[0], start[1]);
    const goalKey = cellKey(goal[0], goal[1]);

    const gScore = new Map<number, number>([[startKey, 0]]);
    const fScore = new Map<number, number>([[startKey, heuristic(start, goal)]]);
    const cameFrom = new Map<number, number>();
    const open = new Set<number>([startKey]);
    const closed = new Set<number>();
    const keyToCell = new Map<number, Cell>([[startKey, start]]);

    while (open.size > 0) {
        let current: number | null = null;
        let bestF = Infinity;
        for (const key of open) {
            const f = fScore.get(key)!;
            if (f < bestF) {
                bestF = f;
                current = key;
            }
        }
        if (current === null) break;

        const currentCell = keyToCell.get(current)!;
        const step: AStarStep | undefined = trace ? { current: currentCell, opened: [] } : undefined;
        if (step) trace!.push(step);

        if (current === goalKey) {
            const path: Cell[] = [keyToCell.get(current)!];
            while (cameFrom.has(path[path.length - 1][1] * grid.cols + path[path.length - 1][0])) {
                const prevKey = cameFrom.get(path[path.length - 1][1] * grid.cols + path[path.length - 1][0])!;
                path.push(keyToCell.get(prevKey)!);
            }
            return path.reverse();
        }

        open.delete(current);
        closed.add(current);
        const [col, row] = currentCell;

        for (const [dc, dr, cost] of NEIGHBORS) {
            const nCol = col + dc;
            const nRow = row + dr;
            if (!isWalkableCell(grid, nCol, nRow)) continue;
            // Block diagonal corner-cutting through an obstacle.
            if (dc !== 0 && dr !== 0) {
                if (!isWalkableCell(grid, col + dc, row) || !isWalkableCell(grid, col, row + dr)) {
                    continue;
                }
            }

            const neighborKey = cellKey(nCol, nRow);
            if (closed.has(neighborKey)) continue;

            const stepCost = cost * (isOnPathCell(grid, nCol, nRow) ? 1 : OFF_PATH_MULTIPLIER);
            const tentativeG = gScore.get(current)! + stepCost;
            if (tentativeG < (gScore.get(neighborKey) ?? Infinity)) {
                keyToCell.set(neighborKey, [nCol, nRow]);
                cameFrom.set(neighborKey, current);
                gScore.set(neighborKey, tentativeG);
                fScore.set(neighborKey, tentativeG + heuristic([nCol, nRow], goal));
                open.add(neighborKey);
                if (step) step.opened.push([nCol, nRow]);
            }
        }
    }

    return null;
}

// True if every cell the segment a->b crosses is walkable AND on a
// traced sidewalk (Bresenham-style supercover: samples at a sub-cell
// step so no corner is skipped). Requiring on-path keeps string-pulling
// from drawing a long straight shortcut across open ground just because
// nothing blocks it -- only the (typically short) building-to-sidewalk
// connector at each end is allowed to leave the traced network.
function hasLineOfSight(a: [number, number], b: [number, number]): boolean {
    const dist = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const steps = Math.max(1, Math.ceil(dist / (grid.cellSize / 2)));
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = a[0] + (b[0] - a[0]) * t;
        const z = a[1] + (b[1] - a[1]) * t;
        const [col, row] = worldToCell(grid, x, z);
        if (!isWalkableCell(grid, col, row) || !isOnPathCell(grid, col, row)) {
            return false;
        }
    }
    return true;
}

// Greedy string-pulling: from each kept point, skip as far ahead as
// possible while the straight segment stays fully walkable.
function simplifyPath(points: [number, number][]): [number, number][] {
    if (points.length <= 2) return points;

    const simplified: [number, number][] = [points[0]];
    let anchor = 0;
    while (anchor < points.length - 1) {
        let farthest = anchor + 1;
        for (let i = points.length - 1; i > anchor; i--) {
            if (hasLineOfSight(points[anchor], points[i])) {
                farthest = i;
                break;
            }
        }
        simplified.push(points[farthest]);
        anchor = farthest;
    }
    return simplified;
}

export type GridRouteResult = {
    points: [number, number][];
    distanceFeet: number;
};

// Finds a walkable-grid route between two world positions (typically
// building centers, which sit inside their own obstacle footprint and
// so are first snapped to the nearest walkable sidewalk cell). Returns
// a simplified polyline plus its total length in feet, or null if no
// walkable route connects them.
export function findGridRoute(startWorld: [number, number], goalWorld: [number, number]): GridRouteResult | null {
    const startCell = nearestWalkableCell(grid, startWorld[0], startWorld[1]);
    const goalCell = nearestWalkableCell(grid, goalWorld[0], goalWorld[1]);
    if (!startCell || !goalCell) {
        return null;
    }

    const cellPath = findGridCellPath(startCell, goalCell);
    if (!cellPath) {
        return null;
    }

    const worldPath = cellPath.map(([col, row]) => cellToWorld(grid, col, row));
    const full: [number, number][] = [startWorld, ...worldPath, goalWorld];
    const simplified = simplifyPath(full);

    let distanceUnits = 0;
    for (let i = 0; i < simplified.length - 1; i++) {
        distanceUnits += Math.hypot(
            simplified[i + 1][0] - simplified[i][0],
            simplified[i + 1][1] - simplified[i][1]
        );
    }

    return { points: simplified, distanceFeet: distanceUnits / UNITS_PER_FOOT };
}

export type GridRouteWithTrace = {
    result: GridRouteResult | null;
    trace: AStarStep[];
    pathCells: Cell[];
};

// Same routing as findGridRoute, but also returns the raw A* execution
// trace (and the unsimplified cell path it found) for the "Explore A*"
// visualization layer. Kept as a separate entry point so the normal
// search-on-every-query path (findGridRoute, used for actual routing)
// is completely unaffected by the visualization feature.
export function findGridRouteWithTrace(
    startWorld: [number, number],
    goalWorld: [number, number]
): GridRouteWithTrace {
    const startCell = nearestWalkableCell(grid, startWorld[0], startWorld[1]);
    const goalCell = nearestWalkableCell(grid, goalWorld[0], goalWorld[1]);
    if (!startCell || !goalCell) {
        return { result: null, trace: [], pathCells: [] };
    }

    const trace: AStarStep[] = [];
    const cellPath = findGridCellPath(startCell, goalCell, trace);
    if (!cellPath) {
        return { result: null, trace, pathCells: [] };
    }

    const worldPath = cellPath.map(([col, row]) => cellToWorld(grid, col, row));
    const full: [number, number][] = [startWorld, ...worldPath, goalWorld];
    const simplified = simplifyPath(full);

    let distanceUnits = 0;
    for (let i = 0; i < simplified.length - 1; i++) {
        distanceUnits += Math.hypot(
            simplified[i + 1][0] - simplified[i][0],
            simplified[i + 1][1] - simplified[i][1]
        );
    }

    return {
        result: { points: simplified, distanceFeet: distanceUnits / UNITS_PER_FOOT },
        trace,
        pathCells: cellPath,
    };
}
