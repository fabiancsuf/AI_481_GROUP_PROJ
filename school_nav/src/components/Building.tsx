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

function Building({ building, highlighted }: BuildingProps) {

    const [x, z] = building.position;
    const [footprintWidth, footprintDepth] = building.footprintFeet;

    const halfWidth = (footprintWidth * UNITS_PER_FOOT) / 2;
    const halfDepth = (footprintDepth * UNITS_PER_FOOT) / 2;
    const height = building.heightFeet * UNITS_PER_FOOT;

    const geometry = useMemo(() => {
        const outline = building.footprintShape ?? DEFAULT_SHAPE;
        const shape = new THREE.Shape(toShapePath(outline, halfWidth, halfDepth).getPoints());

        for (const hole of building.footprintHoles ?? []) {
            shape.holes.push(toShapePath(hole, halfWidth, halfDepth));
        }

        return new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false });
    }, [building.footprintShape, building.footprintHoles, halfWidth, halfDepth, height]);

    const color = highlighted ? "#ffcc00" : "#00244d";

    return (
        <group>
            <mesh position={[x, 0, z]} rotation={[-Math.PI / 2, 0, 0]} geometry={geometry}>
                <meshStandardMaterial color={color} />
            </mesh>

            {building.abbr && (
                <Billboard position={[x, height + 10, z]}>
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
            )}
        </group>
    );
}

export default Building;
