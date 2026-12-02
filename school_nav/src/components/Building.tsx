import type { Building as BuildingData } from "../data/buildings";

type BuildingProps = {
    building: BuildingData;
    highlighted: boolean;
};

function Building({ building, highlighted }: BuildingProps) {

    const [x, z] = building.position;

    return (
        <mesh position={[x, 5, z]}>
            <boxGeometry args={[10, 10, 10]} />
            <meshStandardMaterial color={highlighted ? "#ffcc00" : "#00244d"} />
        </mesh>
    );
}

export default Building;
