// world.js — Fondasia, the mainland, as a region of the single world plane.
//
// Still authored in its own local coordinates; merge.js places it at (0, 0).
// What it no longer owns are its edges: the walls around the world and the
// sea belong to merge.js, so there is no stale internal boundary standing
// between Fondasia and the road south to Cape Point.

RPG.module(function ($p, $G) { with ($p) { with ($G) {

add_region({

    name: "Fondasia",
    bounds: [-300, -400, 2700, 1700],

    // interior obstacles only
    solids: [
        [ 843,  206,   36,  850],   // the long stone wall
        [ 962,  283,  200,  217],   // house, north
        [ 925,  528,  200,  217],   // house, middle
        [ 925,  783,  200,  217],   // house, south

        // the river: impassable except where the bridge crosses it
        [1466, -400,  128, 1040],
        [1466,  770,  128, 1030],

        [1706,  250,  104,  160],   // the mill
        [2046,  742,   84,  152],   // the watchtower
        [1174,  880,  148,  104],   // the village, four cottages
        [1174, 1030,  148,  104],
        [1314,  880,  148,  104],
        [1314, 1030,  148,  104],
        [1264,  960,   52,   50]    // the village well
    ],

    foes: [
        { x: 773, y:  970, w: 70, h: 100, name: "John",  night: true },
        { x: 405, y:  506, w: 70, h: 100, name: "Steve", night: true },
        { x: 654, y:  800, w: 70, h: 100, name: "Dave",  night: true },
        { x: 572, y: 1069, w: 70, h: 100, name: "Fred",  night: true },
        // east of the river
        { x: 1840, y:  980, w: 70, h:  60, name: "Grey Wolf" },
        { x: 2060, y: 1090, w: 70, h:  60, name: "Wild Boar" },
        { x: 1650, y:  480, w: 60, h:  90, name: "Bandit" }
    ],

    talkers: [
        { x: 1130, y:  779, w: 55, h: 100, who: "Captain" },
        { x: 1026, y: 1039, w: 55, h: 100, who: "Watchman" },
        { x: 1770, y:  430, w: 40, h:  84, who: "Miller" },
        { x: 1120, y:  980, w: 40, h:  84, who: "Village Elder" }
    ],

    // Flat terrain. Stops at y = 1300, where the channel begins; Cape Point's
    // headland carries the ground on south from there.
    ground: function (ox, oy) {
        fill(0, 255, 60);
        rect(ox - 300, oy - 400, 2700, 1700);
        fill(26, 150, 58);                           // the east is older wood
        rect(ox + 1450, oy - 400, 950, 1700);
        water(ox + 287, oy + 438);

        // The river that splits the country. The only dry crossing is the
        // bridge; the banks either side of it are solid.
        fill(30, 92, 168);
        rect(ox + 1480, oy - 400, 100, 1700);
        fill(58, 132, 212);
        rect(ox + 1490, oy - 400, 22, 1700);
        fill(96, 170, 236, 150);
        var k;
        for (k = -400; k < 1300; k += 70) {
            rect(ox + 1502 + ((k / 70) % 2) * 26, oy + k + ((millis() / 26) % 70), 26, 5);
        }
        fill(150, 142, 104);                         // gravel banks
        rect(ox + 1466, oy - 400, 16, 1700);
        rect(ox + 1578, oy - 400, 16, 1700);

        // Eastwood's southern coast, so the land meets the channel at a
        // shore rather than being cut off square.
        Sand(ox + 830, oy + 1236, 1570, 64);

        fill(122, 104, 74);                          // the lane east
        rect(ox + 1200, oy + 648, 1000, 76);
        fill(135, 135, 135);
        rect(ox + 843, oy + 206, 36, 850);
    },

    props: [

        // ---- undergrowth ----
        { f: "grass", x: 440, y: 279 },
        { f: "grass", x: 440, y: 457 },
        { f: "grass", x: 440, y: 712 },
        { f: "grass", x: 595, y: 734 },
        { f: "grass", x: 258, y: 857 },
        { f: "grass", x: 414, y: 887 },
        { f: "grass", x: 595, y: 734 },
        { f: "grass", x: 725, y: 887 },
        { f: "grass", x: 725, y: 1091 },
        { f: "grass", x: 376, y: 1091 },

        // ---- stones ----
        { f: "Stones", x: 594, y: 473 },
        { f: "Stones", x: 453, y: 344 },
        { f: "Stones", x: 505, y: 153 },
        { f: "Stones", x: 621, y: 200 },
        { f: "Stones", x: 406, y: 715 },
        { f: "Stones", x: 683, y: 672 },
        { f: "Stones", x: 406, y: 967 },

        // ---- torches ----
        { f: "Torch", x: 757, y: 909 },
        { f: "Torch", x: 766, y: 1040 },
        { f: "Torch", x: 885, y: 991 },
        { f: "Torch", x: 800, y: 100 },

        // ---- the watch on the wall ----
        { f: "soldier", x: 683, y: 400 },
        { f: "soldier", x: 683, y: 81 },
        { f: "soldier", x: 940, y: 605 },
        { f: "soldier", x: 836, y: 865 },

        // ---- the dead, after dark ----
        { f: "skel", x: 232, y: 323, when: "night" },
        { f: "skel", x: 479, y: 629, when: "night" },
        { f: "skel", x: 593, y: 794, when: "night" },
        { f: "skel", x: 400, y: 897, when: "night" },

        // ---- the forest ----
        { f: "Tree1", x: -128, y: 0 },
        { f: "Tree1", x: -128, y: 100 },
        { f: "Tree1", x: -128, y: 200 },
        { f: "Tree1", x: -128, y: 300 },
        { f: "Tree1", x: -28, y: 0 },
        { f: "Tree1", x: -28, y: 100 },
        { f: "Tree1", x: -28, y: 200 },
        { f: "Tree1", x: -28, y: 300 },
        { f: "Tree1", x: -128, y: -167 },
        { f: "Tree1", x: -128, y: -67 },
        { f: "Tree1", x: -128, y: 33 },
        { f: "Tree1", x: -128, y: 133 },
        { f: "Tree1", x: -28, y: -167 },
        { f: "Tree1", x: -28, y: -67 },
        { f: "Tree1", x: -28, y: 33 },
        { f: "Tree1", x: -28, y: 133 },
        { f: "Tree1", x: -128, y: 199 },
        { f: "Tree1", x: -128, y: 299 },
        { f: "Tree1", x: -128, y: 399 },
        { f: "Tree1", x: -128, y: 499 },
        { f: "Tree1", x: -28, y: 199 },
        { f: "Tree1", x: -28, y: 299 },
        { f: "Tree1", x: -28, y: 399 },
        { f: "Tree1", x: -28, y: 499 },
        { f: "Tree1", x: -128, y: 540 },
        { f: "Tree1", x: -128, y: 640 },
        { f: "Tree1", x: -128, y: 740 },
        { f: "Tree1", x: -128, y: 840 },
        { f: "Tree1", x: -28, y: 540 },
        { f: "Tree1", x: -28, y: 640 },
        { f: "Tree1", x: -28, y: 740 },
        { f: "Tree1", x: -28, y: 840 },
        { f: "Tree1", x: 57, y: -404 },
        { f: "Tree1", x: 57, y: -304 },
        { f: "Tree1", x: 57, y: -204 },
        { f: "Tree1", x: 57, y: -104 },
        { f: "Tree1", x: 157, y: -404 },
        { f: "Tree1", x: 157, y: -304 },
        { f: "Tree1", x: 157, y: -204 },
        { f: "Tree1", x: 157, y: -104 },
        { f: "Tree1", x: 240, y: -404 },
        { f: "Tree1", x: 240, y: -304 },
        { f: "Tree1", x: 240, y: -204 },
        { f: "Tree1", x: 240, y: -104 },
        { f: "Tree1", x: 340, y: -404 },
        { f: "Tree1", x: 340, y: -304 },
        { f: "Tree1", x: 340, y: -204 },
        { f: "Tree1", x: 340, y: -104 },
        { f: "Tree1", x: 488, y: -404 },
        { f: "Tree1", x: 488, y: -304 },
        { f: "Tree1", x: 488, y: -204 },
        { f: "Tree1", x: 488, y: -104 },
        { f: "Tree1", x: 588, y: -404 },
        { f: "Tree1", x: 588, y: -304 },
        { f: "Tree1", x: 588, y: -204 },
        { f: "Tree1", x: 588, y: -104 },
        { f: "Tree1", x: 722, y: -404 },
        { f: "Tree1", x: 722, y: -304 },
        { f: "Tree1", x: 722, y: -204 },
        { f: "Tree1", x: 722, y: -104 },
        { f: "Tree1", x: 822, y: -404 },
        { f: "Tree1", x: 822, y: -304 },
        { f: "Tree1", x: 822, y: -204 },
        { f: "Tree1", x: 822, y: -104 },
        { f: "Tree1", x: 880, y: -404 },
        { f: "Tree1", x: 880, y: -304 },
        { f: "Tree1", x: 880, y: -204 },
        { f: "Tree1", x: 880, y: -104 },
        { f: "Tree1", x: 980, y: -404 },
        { f: "Tree1", x: 980, y: -304 },
        { f: "Tree1", x: 980, y: -204 },
        { f: "Tree1", x: 980, y: -104 },
        { f: "Tree1", x: 1055, y: -394 },
        { f: "Tree1", x: 1055, y: -294 },
        { f: "Tree1", x: 1055, y: -194 },
        { f: "Tree1", x: 1055, y: -94 },
        { f: "Tree1", x: 1155, y: -394 },
        { f: "Tree1", x: 1155, y: -294 },
        { f: "Tree1", x: 1155, y: -194 },
        { f: "Tree1", x: 1155, y: -94 },
        { f: "Tree1", x: 1055, y: 14 },
        { f: "Tree1", x: 1055, y: 114 },
        { f: "Tree1", x: 1055, y: 214 },
        { f: "Tree1", x: 1055, y: 314 },
        { f: "Tree1", x: 1155, y: 14 },
        { f: "Tree1", x: 1155, y: 114 },
        { f: "Tree1", x: 1155, y: 214 },
        { f: "Tree1", x: 1155, y: 314 },
        { f: "Tree1", x: 1055, y: 298 },
        { f: "Tree1", x: 1055, y: 398 },
        { f: "Tree1", x: 1155, y: 298 },
        { f: "Tree1", x: 1155, y: 398 },
        { f: "Tree1", x: 200, y: 200 },
        { f: "Tree1", x: 430, y: 200 },
        { f: "Tree1", x: 92, y: 347 },
        { f: "Tree1", x: 200, y: 494 },
        { f: "Tree1", x: 455, y: 347 },
        { f: "Tree1", x: 371, y: 494 },
        { f: "Tree1", x: 105, y: 94 },
        { f: "Tree1", x: 601, y: 200 },
        { f: "Tree1", x: 593, y: 347 },
        { f: "Tree1", x: 561, y: 494 },
        { f: "Tree1", x: 455, y: 613 },
        { f: "Tree1", x: 387, y: 745 },
        { f: "Tree1", x: 303, y: 531 },
        { f: "Tree1", x: 476, y: 800 },
        { f: "Tree1", x: 159, y: 751 },

        // ---- houses ----
        { f: "House", x: 862, y: 200 },
        { f: "House", x: 825, y: 700 },
        { f: "House", x: 825, y: 445 },

        // ---- the way south ----
        { f: "Sign", x: 215, y: 1120, a: ["Cape Point"] },
        // ---- the bridge over the river ----
        { f: "Bridge", x: 1456, y: 652, a: [148] },

        // ---- the mill and its fields ----
        { f: "Windmill", x: 1690, y: 234 },
        { f: "Fieldrow", x: 1860, y: 300, a: [300] },
        { f: "Fieldrow", x: 1860, y: 360, a: [300] },
        { f: "Fieldrow", x: 1860, y: 420, a: [260] },
        { f: "Haystack", x: 2010, y: 240 },
        { f: "Haystack", x: 2090, y: 268 },
        { f: "Scarecrow", x: 1930, y: 236 },
        { f: "Cart", x: 1800, y: 452 },
        { f: "Fence", x: 1660, y: 540, a: [220] },
        { f: "Fence", x: 1900, y: 540, a: [220] },
        { f: "Villager", x: 1770, y: 430, a: [180, 150, 90] },
        { f: "Boar", x: 2040, y: 1090, foe: "Wild Boar" },

        // ---- the village east of the water ----
        { f: "Hut", x: 1180, y: 880, a: [136, 104, 150, 86, 62] },
        { f: "Hut", x: 1180, y: 1030, a: [136, 104, 92, 110, 150] },
        { f: "Hut", x: 1320, y: 880, a: [136, 104, 120, 140, 92] },
        { f: "Hut", x: 1320, y: 1030, a: [136, 104, 170, 120, 70] },
        { f: "Well", x: 1264, y: 960 },
        { f: "Market", x: 1190, y: 1170, a: [190, 70, 60] },
        { f: "Market", x: 1350, y: 1170, a: [70, 150, 90] },
        { f: "Statue", x: 1256, y: 780 },
        { f: "Lamp", x: 1256, y: 1130 },
        { f: "Lamp", x: 1420, y: 870 },
        { f: "Cart", x: 1400, y: 1090 },
        { f: "Villager", x: 1120, y: 980, a: [90, 120, 170] },
        { f: "Villager", x: 1210, y: 800, a: [150, 90, 120] },
        { f: "Sign", x: 1104, y: 846, a: ["Eastwood"] },

        // ---- the watchtower on the rise ----
        { f: "Watchtower", x: 2030, y: 726 },
        { f: "Boulder", x: 1960, y: 820 },
        { f: "Boulder", x: 2130, y: 800 },
        { f: "Tent", x: 1930, y: 880 },
        { f: "Campfire", x: 2000, y: 900 },
        { f: "Villager", x: 2090, y: 900, a: [150, 150, 160] },

        // ---- the pine wood ----
        { f: "Pine", x: 1640, y: 620 },
        { f: "Pine", x: 2062, y: 674 },
        { f: "Pine", x: 1944, y: 728 },
        { f: "Pine", x: 2155, y: 1035 },
        { f: "Pine", x: 1826, y: 782 },
        { f: "Pine", x: 2037, y: 1089 },
        { f: "Pine", x: 1708, y: 836 },
        { f: "Pine", x: 1919, y: 1143 },
        { f: "Pine", x: 2130, y: 890 },
        { f: "Pine", x: 1801, y: 637 },
        { f: "Pine", x: 2012, y: 944 },
        { f: "Pine", x: 1683, y: 691 },
        { f: "Pine", x: 2105, y: 745 },
        { f: "Pine", x: 1987, y: 799 },
        { f: "Pine", x: 1658, y: 1106 },
        { f: "Pine", x: 1869, y: 853 },
        { f: "Pine", x: 2080, y: 1160 },
        { f: "Pine", x: 1962, y: 654 },
        { f: "Pine", x: 2173, y: 961 },
        { f: "Pine", x: 1844, y: 708 },
        { f: "Pine", x: 2055, y: 1015 },
        { f: "Wolf", x: 1830, y: 970, foe: "Grey Wolf" },
        { f: "Villager", x: 1650, y: 480, a: [60, 54, 64], foe: "Bandit" },

        // ---- undergrowth, east bank ----
        { f: "Bush", x: 1620, y: 240 },
        { f: "Bush", x: 1793, y: 491 },
        { f: "Bush", x: 1966, y: 742 },
        { f: "Bush", x: 2139, y: 993 },
        { f: "Bush", x: 1752, y: 324 },
        { f: "Bush", x: 1925, y: 575 },
        { f: "Bush", x: 2098, y: 826 },
        { f: "Bush", x: 1711, y: 1077 },
        { f: "Bush", x: 1884, y: 408 },
        { f: "Bush", x: 2057, y: 659 },
        { f: "Bush", x: 1670, y: 910 },
        { f: "Bush", x: 1843, y: 241 },
        { f: "Bush", x: 2016, y: 492 },
        { f: "Bush", x: 1629, y: 743 },
        { f: "Flowers", x: 1300, y: 260 },
        { f: "Flowers", x: 1437, y: 453 },
        { f: "Flowers", x: 1574, y: 646 },
        { f: "Flowers", x: 1711, y: 839 },
        { f: "Flowers", x: 1848, y: 1032 },
        { f: "Flowers", x: 1985, y: 325 },
        { f: "Flowers", x: 2122, y: 518 },
        { f: "Flowers", x: 1359, y: 711 },
        { f: "Flowers", x: 1496, y: 904 },
        { f: "Flowers", x: 1633, y: 1097 },
        { f: "Flowers", x: 1770, y: 390 },
        { f: "Flowers", x: 1907, y: 583 },
        { f: "Mushrooms", x: 1660, y: 640 },
        { f: "Mushrooms", x: 1889, y: 807 },
        { f: "Mushrooms", x: 2118, y: 974 },
        { f: "Mushrooms", x: 1847, y: 1141 },
        { f: "Mushrooms", x: 2076, y: 788 },
        { f: "Mushrooms", x: 1805, y: 955 },
        { f: "Mushrooms", x: 2034, y: 1122 },
        { f: "Mushrooms", x: 1763, y: 769 },
        { f: "Stump", x: 1480, y: 300 },
        { f: "Stump", x: 1671, y: 581 },
        { f: "Stump", x: 1862, y: 862 },
        { f: "Stump", x: 2053, y: 303 },
        { f: "Stump", x: 1564, y: 584 },
        { f: "Stump", x: 1755, y: 865 },
        { f: "Stump", x: 1946, y: 306 },
        { f: "Boulder", x: 1300, y: 240 },
        { f: "Boulder", x: 1611, y: 463 },
        { f: "Boulder", x: 1922, y: 686 },
        { f: "Boulder", x: 1393, y: 909 },
        { f: "Boulder", x: 1704, y: 1132 },
        { f: "Boulder", x: 2015, y: 455 },
        { f: "Reeds", x: 1596, y: 40 },
        { f: "Reeds", x: 1596, y: 170 },
        { f: "Reeds", x: 1596, y: 300 },
        { f: "Reeds", x: 1596, y: 430 },
        { f: "Reeds", x: 1596, y: 560 },
        { f: "Reeds", x: 1596, y: 690 },
        { f: "Reeds", x: 1596, y: 820 },
        { f: "Reeds", x: 1596, y: 950 },
        { f: "Reeds", x: 1596, y: 1080 },
        { f: "Reeds", x: 1420, y: 10 },
        { f: "Reeds", x: 1420, y: 146 },
        { f: "Reeds", x: 1420, y: 282 },
        { f: "Reeds", x: 1420, y: 418 },
        { f: "Reeds", x: 1420, y: 554 },
        { f: "Reeds", x: 1420, y: 690 },
        { f: "Reeds", x: 1420, y: 826 },
        { f: "Reeds", x: 1420, y: 962 },
        { f: "Reeds", x: 1420, y: 1098 }
    ]
});

// The quest banner, hoisted out of the old per-area overlay so the one world
// overlay can show it wherever you are standing.
$G.quest_popup = function (ox, oy) {
    if (dead[FOES["John"].slot] && Active_Quest === "Kill John") {
        quest_timer++;
        player_exp = 150;
        if (quest_timer <= 100) {
            fill(79, 77, 77);
            rect(100, 100, 200, 200);
            fill(255, 0, 0);
            textSize(20);
            textAlign(CENTER, CENTER);
            text("Quest Completed", 200, 152);
            text("Reward Level 6", 200, 180);
        }
        if (quest_timer === 1) {
            Completed_Quest = "Kill John";
            Active_Quest = "Find the road south";
        }
    }
};

}}});
