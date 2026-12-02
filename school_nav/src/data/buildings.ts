export type Building = {
    id: string;
    name: string;
    description: string;
    position: [number, number];
    // Real-world footprint in feet: [width (x), depth (z)].
    footprintFeet: [number, number];
    // Real-world height in feet, estimated from reported story counts
    // (~13 ft per story) where available.
    heightFeet: number;
};

// Positions are [x, z] scene units, estimated from a map of the CSUF campus
// relative to the Titan Student Union at the origin. Footprint/height are
// rough real-world estimates from public sources (news coverage, campus
// planning docs), since exact architectural drawings aren't available.
export const buildings: Building[] = [
    {
        id: "tsu",
        name: "Titan Student Union",
        description: "Student hub with dining, meeting rooms, and event space.",
        position: [0, 100],
        footprintFeet: [300, 250],
        heightFeet: 40, // mostly low-rise, 3-story atrium addition
    },
    {
        id: "library",
        name: "Pollak Library",
        description: "The university's main library, and the tallest building on campus.",
        position: [0, -50],
        footprintFeet: [180, 160],
        heightFeet: 130, // ~10 stories
    },
    {
        id: "mccarthy",
        name: "McCarthy Hall",
        description: "Home to the College of Humanities and Social Sciences.",
        position: [-150, 25],
        footprintFeet: [250, 150],
        heightFeet: 78, // 6 stories
    },
    {
        id: "humanities",
        name: "Humanities Building",
        description: "Classrooms and faculty offices for humanities programs.",
        position: [-200, 75],
        footprintFeet: [150, 120],
        heightFeet: 40, // estimated 3 stories
    },
    {
        id: "engineering",
        name: "Engineering Building",
        description: "Home to the College of Engineering and Computer Science.",
        position: [175, 150],
        footprintFeet: [120, 100],
        heightFeet: 80, // estimated 6 stories
    },
    {
        id: "titan-gym",
        name: "Titan Gym",
        description: "Main gymnasium and home of CSUF athletics.",
        position: [100, -200],
        footprintFeet: [200, 150],
        heightFeet: 70, // open arena volume, not divided into stories
    },
];
