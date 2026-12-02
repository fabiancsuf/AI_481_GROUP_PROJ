import { tracedPaths } from "../data/tracedPaths";
import { buildingPerimeterPaths } from "../lib/buildingPerimeter";

const PAVEMENT_Y = 0.5;
const PAVEMENT_WIDTH = 6;
const PAVEMENT_COLOR = "#b7b3a8";
const RING_WIDTH = 5;

type PathSegmentProps = {
    from: [number, number];
    to: [number, number];
    y: number;
    width: number;
    color: string;
};

export function PathSegment({ from, to, y, width, color }: PathSegmentProps) {

    const dx = to[0] - from[0];
    const dz = to[1] - from[1];
    const length = Math.hypot(dx, dz);
    const angleY = Math.atan2(-dz, dx);
    const midX = (from[0] + to[0]) / 2;
    const midZ = (from[1] + to[1]) / 2;

    return (
        <group position={[midX, y, midZ]} rotation={[0, angleY, 0]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[length, width]} />
                <meshStandardMaterial color={color} />
            </mesh>
        </group>
    );
}

// Renders the real, OpenStreetMap-traced sidewalks/paths (see
// src/data/tracedPaths.ts) as pavement strips, plus a thin apron
// sidewalk ringing every building (see src/lib/buildingPerimeter.ts),
// rather than an abstract hand-authored graph.
function Walkways() {

    return (
        <>
            {tracedPaths.map((line, lineIndex) =>
                line.slice(0, -1).map((from, segmentIndex) => (
                    <PathSegment
                        key={`${lineIndex}-${segmentIndex}`}
                        from={from}
                        to={line[segmentIndex + 1]}
                        y={PAVEMENT_Y}
                        width={PAVEMENT_WIDTH}
                        color={PAVEMENT_COLOR}
                    />
                ))
            )}
            {buildingPerimeterPaths.map((ring, ringIndex) =>
                ring.slice(0, -1).map((from, segmentIndex) => (
                    <PathSegment
                        key={`ring-${ringIndex}-${segmentIndex}`}
                        from={from}
                        to={ring[segmentIndex + 1]}
                        y={PAVEMENT_Y}
                        width={RING_WIDTH}
                        color={PAVEMENT_COLOR}
                    />
                ))
            )}
        </>
    );
}

export default Walkways;
