import { PathSegment } from "./Walkways";

type RouteProps = {
    positions: [number, number][];
};

const ROUTE_Y = 0.05;
const ROUTE_WIDTH = 7;
const ROUTE_COLOR = "#ff8c00";

function Route({ positions }: RouteProps) {

    if (positions.length < 2) {
        return null;
    }

    return (
        <>
            {positions.slice(0, -1).map((from, index) => (
                <PathSegment
                    key={index}
                    from={from}
                    to={positions[index + 1]}
                    y={ROUTE_Y}
                    width={ROUTE_WIDTH}
                    color={ROUTE_COLOR}
                />
            ))}
        </>
    );
}

export default Route;
