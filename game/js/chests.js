// chests.js — chests standing in the world, and what is in them.
//
// A chest is a prop like any other, except it is drawn open or closed from
// `chest_open`, and it is also a trigger: stand on it and E lifts the lid.
// Contents are declared once, here, in world coordinates, so the loot table
// and the thing you walk up to can never drift apart.

RPG.module(function ($p, $G) { with ($p) { with ($G) {

// Rectangles only. The index tells it whether it has been opened already.
$G.Chest = function (x, y, i) {
    var open = chest_open[i];
    noStroke();
    fill(28, 26, 24, 70);  rect(x + 3, y + 33, 42, 6);
    fill(96, 64, 32);      rect(x + 2, y + 16, 44, 20);      // body
    fill(126, 86, 44);     rect(x + 6, y + 20, 36, 12);
    fill(58, 38, 18);      rect(x + 2, y + 31, 44, 5);
    fill(152, 120, 58);    rect(x + 2, y + 22, 44, 3);       // iron band

    if (open) {
        fill(74, 50, 24);    rect(x + 2, y, 44, 12);         // lid, tipped back
        fill(104, 70, 34);   rect(x + 6, y + 2, 36, 7);
        fill(42, 32, 20);    rect(x + 6, y + 14, 36, 6);     // the empty dark
        fill(236, 202, 88);  rect(x + 12, y + 15, 24, 4);    // and a glint
    } else {
        fill(110, 74, 36);   rect(x + 2, y + 5, 44, 13);     // lid
        fill(140, 96, 48);   rect(x + 6, y + 7, 36, 8);
        fill(198, 160, 70);  rect(x + 20, y + 13, 8, 9);     // clasp
    }
};

// Every chest in the world, in world coordinates.
$G.CHESTS = [
    // Fondasia
    { x: 1146, y:  912, name: "a strongbox behind the south house",
      loot: [["gold", 35], ["draught", 1]] },
    { x: 1960, y:  960, name: "a chest under the watchtower",
      loot: [["gold", 60], ["whetstone", 1]] },
    { x: 1090, y: 1130, name: "a villager's chest",
      loot: [["gold", 25], ["draught", 2]] },
    { x: 1684, y:  300, name: "a chest in the mill",
      loot: [["gold", 45], ["draught", 1]] },

    // Cape Point
    { x:  -98, y: 2104, name: "a warehouse crate",
      loot: [["gold", 70], ["charm", 1]] },
    { x:  716, y: 1620, name: "a chest behind the tavern",
      loot: [["gold", 40], ["strong_draught", 1]] },
    { x: -560, y: 2390, name: "a chest washed up on the beach",
      loot: [["gold", 30], ["pearl", 1]] },
    { x:  300, y: 2420, name: "a chest in the wreck",
      loot: [["gold", 55], ["key", 1]] },

    // Lost Hope
    { x: 1880, y: 2140, name: "a chest in the ruined chapel",
      loot: [["gold", 80], ["strong_draught", 1]] },
    { x: 2500, y: 1880, name: "a casket in the crypt",
      loot: [["gold", 150], ["crown", 1]] },
    { x: 2620, y: 2240, name: "a reliquary by the altar",
      loot: [["gold", 120], ["sigil", 1]] },
    { x: 2010, y: 2460, name: "a sea chest on the strand",
      loot: [["gold", 65], ["strong_draught", 1], ["draught", 1]] }
];

// The props and the trigger boxes both come from that one list.
$G.chest_props = function () {
    var out = [], k;
    for (k = 0; k < CHESTS.length; k++) {
        out.push({ f: "Chest", x: CHESTS[k].x, y: CHESTS[k].y, a: [k] });
    }
    return out;
};

$G.chest_boxes = function () {
    var out = [], k;
    for (k = 0; k < CHESTS.length; k++) {
        out.push({ x: CHESTS[k].x - 6, y: CHESTS[k].y, w: 60, h: 46, i: k });
    }
    return out;
};

// Which chest the player is standing at, or -1.
$G.chest_under = function (area, ox, oy) {
    var list = area.chests;
    if (!list) { return -1; }
    for (var k = 0; k < list.length; k++) {
        if (overlaps(ox, oy, list[k])) { return list[k].i; }
    }
    return -1;
};

$G.chest_prompt = function (i) {
    if (i < 0) { return ""; }
    return chest_open[i] ? "" : "Press E to open " + CHESTS[i].name;
};

$G.open_chest = function (i) {
    if (i < 0 || chest_open[i]) { return; }
    chest_open[i] = true;
    var got = grant_loot(CHESTS[i].loot);
    show_loot(got ? "You find " + got + "." : "It is empty.");
};

}}});
