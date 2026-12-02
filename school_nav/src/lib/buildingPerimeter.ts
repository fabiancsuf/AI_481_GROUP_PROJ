import { buildings } from "../data/buildings";
import { UNITS_PER_FOOT } from "./scale";

// How far beyond each building's own footprint the perimeter walkway
// ring sits, in scene units -- just past the grid's own BUILDING_CLEARANCE
// buffer, so the ring is a real apron sidewalk a few feet out rather than
// hugging the wall.
const RING_OFFSET = 4;

function ringFor(cx: number, cz: number, widthFeet: number, depthFeet: number): [number, number][] {
    const halfW = (widthFeet * UNITS_PER_FOOT) / 2 + RING_OFFSET;
    const halfD = (depthFeet * UNITS_PER_FOOT) / 2 + RING_OFFSET;
    return [
        [cx - halfW, cz - halfD],
        [cx + halfW, cz - halfD],
        [cx + halfW, cz + halfD],
        [cx - halfW, cz + halfD],
        [cx - halfW, cz - halfD],
    ];
}

// A closed walkway loop around every building (or, for a cluster, around
// each of its sub-buildings). Approaching a building no longer depends on
// which side the route comes from -- A* can pick up the loop from
// whichever side is closest and walk around to the entrance side, and
// every building reads as having a real apron sidewalk, the way most
// campus buildings do.
export const buildingPerimeterPaths: [number, number][][] = buildings.flatMap((building) => {
    if (building.subFootprints) {
        return building.subFootprints.map((sub) =>
            ringFor(
                building.position[0] + sub.offsetFeet[0] * UNITS_PER_FOOT,
                building.position[1] + sub.offsetFeet[1] * UNITS_PER_FOOT,
                sub.sizeFeet[0],
                sub.sizeFeet[1]
            )
        );
    }
    return [
        ringFor(building.position[0], building.position[1], building.footprintFeet[0], building.footprintFeet[1]),
    ];
});
