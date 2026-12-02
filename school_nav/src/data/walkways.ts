import { buildings } from "./buildings";

export type WalkwayNode = {
    id: string;
    position: [number, number];
};

export type WalkwayEdge = [string, string];

// Node representing the user's current location, placed at a central
// campus quad rather than any one building.
export const START_NODE_ID = "quad";

// Waypoints that aren't buildings, i.e. path junctions.
const junctions: WalkwayNode[] = [
    { id: START_NODE_ID, position: [0, 20] },
];

// Every walkable point: each building entrance, plus the junctions above.
export const walkwayNodes: WalkwayNode[] = [
    ...buildings.map((building) => ({ id: building.id, position: building.position })),
    ...junctions,
];

// Walkable connections between nodes, by id. Undirected: a path can be
// walked in either direction. Distance is derived from node positions
// (see src/lib/pathfinding.ts), not stored here, so moving a building
// keeps routing correct.
export const walkwayEdges: WalkwayEdge[] = [
    ["tsu", "quad"],
    ["library", "quad"],
    ["mccarthy", "quad"],
    ["engineering", "quad"],
    ["titan-gym", "quad"],
    ["humanities", "mccarthy"],
    ["mccarthy", "library"],
];
