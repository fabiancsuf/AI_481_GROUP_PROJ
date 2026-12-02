import { Line } from "@react-three/drei";

type RouteProps = {
    positions: [number, number][];
};

const ROUTE_Y = 0.08;

function Route({ positions }: RouteProps) {

    if (positions.length < 2) {
        return null;
    }

    const points: [number, number, number][] = positions.map(
        ([x, z]) => [x, ROUTE_Y, z]
    );

    return <Line points={points} color="#ff6600" lineWidth={5} />;
}

export default Route;
