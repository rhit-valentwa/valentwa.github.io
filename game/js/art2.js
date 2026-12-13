// art2.js — scenery built for Cape Point and the Island of Lost Hope.
//
// Same conventions as art.js: every prop takes a top-left (x, y) already in
// screen space (the caller has added the camera offset), draws with flat fills,
// and leaves the renderer on noStroke() when it is done.

RPG.module(function ($p, $G) { with ($p) { with ($G) {

// ---- anchored aliases for the original props ------------------------------
//
// art.js's props do not draw at the (x, y) you pass them: Tree1 puts its
// trunk 148px right and 194px down from its origin, soldier() is offset by
// (194, 174), and so on — artefacts of art pasted out of a bigger sketch.
// Placing them by eye in a new map is guesswork, so these wrappers take the
// top-left of what you actually see. Offsets are the measured bounding boxes.

$G.TreeAt    = function (x, y) { Tree1(x - 101, y - 113); };
$G.GrassAt   = function (x, y) { grass(x + 7, y + 54); };
$G.StonesAt  = function (x, y) { Stones(x - 81, y - 100); };
$G.SoldierAt = function (x, y) { soldier(x - 194, y - 174); };
$G.SkelAt    = function (x, y) { skel(x - 183, y - 185); };
$G.HouseAt   = function (x, y) { House(x - 100, y - 83); };
$G.TorchAt   = function (x, y) { Torch(x - 100, y - 100); };


// ---- grass, blade by blade -----------------------------------------------
//
// art.js's grass() paints a clump 99 wide and 123 tall in one go. Sorted as a
// single object that is taller than the player, so blades rooted well above
// your feet would still be drawn in front of you — grass apparently floating
// across your chest. Each blade is its own prop instead, sorting on where it
// actually meets the ground, so only the blades genuinely in front of you
// overlap you. The geometry is lifted from grass() unchanged (its negative
// widths normalised), so a clump looks exactly as it always did.

$G.Blade = function (x, y, w, h) {
    stroke(0, 0, 0);
    fill(57, 255, 13);
    rect(x, y, w, h);
    noStroke();
};

var BLADES = [
    [32, 0, 5, 49],
    [13, 0, 6, 29],
    [22, 37, 4, 18],
    [48, 30, 4, 29],
    [56, 0, 5, 36],
    [43, 0, 6, 29],
    [22, 37, 4, 18],
    [48, 30, 4, 29],
    [71, -15, 5, 49],
    [13, 0, 6, 29],
    [22, 37, 4, 18],
    [48, 30, 4, 29],
    [56, 0, 5, 36],
    [23, -19, 5, 29],
    [66, 37, 4, 18],
    [55, -32, 4, 29],
    [75, 51, 4, 18],
    [48, 30, 4, 29],
    [80, 0, 5, 36],
    [43, 0, 6, 29],
    [39, 37, 4, 18],
    [48, 30, 4, 29],
    [4, -17, 5, 49],
    [36, 0, 6, 29],
    [10, 44, 4, 18],
    [48, 30, 4, 29],
    [37, -44, 7, 36],
    [23, -54, 5, 29],
    [88, 37, 4, 18],
    [-7, -32, 4, 29]
];

// grass(x, y) draws at these offsets; GrassAt(x, y) is grass(x + 7, y + 54).
$G.grass_blades = function (x, y) {
    var out = [], k;
    for (k = 0; k < BLADES.length; k++) {
        out.push({ f: "Blade", x: x + BLADES[k][0], y: y + BLADES[k][1],
                   a: [BLADES[k][2], BLADES[k][3]] });
    }
    return out;
};

// Swaps every grass clump in a prop list for its blades. Run once, at boot.
$G.expand_grass = function (list) {
    if (!list) { return list; }
    var out = [], k;
    for (k = 0; k < list.length; k++) {
        var it = list[k];
        if (it.f === "grass") {
            out = out.concat(grass_blades(it.x, it.y));
        } else if (it.f === "GrassAt") {
            out = out.concat(grass_blades(it.x + 7, it.y + 54));
        } else {
            out.push(it);
        }
    }
    return out;
};

// ---- ground ---------------------------------------------------------------

$G.Road = function (x, y, w, h) {
    noStroke();
    fill(122, 104, 74);
    rect(x, y, w, h);
    fill(99, 84, 60);
    for (var k = 0; k < h; k += 14) {
        rect(x + ((k % 28 === 0) ? 4 : 12), y + k, w - 20, 5);
    }
};

$G.Sand = function (x, y, w, h) {
    noStroke();
    fill(226, 206, 150);
    rect(x, y, w, h);
    fill(208, 187, 132);
    for (var k = 0; k < w; k += 37) {
        rect(x + k, y + (k % 74 === 0 ? 9 : 26), 18, 6);
    }
};

// Open water. The wave rows slide so the sea is not a dead block of blue.
//
// A sea big enough to ring an island is mostly off-screen, so the wave detail
// is clipped to the 400x400 view before it is drawn — otherwise a 2000x2000
// expanse costs a couple of thousand rects a frame to draw nothing visible.
$G.Sea = function (x, y, w, h) {
    noStroke();
    fill(14, 48, 150);
    rect(x, y, w, h);

    var x0 = max(x, -40), x1 = min(x + w, 440);
    var y0 = max(y, -40), y1 = min(y + h, 440);
    if (x1 <= x0 || y1 <= y0) { return; }

    var drift = (millis() / 60) % 60;
    fill(70, 120, 225, 150);

    // step along the sea's own grid, so the waves do not swim as you walk
    var first = floor((y0 - y) / 42) * 42;
    for (var row = first; row < y1 - y; row += 42) {
        var off = ((row % 84 === 0) ? drift : 60 - drift);
        var cfirst = floor((x0 - x - off) / 60) * 60;
        for (var cx = cfirst; cx < x1 - x; cx += 60) {
            rect(x + cx + off, y + row + 14, 26, 4);
        }
    }
};

$G.Cliff = function (x, y, w, h) {
    noStroke();
    fill(96, 92, 88);
    rect(x, y, w, h);
    fill(126, 121, 115);
    rect(x, y, w, 9);
    fill(72, 69, 66);
    for (var k = 0; k < w; k += 31) {
        rect(x + k + 5, y + 16, 17, h - 22);
    }
};

// ---- harbour --------------------------------------------------------------

$G.Dock = function (x, y, w, h) {
    noStroke();
    fill(104, 72, 38);
    rect(x, y, w, h);
    fill(134, 96, 52);
    for (var k = 0; k < w; k += 18) {
        rect(x + k + 2, y + 3, 13, h - 6);
    }
    fill(74, 50, 24);
    rect(x, y, w, 4);
    rect(x, y + h - 4, w, 4);
};

$G.Boat = function (x, y) {
    noStroke();
    fill(88, 58, 30);
    rect(x + 4, y + 26, 74, 26);
    fill(120, 82, 44);
    rect(x + 10, y + 30, 62, 15);
    fill(66, 43, 22);
    rect(x + 36, y - 22, 6, 50);
    fill(238, 236, 225);
    rect(x + 42, y - 20, 28, 38);
    fill(205, 202, 190);
    rect(x + 42, y - 2, 28, 8);
};

// The ferry: bigger, with a lantern, so it reads as the one you can board.
$G.Ferry = function (x, y) {
    noStroke();
    fill(70, 46, 24);
    rect(x, y + 20, 104, 40);
    fill(112, 76, 40);
    rect(x + 7, y + 26, 90, 24);
    fill(58, 38, 20);
    rect(x + 48, y - 40, 7, 62);
    fill(224, 220, 206);
    rect(x + 55, y - 38, 36, 52);
    fill(196, 192, 178);
    rect(x + 55, y - 12, 36, 10);
    fill(255, 196, 60, 180);
    ellipse(x + 20, y + 10, 18, 18);
    fill(255, 232, 150);
    rect(x + 17, y + 6, 6, 8);
};

$G.Crate = function (x, y) {
    noStroke();
    fill(120, 84, 44);
    rect(x, y, 30, 30);
    fill(92, 63, 31);
    rect(x + 3, y + 3, 24, 24);
    fill(141, 101, 56);
    rect(x + 3, y + 13, 24, 5);
    rect(x + 12, y + 3, 5, 24);
};

$G.Barrel = function (x, y) {
    noStroke();
    fill(104, 70, 36);
    rect(x, y, 24, 32);
    fill(142, 102, 56);
    rect(x, y + 6, 24, 5);
    rect(x, y + 21, 24, 5);
    fill(80, 53, 26);
    rect(x, y, 24, 4);
};

// Drying nets on a rack.
$G.Net = function (x, y) {
    noStroke();
    fill(86, 60, 30);
    rect(x, y, 5, 44);
    rect(x + 52, y, 5, 44);
    rect(x, y, 57, 5);
    fill(206, 200, 170, 190);
    for (var c = 0; c < 52; c += 9) { rect(x + c + 4, y + 6, 2, 34); }
    for (var r = 0; r < 34; r += 9) { rect(x + 4, y + r + 6, 50, 2); }
};

// ---- buildings ------------------------------------------------------------

// A plain building. Roof colour is passed so a row of them does not look cloned.
$G.Hut = function (x, y, w, h, rr, rg, rb) {
    noStroke();
    fill(rr * 0.45, rg * 0.45, rb * 0.45);
    rect(x + 3, y + 3, w, h);          // shadow
    fill(176, 148, 112);
    rect(x, y + h * 0.42, w, h * 0.58);
    fill(152, 126, 94);
    for (var k = 0; k < w; k += 16) { rect(x + k, y + h * 0.42, 3, h * 0.58); }
    fill(rr, rg, rb);
    rect(x - 6, y, w + 12, h * 0.46);  // roof
    fill(rr * 0.7, rg * 0.7, rb * 0.7);
    rect(x - 6, y + h * 0.46 - 6, w + 12, 6);
    fill(62, 40, 20);                  // door
    rect(x + w / 2 - 11, y + h - 34, 22, 34);
    fill(140, 190, 230);               // windows
    rect(x + 10, y + h * 0.58, 18, 16);
    rect(x + w - 28, y + h * 0.58, 18, 16);
    fill(225, 240, 255);
    rect(x + 10, y + h * 0.58, 18, 7);
    rect(x + w - 28, y + h * 0.58, 18, 7);
};

$G.Market = function (x, y, rr, rg, rb) {
    noStroke();
    fill(96, 66, 34);
    rect(x, y + 20, 5, 46);
    rect(x + 69, y + 20, 5, 46);
    fill(120, 84, 44);
    rect(x, y + 40, 74, 10);
    fill(rr, rg, rb);
    rect(x - 6, y + 8, 86, 16);
    fill(rr * 0.75, rg * 0.75, rb * 0.75);
    for (var k = 0; k < 86; k += 20) { rect(x - 6 + k, y + 8, 10, 16); }
    fill(205, 60, 50);  rect(x + 10, y + 32, 10, 9);
    fill(230, 180, 40); rect(x + 28, y + 32, 10, 9);
    fill(70, 150, 60);  rect(x + 46, y + 32, 10, 9);
};

$G.Well = function (x, y) {
    noStroke();
    fill(104, 100, 96);                     // a square well head, stepped
    rect(x + 4, y + 24, 44, 24);
    rect(x, y + 30, 52, 12);
    fill(38, 44, 58);                       // the shaft
    rect(x + 12, y + 26, 28, 18);
    rect(x + 8, y + 30, 36, 10);
    fill(126, 121, 115);
    rect(x + 2, y + 30, 48, 10);
    fill(88, 60, 30);
    rect(x + 4, y - 6, 5, 36);
    rect(x + 44, y - 6, 5, 36);
    fill(122, 60, 44);
    rect(x - 2, y - 16, 56, 12);
};

$G.Fence = function (x, y, len) {
    noStroke();
    fill(118, 88, 52);
    rect(x, y + 6, len, 4);
    rect(x, y + 17, len, 4);
    fill(92, 66, 36);
    for (var k = 0; k < len; k += 22) { rect(x + k, y, 5, 28); }
};

$G.Sign = function (x, y, label) {
    noStroke();
    fill(86, 58, 28);
    rect(x + 14, y + 20, 6, 30);
    fill(146, 110, 62);
    rect(x - 6, y, 54, 24);
    fill(60, 40, 18);
    textSize(9);
    textAlign(CENTER, CENTER);
    text(label, x + 21, y + 12);
};

// Cheaper than Torch(): one glow, not 88 stacked ellipses.
$G.Lamp = function (x, y) {
    noStroke();
    fill(58, 54, 50);
    rect(x + 5, y + 16, 6, 44);
    fill(70, 66, 60);
    rect(x, y + 56, 16, 5);
    var flicker = 10 + sin(millis() / 180.0) * 3;
    fill(255, 170, 40, 55);
    ellipse(x + 8, y + 12, 34 + flicker, 34 + flicker);
    fill(255, 210, 90, 110);
    ellipse(x + 8, y + 12, 20, 20);
    fill(255, 244, 190);
    ellipse(x + 8, y + 12, 10, 12);
};

// ---- people ---------------------------------------------------------------

// A townsperson. Same build as the original soldier(), different kit.
$G.Villager = function (x, y, sr, sg, sb) {
    noStroke();
    fill(48, 38, 28);
    rect(x + 14, y + 50, 6, 20);
    rect(x, y + 50, 6, 20);
    fill(sr, sg, sb);
    rect(x, y, 20, 50);
    fill(255, 217, 161);
    rect(x - 5, y + 14, 5, 25);
    rect(x + 20, y + 14, 5, 25);
    ellipse(x + 10, y, 25, 30);
    fill(255, 255, 255);
    rect(x + 1, y - 4, 6, 3);
    rect(x + 12, y - 4, 6, 3);
    fill(40, 40, 60);
    rect(x + 4, y - 4, 3, 3);
    rect(x + 12, y - 4, 3, 3);
    fill(0, 0, 0);
    rect(x + 3, y + 4, 13, 1);
    fill(sr * 0.6, sg * 0.6, sb * 0.6);
    rect(x - 4, y - 12, 28, 6);
};

// ---- the cursed island ----------------------------------------------------

$G.DeadTree = function (x, y) {
    noStroke();
    fill(52, 40, 32);
    rect(x + 18, y + 30, 13, 70);
    rect(x + 2, y + 42, 18, 6);
    rect(x + 30, y + 30, 18, 6);
    rect(x - 2, y + 24, 8, 22);
    rect(x + 44, y + 10, 7, 24);
    rect(x + 22, y + 6, 6, 30);
    fill(40, 30, 24);
    rect(x + 8, y + 58, 10, 5);
    rect(x + 31, y + 70, 10, 5);
};

$G.Grave = function (x, y) {
    noStroke();
    fill(46, 36, 30);                       // the mound, as slabs
    rect(x - 6, y + 40, 42, 6);
    rect(x - 2, y + 36, 34, 5);
    fill(142, 140, 134);
    rect(x, y, 30, 42);
    fill(120, 118, 112);
    rect(x + 11, y - 9, 8, 12);
    rect(x, y - 2, 30, 7);
    fill(86, 85, 80);
    rect(x + 6, y + 14, 18, 3);
    rect(x + 6, y + 22, 18, 3);
};

$G.Bones = function (x, y) {
    noStroke();
    fill(206, 203, 190);
    rect(x, y + 10, 30, 5);
    rect(x + 6, y + 18, 26, 5);
    rect(x - 1, y - 2, 14, 11);             // a square skull
    rect(x + 1, y + 7, 10, 4);
    fill(60, 56, 52);
    rect(x + 1, y + 1, 3, 4);
    rect(x + 8, y + 1, 3, 4);
};

$G.Ruin = function (x, y, w, h) {
    noStroke();
    fill(74, 72, 68);
    rect(x, y, w, h);
    fill(96, 94, 89);
    for (var k = 0; k < w; k += 26) {
        rect(x + k + 3, y + 4, 19, h / 2 - 6);
        rect(x + k + 12, y + h / 2 + 2, 19, h / 2 - 6);
    }
    fill(38, 44, 36);           // moss
    rect(x, y + h - 6, w, 6);
};

$G.Obelisk = function (x, y) {
    noStroke();
    fill(26, 22, 32);                       // shadow, as slabs
    rect(x - 10, y + 115, 72, 6);
    rect(x - 4, y + 111, 60, 4);
    rect(x - 4, y + 121, 60, 4);
    fill(44, 36, 56);
    rect(x + 6, y + 100, 42, 20);
    fill(58, 46, 74);
    rect(x + 12, y, 30, 104);
    fill(40, 30, 54);
    rect(x + 12, y, 9, 104);
    var pulse = 90 + sin(millis() / 320.0) * 55;
    fill(150, 60, 220, pulse);
    rect(x + 22, y + 24, 10, 54);
    fill(220, 170, 255, pulse);
    rect(x + 25, y + 32, 4, 38);
};

$G.Brazier = function (x, y) {
    noStroke();
    fill(52, 50, 46);
    rect(x + 8, y + 26, 8, 28);
    rect(x + 2, y + 50, 20, 6);
    fill(70, 68, 62);
    rect(x, y + 18, 24, 12);
    var f = 8 + sin(millis() / 110.0) * 4;
    fill(70, 255, 140, 45);
    ellipse(x + 12, y + 10, 40 + f, 44 + f);
    fill(120, 255, 170, 120);
    ellipse(x + 12, y + 10, 20, 26 + f);
    fill(226, 255, 236);
    ellipse(x + 12, y + 12, 8, 13);
};

$G.CaveMouth = function (x, y) {
    noStroke();
    fill(70, 66, 62);
    rect(x, y, 120, 96);
    fill(92, 88, 82);
    rect(x, y, 120, 12);
    rect(x + 4, y + 14, 26, 82);
    rect(x + 90, y + 14, 26, 82);
    fill(10, 8, 12);
    rect(x + 34, y + 22, 52, 74);
    fill(4, 3, 6);                          // the dark of the mouth
    rect(x + 36, y + 18, 48, 14);
    rect(x + 42, y + 14, 36, 8);
};

}}});
