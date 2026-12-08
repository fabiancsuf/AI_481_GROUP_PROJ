import { Canvas } from "@react-three/fiber" // importing from file Canvas obj

import {
		OrbitControls
} from "@react-three/drei" // Importing needed Objects from Scene

import { buildings } from "../data/buildings"
import { QUAD_POSITION } from "../data/walkways"
import Building from "./Building"
import Walkways from "./Walkways"
import Streets from "./Streets"
import Route from "./Route"
import CampusFeatures from "./CampusFeatures"
import AStarVisualization from "./AStarVisualization"
import type { GridRouteWithTrace } from "../lib/gridPathfinding"


function Ground()
{
	return (

	<mesh
		rotation= {[-Math.PI/2, 0, 0]}
		position = {[0, 0, 0]}
	>

	<planeGeometry args = {[2000, 2000]} />

	<meshStandardMaterial color="#7c9a5e" />


	</mesh>



	);

}


type CampusSceneProps = {
    selectedBuildingId?: string;
    startBuildingId?: string;
    routePositions?: [number, number][];
    startPosition?: [number, number];
    exploreTrace?: GridRouteWithTrace | null;
};

export default function CampusScene({
    selectedBuildingId,
    startBuildingId,
    routePositions = [],
    startPosition = QUAD_POSITION,
    exploreTrace = null,
}: CampusSceneProps) {

    return (

        <Canvas
            camera={{
                position: [700, 700, 700],
                fov: 50,
                near: 1,
                far: 3000
            }}
            gl={{ logarithmicDepthBuffer: true }}
        >

            {/* Lighting */}
            <ambientLight intensity={1} />

            <directionalLight
                position={[50, 100, 50]}
                intensity={2}
            />

            {/* Environment */}
            <Ground />

            {/* Parking structures, fields, and courts */}
            <CampusFeatures />

            {/* Buildings */}
            {buildings.map((building) => (
                <Building
                    key={building.id}
                    building={building}
                    highlighted={building.id === selectedBuildingId || building.id === startBuildingId}
                />
            ))}

            {/* Streets */}
            <Streets />

            {/* Walkways */}
            <Walkways />

            {/* Route to the searched building */}
            <Route positions={routePositions} />

            {/* Subtle A* exploration overlay (toggled via "Explore A*") */}
            {exploreTrace && exploreTrace.trace.length > 0 && (
                <AStarVisualization trace={exploreTrace.trace} pathCells={exploreTrace.pathCells} />
            )}

            {/* "You are here" marker at the chosen starting point */}
            <mesh position={[startPosition[0], 2, startPosition[1]]}>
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
