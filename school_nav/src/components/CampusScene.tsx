import { Canvas } from "@react-three/fiber" // importing from file Canvas obj

import {
		OrbitControls,
		Grid
} from "@react-three/drei" // Importing needed Objects from Scene

import { buildings } from "../data/buildings"
import { walkwayNodes, START_NODE_ID } from "../data/walkways"
import Building from "./Building"
import Walkways from "./Walkways"
import Route from "./Route"


function Ground()
{
	return (

	<mesh
		rotation= {[-Math.PI/2, 0, 0]}
		position = {[0, 0, 0]}
	>

	<planeGeometry args = {[2000, 2000]} />

	<meshStandardMaterial color="#808080" />


	</mesh>


		
	);

}


function CampusGrid() {

    return (
        <Grid
            args={[2000, 2000]}
            position={[0, 0.02, 0]}
            cellSize={5}
            cellThickness={0.5}
            sectionSize={50}
            sectionThickness={1}
            fadeDistance={1200}
            infiniteGrid={false}
        />
    );
}


type CampusSceneProps = {
    selectedBuildingId?: string;
    routePositions?: [number, number][];
};

const startNode = walkwayNodes.find((node) => node.id === START_NODE_ID)!;

export default function CampusScene({ selectedBuildingId, routePositions = [] }: CampusSceneProps) {

    return (

        <Canvas
            camera={{
                position: [700, 700, 700],
                fov: 50,
                near: 0.1,
                far: 3000
            }}
        >

            {/* Lighting */}
            <ambientLight intensity={1} />

            <directionalLight
                position={[50, 100, 50]}
                intensity={2}
            />

            {/* Environment */}
            <Ground />

            <CampusGrid />

            {/* Buildings */}
            {buildings.map((building) => (
                <Building
                    key={building.id}
                    building={building}
                    highlighted={building.id === selectedBuildingId}
                />
            ))}

            {/* Walkways */}
            <Walkways />

            {/* Route to the searched building */}
            <Route positions={routePositions} />

            {/* "You are here" marker at the central quad */}
            <mesh position={[startNode.position[0], 2, startNode.position[1]]}>
                <sphereGeometry args={[3, 16, 16]} />
                <meshStandardMaterial color="#00bcd4" />
            </mesh>

            {/* Coordinate Axes */}
            <axesHelper args={[100]} />

            {/* Camera Controls */}
            <OrbitControls
                makeDefault
                enableDamping
            />

        </Canvas>

    );
}
