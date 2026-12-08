import { buildings } from "../data/buildings";
import { UNITS_PER_FOOT } from "./scale";
import { offsetPolygon } from "./polygonOffset";

// How far beyond each building's own footprint the perimeter walkway
// ring sits, in scene units -- just past the grid's own BUILDING_CLEARANCE
// buffer, so the ring is a real apron sidewalk a few feet out rather than
// hugging the wall.
const RING_OFFSET = 4;

// The implicit footprint of a building with no footprintShape: a plain
// rectangle, in the same fractional half-width/half-depth coordinates
// footprintShape uses.
const RECTANGLE_SHAPE: [number, number][] = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
];

function footprintPolygon(
    cx: number,
    cz: number,
    widthFeet: number,
    depthFeet: number,
    shape: [number, number][]
): [number, number][] {
    const halfW = (widthFeet * UNITS_PER_FOOT) / 2;
    const halfD = (depthFeet * UNITS_PER_FOOT) / 2;
    return shape.map(([fx, fz]) => [cx + fx * halfW, cz + fz * halfD]);
}

function ringFor(
    cx: number,
    cz: number,
    widthFeet: number,
    depthFeet: number,
    shape: [number, number][]
): [number, number][] {
    const polygon = footprintPolygon(cx, cz, widthFeet, depthFeet, shape);
    const ring = offsetPolygon(polygon, RING_OFFSET);
    return [...ring, ring[0]];
}

// A closed walkway loop around every building (or, for a cluster, around
// each of its sub-buildings), following the building's own outline --
// including any notch or chamfer from its footprintShape -- rather than
// just its bounding box, so an L-shaped (or similarly irregular)
// building gets a walkway that hugs its actual walls. Approaching a
// building no longer depends on which side the route comes from -- A*
// can pick up the loop from whichever side is closest and walk around to
// the entrance side, and every building reads as having a real apron
// sidewalk, the way most campus buildings do.
export const buildingPerimeterPaths: [number, number][][] = buildings.flatMap((building) => {
    if (building.parts) {
        return building.parts.map((part) => {
            const ring = offsetPolygon(part.points, RING_OFFSET);
            return [...ring, ring[0]];
        });
    }
    if (building.subFootprints) {
        return building.subFootprints.map((sub) =>
            ringFor(
                building.position[0] + sub.offsetFeet[0] * UNITS_PER_FOOT,
                building.position[1] + sub.offsetFeet[1] * UNITS_PER_FOOT,
                sub.sizeFeet[0],
                sub.sizeFeet[1],
                RECTANGLE_SHAPE
            )
        );
    }
    return [
        ringFor(
            building.position[0],
            building.position[1],
            building.footprintFeet[0],
            building.footprintFeet[1],
            building.footprintShape ?? RECTANGLE_SHAPE
        ),
    ];
});
