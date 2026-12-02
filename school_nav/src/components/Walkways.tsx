import { routingNodes, routingEdges } from "../lib/walkwayGraph";

const PAVEMENT_Y = 0.03;
const PAVEMENT_WIDTH = 6;
const PAVEMENT_COLOR = "#b7b3a8";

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

function Walkways() {

    const nodeById = new Map(routingNodes.map((node) => [node.id, node]));

    return (
        <>
            {routingEdges.map(([fromId, toId]) => {
                const from = nodeById.get(fromId);
                const to = nodeById.get(toId);
                if (!from || !to) {
                    return null;
                }

                return (
                    <PathSegment
                        key={`${fromId}-${toId}`}
                        from={from.position}
                        to={to.position}
                        y={PAVEMENT_Y}
                        width={PAVEMENT_WIDTH}
                        color={PAVEMENT_COLOR}
                    />
                );
            })}
        </>
    );
}

export default Walkways;
