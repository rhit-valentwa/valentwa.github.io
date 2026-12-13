// cape_point.js — the harbour town, placed at (50, 1400) on the world plane.
//
// The road south out of Fondasia runs straight into its north gate, so the two
// are continuous ground now rather than two pages joined by a door. Its east
// and south edges are open sea: the only way further is the boat at the dock.

RPG.module(function ($p, $G) { with ($p) { with ($G) {

add_region({

    name: "Cape Point",
    bounds: [-620, -220, 1420, 1360],

    // Buildings only. The sea bounds the town now, so the old blockers that
    // faked a coastline are gone.
    solids: [
        [ 414,  160,  187,  125],  // the Salt & Sail
        [ 594,  540,  162,  110],  // harbourmaster's office
        [ 164,  560,  162,  120],  // smithy
        [ 374,  700,  172,  130],  // chapel
        [ 420,  390,   52,   50],  // the well
        [-520,  430,  120,  190],  // the lighthouse on its rock
        [-330,  660,  190,  120],  // warehouse, north
        [-330,  810,  190,  120],  // warehouse, south
        [-120,  250,  136,  104],  // fisher cottages
        [-120,  400,  136,  104],
        [-520,  180,  136,  104]
    ],

    talkers: [
        { x: 695, y: 460, w: 35, h: 80, who: "Harbourmaster" },
        { x: 655, y: 290, w: 35, h: 80, who: "Fisherwoman" },
        { x: -430, y: 600, w: 40, h: 84, who: "Lighthouse Keeper" }
    ],

    foes: [
        { x: 690, y: 170, w: 55, h: 90, name: "Marlo",      night: true },
        { x: 250, y: 760, w: 55, h: 90, name: "Brine Thug", night: true },
        { x: -560, y: 880, w: 55, h: 90, name: "Dock Rat" }
    ],

    // Land only; the sea is drawn once, for the whole world, by merge.js.
    // The headland runs north far enough to carry the road in from Fondasia.
    ground: function (ox, oy) {
        fill(70, 104, 56);
        rect(ox - 600, oy - 200, 1380, 1300);    // the whole cape
        fill(104, 150, 74);
        rect(ox + 100, oy + 100,  680,  800);    // the turf the town sits on
        fill(88, 126, 64);
        rect(ox - 580, oy + 200,  660,  760);    // the western common
        Sand(ox + 700, oy + 100,   80,  800);    // shoreline, east
        Sand(ox + 100, oy + 980,  680,  120);    // the south beach
        Sand(ox - 600, oy + 980,  700,  120);
        Sand(ox - 600, oy + 420,   70,  560);    // shoreline, west
        Road(ox + 200, oy - 200,  110,  600);    // the road in from the north
        Road(ox + 310, oy + 340,  400,   70);    // the road out to the dock
        Road(ox - 480, oy + 520,  700,   64);    // the lane to the lighthouse
    },

    props: [

        // ---- buildings ----
        { f: "Hut", x: 420, y: 160, a: [175, 125, 150,  66,  58] },  // tavern
        { f: "Hut", x: 600, y: 540, a: [150, 110,  72, 104, 150] },  // office
        { f: "Hut", x: 170, y: 560, a: [150, 120,  94,  90,  88] },  // smithy
        { f: "Hut", x: 380, y: 700, a: [160, 130, 188, 170, 120] },  // chapel
        { f: "Sign", x: 352, y: 150, a: ["The Salt & Sail"] },
        { f: "Sign", x: 556, y: 530, a: ["Harbourmaster"] },
        { f: "Sign", x: 128, y: 550, a: ["Smithy"] },

        // ---- town square ----
        { f: "Well",   x: 420, y: 400 },
        { f: "Market", x: 300, y: 440, a: [190,  70,  60] },
        { f: "Market", x: 300, y: 530, a: [ 70, 110, 180] },
        { f: "Market", x: 520, y: 440, a: [200, 160,  60] },

        // ---- harbour ----
        { f: "Dock",   x: 700, y: 330, a: [230, 120], z: "back" },
        { f: "Ferry",  x: 880, y: 600 },
        { f: "Boat",   x: 790, y: 680 },
        { f: "Boat",   x: 820, y: 150 },
        { f: "Crate",  x: 690, y: 170 },
        { f: "Crate",  x: 724, y: 170 },
        { f: "Crate",  x: 707, y: 136 },
        { f: "Barrel", x: 692, y: 480 },
        { f: "Barrel", x: 720, y: 482 },
        { f: "Net",    x: 640, y: 760 },
        { f: "Net",    x: 710, y: 760 },

        // ---- dressing ----
        { f: "Fence", x: 120, y: 820, a: [160] },
        { f: "Fence", x: 330, y: 820, a: [140] },
        { f: "Lamp",  x: 318, y: 180 },
        { f: "Lamp",  x: 318, y: 300 },
        { f: "Lamp",  x: 676, y: 300 },
        { f: "Lamp",  x: 676, y: 420 },
        { f: "Lamp",  x: 400, y: 620 },
        { f: "StonesAt", x: 150, y: 300 },
        { f: "StonesAt", x: 600, y: 760 },
        { f: "TreeAt",   x: 120, y: 130 },
        { f: "TreeAt",   x: 560, y: 690 },
        { f: "GrassAt",  x: 180, y: 430 },
        { f: "GrassAt",  x: 560, y: 470 },
        { f: "GrassAt",  x: 240, y: 700 },

        // ---- people ----
        { f: "Villager", x: 700, y: 470, a: [ 60, 110, 150] },  // harbourmaster
        { f: "Villager", x: 660, y: 300, a: [170, 120,  70] },  // fisherwoman
        { f: "SoldierAt", x: 170, y: 120 },
        { f: "SoldierAt", x: 320, y: 120 },

        // after dark, two people you would rather not meet
        { f: "Villager", x: 690, y: 170, a: [52, 44, 58], when: "night", foe: "Marlo" },
        { f: "Villager", x: 250, y: 760, a: [44, 52, 48], when: "night", foe: "Brine Thug" },

        // ---- the lighthouse on the western rock ----
        { f: "Lighthouse", x: -545, y: 404 },
        { f: "Boulder", x: -600, y: 600 },
        { f: "Boulder", x: -430, y: 630 },
        { f: "Villager", x: -430, y: 600, a: [200, 190, 160] },
        { f: "Sign", x: -360, y: 560, a: ["The Light"] },

        // ---- the west wharf ----
        { f: "Dock", x: -690, y: 550, a: [190, 90], z: "back" },
        { f: "CrabPot", x: -560, y: 520 },
        { f: "CrabPot", x: -524, y: 524 },
        { f: "CrabPot", x: -542, y: 646 },
        { f: "Anchor", x: -610, y: 660 },
        { f: "RopeCoil", x: -580, y: 672 },
        { f: "RopeCoil", x: -548, y: 680 },
        { f: "Net", x: -480, y: 700 },
        { f: "Net", x: -410, y: 700 },
        { f: "Barrel", x: -500, y: 480 },
        { f: "Barrel", x: -472, y: 484 },
        { f: "Villager", x: -560, y: 880, a: [52, 50, 44], foe: "Dock Rat" },

        // ---- warehouses and cottages ----
        { f: "Warehouse", x: -330, y: 660, a: [190, 120] },
        { f: "Warehouse", x: -330, y: 810, a: [190, 120] },
        { f: "Crate", x: -140, y: 700 },
        { f: "Crate", x: -106, y: 700 },
        { f: "Crate", x: -123, y: 666 },
        { f: "Barrel", x: -150, y: 840 },
        { f: "Hut", x: -120, y: 250, a: [136, 104, 140, 92, 70] },
        { f: "Hut", x: -120, y: 400, a: [136, 104,  86, 118, 140] },
        { f: "Hut", x: -520, y: 180, a: [136, 104, 160, 110, 70] },
        { f: "Lamp", x: -200, y: 540 },
        { f: "Lamp", x: -20, y: 540 },
        { f: "Fence", x: -80, y: 190, a: [180] },
        { f: "Fence", x: -80, y: 350, a: [180] },

        // ---- the south beach ----
        { f: "Wreck", x: 180, y: 1000 },
        { f: "Reeds", x: 60, y: 960 },
        { f: "Reeds", x: 420, y: 970 },
        { f: "Reeds", x: -300, y: 960 },
        { f: "Reeds", x: -140, y: 972 },
        { f: "CrabPot", x: 330, y: 1010 },
        { f: "Anchor", x: 520, y: 1000 },
        { f: "Boulder", x: 620, y: 1010 },
        { f: "Boulder", x: -420, y: 1000 },
        { f: "Flowers", x: -250, y: 330 },
        { f: "Flowers", x: 60, y: 260 },
        { f: "Bush", x: -260, y: 470 },
        { f: "Bush", x: 30, y: 700 },
        { f: "Bush", x: -420, y: 300 },
        { f: "Pine", x: -480, y: 740 },
        { f: "Pine", x: -250, y: 880 },
        { f: "Pine", x: 40, y: 840 }
    ]
});

}}});
