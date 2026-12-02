import { Canvas } from "@react-three/fiber" // importing from file Canvas obj

import {
		OrbitControls,
		Grid
} from "@react-three/drei" // Importing needed Objects from Scene

import { buildings } from "../data/buildings"
import Building from "./Building"


function Ground()
{
	return (

	<mesh
		rotation= {[-Math.PI/2, 0, 0]}
		position = {[0, 0, 0]}
	>

	<planeGeometry args = {[500, 500]} />

	<meshStandardMaterial color="#808080" />


	</mesh>


		
	);

}


function CampusGrid() {

    return (
        <Grid
            args={[500, 500]}
            position={[0, 0.02, 0]}
            cellSize={1}
            cellThickness={0.5}
            sectionSize={10}
            sectionThickness={1}
            fadeDistance={300}
            infiniteGrid={false}
        />
    );
}


type CampusSceneProps = {
    selectedBuildingId?: string;
};

export default function CampusScene({ selectedBuildingId }: CampusSceneProps) {

    return (

        <Canvas
            camera={{
                position: [50, 50, 50],
                fov: 50,
                near: 0.1,
                far: 1000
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

            {/* Coordinate Axes */}
            <axesHelper args={[50]} />

            {/* Camera Controls */}
            <OrbitControls
                makeDefault
                enableDamping
            />

        </Canvas>

    );
}
