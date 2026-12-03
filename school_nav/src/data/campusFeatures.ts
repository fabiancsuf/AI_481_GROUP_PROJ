// Parking structures, athletic fields, and courts, traced from
// OpenStreetMap building/leisure footprints (see school_nav/README or
// commit history for the Overpass query). Coordinates are in the same
// scene-unit system as everything else in src/data (see src/lib/scale.ts).
// Data (c) OpenStreetMap contributors, ODbL -- https://www.openstreetmap.org/copyright

export type CampusFeatureCategory = "parking-structure" | "field" | "court";

export type CampusFeature = {
    id: number;
    category: CampusFeatureCategory;
    // Floating label text, or null to render the shape with no label
    // (e.g. a secondary court in an already-labeled cluster).
    label: string | null;
    // Where the label renders -- usually the shape's own centroid, but
    // a clustered group of courts shares one label at the cluster's
    // centroid instead of repeating it over every court.
    labelPosition: [number, number];
    // Outline in scene units, closed (first point repeated at the end).
    points: [number, number][];
};

export const campusFeatures: CampusFeature[] = [
    {
        id: 529341269,
        category: "court",
        label: "Courts",
        labelPosition: [880, -418],
        points: [[880.2, -424.4], [880.1, -410], [914.2, -410], [914.2, -424.4], [880.2, -424.4]],
    },
    {
        id: 1562963929,
        category: "court",
        label: "Tennis Courts",
        labelPosition: [-325, 129],
        points: [[-361.9, 137.3], [-346.9, 137.5], [-347.7, 160.2], [-362.7, 160], [-361.9, 137.3]],
    },
    {
        id: 1562963930,
        category: "court",
        label: null,
        labelPosition: [-325, 129],
        points: [[-342, 137.6], [-327, 137.8], [-327.8, 160.5], [-342.8, 160.3], [-342, 137.6]],
    },
    {
        id: 1562963931,
        category: "court",
        label: null,
        labelPosition: [-325, 129],
        points: [[-322, 137.9], [-307, 138.2], [-307.9, 160.9], [-322.8, 160.6], [-322, 137.9]],
    },
    {
        id: 1562963932,
        category: "court",
        label: null,
        labelPosition: [-325, 129],
        points: [[-302, 138.3], [-287, 138.5], [-287.8, 161.2], [-302.8, 161], [-302, 138.3]],
    },
    {
        id: 1562963933,
        category: "court",
        label: null,
        labelPosition: [-325, 129],
        points: [[-300.7, 103.2], [-285.7, 103.5], [-286.5, 126.2], [-301.5, 125.9], [-300.7, 103.2]],
    },
    {
        id: 1562963934,
        category: "court",
        label: null,
        labelPosition: [-325, 129],
        points: [[-320.7, 102.9], [-305.7, 103.2], [-306.5, 125.9], [-321.5, 125.6], [-320.7, 102.9]],
    },
    {
        id: 1562963935,
        category: "court",
        label: null,
        labelPosition: [-325, 129],
        points: [[-340.7, 102.5], [-325.7, 102.8], [-326.5, 125.5], [-341.5, 125.2], [-340.7, 102.5]],
    },
    {
        id: 1562963936,
        category: "court",
        label: null,
        labelPosition: [-325, 129],
        points: [[-360.6, 102.3], [-345.6, 102.5], [-346.4, 125.2], [-361.4, 125], [-360.6, 102.3]],
    },
    {
        id: 547850387,
        category: "court",
        label: "Tennis Courts",
        labelPosition: [226, -258],
        points: [[183.5, -232.5], [198.2, -232.3], [197.7, -209.7], [183, -209.8], [183.5, -232.5]],
    },
    {
        id: 547850388,
        category: "court",
        label: null,
        labelPosition: [226, -258],
        points: [[207.4, -232.2], [222, -232], [221.5, -209.4], [206.8, -209.5], [207.4, -232.2]],
    },
    {
        id: 547850389,
        category: "court",
        label: null,
        labelPosition: [226, -258],
        points: [[230.8, -232.1], [245.6, -231.9], [244.9, -209.3], [230.3, -209.4], [230.8, -232.1]],
    },
    {
        id: 547850390,
        category: "court",
        label: null,
        labelPosition: [226, -258],
        points: [[254.4, -231.4], [269.1, -231.3], [268.6, -208.6], [253.9, -208.8], [254.4, -231.4]],
    },
    {
        id: 547850391,
        category: "court",
        label: null,
        labelPosition: [226, -258],
        points: [[185.1, -267.3], [199.9, -267.1], [199.3, -244.5], [184.6, -244.7], [185.1, -267.3]],
    },
    {
        id: 547850392,
        category: "court",
        label: null,
        labelPosition: [226, -258],
        points: [[208.5, -267], [223.2, -266.9], [222.7, -244.2], [208, -244.4], [208.5, -267]],
    },
    {
        id: 547850393,
        category: "court",
        label: null,
        labelPosition: [226, -258],
        points: [[232, -266.8], [246.7, -266.6], [246.2, -244], [231.5, -244.1], [232, -266.8]],
    },
    {
        id: 547850394,
        category: "court",
        label: null,
        labelPosition: [226, -258],
        points: [[255.3, -266.5], [270, -266.3], [269.4, -243.7], [254.7, -243.9], [255.3, -266.5]],
    },
    {
        id: 547850395,
        category: "court",
        label: null,
        labelPosition: [226, -258],
        points: [[186, -302.3], [200.7, -302.2], [200.2, -279.5], [185.4, -279.7], [186, -302.3]],
    },
    {
        id: 547850396,
        category: "court",
        label: null,
        labelPosition: [226, -258],
        points: [[209.4, -302.1], [224.1, -301.9], [223.5, -279.3], [208.8, -279.4], [209.4, -302.1]],
    },
    {
        id: 547850397,
        category: "court",
        label: null,
        labelPosition: [226, -258],
        points: [[232.9, -301.8], [247.6, -301.6], [247, -279], [232.3, -279.2], [232.9, -301.8]],
    },
    {
        id: 547850398,
        category: "court",
        label: null,
        labelPosition: [226, -258],
        points: [[256.1, -301.5], [270.8, -301.4], [270.3, -278.7], [255.6, -278.9], [256.1, -301.5]],
    },
    {
        id: 529341268,
        category: "court",
        label: null,
        labelPosition: [880, -418],
        points: [[860.1, -424.9], [860, -407.3], [872.9, -407.2], [873.1, -424.9], [860.1, -424.9]],
    },
    {
        id: 206493241,
        category: "field",
        label: "Athletic Field",
        labelPosition: [474, -302],
        points: [[450.1, -347.4], [489.7, -353.3], [498.4, -328.9], [500.9, -323.4], [517.6, -323.8], [573, -341.7], [579, -340.9], [588.4, -330.3], [584.1, -322.3], [563.1, -322], [548.8, -308], [547.2, -228.1], [554.8, -227.7], [554.5, -197.5], [272.4, -200.4], [272.5, -202.5], [275.1, -307.6], [393.2, -307.2], [396.3, -308.9], [414.5, -314.2], [428.6, -321.3], [442.5, -332.3], [450.1, -347.4]],
    },
    {
        id: 133836359,
        category: "field",
        label: "Goodwin Field",
        labelPosition: [440, -563],
        points: [[352.8, -593.1], [366.5, -559.9], [389.9, -503.1], [394.5, -498.8], [400.2, -496], [407.6, -493.9], [416.7, -493.3], [424.4, -495.2], [485.6, -517.9], [538.6, -537.7], [524.1, -574.9], [518.9, -584], [508.9, -594.1], [498.7, -601.4], [485.6, -609.3], [471.2, -614.5], [455.7, -617.5], [438.7, -618.7], [414.2, -616.7], [392.5, -611], [352.8, -593.1]],
    },
    {
        id: 354654679,
        category: "field",
        label: "Titan Stadium",
        labelPosition: [208, -561],
        points: [[161.1, -563], [159.3, -564.4], [158.1, -565.9], [157.7, -567.6], [158.3, -569.7], [164.6, -576.4], [248.6, -591.9], [257.8, -588.1], [261.2, -585.8], [261.7, -583.4], [259.6, -579.4], [260.2, -577.8], [298.8, -473.6], [203.6, -457.5], [162.1, -561.4], [161.1, -563]],
    },
    {
        id: 577421191,
        category: "field",
        label: "Field",
        labelPosition: [307, -368],
        points: [[253.5, -391.3], [252.5, -333.1], [386.7, -332], [387.8, -390.1], [253.5, -391.3]],
    },
    {
        id: 182781969,
        category: "field",
        label: null,
        labelPosition: [115, -135],
        points: [[159.9, -129.1], [161, -181.5], [114.6, -182.2], [110.2, -182.3], [110.1, -186], [63.4, -186.8], [61.8, -86.4], [69.2, -86.4], [69.5, -99.8], [108.3, -99.3], [108.8, -110.4], [159.2, -110], [159.5, -118.5], [159.9, -129.1]],
    },
    {
        id: 264477148,
        category: "field",
        label: "Field",
        labelPosition: [-358, 275],
        points: [[-384.6, 231.6], [-315.5, 232.4], [-318.2, 339], [-387.3, 338.2], [-384.6, 231.6]],
    },
    {
        id: 261180192,
        category: "field",
        label: "Field",
        labelPosition: [-356, 126],
        points: [[-383.1, 96], [-383.7, 112.6], [-384.9, 148.7], [-385.5, 166], [-285.7, 167.6], [-283.4, 97.6], [-383.1, 96]],
    },
    {
        id: 133836061,
        category: "field",
        label: "Anderson Field",
        labelPosition: [483, -439],
        points: [[425.9, -443.7], [425.1, -446.9], [425.5, -449.7], [428.4, -453.3], [433.3, -455.9], [495.6, -480.7], [511.1, -471.4], [517.6, -464.5], [521.9, -458.9], [526.3, -450.7], [527.2, -441.9], [525.6, -433.3], [522.9, -426.1], [515.4, -417.2], [505.7, -409.5], [494.7, -404.3], [479.7, -399.6], [464.3, -397], [425.9, -443.7]],
    },
    {
        id: 133836182,
        category: "field",
        label: "Field",
        labelPosition: [538, -363],
        points: [[478.5, -385.1], [483.2, -390.5], [563.9, -404.4], [568.5, -395.6], [572.4, -387.4], [574.2, -378.8], [574.1, -371.1], [572.6, -363.2], [571.1, -357.5], [566.7, -350], [560.1, -345.4], [551.7, -341], [542, -337], [531.5, -333.9], [515, -331], [498.4, -328.9], [489.7, -353.3], [478.5, -385.1]],
    },
    {
        id: 206493249,
        category: "field",
        label: "Field",
        labelPosition: [187, -350],
        points: [[174.3, -313.3], [196.5, -313.3], [194.1, -317.5], [193.5, -373.1], [197.5, -373.2], [197.7, -383.6], [183, -383.3], [175.1, -383.4], [174.3, -313.3]],
    },
    {
        id: 986025599,
        category: "field",
        label: "Field",
        labelPosition: [263, -454],
        points: [[289.1, -464.6], [294.6, -450.2], [224.2, -437.1], [218.7, -451.5], [289.1, -464.6]],
    },
    {
        id: 158914424,
        category: "parking-structure",
        label: "Eastside Parking Structure",
        labelPosition: [882, 127],
        points: [[795, 203.4], [808.3, 203.5], [921.5, 204.6], [921.8, 199.5], [926.6, 199.5], [927.5, 177.3], [928.1, 137], [926.9, 137], [926.9, 133.1], [922.4, 133.1], [922.5, 132.2], [924, 126.3], [927.4, 126.3], [927.4, 124.1], [933.2, 123.9], [933.3, 115.1], [934.3, 62.6], [934.7, 40], [929.3, 39.9], [929.6, 34.8], [812.7, 33.6], [798.3, 33.5], [796.6, 119.6], [817.9, 119.8], [817.9, 125.2], [908.1, 126.1], [907.7, 131.8], [801.7, 130.7], [801.6, 135.9], [796.4, 135.8], [795, 203.4]],
    },
    {
        id: 159212990,
        category: "parking-structure",
        label: "Nutwood Parking Structure",
        labelPosition: [-25, 280],
        points: [[-107.7, 239.8], [-107.8, 244], [-109.6, 326.9], [-94.4, 327.1], [89.4, 328.9], [105.6, 329.1], [107.6, 242], [3.7, 240.9], [-107.7, 239.8]],
    },
    {
        id: 182782712,
        category: "parking-structure",
        label: "State College Parking Structure",
        labelPosition: [-5, -155],
        points: [[-46.6, -96.6], [-46.6, -100.7], [-42.7, -100.7], [-41.1, -183.4], [-32.8, -183.2], [-32.8, -185.8], [-32.7, -188.1], [-1.3, -187.8], [24.5, -187.5], [50, -187.2], [53.3, -187.2], [62.9, -187.1], [61.6, -95.3], [-46.6, -96.6]],
    },
    {
        id: 1085115221,
        category: "parking-structure",
        label: "Parking",
        labelPosition: [890, 277],
        points: [[939.3, 250.1], [937.8, 286.7], [934.6, 286.6], [934.8, 281.6], [931.6, 281.6], [931.4, 286.6], [909.4, 286.2], [909.3, 289.1], [909.1, 293.5], [846, 292.3], [846.3, 285], [841.7, 285], [841.4, 292.2], [838.1, 292.1], [839.6, 253.5], [846, 253.7], [846.3, 248.3], [939.3, 250.1]],
    },
    {
        id: 397843969,
        category: "parking-structure",
        label: "Parking",
        labelPosition: [947, -428],
        points: [[927.1, -397.2], [927.8, -459.5], [939.1, -459.4], [956.7, -459.3], [956.6, -454.9], [961.8, -454.9], [961.2, -401.5], [955.6, -401.5], [955.5, -397], [927.1, -397.2]],
    },
    {
        // Synthetic id: OSM maps the quad as dozens of tiny disjoint
        // landuse=grass/leisure=garden slivers rather than one shape, so
        // this is a convex hull over those fragments, not a single
        // OpenStreetMap element.
        id: 900001,
        category: "field",
        label: "Quad",
        labelPosition: [447, 167],
        points: [[269.4, 187.1], [269.7, 181.1], [371, 103.5], [466.5, 78.1], [587.8, 79.2], [587.5, 94], [555.7, 195.9], [496.1, 239.7], [441.9, 257], [419.7, 256.3], [269.4, 187.1]],
    },
    {
        // Synthetic id, same reason as the Quad above: a convex hull over
        // several small OSM grass/garden fragments near EC/SHCC/Engineering.
        id: 900002,
        category: "field",
        label: "ECS Lawn",
        labelPosition: [598, -86],
        points: [[392.7, -74.7], [504.6, -157.9], [609.6, -185.7], [616.6, -185], [624.9, -182.6], [628.3, -180.2], [633.7, -174.8], [636.9, -171], [639.1, -166.7], [664.7, -115.7], [664.8, -110.4], [655.5, 11], [614.4, 48.5], [613.7, 49], [597.1, 55.9], [595.6, 56.1], [480.1, 18.2], [392.7, -74.7]],
    },
];
