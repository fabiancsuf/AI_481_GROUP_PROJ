import { buildings } from "../data/buildings";
import { walkwayNodes, walkwayEdges, type WalkwayNode, type WalkwayEdge } from "../data/walkways";
import { UNITS_PER_FOOT } from "./scale";
import { segmentIntersectsAABB, distance, type AABB, type Point } from "./geometry";

// Clearance kept between a path and a building's wall, in scene units.
const CLEARANCE = 10;

type BuildingBox = {
    id: string;
    box: AABB;
};

const buildingBoxes: BuildingBox[] = buildings.map((building) => {
    const halfWidth = (building.footprintFeet[0] * UNITS_PER_FOOT) / 2 + CLEARANCE;
    const halfDepth = (building.footprintFeet[1] * UNITS_PER_FOOT) / 2 + CLEARANCE;
    const [x, z] = building.position;

    return {
        id: building.id,
        box: {
            minX: x - halfWidth,
            maxX: x + halfWidth,
            minZ: z - halfDepth,
            maxZ: z + halfDepth,
        },
    };
});

function corners(box: AABB): Point[] {
    return [
        [box.minX, box.minZ],
        [box.minX, box.maxZ],
        [box.maxX, box.minZ],
        [box.maxX, box.maxZ],
    ];
}

function firstObstruction(a: Point, b: Point, excludeIds: ReadonlySet<string>): BuildingBox | null {
    for (const entry of buildingBoxes) {
        if (excludeIds.has(entry.id)) {
            continue;
        }
        if (segmentIntersectsAABB(a, b, entry.box)) {
            return entry;
        }
    }
    return null;
}

function isClear(a: Point, b: Point, excludeIds: ReadonlySet<string>): boolean {
    return firstObstruction(a, b, excludeIds) === null;
}

// Builds the walkable graph used for both routing and rendering: the
// authored nodes/edges from data/walkways.ts, with any edge that cuts
// through a building's footprint replaced by a detour through one of
// that building's (clearance-expanded) corners, so no path ever crosses
// a building.
function buildRoutingGraph(): { nodes: WalkwayNode[]; edges: WalkwayEdge[] } {
    const positionById = new Map(walkwayNodes.map((node) => [node.id, node.position]));
    const extraNodes = new Map<string, Point>();
    const finalEdges: WalkwayEdge[] = [];
    const seenEdges = new Set<string>();

    function addEdge(a: string, b: string) {
        const key = [a, b].sort().join("::");
        if (seenEdges.has(key)) {
            return;
        }
        seenEdges.add(key);
        finalEdges.push([a, b]);
    }

    for (const [fromId, toId] of walkwayEdges) {
        const fromPos = positionById.get(fromId);
        const toPos = positionById.get(toId);
        if (!fromPos || !toPos) {
            continue;
        }

        const selfIds = new Set([fromId, toId]);
        const obstruction = firstObstruction(fromPos, toPos, selfIds);

        if (!obstruction) {
            addEdge(fromId, toId);
            continue;
        }

        const excludingObstruction = new Set([...selfIds, obstruction.id]);
        let best: { point: Point; cost: number } | null = null;

        for (const corner of corners(obstruction.box)) {
            const clear =
                isClear(fromPos, corner, excludingObstruction) &&
                isClear(corner, toPos, excludingObstruction);
            if (!clear) {
                continue;
            }
            const cost = distance(fromPos, corner) + distance(corner, toPos);
            if (!best || cost < best.cost) {
                best = { point: corner, cost };
            }
        }

        // Fall back to the nearest corner even if it doesn't fully clear
        // (rare, dense clusters) rather than dropping the connection.
        if (!best) {
            const fallbackCorners = corners(obstruction.box);
            best = fallbackCorners
                .map((point) => ({ point, cost: distance(fromPos, point) + distance(point, toPos) }))
                .sort((a, b) => a.cost - b.cost)[0];
        }

        const cornerId = `${obstruction.id}__detour-${best.point[0].toFixed(1)}-${best.point[1].toFixed(1)}`;
        if (!extraNodes.has(cornerId)) {
            extraNodes.set(cornerId, best.point);
        }

        addEdge(fromId, cornerId);
        addEdge(cornerId, toId);
    }

    const nodes: WalkwayNode[] = [
        ...walkwayNodes,
        ...Array.from(extraNodes, ([id, position]) => ({ id, position })),
    ];

    return { nodes, edges: finalEdges };
}

const graph = buildRoutingGraph();

export const routingNodes = graph.nodes;
export const routingEdges = graph.edges;
