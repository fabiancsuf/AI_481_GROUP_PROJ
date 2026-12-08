import { useMemo } from "react";
import * as THREE from "three";
import { Billboard, Text } from "@react-three/drei";
import type { Building as BuildingData } from "../data/buildings";
import { UNITS_PER_FOOT } from "../lib/scale";

type BuildingProps = {
    building: BuildingData;
    highlighted: boolean;
};

// Default footprint when a building has no traced footprintShape: a
// plain rectangle filling the full [-1, 1] x [-1, 1] fractional box.
const DEFAULT_SHAPE: [number, number][] = [
    [-1, -1], [1, -1], [1, 1], [-1, 1],
];

function toShapePath(points: [number, number][], halfWidth: number, halfDepth: number): THREE.Path {
    const path = new THREE.Path();
    points.forEach(([fx, fz], index) => {
        const sx = fx * halfWidth;
        // Negate: the mesh's -90deg X rotation (to lay the extrusion flat
        // with height along +Y) maps a shape's local +Y to world -Z, so
        // this cancels that flip and keeps the shape's orientation
        // consistent with the fractional coordinates it was authored in.
        const sy = -(fz * halfDepth);
        if (index === 0) {
            path.moveTo(sx, sy);
        } else {
            path.lineTo(sx, sy);
        }
    });
    path.closePath();
    return path;
}

// Builds a path from absolute scene coordinates (as opposed to
// toShapePath's fractional, footprint-relative ones), for parts whose
// real-world polygon was traced directly in scene units.
function toAbsolutePath(points: [number, number][]): THREE.Path {
    const path = new THREE.Path();
    points.forEach(([px, pz], index) => {
        const sy = -pz;
        if (index === 0) {
            path.moveTo(px, sy);
        } else {
            path.lineTo(px, sy);
        }
    });
    path.closePath();
    return path;
}

// Area-weighted centroid of a simple polygon (shoelace formula), used to
// float a building's label over its actual visual mass -- distinct from
// `building.position`, which for some buildings (e.g. one with a huge,
// deeply-indented outline) is deliberately placed on a routable wing
// rather than the shape's true center, so routing/search still resolve.
function shoelaceArea(points: [number, number][]): number {
    let area = 0;
    const n = points.length;
    for (let i = 0; i < n; i++) {
        const [x0, y0] = points[i];
        const [x1, y1] = points[(i + 1) % n];
        area += x0 * y1 - x1 * y0;
    }
    return area / 2;
}

function polygonCentroid(points: [number, number][]): [number, number] {
    let area = 0;
    let cx = 0;
    let cy = 0;
    const n = points.length;
    for (let i = 0; i < n; i++) {
        const [x0, y0] = points[i];
        const [x1, y1] = points[(i + 1) % n];
        const cross = x0 * y1 - x1 * y0;
        area += cross;
        cx += (x0 + x1) * cross;
        cy += (y0 + y1) * cross;
    }
    area /= 2;
    if (Math.abs(area) < 1e-6) {
        return points[0];
    }
    return [cx / (6 * area), cy / (6 * area)];
}

function Building({ building, highlighted }: BuildingProps) {

    const [x, z] = building.position;
    const [footprintWidth, footprintDepth] = building.footprintFeet;
    const halfWidthForLabel = (footprintWidth * UNITS_PER_FOOT) / 2;
    const halfDepthForLabel = (footprintDepth * UNITS_PER_FOOT) / 2;

    // Label anchor: the centroid of the actual rendered geometry (parts,
    // or the traced footprint outline) when available, falling back to
    // `position` for a plain rectangle -- where it's already the center.
    const [labelX, labelZ] = useMemo((): [number, number] => {
        if (building.parts && building.parts.length > 0) {
            let totalArea = 0;
            let wx = 0;
            let wz = 0;
            for (const part of building.parts) {
                const [cx, cz] = polygonCentroid(part.points);
                const area = Math.abs(shoelaceArea(part.points));
                totalArea += area;
                wx += cx * area;
                wz += cz * area;
            }
            if (totalArea > 0) {
                return [wx / totalArea, wz / totalArea];
            }
        }
        if (building.footprintShape) {
            const absolute = building.footprintShape.map(
                ([fx, fz]) => [x + fx * halfWidthForLabel, z - fz * halfDepthForLabel] as [number, number]
            );
            return polygonCentroid(absolute);
        }
        return [x, z];
    }, [building.parts, building.footprintShape, x, z, halfWidthForLabel, halfDepthForLabel]);

    const halfWidth = (footprintWidth * UNITS_PER_FOOT) / 2;
    const halfDepth = (footprintDepth * UNITS_PER_FOOT) / 2;
    const height = building.heightFeet * UNITS_PER_FOOT;
    const color = highlighted ? "#ffcc00" : "#00244d";

    const geometry = useMemo(() => {
        const outline = building.footprintShape ?? DEFAULT_SHAPE;
        const shape = new THREE.Shape(toShapePath(outline, halfWidth, halfDepth).getPoints());

        for (const hole of building.footprintHoles ?? []) {
            shape.holes.push(toShapePath(hole, halfWidth, halfDepth));
        }

        return new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false });
    }, [building.footprintShape, building.footprintHoles, halfWidth, halfDepth, height]);

    const partGeometries = useMemo(() => {
        if (!building.parts) {
            return null;
        }
        return building.parts.map((part) => {
            const shape = new THREE.Shape(toAbsolutePath(part.points).getPoints());
            const partHeight = (part.heightFeet ?? building.heightFeet) * UNITS_PER_FOOT;
            return new THREE.ExtrudeGeometry(shape, { depth: partHeight, bevelEnabled: false });
        });
    }, [building.parts, building.heightFeet]);

    const label = building.abbr && (
        <Billboard position={[labelX, height + 10, labelZ]}>
            <Text
                fontSize={10}
                color="white"
                outlineWidth={0.6}
                outlineColor="#00244d"
                anchorX="center"
                anchorY="middle"
            >
                {building.abbr}
            </Text>
        </Billboard>
    );

    if (partGeometries) {
        return (
            <group>
                {partGeometries.map((partGeometry, index) => (
                    <mesh key={index} rotation={[-Math.PI / 2, 0, 0]} geometry={partGeometry}>
                        <meshStandardMaterial color={color} />
                    </mesh>
                ))}
                {label}
            </group>
        );
    }

    if (building.subFootprints) {
        return (
            <group>
                {building.subFootprints.map((sub, index) => {
                    const subWidth = sub.sizeFeet[0] * UNITS_PER_FOOT;
                    const subDepth = sub.sizeFeet[1] * UNITS_PER_FOOT;
                    const subHeight = (sub.heightFeet ?? building.heightFeet) * UNITS_PER_FOOT;
                    const subX = x + sub.offsetFeet[0] * UNITS_PER_FOOT;
                    const subZ = z + sub.offsetFeet[1] * UNITS_PER_FOOT;

                    return (
                        <mesh key={index} position={[subX, subHeight / 2, subZ]}>
                            <boxGeometry args={[subWidth, subHeight, subDepth]} />
                            <meshStandardMaterial color={color} />
                        </mesh>
                    );
                })}
                {label}
            </group>
        );
    }

    return (
        <group>
            <mesh position={[x, 0, z]} rotation={[-Math.PI / 2, 0, 0]} geometry={geometry}>
                <meshStandardMaterial color={color} />
            </mesh>
            {label}
        </group>
    );
}

export default Building;
