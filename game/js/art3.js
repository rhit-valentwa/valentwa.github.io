// art3.js — scenery for the expanded world.
//
// House style: everything here is built out of rectangles. No ellipses, no
// polygons. Slopes are staircases of rects, round things are stepped boxes,
// shadows are stacked slabs. The only exceptions in this file are light —
// firelight, the lighthouse lamp, the glow off cursed sap — which stays round
// because light has no edges.

RPG.module(function ($p, $G) { with ($p) { with ($G) {

// ---- rectangle primitives ------------------------------------------------

// A pyramid: narrow at the top, wide at the base, in `steps` rows.
var pyramid = function (x, y, w, h, steps) {
    var sh = h / steps, k;
    for (k = 0; k < steps; k++) {
        var ww = w * (k + 1) / steps;
        rect(x + (w - ww) / 2, y + k * sh, ww, sh + 1);
    }
};

// A ground shadow: two slabs, not a flattened ellipse.
var shadow = function (cx, y, w) {
    fill(28, 26, 24, 80);
    rect(cx - w * 0.5, y, w, 6);
    rect(cx - w * 0.36, y - 4, w * 0.72, 4);
};

// ---- woodland ------------------------------------------------------------

$G.Pine = function (x, y) {
    noStroke();
    fill(58, 40, 22);
    rect(x + 29, y + 100, 12, 30);           // trunk
    fill(20, 84, 38);   rect(x +  2, y + 74, 66, 28);
    fill(26, 98, 44);   rect(x + 10, y + 48, 50, 28);
    fill(32, 112, 50);  rect(x + 18, y + 22, 34, 28);
    fill(38, 126, 56);  rect(x + 26, y -  2, 18, 26);
};

$G.Bush = function (x, y) {
    noStroke();
    fill(20, 88, 36);   rect(x +  2, y + 16, 52, 20);
    fill(30, 110, 46);  rect(x +  8, y +  8, 38, 17);
    fill(42, 132, 56);  rect(x + 14, y + 11, 16, 8);
};

$G.Flowers = function (x, y) {
    noStroke();
    var tint = [[238, 94, 110], [246, 206, 86], [222, 240, 250], [198, 128, 236], [240, 140, 72]];
    for (var k = 0; k < 5; k++) {
        var sx = x + 4 + k * 9, sy = y + 10 - (k % 2) * 4;
        fill(36, 128, 52);
        rect(sx, sy, 3, 16 + (k % 2) * 4);
        fill(tint[k][0], tint[k][1], tint[k][2]);
        rect(sx - 3, sy - 8, 9, 9);
        fill(255, 246, 190);
        rect(sx, sy - 5, 3, 3);
    }
};

$G.Boulder = function (x, y) {
    noStroke();
    fill(28, 26, 24, 70);  rect(x +  6, y + 44, 62, 6);
    fill(84, 82, 78);      rect(x +  2, y + 20, 70, 28);
    fill(108, 106, 102);   rect(x + 10, y +  6, 50, 30);
    fill(136, 134, 128);   rect(x + 18, y + 10, 22, 14);
    fill(58, 86, 50);      rect(x +  4, y + 40, 24, 6);   // moss
};

$G.Stump = function (x, y) {
    noStroke();
    fill(72, 48, 26);   rect(x + 2, y + 10, 36, 24);
    fill(132, 96, 54);  rect(x + 2, y +  4, 36, 10);
    fill(96, 68, 38);   rect(x + 14, y + 6, 12, 6);
};

$G.Mushrooms = function (x, y) {
    noStroke();
    var cap = function (cx, cy, w, r, g, b) {
        fill(228, 220, 198);
        rect(cx - 2, cy, 5, 10);
        fill(r, g, b);
        rect(cx - w * 0.5, cy - 5, w, 7);
        fill(255, 255, 255, 190);
        rect(cx - w * 0.22, cy - 3, 3, 3);
    };
    cap(x + 9, y + 10, 18, 196, 54, 48);
    cap(x + 24, y + 16, 13, 176, 44, 40);
    cap(x + 35, y + 8, 10, 208, 72, 60);
};

$G.Reeds = function (x, y) {
    noStroke();
    for (var k = 0; k < 9; k++) {
        var h = 26 + ((k * 7) % 18);
        fill(96, 136 + (k % 3) * 18, 54);
        rect(x + k * 6, y + 36 - h, 3, h);
        fill(132, 102, 48);
        rect(x + k * 6 - 1, y + 36 - h - 5, 5, 7);
    }
};

// ---- farm and village ----------------------------------------------------

$G.Windmill = function (x, y) {
    noStroke();
    shadow(x + 54, y + 172, 112);
    fill(184, 176, 158);                     // tower, battered in four steps
    rect(x + 30, y + 40, 48, 36);
    rect(x + 24, y + 76, 60, 36);
    rect(x + 18, y + 112, 72, 34);
    rect(x + 12, y + 146, 84, 30);
    fill(158, 150, 132);                     // its shaded half
    rect(x + 30, y + 40, 18, 36);
    rect(x + 24, y + 76, 22, 36);
    rect(x + 18, y + 112, 26, 34);
    rect(x + 12, y + 146, 30, 30);
    fill(120, 60, 46);                       // cap
    pyramid(x + 24, y + 16, 60, 26, 3);
    fill(62, 42, 24);
    rect(x + 44, y + 130, 22, 46);           // door
    fill(140, 190, 230);
    rect(x + 36, y + 86, 16, 16);
    rect(x + 58, y + 86, 16, 16);

    pushMatrix();                            // sails: four rectangles, turning
    translate(x + 54, y + 62);
    rotate((millis() / 60) % 360);
    var k;
    for (k = 0; k < 4; k++) {
        pushMatrix();
        rotate(k * 90);
        fill(72, 52, 32);
        rect(-3, -62, 6, 62);
        fill(226, 220, 200, 220);
        rect(4, -60, 15, 46);
        fill(196, 188, 166, 200);
        rect(4, -60, 15, 14);
        popMatrix();
    }
    fill(52, 48, 44);
    rect(-6, -6, 12, 12);
    popMatrix();
};

$G.Watchtower = function (x, y) {
    noStroke();
    shadow(x + 42, y + 164, 92);
    fill(126, 122, 116);
    rect(x + 12, y + 44, 60, 124);
    fill(150, 146, 138);
    rect(x + 12, y + 44, 22, 124);
    fill(100, 96, 90);
    for (var k = 0; k < 124; k += 18) { rect(x + 12, y + 44 + k, 60, 3); }
    fill(142, 138, 130);                     // crenellations
    rect(x + 4, y + 28, 76, 18);
    fill(96, 92, 86);
    rect(x + 10, y + 16, 12, 14);
    rect(x + 36, y + 16, 12, 14);
    rect(x + 62, y + 16, 12, 14);
    fill(30, 26, 22);
    rect(x + 32, y + 120, 20, 48);           // door
    rect(x + 36, y + 62, 12, 20);            // arrow slit
    fill(176, 48, 44);                       // pennant, stepped to a point
    rect(x + 76, y + 6, 3, 28);
    rect(x + 79, y + 8, 10, 14);
    rect(x + 89, y + 11, 8, 8);
    rect(x + 97, y + 13, 5, 3);
};

// A plank bridge. The only dry way over the river that splits Fondasia.
$G.Bridge = function (x, y, w) {
    noStroke();
    fill(66, 44, 24);
    rect(x, y, w, 96);
    fill(126, 90, 48);
    for (var k = 0; k < w; k += 16) { rect(x + k + 2, y + 6, 11, 84); }
    fill(84, 58, 30);
    rect(x, y, w, 7);
    rect(x, y + 89, w, 7);
    fill(96, 66, 34);                        // handrails
    rect(x, y - 12, w, 6);
    rect(x, y + 102, w, 6);
    for (k = 0; k < w; k += 34) {
        rect(x + k, y - 14, 6, 16);
        rect(x + k, y + 94, 6, 16);
    }
};

$G.Cart = function (x, y) {
    noStroke();
    fill(104, 72, 38);
    rect(x + 6, y + 10, 62, 22);
    fill(136, 96, 52);
    rect(x + 10, y + 14, 54, 6);
    fill(78, 52, 26);
    rect(x, y + 20, 10, 5);
    fill(146, 110, 56);                      // what it is carrying
    rect(x + 14, y + 2, 16, 10);
    rect(x + 34, y + 4, 14, 8);
    fill(64, 44, 24);                        // wheels, as blocked rings
    var wheel = function (cx, cy) {
        fill(64, 44, 24);
        rect(cx - 7, cy - 10, 14, 20);
        rect(cx - 10, cy - 7, 20, 14);
        fill(128, 92, 50);
        rect(cx - 4, cy - 4, 8, 8);
    };
    wheel(x + 20, y + 34);
    wheel(x + 54, y + 34);
};

$G.Haystack = function (x, y) {
    noStroke();
    fill(142, 116, 40, 100);
    rect(x + 2, y + 46, 60, 7);
    fill(196, 164, 62);
    pyramid(x + 2, y + 2, 60, 50, 3);
    fill(222, 192, 86);
    rect(x + 22, y + 10, 16, 42);
    fill(160, 128, 44);
    rect(x + 2, y + 44, 60, 8);
};

$G.Scarecrow = function (x, y) {
    noStroke();
    fill(86, 62, 34);
    rect(x + 16, y + 26, 7, 56);             // post
    rect(x + 2, y + 38, 35, 6);              // arms
    fill(168, 54, 44);                       // shirt
    rect(x + 8, y + 32, 23, 26);
    fill(198, 166, 70);                      // straw
    rect(x + 2, y + 42, 8, 5);
    rect(x + 29, y + 42, 8, 5);
    rect(x + 12, y + 56, 16, 6);
    fill(206, 176, 92);                      // sacking head
    rect(x + 12, y + 12, 17, 20);
    rect(x + 10, y + 16, 21, 12);
    fill(40, 32, 24);
    rect(x + 14, y + 18, 4, 4);
    rect(x + 23, y + 18, 4, 4);
    rect(x + 15, y + 27, 11, 2);
    fill(96, 68, 36);                        // hat
    rect(x + 6, y + 10, 29, 5);
    rect(x + 12, y + 3, 17, 8);
};

$G.Tent = function (x, y) {
    noStroke();
    fill(40, 36, 32, 90);
    rect(x + 2, y + 50, 76, 7);
    fill(176, 160, 128);
    pyramid(x + 2, y + 4, 76, 52, 3);
    fill(148, 132, 102);                     // shaded side
    var k, sh = 52 / 3;
    for (k = 0; k < 3; k++) {
        var ww = 76 * (k + 1) / 3;
        rect(x + 40, y + 4 + k * sh, ww / 2, sh + 1);
    }
    fill(44, 34, 24);                        // the way in
    pyramid(x + 30, y + 24, 20, 32, 3);
    fill(96, 70, 40);
    rect(x + 38, y, 4, 10);
};

$G.Campfire = function (x, y) {
    noStroke();
    fill(70, 66, 60);                        // a ring of stones
    for (var k = 0; k < 6; k++) {
        pushMatrix();
        translate(x + 22, y + 26);
        rotate(k * 60);
        rect(14, -3, 10, 6);
        popMatrix();
    }
    fill(78, 54, 30);
    rect(x + 10, y + 20, 26, 6);
    rect(x + 16, y + 14, 14, 10);
    // light: the one thing here that is allowed to be round
    var f = 8 + sin(millis() / 120.0) * 5;
    fill(250, 140, 40, 60);
    ellipse(x + 22, y + 10, 42 + f, 46 + f);
    fill(250, 170, 50, 170);
    ellipse(x + 22, y + 10, 20, 26 + f);
    fill(255, 232, 150);
    ellipse(x + 22, y + 12, 9, 14);
};

$G.Fieldrow = function (x, y, w) {
    noStroke();
    fill(104, 78, 44);
    rect(x, y, w, 30);
    fill(86, 62, 34);
    for (var k = 0; k < w; k += 12) { rect(x + k, y + 4, 6, 22); }
    fill(78, 132, 52);
    for (k = 6; k < w; k += 12) { rect(x + k, y + 8, 5, 14); }
};

$G.Statue = function (x, y) {
    noStroke();
    shadow(x + 26, y + 82, 60);
    fill(112, 110, 104);
    rect(x + 2, y + 72, 48, 14);
    fill(136, 134, 126);
    rect(x + 8, y + 62, 36, 12);
    fill(166, 164, 156);                     // the figure, cut square
    rect(x + 18, y + 26, 16, 38);
    rect(x + 19, y + 12, 14, 16);
    rect(x + 17, y + 16, 18, 9);
    rect(x + 8, y + 32, 10, 6);              // outstretched arm
    fill(146, 144, 136);
    rect(x + 18, y + 26, 7, 38);
    fill(188, 162, 72);                      // a gilded sword
    rect(x + 36, y + 14, 4, 34);
    rect(x + 31, y + 26, 14, 4);
};

// ---- harbour -------------------------------------------------------------

$G.Lighthouse = function (x, y) {
    noStroke();
    shadow(x + 46, y + 202, 120);
    fill(96, 92, 86);                        // rock base, stepped
    rect(x + 16, y + 178, 60, 12);
    rect(x + 10, y + 188, 72, 12);
    rect(x + 4, y + 198, 84, 10);
    fill(236, 232, 224);                     // tower, battered
    rect(x + 26, y + 46, 40, 34);
    rect(x + 22, y + 80, 48, 34);
    rect(x + 18, y + 114, 56, 34);
    rect(x + 14, y + 148, 64, 32);
    fill(196, 62, 52);                       // its bands
    rect(x + 26, y + 60, 40, 18);
    rect(x + 22, y + 98, 48, 18);
    rect(x + 18, y + 136, 56, 18);
    fill(210, 206, 198);                     // shaded half
    rect(x + 26, y + 46, 14, 34);
    rect(x + 22, y + 80, 16, 34);
    rect(x + 18, y + 114, 18, 34);
    rect(x + 14, y + 148, 20, 32);
    fill(60, 58, 54);                        // gallery and lamp room
    rect(x + 16, y + 38, 60, 10);
    fill(44, 42, 38);
    rect(x + 24, y + 12, 44, 28);
    fill(70, 66, 60);                        // cap
    pyramid(x + 20, y - 6, 52, 20, 3);
    fill(40, 44, 54);
    rect(x + 36, y + 162, 20, 18);           // door
    // light
    var beam = 120 + sin(millis() / 500.0) * 90;
    fill(255, 240, 160, beam);
    rect(x + 30, y + 16, 32, 20);
    fill(255, 252, 220);
    rect(x + 38, y + 20, 16, 12);
    fill(255, 238, 150, beam * 0.3);
    ellipse(x + 46, y + 26, 150, 54);
};

$G.Warehouse = function (x, y, w, h) {
    noStroke();
    fill(40, 36, 32, 90);
    rect(x + 4, y + 8, w, h);
    fill(104, 96, 84);                       // stone base
    rect(x, y + h * 0.5, w, h * 0.5);
    fill(122, 86, 46);                       // plank upper
    rect(x, y + h * 0.22, w, h * 0.3);
    var k;
    fill(96, 66, 34);
    for (k = 0; k < w; k += 18) { rect(x + k, y + h * 0.22, 4, h * 0.3); }
    fill(70, 58, 44);                        // roof
    rect(x - 8, y, w + 16, h * 0.24);
    fill(92, 78, 58);
    rect(x - 8, y, w + 16, 6);
    fill(48, 34, 20);                        // big doors
    rect(x + w / 2 - 22, y + h - 40, 44, 40);
    fill(70, 52, 30);
    rect(x + w / 2 - 2, y + h - 40, 4, 40);
    fill(150, 190, 220);
    rect(x + 12, y + h * 0.6, 14, 12);
    rect(x + w - 26, y + h * 0.6, 14, 12);
};

$G.Anchor = function (x, y) {
    noStroke();
    fill(72, 76, 82);
    rect(x + 16, y + 6, 6, 42);              // shank
    rect(x + 6, y + 16, 26, 5);              // stock
    rect(x + 14, y, 10, 10);                 // ring, as a square loop
    rect(x + 12, y + 2, 14, 6);
    fill(40, 44, 50);
    rect(x + 17, y + 3, 4, 4);
    fill(72, 76, 82);                        // flukes, stepped
    rect(x + 10, y + 42, 18, 5);
    rect(x + 6, y + 38, 6, 8);
    rect(x + 26, y + 38, 6, 8);
    rect(x + 2, y + 34, 5, 6);
    rect(x + 31, y + 34, 5, 6);
    rect(x + 12, y + 47, 14, 5);
};

$G.CrabPot = function (x, y) {
    noStroke();
    fill(96, 72, 44);
    rect(x + 2, y + 10, 34, 20);
    fill(142, 112, 66);
    var k;
    for (k = 0; k < 34; k += 7) { rect(x + 2 + k, y + 10, 3, 20); }
    for (k = 0; k < 20; k += 7) { rect(x + 2, y + 10 + k, 34, 3); }
    fill(78, 58, 34);
    rect(x + 2, y + 6, 34, 6);
    rect(x + 8, y + 3, 22, 5);
    fill(182, 72, 48);
    rect(x + 26, y + 3, 9, 5);
};

$G.RopeCoil = function (x, y) {
    noStroke();
    fill(168, 148, 108);
    rect(x + 2, y + 5, 32, 13);
    rect(x + 6, y + 2, 24, 19);
    fill(196, 176, 134);
    rect(x + 8, y + 7, 20, 9);
    fill(150, 130, 92);
    rect(x + 14, y + 9, 8, 5);
};

$G.Wreck = function (x, y) {
    noStroke();
    fill(30, 28, 26, 80);
    rect(x + 6, y + 64, 112, 8);
    fill(62, 46, 30);                        // broken hull, stepped
    rect(x + 6, y + 50, 112, 20);
    rect(x + 12, y + 40, 100, 12);
    rect(x + 20, y + 32, 84, 10);
    rect(x + 34, y + 26, 62, 8);
    fill(88, 66, 42);
    rect(x + 20, y + 42, 86, 22);
    rect(x + 30, y + 34, 66, 10);
    fill(52, 38, 24);                        // ribs
    var k;
    for (k = 0; k < 5; k++) { rect(x + 30 + k * 16, y + 34 + k, 5, 30 - k * 2); }
    fill(70, 52, 32);                        // snapped mast, leaning in steps
    for (k = 0; k < 6; k++) { rect(x + 54 - k * 5, y + 30 - k * 10, 8, 12); }
    fill(188, 182, 166, 150);                // rag of sail
    rect(x + 28, y - 14, 26, 10);
    rect(x + 30, y - 4, 20, 10);
    rect(x + 32, y + 6, 12, 8);
};

// ---- the cursed island ---------------------------------------------------

$G.Crypt = function (x, y) {
    noStroke();
    fill(16, 14, 20, 110);
    rect(x + 6, y + 10, 110, 94);
    fill(86, 84, 80);
    rect(x, y + 28, 110, 76);
    fill(104, 102, 96);
    rect(x, y + 28, 110, 10);
    var k;
    fill(70, 68, 64);
    for (k = 0; k < 110; k += 22) { rect(x + k, y + 40, 4, 64); }
    fill(96, 94, 88);                        // pediment, stepped
    rect(x - 8, y + 24, 126, 8);
    rect(x + 4, y + 16, 102, 8);
    rect(x + 20, y + 8, 70, 8);
    rect(x + 38, y + 2, 34, 8);
    fill(72, 70, 66);
    rect(x + 55, y + 2, 51, 30);
    fill(10, 8, 12);                         // the doorway
    rect(x + 40, y + 56, 30, 48);
    // light: whatever is burning down there
    fill(58, 150, 110, 120 + sin(millis() / 400.0) * 50);
    rect(x + 46, y + 64, 18, 40);
    fill(44, 50, 40);
    rect(x, y + 98, 110, 6);
};

$G.BoneArch = function (x, y) {
    noStroke();
    fill(206, 202, 188);                     // uprights, stepped inward
    var k;
    for (k = 0; k < 5; k++) {
        rect(x + 2 + k * 4, y + 92 - k * 18, 14, 20);
        rect(x + 56 - k * 4, y + 92 - k * 18, 14, 20);
    }
    fill(184, 180, 166);
    rect(x + 18, y + 8, 36, 9);              // the span
    fill(222, 218, 204);                     // a skull set in it
    rect(x + 27, y - 4, 18, 14);
    rect(x + 29, y + 8, 14, 5);
    fill(20, 16, 22);
    rect(x + 31, y, 4, 5);
    rect(x + 38, y, 4, 5);
    rect(x + 34, y + 9, 5, 3);
    fill(176, 172, 158);
    rect(x + 2, y + 88, 16, 5);
    rect(x + 56, y + 88, 16, 5);
};

$G.Altar = function (x, y) {
    noStroke();
    fill(14, 10, 18, 110);
    rect(x + 4, y + 54, 72, 7);
    fill(72, 68, 78);
    rect(x + 6, y + 44, 68, 16);
    fill(92, 88, 100);
    rect(x + 14, y + 26, 52, 20);
    fill(58, 54, 64);
    rect(x + 14, y + 26, 52, 5);
    // light
    var glow = 120 + sin(millis() / 340.0) * 70;
    fill(150, 60, 220, glow * 0.4);
    ellipse(x + 40, y + 20, 56, 44);
    fill(196, 110, 250, glow);
    ellipse(x + 40, y + 16, 16, 30);
    fill(236, 206, 255);
    ellipse(x + 40, y + 20, 8, 12);
};

$G.RunicCircle = function (x, y) {
    noStroke();
    var glow = 90 + sin(millis() / 260.0) * 50;
    // the glow is light; the ring itself is cut stone, so it is rectangles
    fill(130, 70, 200, glow * 0.35);
    ellipse(x + 50, y + 30, 104, 56);
    fill(170, 110, 240, glow + 50);
    var k;
    for (k = 0; k < 12; k++) {
        pushMatrix();
        translate(x + 50, y + 30);
        rotate(k * 30);
        rect(40, -3, 11, 5);                 // the ring, as set stones
        rect(26, -2, 7, 4);
        popMatrix();
    }
    fill(206, 160, 255, glow + 70);
    rect(x + 44, y + 22, 12, 4);
    rect(x + 48, y + 18, 4, 24);
};

$G.Gibbet = function (x, y) {
    noStroke();
    fill(58, 44, 28);
    rect(x + 4, y + 10, 8, 86);              // post
    rect(x + 4, y + 10, 44, 7);              // arm
    fill(44, 34, 22);
    rect(x + 10, y + 17, 10, 8);             // brace
    fill(80, 78, 74);                        // the cage
    rect(x + 38, y + 17, 3, 16);
    rect(x + 30, y + 32, 22, 4);
    rect(x + 30, y + 58, 22, 4);
    rect(x + 30, y + 34, 3, 26);
    rect(x + 49, y + 34, 3, 26);
    rect(x + 39, y + 34, 3, 26);
    fill(214, 210, 196);                     // and what is in it
    rect(x + 35, y + 37, 13, 11);
    rect(x + 37, y + 46, 9, 4);
    fill(24, 20, 26);
    rect(x + 37, y + 40, 3, 4);
    rect(x + 43, y + 40, 3, 4);
    fill(196, 192, 178);
    rect(x + 37, y + 51, 9, 3);
    rect(x + 38, y + 56, 7, 3);
};

$G.CursedTree = function (x, y) {
    noStroke();
    fill(34, 26, 30);
    rect(x + 20, y + 44, 16, 74);
    // branches, climbing away in steps instead of sweeping
    var k;
    for (k = 0; k < 4; k++) {
        rect(x + 16 - k * 4, y + 56 - k * 7, 8, 8);
        rect(x + 34 + k * 6, y + 54 - k * 8, 8, 8);
    }
    rect(x + 24, y + 10, 9, 40);
    rect(x + 22, y + 8, 12, 8);
    // light: sap that should not glow
    var glow = 90 + sin(millis() / 300.0) * 50;
    fill(90, 230, 160, glow);
    ellipse(x + 6, y + 32, 12, 12);
    ellipse(x + 58, y + 28, 10, 10);
    ellipse(x + 28, y + 8, 11, 11);
    fill(200, 255, 230, glow + 50);
    ellipse(x + 6, y + 32, 4, 4);
    ellipse(x + 28, y + 8, 4, 4);
    fill(28, 22, 26);
    rect(x + 12, y + 112, 32, 6);
};

// ---- creatures -----------------------------------------------------------
//
// Animals, not people: they are blocked out like everything else.

$G.Wolf = function (x, y) {
    noStroke();
    fill(30, 30, 34, 80);
    rect(x + 4, y + 42, 56, 6);
    fill(84, 86, 94);                        // body
    rect(x + 10, y + 16, 40, 20);
    fill(68, 70, 78);
    rect(x + 10, y + 26, 40, 10);
    fill(84, 86, 94);                        // legs
    rect(x + 12, y + 34, 7, 12);
    rect(x + 24, y + 34, 7, 12);
    rect(x + 40, y + 34, 7, 12);
    fill(96, 98, 106);                       // head and muzzle
    rect(x + 44, y + 12, 18, 15);
    rect(x + 62, y + 17, 10, 8);
    fill(72, 74, 82);                        // ears
    rect(x + 46, y + 4, 6, 9);
    rect(x + 56, y + 4, 6, 9);
    fill(240, 196, 60);                      // eye
    rect(x + 56, y + 17, 4, 4);
    fill(236, 236, 240);                     // teeth
    rect(x + 64, y + 23, 3, 3);
    fill(68, 70, 78);                        // tail
    rect(x - 2, y + 14, 12, 7);
    rect(x - 8, y + 11, 8, 7);
};

$G.Boar = function (x, y) {
    noStroke();
    fill(30, 26, 22, 80);
    rect(x + 4, y + 44, 56, 6);
    fill(84, 64, 44);
    rect(x + 8, y + 16, 42, 24);
    fill(68, 50, 34);
    rect(x + 8, y + 16, 42, 7);              // bristled back
    var k;
    fill(52, 38, 26);
    for (k = 0; k < 40; k += 7) { rect(x + 10 + k, y + 10, 3, 8); }
    fill(76, 56, 38);
    rect(x + 12, y + 38, 8, 10);
    rect(x + 36, y + 38, 8, 10);
    fill(92, 70, 48);                        // head
    rect(x + 48, y + 16, 20, 24);
    rect(x + 66, y + 24, 6, 10);
    fill(60, 44, 30);
    rect(x + 66, y + 26, 6, 6);
    fill(234, 230, 214);                     // tusks
    rect(x + 66, y + 30, 5, 4);
    rect(x + 70, y + 25, 4, 6);
    fill(230, 180, 60);
    rect(x + 58, y + 22, 4, 4);
};

}}});
