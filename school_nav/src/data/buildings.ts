export type Building = {
    id: string;
    name: string;
    description: string;
    position: [number, number];
};

// Positions are [x, z] scene units, estimated from a map of the CSUF campus
// relative to the Titan Student Union at the origin.
export const buildings: Building[] = [
    {
        id: "tsu",
        name: "Titan Student Union",
        description: "Student hub with dining, meeting rooms, and event space.",
        position: [0, 40],
    },
    {
        id: "library",
        name: "Pollak Library",
        description: "The university's main library.",
        position: [0, -20],
    },
    {
        id: "mccarthy",
        name: "McCarthy Hall",
        description: "Home to the College of Humanities and Social Sciences.",
        position: [-60, 10],
    },
    {
        id: "humanities",
        name: "Humanities Building",
        description: "Classrooms and faculty offices for humanities programs.",
        position: [-80, 30],
    },
    {
        id: "engineering",
        name: "Engineering Building",
        description: "Home to the College of Engineering and Computer Science.",
        position: [70, 60],
    },
    {
        id: "titan-gym",
        name: "Titan Gym",
        description: "Main gymnasium and home of CSUF athletics.",
        position: [40, -80],
    },
];
