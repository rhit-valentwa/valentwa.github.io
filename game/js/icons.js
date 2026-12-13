// icons.js — an icon for every combat move, drawn in the game's own style:
// rectangles only, hard edges, no images. Each one is a handful of big blocks
// inside a ~34x34 box centred on (cx, cy), so it still reads at the size the
// combat buttons draw it. The only round things in here are glows — the light
// off a curse, a ward, a charged blade — because light has no edges.

RPG.module(function ($p, $G) { with ($p) { with ($G) {

// A blade: one block for the body, one step to the point.
var blade = function (cx, cy, len, w, r, g, b) {
    fill(r, g, b);
    rect(cx - w / 2, cy - len / 2 + 5, w, len - 5);
    rect(cx - w / 2 + 2, cy - len / 2 - 3, w - 4, 9);
};

// A hilt: crossguard and grip.
var hilt = function (cx, cy, w, r, g, b) {
    fill(r, g, b);
    rect(cx - w / 2, cy, w, 5);
    rect(cx - 3, cy + 5, 6, 11);
};

$G.MOVE_ICONS = {

    // ---- Mage ----
    "curse": function (cx, cy) {
        fill(104, 44, 162, 80);
        ellipse(cx, cy + 3, 32, 32);                // light
        fill(58, 24, 96);     rect(cx - 10, cy - 6, 20, 20);
        fill(170, 100, 238);  rect(cx - 5, cy - 1, 10, 10);
        fill(190, 134, 252);                        // wisps, uneven so they
        rect(cx - 12, cy - 17, 3, 9);               // read as smoke, not ears
        rect(cx - 2,  cy - 21, 3, 11);
        rect(cx + 7,  cy - 15, 3, 7);
    },

    "brace": function (cx, cy) {
        fill(74, 92, 130);                          // shield: broad, then
        rect(cx - 13, cy - 14, 26, 16);             // narrowing to a point
        rect(cx - 9,  cy + 2,  18, 8);
        rect(cx - 4,  cy + 10,  8, 6);
        fill(126, 150, 196);  rect(cx - 9, cy - 10, 18, 11);
        fill(226, 206, 120);  rect(cx - 4, cy - 6,  8, 8);
    },

    "ward": function (cx, cy) {
        var k;
        fill(120, 190, 255, 70);
        ellipse(cx, cy, 34, 34);                    // light
        fill(150, 212, 255);                        // four set stones
        for (k = 0; k < 4; k++) {
            pushMatrix();
            translate(cx, cy);
            rotate(k * 90);
            rect(-4, -16, 8, 8);
            popMatrix();
        }
        fill(236, 248, 255);                        // and the mark between them
        rect(cx - 3, cy - 9, 6, 18);
        rect(cx - 9, cy - 3, 18, 6);
    },

    "Curse": function (cx, cy) {
        fill(158, 70, 240, 80);
        ellipse(cx, cy - 14, 20, 24);               // flame: light
        fill(222, 156, 255, 150);
        ellipse(cx, cy - 18, 9, 14);
        fill(226, 224, 216);                        // skull
        rect(cx - 11, cy - 8, 22, 18);
        rect(cx - 7, cy + 10, 14, 6);
        fill(24, 14, 34);
        rect(cx - 8, cy - 4, 7, 8);
        rect(cx + 1, cy - 4, 7, 8);
    },

    // ---- Rouge ----
    "stab": function (cx, cy) {
        blade(cx + 2, cy - 2, 26, 8, 206, 210, 220);
        hilt(cx + 2, cy + 11, 16, 150, 60, 50);
        fill(255, 255, 255, 120);                   // thrust lines
        rect(cx - 15, cy - 6, 8, 3);
        rect(cx - 13, cy + 1, 8, 3);
    },

    "poison": function (cx, cy) {
        fill(188, 196, 200);       rect(cx - 5, cy - 16, 10, 6);
        fill(206, 214, 218, 180);  rect(cx - 9, cy - 10, 18, 23);
        fill(76, 200, 70);         rect(cx - 8, cy + 1, 16, 11);
        fill(154, 240, 140);       rect(cx - 4, cy + 4, 5, 5);
        fill(110, 220, 96);        rect(cx + 10, cy - 5, 4, 7);
    },

    "dash": function (cx, cy) {
        fill(62, 50, 40);                           // a boot, side on
        rect(cx - 4, cy - 12, 10, 19);
        rect(cx - 4, cy + 5, 18, 8);
        fill(40, 32, 26);  rect(cx - 4, cy + 11, 18, 3);
        fill(226, 232, 255, 170);                   // going somewhere
        rect(cx - 18, cy - 6, 11, 4);
        rect(cx - 16, cy + 2, 9, 4);
    },

    "hurdel": function (cx, cy) {
        fill(130, 94, 54);                          // the bar
        rect(cx - 15, cy + 4, 30, 5);
        rect(cx - 15, cy + 4, 5, 14);
        rect(cx + 10, cy + 4, 5, 14);
        fill(238, 234, 220);                        // the leap, three blocks
        rect(cx - 14, cy - 3, 7, 7);
        rect(cx - 4, cy - 11, 8, 8);
        rect(cx + 6, cy - 3, 7, 7);
    },

    // ---- Warrior ----
    "hack": function (cx, cy) {
        fill(96, 68, 38);     rect(cx - 2, cy - 14, 5, 30);   // haft
        fill(176, 180, 190);                        // head, a block each side
        rect(cx + 3, cy - 13, 13, 16);
        rect(cx - 15, cy - 13, 13, 16);
        fill(226, 230, 238);                        // the edges
        rect(cx + 12, cy - 10, 4, 10);
        rect(cx - 15, cy - 10, 4, 10);
    },

    "slash": function (cx, cy) {
        pushMatrix();
        translate(cx, cy);
        rotate(-38);
        blade(0, -2, 30, 9, 198, 204, 216);
        hilt(0, 13, 18, 148, 118, 52);
        popMatrix();
        fill(255, 255, 255, 150);                   // the arc it cut
        rect(cx - 17, cy - 10, 7, 7);
        rect(cx - 8, cy + 1, 7, 7);
        rect(cx + 1, cy + 11, 7, 7);
    },

    "wound": function (cx, cy) {
        fill(96, 18, 18, 110);  rect(cx - 14, cy - 14, 28, 28);
        fill(222, 48, 44);                          // three gashes, two blocks each
        rect(cx - 13, cy - 13, 7, 14);
        rect(cx - 7,  cy + 1,  7, 13);
        rect(cx - 2,  cy - 15, 7, 14);
        rect(cx + 4,  cy - 1,  7, 14);
        fill(255, 118, 104);
        rect(cx + 7,  cy - 12, 6, 12);
        rect(cx + 11, cy, 5, 11);
    },

    "dagger": function (cx, cy) {
        pushMatrix();
        translate(cx, cy);
        rotate(28);
        blade(0, -3, 21, 8, 204, 208, 218);
        hilt(0, 8, 14, 108, 72, 44);
        popMatrix();
    },

    // ---- Spellsword ----
    "spell dagger": function (cx, cy) {
        fill(90, 150, 255, 80);
        ellipse(cx, cy - 2, 30, 32);                // the charge on it: light
        pushMatrix();
        translate(cx, cy);
        rotate(18);
        blade(0, -3, 25, 9, 196, 210, 236);
        fill(140, 196, 255);                        // two runes down the blade
        rect(-3, -10, 6, 4);
        rect(-3, -2, 6, 4);
        hilt(0, 10, 16, 92, 108, 160);
        popMatrix();
    },

    "rune": function (cx, cy) {
        fill(104, 100, 94);   rect(cx - 11, cy - 15, 23, 30);  // the stone
        fill(132, 128, 120);  rect(cx - 7, cy - 12, 10, 24);
        fill(58, 54, 50);     rect(cx - 12, cy + 13, 25, 5);
        var glow = 150 + sin(millis() / 300.0) * 80;
        fill(120, 230, 190, glow);                  // the mark cut into it
        rect(cx - 5, cy - 8, 5, 18);
        rect(cx - 5, cy - 8, 13, 5);
    }
};

// Draws the icon for a move, or a neutral mark if it has none.
$G.draw_move_icon = function (name, cx, cy) {
    var fn = MOVE_ICONS[name];
    if (fn) { fn(cx, cy); return; }
    fill(150, 150, 150);
    rect(cx - 8, cy - 8, 16, 16);
};

}}});
