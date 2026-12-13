// lost_hope.js — the island, placed at (1600, 1450) on the world plane.
//
// No longer a page you teleport into: it is a real island across the channel,
// and the only way on or off it is the boat tied up at its landing.
// Its shore is wherever the sea rectangles in merge.js stop, which is why it
// declares no edge walls of its own.

RPG.module(function ($p, $G) { with ($p) { with ($G) {

add_region({

    name: "Lost Hope",
    bounds: [80, 80, 1140, 1040],

    solids: [
        [ 250,  170,  200,   34],  // chapel ruin, north wall
        [ 250,  170,   34,  150],  // chapel ruin, west wall
        [ 560,  150,  170,   34],  // outer wall
        [ 626,  320,   42,   22],  // the obelisk's plinth
        [ 640,  560,  120,   96],  // the sealed cave
        [ 870,  260,  110,  104],  // the crypt
        [1020,  700,   82,   60]   // the altar
    ],

    talkers: [
        { x: 250, y: 520, w: 35, h: 80, who: "Hermit" }
    ],

    foes: [
        { x: 400, y: 300, w: 55, h: 90, name: "Grave Shade" },
        { x: 300, y: 620, w: 55, h: 90, name: "Bone Warden" },
        { x: 610, y: 350, w: 60, h: 100, name: "Herald of Saather" },
        { x: 905, y: 380, w: 60, h:  90, name: "Crypt Ghoul" },
        { x: 330, y: 960, w: 60, h:  90, name: "Wreck Wraith" }
    ],

    // The island's footprint lines up exactly with the gap the sea leaves for
    // it: world x 1620..2400, y 1550..2250.
    ground: function (ox, oy) {
        fill(58, 36, 38);
        rect(ox + 100, oy + 100, 1100, 1000);    // the island's dead shelf
        fill(72, 44, 46);
        rect(ox + 140, oy + 130, 1020, 940);
        fill(60, 36, 38);                         // dead patches
        rect(ox + 300, oy + 260, 260, 280);
        rect(ox + 160, oy + 560, 200, 150);
        rect(ox + 560, oy + 440, 180, 200);
        fill(60, 36, 38);
        rect(ox + 820, oy + 620, 300, 380);       // the far dead ground
        fill(96, 62, 58);
        rect(ox + 180, oy + 380, 120, 90);        // the path up from the landing
        rect(ox + 300, oy + 400, 620, 56);        // the road to the crypt
        Sand(ox + 20, oy + 355, 160, 145);        // the landing beach
        Sand(ox + 140, oy + 1020, 1020, 80);      // the south strand
    },

    props: [

        // ---- the landing ----
        { f: "Dock",  x:  20, y: 385, a: [180, 80], z: "back" },
        { f: "Sign",  x: 210, y: 330, a: ["Turn back"] },

        // ---- the ruined chapel ----
        { f: "Ruin",  x: 250, y: 170, a: [200, 34] },
        { f: "Ruin",  x: 250, y: 170, a: [34, 150] },
        { f: "Ruin",  x: 560, y: 150, a: [170, 34] },
        { f: "Bones", x: 300, y: 230 },
        { f: "Bones", x: 390, y: 215 },

        // ---- the graveyard ----
        { f: "Grave", x: 380, y: 300 },
        { f: "Grave", x: 440, y: 330 },
        { f: "Grave", x: 360, y: 400 },
        { f: "Grave", x: 450, y: 450 },
        { f: "Grave", x: 520, y: 360 },
        { f: "Grave", x: 330, y: 500 },
        { f: "Grave", x: 480, y: 530 },
        { f: "Bones", x: 420, y: 480 },
        { f: "Bones", x: 500, y: 300 },

        // ---- the obelisk ----
        { f: "Obelisk", x: 620, y: 220 },
        { f: "Brazier", x: 575, y: 300 },
        { f: "Brazier", x: 700, y: 300 },

        // ---- the cave ----
        { f: "CaveMouth", x: 640, y: 560 },
        { f: "Sign",      x: 600, y: 540, a: ["Sealed"] },
        { f: "Brazier",   x: 610, y: 620 },

        // ---- dead country ----
        { f: "DeadTree", x: 180, y: 170 },
        { f: "DeadTree", x: 540, y: 660 },
        { f: "DeadTree", x: 690, y: 430 },
        { f: "DeadTree", x: 220, y: 680 },
        { f: "DeadTree", x: 430, y: 620 },
        { f: "DeadTree", x: 120, y: 240 },
        { f: "StonesAt", x: 260, y: 420 },
        { f: "StonesAt", x: 520, y: 620 },
        { f: "Brazier",  x: 240, y: 360 },
        { f: "Brazier",  x: 330, y: 250 },

        // ---- people, and whatever the other things are ----
        { f: "Villager", x: 250, y: 520, a: [96, 86, 70] },  // the hermit
        { f: "SkelAt", x: 400, y: 300, foe: "Grave Shade" },
        { f: "SkelAt", x: 300, y: 620, foe: "Bone Warden" },
        { f: "Villager", x: 615, y: 355, a: [86, 40, 120], foe: "Herald of Saather" },

        // ---- the crypt, at the end of the road ----
        { f: "Crypt", x: 870, y: 260 },
        { f: "BoneArch", x: 780, y: 390 },
        { f: "BoneArch", x: 990, y: 390 },
        { f: "Brazier", x: 840, y: 400 },
        { f: "Brazier", x: 960, y: 400 },
        { f: "Gibbet", x: 740, y: 250 },
        { f: "Gibbet", x: 1030, y: 250 },
        { f: "Villager", x: 905, y: 380, a: [72, 96, 78], foe: "Crypt Ghoul" },

        // ---- the altar in the eastern waste ----
        { f: "Altar", x: 1020, y: 700 },
        { f: "RunicCircle", x: 980, y: 790 },
        { f: "Grave", x: 900, y: 640 },
        { f: "Grave", x: 1120, y: 660 },
        { f: "Grave", x: 940, y: 880 },
        { f: "Grave", x: 1090, y: 900 },
        { f: "Bones", x: 1000, y: 620 },
        { f: "Bones", x: 1060, y: 860 },
        { f: "CursedTree", x: 840, y: 740 },
        { f: "CursedTree", x: 1130, y: 780 },
        { f: "Brazier", x: 870, y: 860 },
        { f: "Brazier", x: 1150, y: 580 },

        // ---- the south strand, and what came ashore ----
        { f: "Wreck", x: 270, y: 940 },
        { f: "Villager", x: 330, y: 960, a: [96, 110, 120], foe: "Wreck Wraith" },
        { f: "Bones", x: 420, y: 980 },
        { f: "Bones", x: 540, y: 1000 },
        { f: "Boulder", x: 620, y: 960 },
        { f: "Boulder", x: 180, y: 980 },
        { f: "CursedTree", x: 480, y: 880 },
        { f: "CursedTree", x: 700, y: 900 },
        { f: "Gibbet", x: 600, y: 820 },

        // ---- more dead country ----
        { f: "DeadTree", x: 820, y: 140 },
        { f: "DeadTree", x: 1011, y: 373 },
        { f: "DeadTree", x: 842, y: 606 },
        { f: "DeadTree", x: 1033, y: 839 },
        { f: "DeadTree", x: 864, y: 172 },
        { f: "DeadTree", x: 1055, y: 405 },
        { f: "DeadTree", x: 886, y: 638 },
        { f: "DeadTree", x: 1077, y: 871 },
        { f: "DeadTree", x: 908, y: 204 },
        { f: "DeadTree", x: 1099, y: 437 },
        { f: "Grave", x: 700, y: 180 },
        { f: "Grave", x: 857, y: 391 },
        { f: "Grave", x: 1014, y: 182 },
        { f: "Grave", x: 751, y: 393 },
        { f: "Grave", x: 908, y: 184 },
        { f: "Grave", x: 1065, y: 395 },
        { f: "StonesAt", x: 760, y: 200 },
        { f: "StonesAt", x: 933, y: 397 },
        { f: "StonesAt", x: 1106, y: 594 },
        { f: "StonesAt", x: 879, y: 791 },
        { f: "StonesAt", x: 1052, y: 988 },
        { f: "StonesAt", x: 825, y: 365 }
    ],

    overlay_tint: true
});

}}});
