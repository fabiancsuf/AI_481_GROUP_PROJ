export type Building = {
    id: string;
    name: string;
    // Official campus-map abbreviation, shown as a floating label on the
    // building. Omitted for buildings the map doesn't tag with a code.
    abbr?: string;
    description: string;
    position: [number, number];
    // Real-world footprint in feet: [width (x), depth (z)]. Also used as
    // the bounding box for footprintShape/footprintHoles below, and for
    // routing collision checks regardless of shape.
    footprintFeet: [number, number];
    // Real-world height in feet, estimated from reported story counts
    // (~13 ft per story) where available.
    heightFeet: number;
    // Optional top-down outline, traced from the official campus map,
    // for buildings with a clearly non-rectangular footprint. Points are
    // fractions of the footprint's half-width/half-depth (roughly -1..1),
    // so the shape scales with footprintFeet. Omitted buildings render as
    // a plain rectangle.
    footprintShape?: [number, number][];
    // Optional interior cutouts in the same fractional coordinates, for
    // buildings with a gap through the footprint (e.g. twin classroom
    // wings joined by end bridges).
    footprintHoles?: [number, number][][];
    // For an id that's really a loose cluster of several separate small
    // structures (a yard, a modular complex, a dorm cluster), rather
    // than one contiguous footprint: each entry is its own plain box,
    // offset from `position` in feet. When present, this replaces the
    // single footprintShape/footprintHoles rendering entirely.
    subFootprints?: {
        offsetFeet: [number, number];
        sizeFeet: [number, number];
        heightFeet?: number;
    }[];
    // For a building that's genuinely several disjoint, non-rectangular
    // wings (not one contiguous footprint, and not plain boxes like
    // subFootprints): each part is its own extruded polygon given in
    // absolute scene coordinates (unlike footprintShape's fractional
    // ones, since these wings aren't simple fractions of one bounding
    // box). When present, this replaces footprintShape/subFootprints
    // entirely.
    parts?: {
        points: [number, number][];
        heightFeet?: number;
    }[];
};

// Positions are [x, z] scene units, digitized from the official CSUF
// campus map, relative to the Titan Student Union at the origin.
// Footprint/height are rough real-world estimates (building outline size
// on the map, story counts from public sources), since exact
// architectural drawings aren't available. Parking lots, parking
// structures, and open fields/courts are intentionally excluded.
export const buildings: Building[] = [
    {
        id: "tsu",
        name: "Titan Student Union",
        abbr: "TSU",
        description: "Student hub with dining, meeting rooms, and event space.",
        position: [0, 0],
        footprintFeet: [300, 250],
        heightFeet: 40,
        // Stepped addition at the southeast corner (the 2016 expansion).
        footprintShape: [
            [-1, -1], [1, -1], [1, 0.3], [0.4, 0.3], [0.4, 1], [-1, 1],
        ],
    },
    {
        id: "portola-pavilion",
        name: "Portola Pavilion",
        description: "Event and meeting space next to the Titan Student Union.",
        position: [-17, -6],
        footprintFeet: [173, 189],
        heightFeet: 25,
    },
    {
        id: "tsu-games-center",
        name: "TSU Games Center",
        description: "Bowling, billiards, and arcade games (formerly Titan Bowl), next to the Titan Student Union.",
        // Approximate: traced from a satellite/aerial screenshot, not
        // surveyed data -- no OSM footprint exists for this building.
        position: [95, 10],
        footprintFeet: [150, 130],
        heightFeet: 22,
    },
    {
        id: "becker-amphitheater",
        name: "Becker Amphitheater",
        description: "Outdoor amphitheater and event space in the TSU plaza.",
        // Approximate: traced from a satellite/aerial screenshot, not
        // surveyed data -- OSM only has a point location for this one,
        // not a footprint. Modeled as a short round platform/curb.
        position: [170, 55],
        footprintFeet: [90, 90],
        heightFeet: 3,
        footprintShape: [
            [1, 0], [0.924, 0.383], [0.707, 0.707], [0.383, 0.924],
            [0, 1], [-0.383, 0.924], [-0.707, 0.707], [-0.924, 0.383],
            [-1, 0], [-0.924, -0.383], [-0.707, -0.707], [-0.383, -0.924],
            [0, -1], [0.383, -0.924], [0.707, -0.707], [0.924, -0.383],
        ],
    },
    {
        id: "library",
        name: "Pollak Library",
        abbr: "PL",
        description: "The university's main library, and the tallest building on campus.",
        // Footprint traced from OpenStreetMap (includes the "Library
        // North" 1996 addition and connecting wings).
        position: [406, 29],
        footprintFeet: [252, 400],
        heightFeet: 130,
        footprintShape: [
            [-0.841, -0.38], [-0.74, -0.446], [-0.71, -0.534], [-0.743, -0.62], [-0.844, -0.678],
            [-0.85, -0.758], [-0.829, -0.939], [-0.628, -0.973], [-0.326, -1], [-0.071, -0.994],
            [0.178, -0.962], [0.459, -0.91], [0.694, -0.902], [0.905, -0.921], [0.875, -0.379],
            [0.76, -0.352], [0.732, -0.299], [0.776, -0.245], [0.888, -0.219], [0.873, -0.082],
            [0.859, 0.319], [1, 0.323], [0.97, 1], [-1, 0.985], [-0.973, 0.308], [-0.862, 0.31],
        ],
    },
    {
        id: "mccarthy",
        name: "McCarthy Hall",
        abbr: "MH",
        description: "Home to the College of Humanities and Social Sciences departments.",
        position: [385, 225],
        footprintFeet: [250, 150],
        heightFeet: 78,
    },
    {
        id: "humanities",
        name: "Humanities/Social Sciences",
        abbr: "H",
        description: "Classrooms and faculty offices for humanities and social science programs.",
        position: [551, 140],
        footprintFeet: [160, 120],
        heightFeet: 56,
    },
    {
        id: "engineering",
        name: "Engineering",
        abbr: "E",
        description: "Home to the College of Engineering and Computer Science.",
        // Footprint traced from OpenStreetMap: the 5-story "Engineering"
        // main building plus its four wings around a central courtyard,
        // traced as separate structures, not one contiguous footprint.
        position: [714, -50],
        footprintFeet: [345, 293],
        heightFeet: 40,
        parts: [
            { points: [[668.5, -70.9], [667, -30.1], [696.5, -29.5], [697.9, -70.4]], heightFeet: 65 },
            { points: [[658.3, -98.4], [658.1, -79.5], [708.7, -79.2], [708.9, -98.1]] },
            { points: [[720.4, -97.8], [720.2, -78.5], [770.8, -78.3], [771.1, -97.6]] },
            { points: [[719.2, -20.4], [718.9, -1.3], [769.2, -0.9], [769.6, -20]] },
            { points: [[706.6, -20.6], [705.9, -1.3], [656.2, -2.2], [656.9, -21.5]] },
        ],
    },
    {
        id: "cs",
        name: "Computer Science",
        abbr: "CS",
        description: "Computer science classrooms and labs.",
        position: [754, -50],
        footprintFeet: [108, 143],
        heightFeet: 80,
    },
    {
        id: "ec",
        name: "Education-Classroom",
        abbr: "EC",
        description: "General-purpose classrooms and the College of Education.",
        // Footprint traced from OpenStreetMap; height from its 6-level tag.
        position: [546, 44],
        footprintFeet: [236, 172],
        heightFeet: 78,
        footprintShape: [
            [-1, 0.982], [0.316, 1], [0.318, 0.904], [0.985, 0.913], [1, -0.079],
            [0.012, -0.092], [0.025, -0.988], [-0.851, -1], [-0.867, 0.009], [-0.985, 0.008],
        ],
    },
    {
        id: "khs",
        name: "Kinesiology & Health Sciences",
        abbr: "KHS",
        description: "Home to Kinesiology and Health Science programs.",
        position: [307, -97],
        footprintFeet: [150, 120],
        heightFeet: 42,
        // Chamfered top-left corner, per the campus map.
        footprintShape: [
            [-0.3, -1], [1, -1], [1, 1], [-1, 1], [-1, -0.3],
        ],
    },
    {
        id: "titan-gym",
        name: "Titan Gymnasium",
        abbr: "TG",
        description: "Main gymnasium and home of CSUF athletics.",
        position: [333, -137],
        footprintFeet: [180, 150],
        heightFeet: 45,
        // Stepped corner where it meets KHS, per the map.
        footprintShape: [
            [-1, -0.3], [-0.3, -0.3], [-0.3, -1], [1, -1], [1, 1], [-1, 1],
        ],
    },
    {
        id: "src",
        name: "Student Recreation Center",
        abbr: "SRC",
        description: "Fitness and recreation facility for students.",
        // Footprint traced from OpenStreetMap.
        position: [111, -137],
        footprintFeet: [298, 301],
        heightFeet: 35,
        footprintShape: [
            [0.978, 0.148], [1, -0.895], [0.064, -0.909], [-0.025, -0.91], [-0.025, -0.986],
            [-0.968, -1], [-1, 1], [-0.851, 1], [-0.845, 0.733], [-0.063, 0.743],
            [-0.053, 0.521], [0.965, 0.528], [0.971, 0.36],
        ],
    },
    {
        id: "shipping-receiving",
        name: "Shipping & Receiving",
        description: "Campus shipping and receiving dock.",
        position: [11, -222],
        footprintFeet: [132, 71],
        heightFeet: 18,
    },
    {
        id: "up",
        name: "University Police",
        abbr: "UP",
        description: "Campus police department.",
        position: [-85, -163],
        footprintFeet: [70, 50],
        heightFeet: 20,
    },
    {
        id: "gah",
        name: "Goheller Alumni House",
        abbr: "GAH",
        description: "Home of the CSUF Alumni Association.",
        position: [-99, -75],
        footprintFeet: [70, 60],
        heightFeet: 28,
        // One chamfered corner, consistent with its historic-house look.
        footprintShape: [
            [-1, -0.5], [-0.3, -1], [1, -1], [1, 1], [-1, 1],
        ],
    },
    {
        id: "cy",
        name: "Corporation Yard",
        abbr: "CY",
        description: "Campus facilities and grounds maintenance yard.",
        position: [-71, -260],
        footprintFeet: [120, 90],
        heightFeet: 20,
        // A yard of several small separate maintenance buildings, not
        // one contiguous structure, per the map.
        subFootprints: [
            { offsetFeet: [-35, -20], sizeFeet: [40, 30] },
            { offsetFeet: [10, -25], sizeFeet: [35, 25] },
            { offsetFeet: [40, 10], sizeFeet: [30, 40] },
            { offsetFeet: [-20, 25], sizeFeet: [45, 20] },
        ],
    },
    {
        id: "cc",
        name: "Children's Center",
        abbr: "CC",
        description: "Campus child care and early education center.",
        position: [3, -435],
        footprintFeet: [70, 50],
        heightFeet: 20,
        footprintShape: [
            [-1, -1], [1, -1], [1, 0.3], [0.4, 0.3], [0.4, 1], [-1, 1],
        ],
    },
    {
        id: "ehs",
        name: "Environmental Health and Safety",
        description: "Campus environmental health and safety office.",
        position: [-89, -371],
        footprintFeet: [64, 43],
        heightFeet: 18,
    },
    {
        id: "p",
        name: "Parking & Transportation Office",
        abbr: "P",
        description: "Campus parking permits and transportation services.",
        position: [-96, -350],
        footprintFeet: [50, 40],
        heightFeet: 18,
    },
    {
        id: "asc",
        name: "Auxiliary Services Center",
        abbr: "ASC",
        description: "Administrative offices for campus auxiliary services.",
        position: [-249, 47],
        footprintFeet: [170, 83],
        heightFeet: 30,
    },
    {
        id: "th",
        name: "Titan Hall",
        abbr: "TH",
        description: "Classrooms and offices.",
        position: [-181, 90],
        footprintFeet: [110, 90],
        heightFeet: 30,
    },
    {
        id: "va",
        name: "Visual Arts Center",
        abbr: "VA",
        description: "Studios and galleries for the visual arts programs.",
        position: [-47, 100],
        footprintFeet: [160, 120],
        heightFeet: 35,
        // The Visual Arts Complex is really a row of several separate
        // buildings (its own sculpture-map lists A, B, C, D, etc.), not
        // one contiguous footprint.
        subFootprints: [
            { offsetFeet: [-55, -20], sizeFeet: [50, 60] },
            { offsetFeet: [0, 10], sizeFeet: [60, 50] },
            { offsetFeet: [55, -10], sizeFeet: [45, 70] },
        ],
    },
    {
        id: "cpac",
        name: "Clayes Performing Arts Center",
        abbr: "CPAC",
        description: "Theaters and performance spaces for music, dance, and theatre.",
        // Footprint traced from OpenStreetMap: the Meng Concert Hall,
        // Hallberg Theatre, and Young Theatre wings in a connected row.
        position: [234, 130],
        footprintFeet: [685, 310],
        heightFeet: 65,
        footprintShape: [
            [-0.736, -1], [-0.733, -0.827], [-0.778, -0.406], [-0.961, 0.085], [-0.997, 0.228],
            [-1, 0.292], [-0.998, 0.381], [-0.986, 0.48], [-0.922, 0.48], [-0.922, 0.84],
            [-0.606, 0.84], [-0.604, 0.867], [-0.482, 0.87], [-0.482, 0.907], [-0.316, 0.91],
            [-0.269, 0.916], [-0.268, 0.888], [-0.203, 0.89], [-0.202, 0.791], [-0.016, 0.8],
            [-0.016, 0.947], [0.153, 0.952], [0.155, 0.994], [0.277, 0.996], [0.312, 0.996],
            [0.416, 1], [0.453, 0.996], [0.459, 0.868], [0.615, 0.867], [0.628, 0.865],
            [0.74, 0.868], [0.747, 0.192], [0.99, 0.201], [1, -0.74], [0.754, -0.746],
            [0.754, -0.805], [-0.018, -0.824], [-0.02, -0.701], [-0.075, -0.702], [-0.074, -0.732],
            [-0.399, -0.741], [-0.402, -0.828], [-0.432, -0.829], [-0.435, -0.995],
        ],
    },
    {
        id: "b",
        name: "Bookstore / Titan Shop",
        abbr: "TB",
        description: "Campus bookstore and spirit shop.",
        position: [218, -10],
        footprintFeet: [130, 100],
        heightFeet: 25,
        footprintShape: [
            [-1, -1], [1, -1], [1, 1], [0.3, 1], [0.3, 0.5], [-1, 0.5],
        ],
    },
    {
        id: "gc",
        name: "Greenhouse Complex",
        abbr: "BGC",
        description: "Plant science greenhouses.",
        position: [190, 230],
        footprintFeet: [60, 40],
        heightFeet: 15,
    },
    {
        id: "dbh",
        name: "Dan Black Hall",
        abbr: "DBH",
        description: "Classrooms and faculty offices.",
        position: [314, 285],
        footprintFeet: [140, 110],
        heightFeet: 42,
        footprintShape: [
            [-1, -1], [1, -1], [1, 0.4], [0.4, 0.4], [0.4, 1], [-1, 1],
        ],
    },
    {
        id: "gh",
        name: "Gordon Hall",
        abbr: "GH",
        description: "Classrooms and faculty offices.",
        position: [545, 225],
        footprintFeet: [140, 100],
        heightFeet: 42,
        // Bent footprint with a notch cut from one side, per the map.
        footprintShape: [
            [-1, -1], [1, -1], [1, 1], [0.2, 1], [0.2, 0.2], [-1, 0.2],
        ],
    },
    {
        id: "lh",
        name: "Langsdorf Hall",
        abbr: "LH",
        description: "Campus administration building.",
        position: [487, 293],
        footprintFeet: [160, 120],
        heightFeet: 70,
        // Cut on the plaza-facing side, where the fountain plaza meets it.
        footprintShape: [
            [-1, -1], [1, -1], [1, 1], [0.2, 1], [0.2, 0.3], [-1, 0.3],
        ],
    },
    {
        id: "ad",
        name: "Admissions Office",
        abbr: "AD",
        description: "Undergraduate admissions office.",
        position: [544, 303],
        footprintFeet: [60, 40],
        heightFeet: 20,
    },
    {
        id: "uh",
        name: "University Hall",
        abbr: "UH",
        description: "Classrooms and administrative offices, near Carl's Jr.",
        position: [580, 260],
        footprintFeet: [100, 80],
        heightFeet: 35,
    },
    {
        id: "sgmh",
        name: "Steven G. Mihaylo Hall",
        abbr: "SGMH",
        description: "Home to the College of Business and Economics.",
        // Footprint traced from OpenStreetMap: three separate wings
        // around the building's angled central atrium, not one
        // contiguous footprint.
        position: [638, 312],
        footprintFeet: [420, 228],
        heightFeet: 75,
        parts: [
            {
                points: [
                    [628.8, 326.3], [628.9, 340.7], [641.1, 339.6], [650.7, 337.2], [658.3, 333.3],
                    [666.4, 327.3], [670.7, 322.9], [653.7, 316.9], [678.7, 278.2], [707.5, 287.1],
                    [680.8, 327.4], [683.2, 328.4], [675.5, 336.3], [672.3, 339], [667.4, 342],
                    [659.5, 345.6], [648.2, 348.7], [643.4, 350], [629.2, 350.2], [629.2, 348.5],
                    [567.6, 347.7], [567.6, 325.5],
                ],
            },
            {
                points: [
                    [588, 294.5], [618.7, 310], [614.5, 315.1], [614.6, 319.4],
                    [576.4, 319], [578.5, 309.1], [583, 300],
                ],
            },
            {
                points: [
                    [605.4, 283.5], [624.4, 305.9], [630.2, 303.9], [638.7, 303.8], [648.1, 304.7],
                    [665.5, 278.6], [654.8, 276], [643.7, 274.4], [633.5, 274.1], [633.4, 276.7],
                    [623.6, 278], [613.3, 280.6],
                ],
            },
        ],
    },
    {
        id: "mc",
        name: "Modular Complex",
        abbr: "MC",
        description: "Modular classroom and office buildings.",
        position: [367, 333],
        footprintFeet: [90, 60],
        heightFeet: 15,
        // Separate modular/trailer units side by side, not one building.
        subFootprints: [
            { offsetFeet: [-20, 0], sizeFeet: [35, 40] },
            { offsetFeet: [20, 0], sizeFeet: [35, 40] },
        ],
    },
    {
        id: "shcc",
        name: "Student Health & Counseling Center",
        abbr: "SHCC",
        description: "Campus health and counseling services.",
        position: [552, -127],
        footprintFeet: [120, 90],
        heightFeet: 30,
        footprintShape: [
            [-1, -1], [1, -1], [1, 1], [-0.3, 1], [-0.3, 0.4], [-1, 0.4],
        ],
    },
    {
        id: "rgc",
        name: "Ruby Gerontology Center",
        abbr: "RGC",
        description: "Center for gerontology research and programs.",
        position: [640, -135],
        footprintFeet: [90, 70],
        heightFeet: 25,
        footprintShape: [
            [-1, -1], [1, -1], [1, 0.3], [0.3, 0.3], [0.3, 1], [-1, 1],
        ],
    },
    {
        id: "gas",
        name: "Gastronome",
        abbr: "GAS",
        description: "Campus dining hall.",
        position: [803, -147],
        footprintFeet: [150, 100],
        heightFeet: 25,
        // Zigzag/stepped dining-hall footprint, per the map.
        footprintShape: [
            [-1, -1], [-0.3, -1], [-0.3, -0.3], [0.3, -0.3],
            [0.3, -1], [1, -1], [1, 1], [-1, 1],
        ],
    },
    {
        id: "sycamore-valencia-hall",
        name: "Sycamore/Valencia Hall",
        description: "On-campus student housing.",
        position: [863, -446],
        footprintFeet: [364, 86],
        heightFeet: 40,
    },
    {
        id: "cypress-hall",
        name: "Cypress Hall",
        description: "On-campus student housing.",
        position: [810, -413],
        footprintFeet: [221, 83],
        heightFeet: 40,
    },
    {
        id: "willow-hall",
        name: "Willow Hall",
        description: "On-campus student housing.",
        position: [796, -377],
        footprintFeet: [200, 60],
        heightFeet: 40,
    },
    {
        id: "manzanita-hall",
        name: "Manzanita Hall",
        description: "On-campus student housing.",
        position: [768, -338],
        footprintFeet: [86, 137],
        heightFeet: 40,
    },
    {
        id: "oak-hall",
        name: "Oak Hall",
        description: "On-campus student housing.",
        position: [834, -337],
        footprintFeet: [86, 137],
        heightFeet: 40,
    },
    {
        id: "acacia-hall",
        name: "Acacia Hall",
        description: "On-campus student housing.",
        position: [784, -287],
        footprintFeet: [86, 137],
        heightFeet: 40,
    },
    {
        id: "birch-hall",
        name: "Birch Hall",
        description: "On-campus student housing.",
        position: [826, -285],
        footprintFeet: [86, 137],
        heightFeet: 40,
    },
    {
        id: "juniper-hall",
        name: "Juniper Hall",
        description: "On-campus student housing.",
        position: [802, -234],
        footprintFeet: [266, 71],
        heightFeet: 40,
    },
    {
        id: "laurel-hall",
        name: "Laurel Hall",
        description: "On-campus student housing.",
        position: [878, -79],
        footprintFeet: [412, 185],
        heightFeet: 50,
    },
    {
        id: "tsc",
        name: "Titan Sports Complex",
        abbr: "TSC",
        description: "Athletics support facility within the arboretum grounds.",
        position: [371, -430],
        footprintFeet: [60, 50],
        heightFeet: 20,
    },
    {
        id: "heritage-house",
        name: "Heritage House",
        description: "Historic house preserved within the Fullerton Arboretum.",
        position: [612, -575],
        footprintFeet: [40, 30],
        heightFeet: 20,
    },
    {
        id: "t",
        name: "Titan House",
        abbr: "T",
        description: "Small campus facility near the residence halls.",
        position: [569, -225],
        footprintFeet: [50, 40],
        heightFeet: 20,
    },
    {
        id: "ms",
        name: "Military Science",
        abbr: "MS",
        description: "Military Science department offices.",
        position: [577, -245],
        footprintFeet: [50, 40],
        heightFeet: 20,
    },
    {
        id: "marriott",
        name: "Fullerton Marriott",
        description: "Hotel on the edge of campus.",
        position: [810, 303],
        footprintFeet: [160, 120],
        heightFeet: 65,
        footprintShape: [
            [-1, -1], [1, -1], [1, 1], [0.2, 1], [0.2, 0.4], [-1, 0.4],
        ],
    },
    {
        id: "college-park",
        name: "College Park",
        abbr: "CP",
        description: "University-affiliated housing south of the main campus.",
        position: [619, 477],
        footprintFeet: [200, 150],
        heightFeet: 35,
        // Rounded tower footprint, per its depiction on campus renderings.
        footprintShape: [
            [-0.7, -1], [0.7, -1], [1, -0.7], [1, 0.7],
            [0.7, 1], [-0.7, 1], [-1, 0.7], [-1, -0.7],
        ],
    },
    {
        id: "cj",
        name: "Carl's Jr.",
        abbr: "CJ",
        description: "Fast food on campus.",
        position: [609, 230],
        footprintFeet: [30, 30],
        heightFeet: 15,
    },
];
