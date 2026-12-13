// boat.js — the boat, and getting in and out of it.
//
// The island used to be a page you teleported to through a door. Now it is
// simply across water, and water is the one terrain your feet will not cross.
// The boat is moored at a dock; step onto that dock and it offers itself.
// Take it anywhere on the open sea, pull alongside another dock, and step off.
//
// The boat is wherever you last left it, so if you row to the island and get
// out, that is where it stays until you row it back.

RPG.module(function ($p, $G) { with ($p) { with ($G) {

// Which dock the boat is tied up at, as an index into DOCKS. While you are
// aboard it is -1: the boat is under you, not at any dock.
$G.boat_at = 0;
$G.riding = false;

// Which dock (if any) the player is standing on.
$G.dock_under = function () {
    var w = where_am_i(graphics_X, graphics_Y);
    for (var k = 0; k < DOCKS.length; k++) {
        var d = DOCKS[k];
        if (w.x >= d.x && w.x <= d.x + d.w && w.y >= d.y && w.y <= d.y + d.h) {
            return k;
        }
    }
    return -1;
};

// Offered when you are on a dock: board if the boat is here, land if afloat.
$G.boat_prompt = function () {
    var here = dock_under();

    if (riding) {
        if (here >= 0) { return "Press E to come ashore at " + DOCKS[here].name; }
        return "";
    }
    if (here >= 0 && here === boat_at) { return "Press E to take the boat"; }
    if (here >= 0) {
        return "The boat is moored at " + DOCKS[boat_at].name;
    }
    return "";
};

$G.boat_toggle = function () {
    var here = dock_under();

    if (riding) {
        if (here < 0) { return; }        // only step off onto a dock
        riding = false;
        boat_at = here;
        return;
    }
    if (here >= 0 && here === boat_at) {
        riding = true;
        boat_at = -1;
    }
};

// The boat you are sitting in, drawn where the player sprite would be. Faces
// the way you are steering, and rocks a little so it reads as afloat.
$G.draw_player_boat = function () {
    var cx = p.x + p.w / 2;
    var cy = p.y + p.h - 16;
    var bob = sin(millis() / 320.0) * 2;

    pushMatrix();
    translate(cx, cy + bob);

    // wake
    noStroke();
    fill(150, 200, 255, 90);
    rect(-31, 14, 62, 5);
    fill(200, 228, 255, 70);
    rect(-20, 19, 40, 4);

    fill(66, 44, 22);                       // hull, stepped in to the keel
    rect(-30, 2, 60, 6);
    rect(-26, 8, 52, 6);
    rect(-22, 14, 44, 5);
    fill(114, 78, 42);
    rect(-25, 4, 50, 5);
    rect(-21, 9, 42, 5);
    fill(84, 56, 28);
    rect(-25, 7, 50, 3);

    fill(58, 38, 20);                       // mast
    rect(-2, -36, 5, 40);
    fill(232, 228, 214);                    // sail, a stepped triangle
    rect(3, -34, 6, 28);
    rect(3, -26, 13, 20);
    rect(3, -16, 20, 10);
    rect(3, -10, 24, 4);
    fill(206, 200, 184);
    rect(3, -16, 13, 10);
    rect(3, -10, 18, 4);

    // whoever is steering
    fill(255, 217, 161);
    ellipse(-10, -8, 13, 15);
    fill(Class === "Mage" ? color(40, 40, 190)
        : Class === "Rouge" ? color(26, 26, 26)
        : Class === "Warrior" ? color(30, 30, 30)
        : color(110, 110, 118));
    rect(-15, -2, 11, 8);

    popMatrix();
};

// A moored boat is drawn at whichever dock it is tied to. Called from the
// world's prop list each frame rather than being a fixed prop, because it
// moves when you do.
$G.moored_boat_prop = function () {
    if (riding || boat_at < 0) { return null; }
    var d = DOCKS[boat_at];
    return { f: "Boat", x: d.x + d.w - 74, y: d.y + d.h * 0.5 - 14 };
};

}}});
