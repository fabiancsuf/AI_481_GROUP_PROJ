import { PathSegment } from "./Walkways";
import { tracedStreets } from "../data/tracedStreets";

// Streets render wider, darker, and lower than the pale pedestrian
// pavement (see Walkways.tsx), with a painted centerline, so the two
// are never mistaken for each other.
const STREET_Y = 0.02;
const STREET_WIDTH = 14;
const STREET_COLOR = "#3a3a3a";

const STRIPE_Y = 0.04;
const STRIPE_WIDTH = 0.8;
const STRIPE_COLOR = "#e6c229";

function Streets() {

    return (
        <>
            {tracedStreets.map((line, lineIndex) =>
                line.slice(0, -1).map((from, segmentIndex) => {
                    const to = line[segmentIndex + 1];
                    const key = `${lineIndex}-${segmentIndex}`;

                    return (
                        <group key={key}>
                            <PathSegment
                                from={from}
                                to={to}
                                y={STREET_Y}
                                width={STREET_WIDTH}
                                color={STREET_COLOR}
                            />
                            <PathSegment
                                from={from}
                                to={to}
                                y={STRIPE_Y}
                                width={STRIPE_WIDTH}
                                color={STRIPE_COLOR}
                            />
                        </group>
                    );
                })
            )}
        </>
    );
}

export default Streets;
