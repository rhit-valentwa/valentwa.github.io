// ui.js — buttons, the heads-up display, the popup, and the world map screen.

RPG.module(function ($p, $G) { with ($p) { with ($G) {

// What a button does when it is actually clicked. Split out of Button() so the
// hit-testing and the side effects stay readable.
$G.button_action = function (fu, value) {
    if (fu === "Page")    { go_to(value); }
    if (fu === "Travel")  { go_to(value); }
    // "Open" remembers where you were so "Back" can return you there
    if (fu === "Open")    { return_page = page; go_to(value); }
    if (fu === "Back")    { go_to(return_page); }
    if (fu === "UseItem") { use_item(value); }
    if (fu === "Slide")   { intro_step(value); }
    if (fu === "Intro")   { slide = 0; slide_t = 0; go_to(value); }
    if (fu === "Combat")  { player_move = value; }
    if (fu === "Talking") { stage = value; }
    if (fu === "Gender")  { gender = value; page = "Setup"; }
    if (fu === "Class")   { Class = value; page = "Name_Choose"; }
    if (fu === "Name")    { reset_game(); name = value; go_to("World"); }
};

// The original fired on every frame the mouse was held down inside the box, so
// a held button re-triggered ~60 times a second (in combat that meant a held
// click chained attacks). mouse_clicked is true for exactly one frame per press.
$G.Button = function (fu, x, y, w, h, value, txt, txtSize) {

    var over = mouse_x > x && mouse_x < x + w &&
               mouse_y > y && mouse_y < y + h;

    fill(94, 94, 94);
    if (over) {
        fill(181, 181, 181);
        if (mouse_clicked) { button_action(fu, value); }
    }

    rect(x, y, w, h);
    textAlign(CENTER, CENTER);
    textSize(txtSize);
    fill(0, 0, 0);
    text(txt, x + w / 2, y + h / 2);
};

$G.GUI = function () {
    fill(0, 0, 0);
    rect(0, 334, 62, 68);                   // the HUD's two end blocks,
    rect(8, 326, 46, 10);                   // stepped instead of rounded
    rect(336, 334, 64, 68);
    rect(344, 326, 48, 10);
    rect(62, 319, 260, 83);

    Button("Open", 332, 328, 58, 22, "Map", "Map", 10);
    Button("Open", 332, 352, 58, 22, "Inventory", "Bag", 10);
    Button("Open", 332, 376, 58, 22, "Coming Soon", "Help", 10);

    // The level, standing where the Restart button used to. Restarting now
    // lives on the Help screen, so the HUD has no button that throws your run
    // away on a misclick.
    textAlign(CENTER, CENTER);
    fill(146, 142, 136);
    textSize(9);
    text("LEVEL", 29, 350);
    fill(255, 214, 90);
    textSize(29);
    text(level, 29, 373);

    textAlign(LEFT, CENTER);
    textSize(12);
    fill(8, 247, 12);
    text("Location:  " + current_region(), 70, 330);
    textAlign(RIGHT, CENTER);
    fill(246, 220, 130);
    text(gold + "g", 318, 330);
    textAlign(LEFT, CENTER);
    fill(230, 255, 0);
    text("Active Quest: " + Active_Quest, 70, 348);
    fill(255, 0, 251);
    text("Completed Quest: " + Completed_Quest, 70, 365);

    health_bar(70, 379, 150, 14);

    textAlign(CENTER, CENTER);
};

// Health along the bottom, as a bar and as a number. The bar is a fraction of
// this level's maximum, so full health fills the track.
$G.health_bar = function (x, y, w, h) {
    var hpMax = player_max_health > 0 ? player_max_health : 100;
    var hp = max(0, player_health);
    var frac = max(0, min(1, hp / hpMax));

    fill(28, 26, 32);
    rect(x, y, w, h);
    fill(58, 30, 30);                       // what is missing, still readable
    rect(x, y, w, h);
    fill(70, 206, 96);
    rect(x, y, w * frac, h);
    fill(255, 255, 255, 45);
    rect(x, y, w * frac, 4);

    fill(78, 74, 88);                       // frame
    rect(x, y, w, 2);
    rect(x, y + h - 2, w, 2);
    rect(x, y, 2, h);
    rect(x + w - 2, y, 2, h);

    textAlign(LEFT, CENTER);
    fill(236, 234, 230);
    textSize(12);
    text(round(hp) + " / " + hpMax + " HP", x + w + 8, y + h / 2);
};

// ---- world map -----------------------------------------------------------
//
// Drawn from the world itself rather than from a hand-traced coastline: the
// same sea rectangles the boat sails on, the same region footprints you walk
// around, and every prop in the world plotted where it actually stands. If
// you move a tree, the map moves it too.

// How a prop shows up on the map, by colour. Anything unlisted is not drawn —
// a map of 1,400 blades of grass is not a map.
var MAP_INK = {
    Tree1: [26, 112, 44], TreeAt: [26, 112, 44], DeadTree: [58, 44, 36],
    House: [122, 84, 44], HouseAt: [122, 84, 44], Hut: [146, 96, 52],
    Dock: [120, 84, 46], Ruin: [96, 94, 89], CaveMouth: [30, 26, 32],
    Obelisk: [132, 70, 196], Grave: [150, 148, 142],
    Villager: [240, 210, 90], soldier: [240, 210, 90], SoldierAt: [240, 210, 90],
    skel: [226, 90, 86], SkelAt: [226, 90, 86],
    Market: [200, 120, 60], Well: [120, 150, 190], Boat: [150, 110, 70],
    Ferry: [160, 120, 80],
    // the expanded country
    Pine: [18, 88, 40], Bush: [30, 100, 44], Boulder: [118, 116, 110],
    Windmill: [228, 222, 206], Watchtower: [176, 172, 164],
    Lighthouse: [236, 232, 224], Warehouse: [112, 86, 54],
    Statue: [186, 184, 176], Bridge: [168, 130, 76], Fieldrow: [128, 104, 58],
    Haystack: [206, 174, 70], Tent: [176, 160, 128],
    Crypt: [118, 116, 110], BoneArch: [210, 206, 192], Gibbet: [120, 100, 76],
    Altar: [176, 100, 236], RunicCircle: [150, 90, 220],
    CursedTree: [60, 48, 44], Wreck: [96, 72, 46],
    Wolf: [226, 90, 86], Boar: [226, 90, 86]
};

// The map window, in world coordinates, and the panel it is drawn into.
var MAP_W = [-1280, -470, 4260, 3360];
var MAP_P = [22, 40, 356, 300];

var map_scale = function () {
    return min(MAP_P[2] / MAP_W[2], MAP_P[3] / MAP_W[3]);
};
var map_x = function (wx) { return MAP_P[0] + (wx - MAP_W[0]) * map_scale(); };
var map_y = function (wy) { return MAP_P[1] + (wy - MAP_W[1]) * map_scale(); };

$G.mp = function () {
    var area = AREAS["World"];
    var s = map_scale();
    var k;

    background(16, 20, 34);

    // Nothing is drawn here but what exists: the unknown is slate, and only
    // the real water rectangles are blue, so the map never implies a crossing
    // the boat cannot actually make.
    fill(22, 26, 38);
    rect(MAP_P[0], MAP_P[1], MAP_P[2], MAP_P[3]);

    fill(24, 66, 150);
    for (k = 0; k < WATER.length; k++) {
        var w = WATER[k];
        rect(map_x(w[0]), map_y(w[1]), w[2] * s, w[3] * s);
    }

    // the land each region occupies
    var land = [
        [-300, -400, 2700, 1700, 46, 130, 52],   // Fondasia
        [1450, -400,  950, 1700, 26, 110, 46],   // its eastern wood
        [-550, 1200, 1380, 1300, 54, 102, 48],   // the cape's headland
        [-530, 1600,  660,  760, 58, 112, 52],   // the western common
        [ 150, 1500,  680,  800, 72, 134, 58],   // the town's turf
        [1700, 1600, 1100, 1000, 70, 46, 48]     // the island
    ];
    for (k = 0; k < land.length; k++) {
        var L = land[k];
        fill(L[4], L[5], L[6]);
        rect(map_x(L[0]), map_y(L[1]), L[2] * s, L[3] * s);
    }

    fill(126, 106, 74);                     // the roads
    rect(map_x(250), map_y(1180), 110 * s, 340 * s);
    rect(map_x(1200), map_y(648), 1000 * s, 76 * s);
    fill(30, 92, 168);                      // and the river
    rect(map_x(1480), map_y(-400), 100 * s, 1700 * s);

    // every prop worth plotting, where it really is
    noStroke();
    for (k = 0; k < area.props.length; k++) {
        var it = area.props[k];
        var ink = MAP_INK[it.f];
        if (!ink) { continue; }
        if (!prop_visible(it)) { continue; }
        var e = prop_ext(it);
        fill(ink[0], ink[1], ink[2]);
        rect(map_x(it.x + e[0]), map_y(it.y + e[1]),
             max(1.5, e[2] * s), max(1.5, e[3] * s));
    }

    // the docks, and the boat if it is tied to one
    fill(214, 180, 110);
    for (k = 0; k < DOCKS.length; k++) {
        rect(map_x(DOCKS[k].x), map_y(DOCKS[k].y),
             max(2, DOCKS[k].w * s), max(2, DOCKS[k].h * s));
    }
    if (!riding && boat_at >= 0) {
        fill(255, 240, 180);
        rect(map_x(DOCKS[boat_at].x + DOCKS[boat_at].w) - 3,
             map_y(DOCKS[boat_at].y + DOCKS[boat_at].h / 2) - 3, 6, 6);
    }

    // you
    var me = where_am_i(graphics_X, graphics_Y);
    var mx = map_x(me.x), my = map_y(me.y);
    var pulse = 13 + sin(millis() / 280.0) * 3;
    noFill();
    stroke(255, 236, 120);
    strokeWeight(2);
    rect(mx - pulse / 2, my - pulse / 2, pulse, pulse);
    noStroke();
    fill(255, 236, 120);
    rect(mx - 3, my - 3, 6, 6);

    fill(236, 234, 228);
    textAlign(CENTER, CENTER);
    textSize(11);
    text("Fondasia", map_x(250), map_y(-250));
    text("Eastwood", map_x(1820), map_y(-250));
    text("Cape Point", map_x(330), map_y(1540));
    text("Lost Hope", map_x(2250), map_y(1660));
    textSize(9);
    fill(150, 170, 200);
    text("the channel", map_x(1250), map_y(2150));
    text("the west bay", map_x(-880), map_y(2100));

    fill(255, 236, 120);
    textSize(11);
    textAlign(LEFT, CENTER);
    text("You are in " + current_region(), 24, 358);
    if (!riding) {
        fill(190, 186, 180);
        textAlign(RIGHT, CENTER);
        text("boat moored at " + (boat_at >= 0 ? DOCKS[boat_at].name : "sea"), 378, 358);
    }

    Button("Back", 150, 370, 100, 22, "", "Back", 11);
};

}}});
