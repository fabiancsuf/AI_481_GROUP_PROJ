import { routingNodes as walkwayNodes, routingEdges as walkwayEdges } from "./walkwayGraph";

function distance(a: [number, number], b: [number, number]): number {
    return Math.hypot(a[0] - b[0], a[1] - b[1]);
}

// A* search over the walkway graph. Straight-line distance to the goal
// is an admissible heuristic here because every edge weight is itself a
// straight-line distance between two points, so it never overestimates
// the true remaining cost.
export function findShortestPath(startId: string, endId: string): string[] | null {
    const nodeById = new Map(walkwayNodes.map((node) => [node.id, node]));
    if (!nodeById.has(startId) || !nodeById.has(endId)) {
        return null;
    }

    const adjacency = new Map<string, string[]>();
    for (const node of walkwayNodes) {
        adjacency.set(node.id, []);
    }
    for (const [a, b] of walkwayEdges) {
        adjacency.get(a)?.push(b);
        adjacency.get(b)?.push(a);
    }

    function heuristic(id: string): number {
        return distance(nodeById.get(id)!.position, nodeById.get(endId)!.position);
    }

    function edgeCost(a: string, b: string): number {
        return distance(nodeById.get(a)!.position, nodeById.get(b)!.position);
    }

    const gScore = new Map<string, number>();
    const fScore = new Map<string, number>();
    const cameFrom = new Map<string, string>();
    const open = new Set<string>([startId]);
    const closed = new Set<string>();

    for (const node of walkwayNodes) {
        gScore.set(node.id, Infinity);
        fScore.set(node.id, Infinity);
    }
    gScore.set(startId, 0);
    fScore.set(startId, heuristic(startId));

    while (open.size > 0) {
        let current: string | null = null;
        let bestF = Infinity;
        for (const id of open) {
            const f = fScore.get(id)!;
            if (f < bestF) {
                bestF = f;
                current = id;
            }
        }
        if (current === null) {
            break;
        }

        if (current === endId) {
            const path = [current];
            while (cameFrom.has(path[path.length - 1])) {
                path.push(cameFrom.get(path[path.length - 1])!);
            }
            return path.reverse();
        }

        open.delete(current);
        closed.add(current);

        for (const neighbor of adjacency.get(current) ?? []) {
            if (closed.has(neighbor)) {
                continue;
            }

            const tentativeG = gScore.get(current)! + edgeCost(current, neighbor);
            if (tentativeG < gScore.get(neighbor)!) {
                cameFrom.set(neighbor, current);
                gScore.set(neighbor, tentativeG);
                fScore.set(neighbor, tentativeG + heuristic(neighbor));
                open.add(neighbor);
            }
        }
    }

    return null;
}
