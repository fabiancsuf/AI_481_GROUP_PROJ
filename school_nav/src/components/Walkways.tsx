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

type LineStripProps = {
    points: [number, number][];
    y: number;
    width: number;
    color: string;
    idPrefix: string;
};

// A polyline rendered as a chain of PathSegment strips plus a round
// joint disc at every vertex. Each segment is its own flat rectangle
// with a hard butt end, so without a joint two segments meeting at an
// angle (a turn, or a corner of a building's perimeter ring) leave a
// visible notch or overlap where their edges don't line up -- the
// "glitchy" pavement edges at corners. A disc the width of the path,
// centered on the shared vertex, covers that gap regardless of the
// turn angle and also rounds off the strip's open ends.
export function LineStrip({ points, y, width, color, idPrefix }: LineStripProps) {
    return (
        <>
            {points.slice(0, -1).map((from, index) => (
                <PathSegment
                    key={`${idPrefix}-seg-${index}`}
                    from={from}
                    to={points[index + 1]}
                    y={y}
                    width={width}
                    color={color}
                />
            ))}
            {points.map(([x, z], index) => (
                <mesh key={`${idPrefix}-joint-${index}`} position={[x, y, z]} rotation={[-Math.PI / 2, 0, 0]}>
                    <circleGeometry args={[width / 2, 16]} />
                    <meshStandardMaterial color={color} />
                </mesh>
            ))}
        </>
    );
}

// Renders the real, OpenStreetMap-traced sidewalks/paths (see
// src/data/tracedPaths.ts) as pavement strips, plus a thin apron
// sidewalk ringing every building (see src/lib/buildingPerimeter.ts),
// rather than an abstract hand-authored graph.
function Walkways() {

    return (
        <>
            {tracedPaths.map((path, pathIndex) => (
                <LineStrip
                    key={pathIndex}
                    idPrefix={`path-${pathIndex}`}
                    points={path.points}
                    y={PAVEMENT_Y}
                    width={path.width ?? PAVEMENT_WIDTH}
                    color={PAVEMENT_COLOR}
                />
            ))}
            {buildingPerimeterPaths.map((ring, ringIndex) => (
                <LineStrip
                    key={ringIndex}
                    idPrefix={`ring-${ringIndex}`}
                    points={ring}
                    y={PAVEMENT_Y}
                    width={RING_WIDTH}
                    color={PAVEMENT_COLOR}
                />
            ))}
        </>
    );
}

export default Walkways;
