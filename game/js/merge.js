// merge.js — the three regions, laid out on one continuous plane.
//
// Fondasia, Cape Point and the Island of Lost Hope used to be separate pages
// with separate cameras, joined by doors that teleported you. They are one
// world now: a single coordinate space, one camera, and sea between the
// mainland and the island that you cross in a boat.
//
// Each region file still authors in its own local coordinates — that is what
// keeps them readable — and declares itself with add_region(). Everything here
// shifts those locals into world space and stitches the result together.
//
// The layout, in world coordinates:
//
//      0                1400                      2500
//    0 +-----------------+
//      |    FONDASIA     |        walkable 200..1200 both axes
//      |                 |
// 1400 +--[ road ]-------+                           ^
//      |   x 250..360    |                           | sea
// 1500 +-----------------+-------------------+       |
//      |   CAPE POINT    |   the channel     | LOST  |
//      |  walkable       |                   | HOPE  |
// 2300 +-----------------+                   |       |
//                        \\~~~~ open sea ~~~~/       v
//
// Regions declare only their *interior* solids — buildings, walls, the well.
// The edges of the world are the four walls and the sea, both defined here, so
// there is never a stale internal boundary left standing between two regions.

RPG.module(function ($p, $G) { with ($p) { with ($G) {

$G.REGIONS = [];

$G.add_region = function (r) { REGIONS.push(r); };

// Where each region sits on the plane.
$G.PLACE = {
    "Fondasia":   { ox: 0,    oy: 0    },
    "Cape Point": { ox: 50,   oy: 1400 },
    "Lost Hope":  { ox: 1600, oy: 1500 }
};

// What the HUD calls where you are standing. Separate from PLACE because the
// road between the two landmasses belongs to neither, and because the dock
// reads as Cape Point even though it stands over open water.
$G.LABELS = [
    { name: "Eastwood",        box: [1100,  200, 1110, 1000] },
    { name: "Fondasia",        box: [ 200,  200,  900, 1000] },
    { name: "The road south",  box: [ 230, 1180,  150,  340] },
    { name: "The west wharf",  box: [-700, 1850,  360,  300] },
    { name: "Cape Point",      box: [-560, 1480, 1560, 1030] },
    { name: "Lost Hope",       box: [1620, 1580, 1190, 1040] }
];

// ---- the sea -------------------------------------------------------------
//
// Water is where the boat may go and your feet may not. Laid out as rectangles
// that ring the island without covering it, so the boat cannot sail overland.
$G.WATER = [
    [ 830, 1300,  870, 1500],   // the channel, between cape and island
    [1700, 1300, 1200,  300],   // the strait north of the island
    [2800, 1300,  100, 1500],   // east of it
    [1700, 2600, 1200,  200],   // south of it
    [-550, 2500, 1380,  300],   // the open water south of Cape Point
    [-1200, 1400,  650, 1400]   // and the west bay, behind the lighthouse
];

// Dock planks: walkable, and also sailable. Being both is what makes them the
// one place you can get into or out of the boat.
$G.DOCKS = [
    { x:  750, y: 1730, w: 230, h: 120, name: "Cape Point" },
    { x: -640, y: 1950, w: 190, h:  90, name: "the west wharf" },
    { x: 1620, y: 1885, w: 180, h:  80, name: "Lost Hope" }
];

// ---- the edges of the world ---------------------------------------------
$G.WORLD_BOUNDS = [
    [-1400, -800, 4400, 1000],  // north of everything
    [-1400,  200, 1600, 1000],  // west of Fondasia
    [ 2200,  200, 1600, 1200],  // east of Fondasia
    [-1400, 1200, 1650,  300],  // the shoulder west of the road south
    [  360, 1200, 3440,  300]   // and east of it; the gap is the road
];

// ---- assembly ------------------------------------------------------------

var shift_props = function (list, ox, oy) {
    var out = [], k;
    if (!list) { return out; }
    for (k = 0; k < list.length; k++) {
        var it = list[k], c = { f: it.f, x: it.x + ox, y: it.y + oy };
        if (it.a) { c.a = it.a; }
        if (it.z) { c.z = it.z; }
        if (it.when) { c.when = it.when; }
        if (it.foe) { c.foe = it.foe; }
        out.push(c);
    }
    return out;
};

var shift_boxes = function (list, ox, oy) {
    var out = [], k;
    if (!list) { return out; }
    for (k = 0; k < list.length; k++) {
        out.push([list[k][0] + ox, list[k][1] + oy, list[k][2], list[k][3]]);
    }
    return out;
};

var shift_triggers = function (list, ox, oy) {
    var out = [], k;
    if (!list) { return out; }
    for (k = 0; k < list.length; k++) {
        var t = list[k], c = {};
        for (var key in t) { c[key] = t[key]; }
        c.x = t.x + ox;
        c.y = t.y + oy;
        out.push(c);
    }
    return out;
};

$G.build_world = function () {

    var props = [], solids = [], foes = [], talkers = [], grounds = [], k;

    for (k = 0; k < REGIONS.length; k++) {
        var r = REGIONS[k];
        var pl = PLACE[r.name];
        props   = props.concat(shift_props(expand_grass(r.props), pl.ox, pl.oy));
        solids  = solids.concat(shift_boxes(r.solids, pl.ox, pl.oy));
        foes    = foes.concat(shift_triggers(r.foes, pl.ox, pl.oy));
        talkers = talkers.concat(shift_triggers(r.talkers, pl.ox, pl.oy));
        grounds.push({ fn: r.ground, ox: pl.ox, oy: pl.oy, bounds: r.bounds });
    }

    // Chests are authored in world coordinates, so they go in as they are.
    props = props.concat(chest_props());
    for (k = 0; k < CHESTS.length; k++) { chest_open[k] = false; }

    solids = solids.concat(WATER ? [] : []);
    solids = solids.concat(WORLD_BOUNDS);

    $G.AREAS = {};
    $G.AREAS["World"] = {
        camx: "graphics_X",
        camy: "graphics_Y",
        speed: 5,
        boat_speed: 7,
        props: props,
        solids: solids,
        foes: foes,
        talkers: talkers,
        water: WATER,
        docks: dock_boxes(),
        chests: chest_boxes(),
        ground: function (ox, oy) { draw_world_ground(ox, oy, grounds); },
        overlay: function (ox, oy) { world_overlay(ox, oy); }
    };
};

$G.dock_boxes = function () {
    var out = [], k;
    for (k = 0; k < DOCKS.length; k++) {
        out.push([DOCKS[k].x, DOCKS[k].y, DOCKS[k].w, DOCKS[k].h]);
    }
    return out;
};

// ---- ground --------------------------------------------------------------

$G.draw_world_ground = function (ox, oy, grounds) {
    background(12, 40, 112);

    var k;
    for (k = 0; k < WATER.length; k++) {
        var w = WATER[k];
        if (!on_screen(ox + w[0], oy + w[1], w[2], w[3])) { continue; }
        Sea(ox + w[0], oy + w[1], w[2], w[3]);
    }

    for (k = 0; k < grounds.length; k++) {
        var g = grounds[k];
        if (g.bounds && !on_screen(ox + g.bounds[0] + g.ox, oy + g.bounds[1] + g.oy,
                                   g.bounds[2], g.bounds[3])) {
            continue;
        }
        g.fn(ox + g.ox, oy + g.oy);
    }

    // the road running south out of Fondasia into Cape Point
    if (on_screen(ox + 250, oy + 1180, 110, 340)) {
        Road(ox + 250, oy + 1180, 110, 340);
    }
};

$G.world_overlay = function (ox, oy) {
    if (quest_popup) { quest_popup(ox, oy); }
};

// ---- getting about ------------------------------------------------------
//
// A spot in each region worth arriving at: clear of walls, clear of the docks,
// and not inside a tree.
$G.ARRIVE = {
    "Fondasia":   [520, 215],
    "Eastwood":   [1700, 950],
    "Cape Point": [305, 1560],
    "Lost Hope":  [1950, 1950]
};

$G.go_to_region = function (nm) {
    var a = ARRIVE[nm];
    if (!a) { return; }
    graphics_X = p.x - a[0];
    graphics_Y = p.y - a[1];
};

// ---- where are you -------------------------------------------------------

$G.current_region = function () {
    var a = AREAS["World"];
    var ox = graphics_X, oy = graphics_Y;
    var w = where_am_i(ox, oy);

    for (var k = 0; k < LABELS.length; k++) {
        var b = LABELS[k].box;
        if (w.x >= b[0] && w.x <= b[0] + b[2] && w.y >= b[1] && w.y <= b[1] + b[3]) {
            return LABELS[k].name;
        }
    }
    return in_water(a, w.x, w.y) ? "At sea" : "The wilds";
};

$G.World = function () {
    run_area(AREAS["World"]);
};

}}});
