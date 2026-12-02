import { buildings } from "./buildings";

export type WalkwayNode = {
    id: string;
    position: [number, number];
};

export type WalkwayEdge = [string, string];

// Node representing the user's current location: the real central
// Quad plaza (bounded by Pollak Library, the Education-Classroom
// Building, CPAC, and Humanities), per the campus's own sculpture-map
// layout.
export const START_NODE_ID = "quad";

// Waypoints that aren't buildings: real campus plazas/path junctions
// (quad, the Langsdorf Hall fountain plaza), plus a few path hubs
// standing in for drives/walkways we haven't individually traced yet.
const junctions: WalkwayNode[] = [
    { id: START_NODE_ID, position: [247, 79] }, // central Quad (PL/EC/CPAC/Humanities)
    { id: "lh-plaza", position: [480, 310] }, // fountain plaza in front of Langsdorf Hall
    { id: "ecs-quad", position: [440, -73] }, // Engineering/CS/EC/KHS/TG/SRC cluster
    { id: "residence-hub", position: [572, -292] }, // RH/GAS/RGC/SHCC/T/MS/TS/TSC/Heritage House
    { id: "west-hub", position: [-102, -123] }, // ASC/TH/VA/UP/GAH/CY/CC/P
    // The real shortest walk from the ECS cluster to the south cluster
    // cuts straight through the gaps between these building pairs,
    // rather than detouring via any building's own entrance.
    { id: "pl-ec-gap", position: [471, 50] }, // between Pollak Library and Education-Classroom
    { id: "lh-gh-gap", position: [516, 259] }, // between Langsdorf Hall and Gordon Hall
    { id: "ad-uh-gap", position: [562, 282] }, // between Admissions Office and University Hall
];

// Every walkable point: each building entrance, plus the junctions above.
export const walkwayNodes: WalkwayNode[] = [
    ...buildings.map((building) => ({ id: building.id, position: building.position })),
    ...junctions,
];

// Walkable connections between nodes, by id. Undirected: a path can be
// walked in either direction. Distance is derived from node positions
// (see src/lib/pathfinding.ts), not stored here, so moving a building
// keeps routing correct. Where CSUF's own campus maps
// (fullerton.edu/arts/art/about/sculpture-collections-map.html) show a
// direct path between two buildings, that's an edge here instead of
// routing both through an abstract hub.
export const walkwayEdges: WalkwayEdge[] = [
    // Hub backbone
    ["quad", "ecs-quad"],
    ["quad", "lh-plaza"],
    ["quad", "west-hub"],
    ["ecs-quad", "residence-hub"],
    ["lh-plaza", "residence-hub"],
    ["west-hub", "lh-plaza"],

    // Central quad cluster: the Quad is bounded by Pollak Library and
    // the Education-Classroom Building to the north, CPAC to the west,
    // and Humanities to the east.
    ["quad", "tsu"],
    ["quad", "library"],
    ["quad", "ec"],
    ["quad", "cpac"],
    ["quad", "humanities"],
    ["mccarthy", "library"],
    ["mccarthy", "humanities"],
    ["humanities", "gh"],
    ["tsu", "b"],
    ["quad", "b"],

    // Engineering/Computer Science/Education/Kinesiology/Gym cluster
    ["ecs-quad", "engineering"],
    ["ecs-quad", "cs"],
    ["ecs-quad", "ec"],
    ["ecs-quad", "khs"],
    ["ecs-quad", "titan-gym"],
    ["ecs-quad", "src"],
    ["src", "titan-gym"],
    ["titan-gym", "khs"],

    // Direct corridor from the ECS cluster to the south cluster, cutting
    // between PL/EC, then LH/GH, then AD/UH -- the real shortest walk,
    // rather than detouring through any building's own entrance.
    ["ecs-quad", "pl-ec-gap"],
    ["pl-ec-gap", "library"],
    ["pl-ec-gap", "ec"],
    ["pl-ec-gap", "lh-gh-gap"],
    ["lh-gh-gap", "lh"],
    ["lh-gh-gap", "gh"],
    ["lh-gh-gap", "ad-uh-gap"],
    ["ad-uh-gap", "ad"],
    ["ad-uh-gap", "uh"],
    ["ad-uh-gap", "sgmh"],

    // South cluster: the Langsdorf Hall fountain plaza is the real
    // local hub, bordered by McCarthy Hall, Dan Black Hall, Langsdorf
    // Hall itself, University Hall, Gordon Hall, and Steven G. Mihaylo
    // Hall.
    ["lh-plaza", "mccarthy"],
    ["lh-plaza", "dbh"],
    ["lh-plaza", "lh"],
    ["lh-plaza", "sgmh"],
    ["lh-plaza", "uh"],
    ["lh-plaza", "gh"],
    ["uh", "ad"],
    ["uh", "cj"],
    ["dbh", "mc"],
    ["dbh", "gc"],
    ["sgmh", "college-park"],
    ["sgmh", "marriott"],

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

    // West cluster: University Police connects directly to the
    // Goheller Alumni House per the campus map, then on to the rest
    // of this cluster.
    ["up", "gah"],
    ["west-hub", "asc"],
    ["west-hub", "th"],
    ["west-hub", "va"],
    ["west-hub", "gah"],
    ["west-hub", "cy"],
    ["west-hub", "cc"],
    ["west-hub", "p"],
];
