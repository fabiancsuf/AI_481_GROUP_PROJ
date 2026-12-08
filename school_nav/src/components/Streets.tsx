import { LineStrip } from "./Walkways";
import { tracedStreets } from "../data/tracedStreets";

// Streets render wider, darker, and lower than the pale pedestrian
// pavement (see Walkways.tsx), with a painted centerline, so the two
// are never mistaken for each other.
const STREET_Y = 0.2;
const STREET_WIDTH = 14;
const STREET_COLOR = "#3a3a3a";

const STRIPE_Y = 0.3;
const STRIPE_WIDTH = 0.8;
const STRIPE_COLOR = "#e6c229";

function Streets() {

    return (
        <>
            {tracedStreets.map((line, lineIndex) => (
                <group key={lineIndex}>
                    <LineStrip
                        idPrefix={`street-${lineIndex}`}
                        points={line}
                        y={STREET_Y}
                        width={STREET_WIDTH}
                        color={STREET_COLOR}
                    />
                    <LineStrip
                        idPrefix={`stripe-${lineIndex}`}
                        points={line}
                        y={STRIPE_Y}
                        width={STRIPE_WIDTH}
                        color={STRIPE_COLOR}
                    />
                </group>
            ))}
        </>
    );
}

export default Streets;
