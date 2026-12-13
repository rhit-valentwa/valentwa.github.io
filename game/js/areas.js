// areas.js — the shared engine the explorable maps are built on.
//
// The original overworld moved the camera first and then let each prop's
// collision box shove it back, comparing against a `pP` "previous position"
// that nothing ever assigned — so walls pushed you in fixed directions
// regardless of which way you walked. Here an area declares its solid boxes as
// data, movement is tested against them *before* it is committed, and each
// axis is resolved separately so you slide along a wall instead of sticking.
//
// An area is a plain object:
//   { camx, camy   names of the camera offset fields on $G
//     speed        pixels per frame
//     ground       fn(ox, oy) drawn first
//     props        [{f, x, y, a}]  f = name of a prop fn on $G, a = extra args
//     props_front  same, drawn after the player so it stands behind them
//     solids       [[x, y, w, h], ...] blocking boxes, in world space
//     doors        [{x, y, w, h, to, spawn}]
//     foes         [{x, y, w, h, name, night}]
//     talkers      [{x, y, w, h, who}]
//     overlay      fn(ox, oy) drawn above everything but the HUD }

RPG.module(function ($p, $G) { with ($p) { with ($G) {

$G.AREAS = {};

// Every fightable enemy in the game. `slot` indexes both enemy_health and dead.
// `slot` indexes both enemy_health and dead; `hp` is the starting health, kept
// here so a health bar knows what full looks like.
$G.FOES = {
    "John":              { slot: 0, hp: 120, level: 10, dmg: 20, exp: 20, loot: [["gold", 30], ["draught", 1]] },
    "Steve":             { slot: 1, hp: 120, level: 10, dmg: 20, exp: 20, loot: [["gold", 25]] },
    "Dave":              { slot: 2, hp: 120, level: 10, dmg: 20, exp: 20, loot: [["gold", 25], ["draught", 1]] },
    "Fred":              { slot: 3, hp: 120, level: 10, dmg: 20, exp: 20, loot: [["gold", 35]] },
    "Marlo":             { slot: 4, hp: 110, level: 8,  dmg: 14, exp: 30, loot: [["gold", 70], ["whetstone", 1]] },
    "Brine Thug":        { slot: 5, hp:  90, level: 7,  dmg: 12, exp: 25, loot: [["gold", 40]] },
    "Bone Warden":       { slot: 6, hp: 130, level: 12, dmg: 22, exp: 60, loot: [["gold", 90], ["strong_draught", 1]] },
    "Grave Shade":       { slot: 7, hp: 110, level: 11, dmg: 18, exp: 55, loot: [["gold", 75], ["charm", 1]] },
    "Herald of Saather": { slot: 8, hp: 240, level: 15, dmg: 30, exp: 200, loot: [["gold", 400], ["crown", 1], ["strong_draught", 2]] },
    // the expanded country
    "Grey Wolf":         { slot:  9, hp:  70, level:  5, dmg: 10, exp: 22, loot: [["gold", 15]] },
    "Wild Boar":         { slot: 10, hp:  85, level:  6, dmg: 13, exp: 26, loot: [["gold", 20]] },
    "Bandit":            { slot: 11, hp: 100, level:  8, dmg: 16, exp: 34, loot: [["gold", 55], ["draught", 1]] },
    "Dock Rat":          { slot: 12, hp:  80, level:  6, dmg: 11, exp: 24, loot: [["gold", 30]] },
    "Crypt Ghoul":       { slot: 13, hp: 140, level: 13, dmg: 24, exp: 70, loot: [["gold", 110], ["pearl", 1]] },
    "Wreck Wraith":      { slot: 14, hp: 120, level: 12, dmg: 20, exp: 64, loot: [["gold", 95], ["strong_draught", 1]] }
};

// ---- geometry ------------------------------------------------------------

// Does the player's (screen-fixed) hitbox overlap a world box at this offset?
$G.box_hit = function (ox, oy, bx, by, bw, bh) {
    var x = bx + ox, y = by + oy;
    return p.x < x + bw && p.x + p.w > x &&
           p.y < y + bh && p.y + p.h > y;
};

$G.overlaps = function (ox, oy, b) {
    return box_hit(ox, oy, b.x, b.y, b.w, b.h);
};

$G.area_blocked = function (area, ox, oy) {
    var s = area.solids;
    if (!s) { return false; }
    for (var k = 0; k < s.length; k++) {
        if (box_hit(ox, oy, s[k][0], s[k][1], s[k][2], s[k][3])) { return true; }
    }
    return false;
};

// ---- land and water ------------------------------------------------------
//
// With every region on one plane the sea is not a wall, it is terrain you
// need a boat for. These test the middle of the player rather than their whole
// box: a point test can never get wedged half in and half out of a shoreline.

$G.where_am_i = function (ox, oy) {
    return { x: p.x + p.w / 2 - ox, y: p.y + p.h / 2 - oy };
};

$G.point_in = function (list, wx, wy) {
    if (!list) { return false; }
    for (var k = 0; k < list.length; k++) {
        var r = list[k];
        if (wx >= r[0] && wx <= r[0] + r[2] && wy >= r[1] && wy <= r[1] + r[3]) {
            return true;
        }
    }
    return false;
};

$G.in_water = function (area, wx, wy) { return point_in(area.water, wx, wy); };
$G.on_dock  = function (area, wx, wy) { return point_in(area.docks, wx, wy); };

// Where you may stand, on foot or afloat. Dock planks are the one place both
// are true, which is what makes them the place you get in and out of the boat.
$G.can_stand = function (area, ox, oy) {
    var w = where_am_i(ox, oy);
    if (riding) {
        return in_water(area, w.x, w.y) || on_dock(area, w.x, w.y);
    }
    if (in_water(area, w.x, w.y) && !on_dock(area, w.x, w.y)) { return false; }
    return !area_blocked(area, ox, oy);
};

// ---- input ---------------------------------------------------------------

// Returns the direction the player is pushing, as a unit-ish vector in camera
// space (the world scrolls opposite to the player). Also sets the facing used
// by the sprite. Reading the key map rather than Processing's single `keyCode`
// is what makes diagonals possible.
$G.read_input = function () {
    var ix = 0, iy = 0;

    if (key_down(KEY.up)    || key_down(KEY.w)) { iy = 1;  turnside = "back"; }
    if (key_down(KEY.down)  || key_down(KEY.s)) { iy = -1; turnside = "front"; }
    if (key_down(KEY.left)  || key_down(KEY.a)) { ix = 1;  turnside = "left"; }
    if (key_down(KEY.right) || key_down(KEY.d)) { ix = -1; turnside = "right"; }

    walking = (ix !== 0 || iy !== 0);
    if (ix !== 0 && iy !== 0) { ix *= 0.7071; iy *= 0.7071; }
    return { x: ix, y: iy };
};

// ---- movement ------------------------------------------------------------

$G.area_move = function (area) {
    if (collison) { return; }

    var dir = read_input();
    if (!walking) { return; }

    var speed = riding ? area.boat_speed : area.speed;
    var ox = $G[area.camx], oy = $G[area.camy];
    var nx = ox + dir.x * speed;
    var ny = oy + dir.y * speed;

    if (can_stand(area, nx, oy)) { ox = nx; }
    if (can_stand(area, ox, ny)) { oy = ny; }

    $G[area.camx] = ox;
    $G[area.camy] = oy;
};

// ---- triggers ------------------------------------------------------------

$G.area_triggers = function (area) {
    var ox = $G[area.camx], oy = $G[area.camy];
    var k, t;

    talk_prompt = "";

    if (area.doors) {
        for (k = 0; k < area.doors.length; k++) {
            t = area.doors[k];
            if (door_cooldown <= 0 && overlaps(ox, oy, t)) {
                go_to(t.to, t.spawn);
                return;
            }
        }
    }

    // A chest at your feet takes E before anything else does.
    var ci = chest_under(area, ox, oy);
    var cp = chest_prompt(ci);
    if (cp) {
        talk_prompt = cp;
        if (key_tapped(KEY.e)) { open_chest(ci); }
        return;
    }

    // Standing on a dock, E works the boat rather than anything else.
    var bp = boat_prompt();
    if (bp) {
        talk_prompt = bp;
        if (key_tapped(KEY.e)) { boat_toggle(); }
        return;
    }
    if (riding) { return; }

    if (area.foes) {
        for (k = 0; k < area.foes.length; k++) {
            t = area.foes[k];
            if (dead[FOES[t.name].slot]) { continue; }
            if (t.night && !is_night()) { continue; }
            if (overlaps(ox, oy, t)) {
                Enemy = t.name;
                return_page = page;
                notice = "Nothing has happened...";
                page = "Combat";
                return;
            }
        }
    }

    if (area.talkers) {
        for (k = 0; k < area.talkers.length; k++) {
            t = area.talkers[k];
            if (overlaps(ox, oy, t)) {
                talk_prompt = "Press E to speak to " + t.who;
                if (key_tapped(KEY.e)) {
                    return_page = page;
                    person = t.who;
                    stage = "Stage1";
                    page = "Talking";
                }
                return;
            }
        }
    }
};

// ---- drawing -------------------------------------------------------------

// `when` ties a prop to the clock; `foe` ties it to an enemy, so a body stops
// being drawn once you have killed it.
$G.prop_visible = function (it) {
    if (it.when === "night" && !is_night()) { return false; }
    if (it.when === "day" && is_night()) { return false; }
    if (it.foe && dead[FOES[it.foe].slot]) { return false; }
    return typeof $G[it.f] === "function";
};

$G.draw_prop = function (it, ox, oy) {
    var fn = $G[it.f];
    if (it.a) {
        fn.apply(null, [ox + it.x, oy + it.y].concat(it.a));
    } else {
        fn(ox + it.x, oy + it.y);
    }
};

$G.area_props = function (list, ox, oy) {
    if (!list) { return; }
    for (var k = 0; k < list.length; k++) {
        if (prop_visible(list[k])) { draw_prop(list[k], ox, oy); }
    }
};

// ---- depth sorting -------------------------------------------------------
//
// How far below a prop's y its feet are — the line where it meets the ground.
// Drawing in order of that line is what lets the player pass in front of the
// grass they have already walked past and disappear behind the tree they are
// standing above. Numbers are the measured bottoms of each prop's art; the
// few props that are sized by their arguments read the height out of them.
$G.FOOT = {
    // art.js, placed at their raw origins (big internal offsets)
    Tree1: 307, grass: 69, skel: 270, soldier: 270, Stones: 122,
    House: 300, Torch: 140,
    // the anchored aliases from art2.js: foot = height of the visible box
    TreeAt: 194, GrassAt: 123, SkelAt: 85, SoldierAt: 96, StonesAt: 22,
    HouseAt: 217, TorchAt: 95,
    // art2.js
    Villager: 70, Crate: 30, Barrel: 32, Net: 44, Boat: 52, Ferry: 60,
    Well: 46, Market: 66, Fence: 28, Sign: 50, Lamp: 61,
    DeadTree: 100, Grave: 44, Bones: 24, Obelisk: 128, Brazier: 56,
    CaveMouth: 96,
    // art3.js
    Pine: 130, Bush: 37, Flowers: 26, Boulder: 52, Stump: 34, Mushrooms: 20,
    Reeds: 36, Windmill: 176, Watchtower: 168, Cart: 44, Haystack: 52,
    Scarecrow: 82, Tent: 56, Campfire: 32, Statue: 86, Lighthouse: 208,
    Anchor: 56, CrabPot: 30, RopeCoil: 22, Wreck: 72, Crypt: 104,
    BoneArch: 92, Altar: 60, RunicCircle: 44, Gibbet: 96, CursedTree: 118,
    Wolf: 46, Boar: 48,
    Fieldrow: 30,
    Bridge: 96,
    Chest: 36,
    Warehouse: function (a) { return a[1]; },
    Blade: function (a) { return a[1]; },
    Hut:  function (a) { return a[1]; },
    Dock: function (a) { return a[1]; },
    Ruin: function (a) { return a[1]; }
};

// The art boxes of the props big enough to swallow the player whole, as
// [dx, dy, w, h] from the prop's origin. Only props listed here can trigger
// the show-through silhouette — grass and bones should never set it off, so
// anything not listed is treated as too small to hide behind.
$G.BOX = {
    Tree1:     [101, 113, 140, 194],
    TreeAt:    [0, 0, 140, 194],
    House:     [100, 83, 200, 217],
    HouseAt:   [0, 0, 200, 217],
    DeadTree:  [-2, 6, 53, 94],
    Obelisk:   [6, 0, 42, 126],
    CaveMouth: [0, 0, 120, 96],
    // people are player-sized, so one standing in front of you hides you too
    Villager:  [-5, -16, 30, 86],
    soldier:   [194, 174, 47, 96],
    SoldierAt: [0, 0, 47, 96],
    skel:      [183, 185, 54, 85],
    SkelAt:    [0, 0, 54, 85],
    Pine:       [0, -4, 70, 134],
    Windmill:   [12, 16, 84, 160],
    Watchtower: [12, 16, 60, 152],
    Lighthouse: [14, 12, 64, 168],
    Crypt:      [0, 0, 110, 104],
    CursedTree: [0, 6, 64, 114],
    Wreck:      [0, -20, 132, 92],
    Tent:       [2, 4, 76, 52],
    Haystack:   [2, 2, 60, 50],
    Statue:     [2, 10, 48, 76],
    Hut:  function (a) { return [-6, 0, a[0] + 12, a[1]]; },
    Warehouse: function (a) { return [-8, 0, a[0] + 16, a[1]]; },
    Ruin: function (a) { return [0, 0, a[0], a[1]]; }
};

// The exact box each prop's art occupies, as [dx, dy, w, h] from the origin
// it is drawn at. Used to cull: a prop whose box misses the 400x400 view is
// never drawn. These are measured, not guessed — several props in art.js draw
// a long way from the coordinates they are handed (Torch's flame rises 83px
// above its origin and sits 92px to the right of it), so a blanket margin
// either culls visible art or draws invisible art.
$G.EXT = {
    Tree1:     [101, 113, 140, 194],
    grass:     [-7, -54, 99, 123],
    skel:      [183, 185, 54, 85],
    soldier:   [194, 174, 47, 96],
    Stones:    [81, 100, 48, 22],
    House:     [100, 83, 200, 217],
    Torch:     [92, 17, 22, 178],
    TreeAt:    [0, 0, 140, 194],
    GrassAt:   [0, 0, 99, 123],
    SkelAt:    [0, 0, 54, 85],
    SoldierAt: [0, 0, 47, 96],
    StonesAt:  [0, 0, 48, 22],
    HouseAt:   [0, 0, 200, 217],
    TorchAt:   [-8, -83, 22, 178],
    Villager:  [-5, -16, 30, 86],
    Crate:     [0, 0, 30, 30],
    Barrel:    [0, 0, 24, 32],
    Net:       [0, 0, 57, 44],
    Boat:      [0, -22, 78, 74],
    Ferry:     [0, -40, 104, 100],
    Well:      [-2, -16, 56, 52],
    Market:    [-6, 8, 86, 58],
    Sign:      [-6, 0, 54, 50],
    Lamp:      [-16, -12, 48, 74],
    DeadTree:  [-2, 6, 53, 94],
    Grave:     [-7, -9, 44, 53],
    Bones:     [-2, -3, 34, 27],
    Obelisk:   [-12, 0, 76, 131],
    Brazier:   [-8, -12, 40, 68],
    CaveMouth: [0, 0, 120, 96],
    // art3.js
    Pine:        [0, -4, 70, 134],
    Bush:        [0, 7, 56, 30],
    Flowers:     [0, -2, 50, 28],
    Boulder:     [0, 0, 74, 58],
    Stump:       [0, 3, 40, 31],
    Mushrooms:   [0, 0, 44, 22],
    Reeds:       [-1, 0, 56, 36],
    Windmill:    [-10, -10, 128, 199],
    Watchtower:  [0, 0, 104, 179],
    Cart:        [0, 0, 74, 46],
    Haystack:    [0, 0, 64, 60],
    Scarecrow:   [0, 0, 40, 82],
    Tent:        [0, 0, 84, 64],
    Campfire:    [0, -14, 44, 50],
    Statue:      [0, 0, 52, 94],
    Lighthouse:  [-30, -8, 152, 230],
    Anchor:      [0, 0, 38, 58],
    CrabPot:     [0, 2, 38, 30],
    RopeCoil:    [0, 0, 38, 24],
    Wreck:       [0, -20, 132, 100],
    Crypt:       [-10, 0, 130, 106],
    BoneArch:    [0, -6, 74, 100],
    Altar:       [0, 0, 82, 72],
    RunicCircle: [0, 0, 100, 60],
    Gibbet:      [0, 8, 54, 90],
    CursedTree:  [0, 6, 64, 114],
    Wolf:        [-8, 0, 82, 52],
    Boar:        [0, 8, 78, 44],
    Chest:    [0, 0, 48, 40],
    Fieldrow: function (a) { return [0, 0, a[0], 30]; },
    Bridge:   function (a) { return [0, -16, a[0], 126]; },
    Warehouse: function (a) { return [-8, 0, a[0] + 16, a[1] + 8]; },
    Blade: function (a) { return [0, 0, a[0], a[1]]; },
    Fence: function (a) { return [0, 0, a[0], 28]; },
    Hut:   function (a) { return [-6, 0, a[0] + 12, a[1]]; },
    Dock:  function (a) { return [0, 0, a[0], a[1]]; },
    Ruin:  function (a) { return [0, 0, a[0], a[1]]; }
};

$G.prop_ext = function (it) {
    var e = EXT[it.f];
    if (typeof e === "function") { return e(it.a || []); }
    return e || [-40, -40, 80, 120];
};

// Does this world-space box touch the 400x400 view at the given offset?
$G.on_screen = function (x, y, w, h) {
    return x < 400 && x + w > 0 && y < 400 && y + h > 0;
};

$G.prop_box = function (it) {
    var b = BOX[it.f];
    if (typeof b === "function") { b = b(it.a || []); }
    return b || null;
};

$G.prop_foot = function (it) {
    var f = FOOT[it.f];
    if (typeof f === "function") { return it.y + f(it.a || []); }
    if (typeof f === "number") { return it.y + f; }
    return it.y;
};

// reused between frames so the sort does not allocate 60 times a second
var order = [];
var byFoot = function (a, b) { return a.y - b.y; };

// Draws the area's props and the player interleaved, back to front.
// A prop marked z:"back" always stays behind, z:"front" always in front.
$G.draw_sorted = function (area, ox, oy) {
    var list = area.props || [];
    var n = 0, k, it;

    for (k = 0; k < list.length; k++) {
        it = list[k];
        if (!prop_visible(it)) { continue; }

        // The world holds well over a thousand props and only a handful are
        // ever in view. Cull against each prop's real art box before it costs
        // anything: no sort entry, no draw call.
        var e = prop_ext(it);
        if (!on_screen(ox + it.x + e[0], oy + it.y + e[1], e[2], e[3])) { continue; }

        order[n++] = {
            it: it,
            y: it.z === "back" ? -1e9 : (it.z === "front" ? 1e9 : prop_foot(it))
        };
    }
    var mb = moored_boat_prop();
    if (mb) {
        var me = prop_ext(mb);
        if (on_screen(ox + mb.x + me[0], oy + mb.y + me[1], me[2], me[3])) {
            order[n++] = { it: mb, y: prop_foot(mb) };
        }
    }

    // the player sorts on the bottom of their hitbox, in world space
    order[n++] = { it: null, y: p.y + p.h - oy };
    order.length = n;

    order.sort(byFoot);

    var hidden = false, passedPlayer = false;

    for (k = 0; k < n; k++) {
        if (order[k].it === null) {
            if (riding) { draw_player_boat(); } else { player.draw(); }
            passedPlayer = true;
            continue;
        }
        draw_prop(order[k].it, ox, oy);

        // anything drawn after the player that covers them hides them
        if (passedPlayer && !hidden) {
            var b = prop_box(order[k].it);
            if (b && box_overlaps_player(ox + order[k].it.x + b[0],
                                         oy + order[k].it.y + b[1], b[2], b[3])) {
                hidden = true;
            }
        }
    }

    if (hidden) { draw_ghost(); }
};

// The player's sprite reaches a little above and to the side of its hitbox.
$G.box_overlaps_player = function (x, y, w, h) {
    var px = p.x - 8, py = p.y - 14, pw = p.w + 20, ph = p.h + 14;
    return px < x + w && px + pw > x && py < y + h && py + ph > y;
};

// Standing behind a tree should hide you, but not so completely that you
// cannot find yourself again. This shows through whatever is covering you.
$G.draw_ghost = function () {
    var cx = p.x + p.w / 2;
    fill(228, 236, 255, 70);
    ellipse(cx, p.y + 13, 23, 26);
    rect(p.x + 2, p.y + 24, p.w - 4, p.h - 26);
    fill(255, 255, 255, 36);
    ellipse(cx, p.y + p.h - 1, 32, 11);
};

// Time was both the clock and the darkness. With the cycle switched off there
// is no darkness and no clock, so everything nocturnal is permanently out.
$G.is_night = function () {
    return day_night_on ? Time >= 50 : true;
};

$G.day_night = function () {
    if (!day_night_on) { return; }
    Time += 0.05;
    if (Time >= 200) { Time = 60; }
    fill(0, 0, 0, Time);
    rect(0, 0, 400, 400);
};

$G.talk_prompt = "";

$G.draw_talk_prompt = function () {
    if (!talk_prompt) { return; }
    textSize(13);
    textAlign(CENTER, CENTER);
    var w = textWidth(talk_prompt) + 24;
    fill(0, 0, 0, 180);
    rect(200 - w / 2, 250, w, 26);
    fill(255, 255, 255);
    text(talk_prompt, 200, 263);
};

// Debug view: every solid box and trigger in the area. Toggle with B.
$G.area_debug = function (area) {
    if (!showBox) { return; }
    var ox = $G[area.camx], oy = $G[area.camy], k, t;

    fill(255, 0, 0, 90);
    if (area.solids) {
        for (k = 0; k < area.solids.length; k++) {
            t = area.solids[k];
            rect(t[0] + ox, t[1] + oy, t[2], t[3]);
        }
    }
    fill(0, 120, 255, 110);
    if (area.doors) {
        for (k = 0; k < area.doors.length; k++) {
            t = area.doors[k];
            rect(t.x + ox, t.y + oy, t.w, t.h);
        }
    }
    fill(255, 255, 0, 110);
    if (area.talkers) {
        for (k = 0; k < area.talkers.length; k++) {
            t = area.talkers[k];
            rect(t.x + ox, t.y + oy, t.w, t.h);
        }
    }
    fill(255, 0, 255, 110);
    if (area.foes) {
        for (k = 0; k < area.foes.length; k++) {
            t = area.foes[k];
            rect(t.x + ox, t.y + oy, t.w, t.h);
        }
    }
    fill(0, 255, 0, 120);
    rect(p.x, p.y, p.w, p.h);
};

// One full frame of an explorable area.
$G.run_area = function (area) {
    area_move(area);

    var ox = $G[area.camx], oy = $G[area.camy];

    if (area.ground) { area.ground(ox, oy); }
    draw_sorted(area, ox, oy);
    area_props(area.props_front, ox, oy);
    if (area.overlay) { area.overlay(ox, oy); }

    area_debug(area);
    area_triggers(area);

    day_night();
    draw_talk_prompt();
    draw_loot_msg();
    GUI();
    LevelUp();
};

// ---- travel --------------------------------------------------------------

$G.go_to = function (dest, spawn) {
    page = dest;
    door_cooldown = 25;
    talk_prompt = "";
    if (spawn) {
        var a = AREAS[dest];
        if (a) {
            $G[a.camx] = spawn[0];
            $G[a.camy] = spawn[1];
        }
    }
};

}}});
