import { buildings } from "./buildings";

export type WalkwayNode = {
    id: string;
    position: [number, number];
};

export type WalkwayEdge = [string, string];

// Node representing the user's current location: the central campus
// quad, used as the hub for the west/core cluster of buildings.
export const START_NODE_ID = "quad";

// Waypoints that aren't buildings: a handful of path hubs standing in
// for the real campus drives/walkways connecting building clusters,
// since we don't have the actual path network digitized.
const junctions: WalkwayNode[] = [
    { id: START_NODE_ID, position: [247, 79] }, // central quad (TSU/PL/CPAC/MH/B)
    { id: "ecs-quad", position: [440, -73] }, // Engineering/CS/EC/KHS/TG/SRC cluster
    { id: "south-hub", position: [509, 301] }, // DBH/GH/LH/AD/SGMH/MC/GC/Marriott/College Park/CJ
    { id: "residence-hub", position: [572, -292] }, // RH/GAS/RGC/SHCC/T/MS/TS/TSC/Heritage House
    { id: "west-hub", position: [-102, -123] }, // ASC/TH/VA/UP/GAH/CY/CC/P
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
    // Hub backbone
    ["quad", "ecs-quad"],
    ["quad", "south-hub"],
    ["quad", "west-hub"],
    ["ecs-quad", "residence-hub"],
    ["south-hub", "residence-hub"],
    ["west-hub", "south-hub"],

    // Central quad cluster
    ["quad", "tsu"],
    ["quad", "library"],
    ["quad", "mccarthy"],
    ["quad", "cpac"],
    ["quad", "b"],
    ["mccarthy", "library"],
    ["mccarthy", "humanities"],
    ["humanities", "gh"],

    // Engineering/Computer Science/Education/Kinesiology/Gym cluster
    ["ecs-quad", "engineering"],
    ["ecs-quad", "cs"],
    ["ecs-quad", "ec"],
    ["ecs-quad", "khs"],
    ["ecs-quad", "titan-gym"],
    ["ecs-quad", "src"],

    // South cluster (business, admin, classrooms, housing south of Nutwood)
    ["south-hub", "dbh"],
    ["south-hub", "gh"],
    ["south-hub", "lh"],
    ["south-hub", "ad"],
    ["south-hub", "sgmh"],
    ["south-hub", "mc"],
    ["south-hub", "gc"],
    ["south-hub", "marriott"],
    ["south-hub", "college-park"],
    ["south-hub", "cj"],

    // Residence/dining/health cluster (east side)
    ["residence-hub", "rh"],
    ["residence-hub", "gas"],
    ["residence-hub", "rgc"],
    ["residence-hub", "shcc"],
    ["residence-hub", "t"],
    ["residence-hub", "ms"],
    ["residence-hub", "ts"],
    ["residence-hub", "tsc"],
    ["residence-hub", "heritage-house"],

    // West cluster (police, alumni, arts, facilities)
    ["west-hub", "asc"],
    ["west-hub", "th"],
    ["west-hub", "va"],
    ["west-hub", "up"],
    ["west-hub", "gah"],
    ["west-hub", "cy"],
    ["west-hub", "cc"],
    ["west-hub", "p"],
];
