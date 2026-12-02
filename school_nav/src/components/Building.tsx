import { Billboard, Text } from "@react-three/drei";
import type { Building as BuildingData } from "../data/buildings";

type BuildingProps = {
    building: BuildingData;
    highlighted: boolean;
};

// Scene units per real-world foot. Keeps buildings sized relative to each
// other (and to the estimated campus layout in buildings.ts) without
// scaling the scene to true 1:1 feet.
const UNITS_PER_FOOT = 1 / 3;

function Building({ building, highlighted }: BuildingProps) {

    const [x, z] = building.position;
    const [footprintWidth, footprintDepth] = building.footprintFeet;

    const width = footprintWidth * UNITS_PER_FOOT;
    const depth = footprintDepth * UNITS_PER_FOOT;
    const height = building.heightFeet * UNITS_PER_FOOT;

    return (
        <group>
            <mesh position={[x, height / 2, z]}>
                <boxGeometry args={[width, height, depth]} />
                <meshStandardMaterial color={highlighted ? "#ffcc00" : "#00244d"} />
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
