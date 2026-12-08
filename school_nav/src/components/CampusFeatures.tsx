import { useMemo } from "react";
import * as THREE from "three";
import { Billboard, Text } from "@react-three/drei";
import { campusFeatures, type CampusFeature, type CampusFeatureCategory } from "../data/campusFeatures";

// Kept intentionally plain: a flat colored footprint plus a short label
// is enough for a user to tell a parking structure from a field or
// court at a glance, without the visual weight of a modeled building.
const FEATURE_Y = 0.08;
const LABEL_HEIGHT = 10;

const CATEGORY_COLOR: Record<CampusFeatureCategory, string> = {
    "parking-structure": "#9a9aa3",
    "parking-lot": "#8a877e",
    field: "#4f7a3a",
    court: "#5b7a96",
};

const CATEGORY_OUTLINE: Record<CampusFeatureCategory, string> = {
    "parking-structure": "#55555c",
    "parking-lot": "#4a473f",
    field: "#2e4a22",
    court: "#2f4458",
};

function polygonShape(points: [number, number][]): THREE.Shape {
    const shape = new THREE.Shape();
    points.forEach(([x, z], index) => {
        // Mirrors Building.tsx's convention: a flat mesh laid down with a
        // -90deg X rotation maps shape-local Y to world -Z, so negating Z
        // here keeps the footprint's orientation matching its real-world
        // (x, z) coordinates once rotated into the ground plane.
        if (index === 0) {
            shape.moveTo(x, -z);
        } else {
            shape.lineTo(x, -z);
        }
    });
    shape.closePath();
    return shape;
}

function FeatureShape({ feature }: { feature: CampusFeature }) {
    const geometry = useMemo(() => new THREE.ShapeGeometry(polygonShape(feature.points)), [feature.points]);
    const color = CATEGORY_COLOR[feature.category];

    return (
        <group>
            <mesh position={[0, FEATURE_Y, 0]} rotation={[-Math.PI / 2, 0, 0]} geometry={geometry}>
                <meshStandardMaterial color={color} />
            </mesh>
            {feature.label && (
                <Billboard position={[feature.labelPosition[0], LABEL_HEIGHT, feature.labelPosition[1]]}>
                    <Text
                        fontSize={7}
                        color="white"
                        outlineWidth={0.5}
                        outlineColor={CATEGORY_OUTLINE[feature.category]}
                        anchorX="center"
                        anchorY="middle"
                    >
                        {feature.label}
                    </Text>
                </Billboard>
            )}
        </group>
    );
}

// Renders parking structures, athletic fields, and courts as simple
// flat footprints (see src/data/campusFeatures.ts), each with a short
// floating label naming its type -- deliberately minimal next to the
// fully-modeled buildings, so these read as campus context rather than
// destinations in their own right.
function CampusFeatures() {
    return (
        <>
            {campusFeatures.map((feature) => (
                <FeatureShape key={feature.id} feature={feature} />
            ))}
        </>
    );
}

export default CampusFeatures;
