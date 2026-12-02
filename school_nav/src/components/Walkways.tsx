import { Line } from "@react-three/drei";
import { walkwayNodes, walkwayEdges } from "../data/walkways";

const WALKWAY_Y = 0.05;

function Walkways() {

    const nodeById = new Map(walkwayNodes.map((node) => [node.id, node]));

    return (
        <>
            {walkwayEdges.map(([fromId, toId]) => {
                const from = nodeById.get(fromId);
                const to = nodeById.get(toId);
                if (!from || !to) {
                    return null;
                }

                return (
                    <Line
                        key={`${fromId}-${toId}`}
                        points={[
                            [from.position[0], WALKWAY_Y, from.position[1]],
                            [to.position[0], WALKWAY_Y, to.position[1]],
                        ]}
                        color="#cccccc"
                        lineWidth={2}
                    />
                );
            })}
        </>
    );
}

export default Walkways;
