// intro.js — the backstory, told as an illustrated slideshow.
//
// This used to be two enormous text() calls dumped over the menu's smoke: the
// whole creation myth as one unreadable wall. The same story is told here in
// ten panels, each with a drawn scene above it and a line or two underneath.
//
// The prose is the original author's, split across the slides. Two broken
// phrases were repaired where the split made them stand out ("and he numerous
// gods comitted" -> "and he had numerous gods committed", and a lower-case
// "saather"); nothing else was reworded.

RPG.module(function ($p, $G) { with ($p) { with ($G) {

// The illustration panel. Everything below is drawn relative to these.
var PX = 30, PY = 34, PW = 340, PH = 178;
var CX = PX + PW / 2, CY = PY + PH / 2;

// A blocky disc: rows of rects stepping round a circle. Used wherever the
// panels need something round that is not light and not a person.
var blockDisc = function (cx, cy, d, rows) {
    var k, r = d / 2, rh = d / rows;
    for (k = 0; k < rows; k++) {
        var yy = -r + k * rh + rh / 2;
        var hw = sqrt(max(0, r * r - yy * yy));
        rect(cx - hw, cy - r + k * rh, hw * 2, rh + 1);
    }
};

// Deterministic pseudo-random, so stars and crowds hold still between frames
// instead of boiling the way random() would.
var rnd = function (i) {
    var v = sin(i * 12.9898 + 78.233) * 43758.5453;
    return v - floor(v);
};

// Several panels draw light that spills well past the frame (throne rays,
// portal rings). Processing.js has no clip(), so reach the 2D context it is
// drawing into: the engine's scale() is already on that context, so a rect in
// panel coordinates clips exactly where it should.
var clipTo = function (x, y, w, h, fn) {
    var ctx = $p.externals.context;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    fn();
    ctx.restore();
};
var clipped = function (fn) { clipTo(PX, PY, PW, PH, fn); };

// ---- shared pieces -------------------------------------------------------

var starfield = function (count, seed) {
    for (var i = 0; i < count; i++) {
        var tw = 150 + sin(millis() / 700.0 + i) * 100;
        fill(255, 255, 255, 60 + rnd(i + seed + 300) * tw * 0.6);
        var s = 1 + rnd(i + seed + 200) * 1.8;
        rect(PX + rnd(i + seed) * PW, PY + rnd(i + seed + 100) * PH, s, s);
    }
};

// A small standing figure — the crowd-filler for hosts and mortals.
var figure = function (x, y, h, r, g, b) {
    var w = h * 0.34;
    fill(r, g, b);
    rect(x - w / 2, y - h + h * 0.26, w, h * 0.74);
    ellipse(x, y - h + h * 0.13, w * 1.05, h * 0.28);
};

var glow = function (x, y, d, r, g, b, a) {
    fill(r, g, b, a * 0.28);
    ellipse(x, y, d, d);
    fill(r, g, b, a * 0.55);
    ellipse(x, y, d * 0.6, d * 0.6);
    fill(min(255, r + 40), min(255, g + 40), min(255, b + 40), a);
    ellipse(x, y, d * 0.26, d * 0.26);
};

// ---- the ten panels ------------------------------------------------------

// I. the void before the world
var artVoid = function () {
    fill(6, 6, 14);
    rect(PX, PY, PW, PH);
    fill(42, 32, 84, 60);
    rect(CX - 145, CY - 26, 250, 72);
    rect(CX - 120, CY - 50, 200, 120);
    fill(66, 44, 116, 45);
    rect(CX - 15, CY - 63, 150, 52);
    rect(CX + 5, CY - 80, 110, 86);
    starfield(80, 0);

    for (var k = 0; k < 6; k++) {
        var gx = PX + 54 + k * 47;
        var gy = CY + sin(k * 1.7 + millis() / 1400.0) * 20;
        glow(gx, gy, 30 + sin(millis() / 600.0 + k) * 4, 255, 216, 130, 150);
    }
};

// II. Yoljif on the throne
var artThrone = function () {
    fill(26, 22, 46);
    rect(PX, PY, PW, PH);

    var ty = CY + 18;
    fill(255, 208, 110, 22);
    for (var k = 0; k < 12; k++) {
        pushMatrix();
        translate(CX, ty);
        rotate(k * 30 + sin(millis() / 2200.0) * 5);
        beginShape();
        vertex(0, 0); vertex(-13, -230); vertex(13, -230);
        endShape();
        popMatrix();
    }

    fill(64, 54, 38);  rect(CX - 92, ty + 40, 184, 14);
    fill(88, 74, 50);  rect(CX - 70, ty + 26, 140, 16);

    fill(132, 104, 36); rect(CX - 36, ty - 50, 72, 80);
    fill(178, 142, 52); rect(CX - 28, ty - 42, 56, 64);
    fill(112, 88, 30);  rect(CX - 42, ty + 20, 84, 10);

    fill(255, 240, 200, 110);
    ellipse(CX, ty - 56, 54, 56);
    fill(246, 214, 120); rect(CX - 15, ty - 42, 30, 56);
    fill(255, 232, 172); ellipse(CX, ty - 56, 27, 31);
    fill(255, 214, 70);
    rect(CX - 15, ty - 74, 30, 7);
    rect(CX - 13, ty - 82, 5, 9);
    rect(CX - 2,  ty - 85, 5, 12);
    rect(CX + 9,  ty - 82, 5, 9);
};

// III. Saather and the gods who followed him
var artSaather = function () {
    fill(13, 10, 22);
    rect(PX, PY, PW, PH);
    starfield(30, 900);

    fill(27, 21, 42);
    for (var k = 0; k < 10; k++) {
        var h = 46 + rnd(k + 40) * 30;
        figure(PX + 24 + k * 34, PY + PH - 14, h, 27, 21, 42);
    }

    var sy = CY + 34;
    fill(84, 32, 134, 60);  ellipse(CX, sy - 42, 168, 168);
    fill(110, 40, 170, 45); ellipse(CX, sy - 42, 110, 110);

    fill(17, 13, 30);
    beginShape();
    vertex(CX - 42, sy + 24); vertex(CX - 27, sy - 44); vertex(CX - 15, sy - 62);
    vertex(CX + 15, sy - 62); vertex(CX + 27, sy - 44); vertex(CX + 42, sy + 24);
    endShape();
    fill(9, 7, 16);
    ellipse(CX, sy - 58, 36, 40);
    fill(26, 20, 42);                       // horns
    rect(CX - 22, sy - 82, 6, 20);
    rect(CX + 16, sy - 82, 6, 20);
    var e = 180 + sin(millis() / 300.0) * 60;
    fill(226, 52, 52, e);
    rect(CX - 11, sy - 62, 8, 5);
    rect(CX + 3,  sy - 62, 8, 5);
};

// IV. eons of conflict
var artWar = function () {
    fill(32, 16, 26);
    rect(PX, PY, PW, PH);
    fill(74, 30, 38, 120);
    ellipse(CX, PY + PH, PW * 1.2, PH);

    var k;
    for (k = 0; k < 7; k++) {                      // the host of light
        figure(PX + 18 + k * 21, PY + PH - 16 - rnd(k) * 10, 44 + rnd(k + 5) * 16,
               206, 164, 62);
    }
    for (k = 0; k < 7; k++) {                      // the host of shadow
        figure(PX + PW - 18 - k * 21, PY + PH - 16 - rnd(k + 20) * 10,
               44 + rnd(k + 25) * 16, 74, 58, 112);
    }

    fill(255, 255, 230, 70 + sin(millis() / 160.0) * 50);
    ellipse(CX, CY + 10, 120, 150);
    fill(255, 244, 180);                            // the bolt between them
    beginShape();
    vertex(CX - 6, PY + 14);  vertex(CX + 16, CY - 6); vertex(CX + 3, CY - 2);
    vertex(CX + 22, CY + 54); vertex(CX - 4, CY + 16); vertex(CX + 7, CY + 12);
    endShape();
};

// V. the banishment
var artBanish = function () {
    fill(24, 22, 38);
    rect(PX, PY, PW, PH);

    fill(58, 52, 46);                               // the rim of the world
    rect(PX, PY + 56, 120, PH - 56);
    rect(PX + PW - 120, PY + 56, 120, PH - 56);
    fill(74, 66, 58);
    rect(PX, PY + 56, 120, 10);
    rect(PX + PW - 120, PY + 56, 120, 10);

    var k;
    for (k = 0; k < 3; k++) {                       // gods looking down
        figure(PX + 26 + k * 32, PY + 56, 40, 198, 160, 66);
        figure(PX + PW - 26 - k * 32, PY + 56, 40, 198, 160, 66);
    }

    for (k = 0; k < 7; k++) {                       // the pit
        fill(120 + k * 18, 36 + k * 8, 10, 30);
        ellipse(CX, PY + PH - 4, 104 - k * 9, 150 - k * 14);
    }
    fill(238, 128, 32, 120);
    ellipse(CX, PY + PH + 4, 60, 70);

    pushMatrix();                                   // Saather, falling
    translate(CX, CY + 14);
    rotate(28 + sin(millis() / 900.0) * 6);
    fill(15, 11, 26);
    beginShape();
    vertex(-20, 30); vertex(-13, -22); vertex(0, -34);
    vertex(13, -22); vertex(20, 30);
    endShape();
    ellipse(0, -32, 22, 24);
    popMatrix();
};

// VI. the curse
var artCurse = function () {
    fill(10, 6, 14);
    rect(PX, PY, PW, PH);

    var k, pulse = sin(millis() / 420.0);
    for (k = 6; k >= 0; k--) {                      // rings of the portal
        fill(120 + k * 10, 24, 44, 26);
        ellipse(CX, CY, 70 + k * 26 + pulse * 7, 70 + k * 26 + pulse * 7);
    }
    fill(8, 4, 10);                                 // the dark of it is not light
    blockDisc(CX, CY, 96, 10);

    fill(206, 38, 38, 190 + pulse * 50);            // the eye
    ellipse(CX, CY, 62, 30);
    fill(16, 4, 8);
    ellipse(CX, CY, 16, 26);
    fill(255, 150, 150, 160);
    ellipse(CX - 5, CY - 5, 6, 6);

    fill(190, 60, 60, 90 + pulse * 40);             // the curse going out
    for (k = 0; k < 14; k++) {
        pushMatrix();
        translate(CX, CY);
        rotate(k * 25.7 + millis() / 80.0);
        rect(62, -1, 22, 3);
        popMatrix();
    }
};

// VII. the hero who could go either way
var artHero = function () {
    var k;
    fill(226, 202, 140); rect(PX, PY, PW / 2, PH);        // the lit half
    fill(26, 22, 44);    rect(CX, PY, PW / 2, PH);        // the other one

    for (k = 0; k < 8; k++) {                             // soften the seam
        fill(226, 202, 140, 130 - k * 16); rect(CX + k * 3, PY, 3, PH);
        fill(26, 22, 44, 130 - k * 16);    rect(CX - 3 - k * 3, PY, 3, PH);
    }

    fill(255, 238, 176); ellipse(PX + 52, PY + 38, 42, 42);   // sun
    fill(186, 186, 214); ellipse(PX + PW - 48, PY + 36, 32, 32);
    fill(26, 22, 44);    ellipse(PX + PW - 57, PY + 32, 28, 28);  // moon

    // The two roads, running away from the fork the hero stands at: wide in
    // the near foreground, narrowing toward the horizon.
    var fy = PY + PH - 24;
    var rk, rows = 10, rh = (PY + PH - (PY + 88)) / rows;
    for (rk = 0; rk < rows; rk++) {
        var t = rk / rows;                           // 0 far, 1 near
        var lw = 14 + t * 17, rw = 14 + t * 17;
        var lx = PX + 62 + (CX - 34 - (PX + 62)) * t;
        var rx = PX + PW - 76 + (CX + 3 - (PX + PW - 76)) * t;
        fill(198, 170, 104);
        rect(lx, PY + 88 + rk * rh, lw, rh + 1);
        fill(48, 42, 76);
        rect(rx, PY + 88 + rk * rh, rw, rh + 1);
    }

    var hy = PY + 64;                                     // the hero, half-lit
    // tones chosen to read against each half's ground, not to match it
    fill(88, 68, 40);    rect(CX - 15, fy - 24, 13, 28);   // legs
    fill(38, 32, 58);    rect(CX + 2,  fy - 24, 13, 28);
    fill(172, 130, 58);  rect(CX - 29, hy + 20, 9, 38);    // arms
    fill(78, 68, 118);   rect(CX + 20, hy + 20, 9, 38);
    fill(196, 154, 76);  rect(CX - 20, hy + 14, 20, 50);   // torso
    fill(58, 50, 92);    rect(CX,      hy + 14, 20, 50);

    fill(246, 222, 172);
    ellipse(CX, hy, 34, 38);
    clipTo(CX, hy - 24, 30, 48, function () {
        fill(118, 106, 150);
        ellipse(CX, hy, 34, 38);
    });
    fill(255, 246, 206, 100);
    ellipse(CX, hy, 54, 56);
};

// VIII. the world made out of Yoljif
var artWorld = function () {
    fill(16, 20, 40);
    rect(PX, PY, PW, PH);
    starfield(36, 2200);

    var k;
    for (k = 5; k >= 0; k--) {                      // the god's light, spent
        fill(255, 214, 120, 20);
        ellipse(CX, CY - 6, 150 + k * 24, 150 + k * 24);
    }
    fill(46, 108, 176);                             // the world
    blockDisc(CX, CY - 6, 112, 11);
    fill(58, 142, 70);                              // and its first country
    rect(CX - 44, CY - 40, 40, 16);
    rect(CX - 34, CY - 24, 34, 14);
    rect(CX + 6, CY - 16, 38, 20);
    rect(CX + 14, CY + 4, 26, 16);
    rect(CX - 24, CY + 18, 36, 14);
    fill(255, 255, 255, 60);
    rect(CX - 44, CY - 38, 36, 10);

    for (k = 0; k < 9; k++) {                       // and the people from it
        figure(PX + 34 + k * 34, PY + PH - 12, 24 + rnd(k + 70) * 8,
               214, 186, 140);
    }
};

// IX. fact, then legend, then myth
var artLegend = function () {
    fill(30, 26, 24);
    rect(PX, PY, PW, PH);

    var k;                                          // the story receding
    for (k = 0; k < 4; k++) {
        fill(206, 190, 160, 150 - k * 34);
        rect(PX + 26 + k * 24, PY + 30 + k * 12, 84 - k * 10, 104 - k * 18);
        fill(120, 104, 84, 130 - k * 30);
        for (var r = 0; r < 5; r++) {
            rect(PX + 32 + k * 24, PY + 40 + k * 12 + r * 14, 70 - k * 10, 3);
        }
    }

    var hx = PX + PW - 86, hy = CY;                 // the hourglass
    fill(112, 84, 48);
    rect(hx - 32, hy - 58, 64, 9);
    rect(hx - 32, hy + 50, 64, 9);
    rect(hx - 28, hy - 49, 6, 99);
    rect(hx + 22, hy - 49, 6, 99);
    var gk, grows = 7, gh = 49 / grows;
    fill(226, 226, 232, 60);                        // the glass, stepped
    for (gk = 0; gk < grows; gk++) {
        var gw = 22 - gk * 19 / grows;
        rect(hx - gw, hy - 49 + gk * gh, gw * 2, gh + 1);
        rect(hx - gw, hy + 49 - (gk + 1) * gh, gw * 2, gh + 1);
    }
    var drain = (millis() / 40) % 44;
    fill(222, 182, 92);
    for (gk = 0; gk < grows; gk++) {                // sand left up top
        var sy = hy - 47 + gk * gh;
        if (sy < hy - 47 + drain) { continue; }
        var sw = 20 - gk * 18 / grows;
        rect(hx - sw, sy, sw * 2, gh + 1);
    }
    for (gk = 0; gk < 4; gk++) {                    // and piled below
        var pw = 4 + gk * 2 + drain * 0.2;
        rect(hx - pw, hy + 48 - gk * 3, pw * 2, 4);
    }
    rect(hx - 1, hy - 2, 2, 42);
};

// X. and now
var artHorizon = function () {
    var k, hz = PY + 96;

    for (k = 0; k < 16; k++) {                            // sky, down to the line
        var t = k / 15;
        fill(32 + t * 104, 26 + t * 30, 56 - t * 8);
        rect(PX, PY + k * (96 / 16), PW, 96 / 16 + 1);
    }
    for (k = 0; k < 7; k++) {                             // the weather coming in
        var cy1 = PY + 30 + sin(k * 1.9) * 10;
        fill(46, 28, 60, 150);
        rect(PX - 41 + k * 52, cy1 - 14, 122, 28);
        rect(PX - 25 + k * 52, cy1 - 23, 90, 46);
    }
    for (k = 0; k < 5; k++) {
        var cy2 = PY + 13 + sin(k * 2.6) * 8;
        fill(26, 16, 38, 180);
        rect(PX - 27 + k * 70, cy2 - 12, 142, 24);
        rect(PX - 7 + k * 70, cy2 - 20, 102, 40);
    }
    fill(208, 98, 56, 110); rect(PX, hz - 10, PW, 12);
    fill(242, 144, 72, 80);                               // the glow is light
    ellipse(CX + 56, hz, 190, 26);

    if ((millis() / 190) % 11 < 1) {
        fill(255, 248, 214, 200);
        beginShape();
        vertex(CX + 58, PY + 8);  vertex(CX + 74, PY + 44);
        vertex(CX + 63, PY + 42); vertex(CX + 78, PY + 86);
        vertex(CX + 56, PY + 48); vertex(CX + 67, PY + 46);
        endShape();
    }

    fill(30, 32, 48);                                     // the far ridge
    var tops = [10, -2, -6, 2, 6, -4, -12, -6, 4, 0, -8, 2, 8, 4, -2, 0];
    for (k = 0; k < tops.length; k++) {
        rect(PX + k * (PW / tops.length), hz + tops[k],
             PW / tops.length + 1, PY + PH - hz - tops[k]);
    }

    fill(15, 19, 26);                                     // the ridge underfoot
    var near = [44, 38, 30, 36, 42, 34, 28, 36, 46];
    for (k = 0; k < near.length; k++) {
        rect(PX + k * (PW / near.length), hz + near[k],
             PW / near.length + 1, PY + PH - hz - near[k]);
    }

    var fx = PX + 108, fy = hz + 48;                      // and someone watching
    fill(9, 11, 15);
    rect(fx - 9, fy - 12, 7, 12);
    rect(fx + 2, fy - 12, 7, 12);
    beginShape();                                          // cloak
    vertex(fx - 16, fy - 8);  vertex(fx - 12, fy - 42);
    vertex(fx, fy - 52);      vertex(fx + 12, fy - 42);
    vertex(fx + 16, fy - 8);
    endShape();
    fill(142, 58, 42);                                     // the one warm colour
    beginShape();
    vertex(fx - 12, fy - 40); vertex(fx, fy - 50);
    vertex(fx + 12, fy - 40); vertex(fx + 9, fy - 26);
    vertex(fx - 9, fy - 26);
    endShape();
    fill(8, 10, 14);
    ellipse(fx, fy - 52, 18, 20);
    fill(236, 150, 90, 150);                               // rim light off the storm
    rect(fx + 13, fy - 44, 2, 36);
    rect(fx + 7, fy - 60, 2, 10);
    fill(64, 46, 30);                                      // staff
    rect(fx + 19, fy - 58, 3, 50);
};

// ---- the slides ----------------------------------------------------------

$G.INTRO = [
    { n: "I",    t: "The Void",          art: artVoid,
      s: "Long ago... before Fondasia was created, the gods of old\nhad an epic struggle against one another." },

    { n: "II",   t: "Yoljif",            art: artThrone,
      s: "Yoljif was the leader of the gods,\nbut his throne was at stake." },

    { n: "III",  t: "The Challenger",    art: artSaather,
      s: "Saather, the god of shadows, was the challenger,\nand he had numerous gods committed to his cause." },

    { n: "IV",   t: "Eons of Conflict",  art: artWar,
      s: "After eons of conflict, Yoljif and the gods\npledged to his cause arose victorious." },

    { n: "V",    t: "The Banishment",    art: artBanish,
      s: "The gods committed to Saather submitted to the king,\nand Saather was sentenced to an eternity of\nbanishment to the underworld." },

    { n: "VI",   t: "The Curse",         art: artCurse,
      s: "\"There will be a bringer of destruction sent by me.\nThey will oppose everything that is true and good,\nand they shall be the sign that I will return.\"" },

    { n: "VII",  t: "Yoljif's Answer",   art: artHero,
      s: "This fiend will not be unopposed; a mighty hero shall arise.\nThis hero will either be the savior, or an accomplice to\nSaather even greater than the bringer of destruction." },

    { n: "VIII", t: "The World",         art: artWorld,
      s: "Yoljif was depleted of his powers. His life force turned\ninto our world, and all of us people were created." },

    { n: "IX",   t: "Legend, Then Myth", art: artLegend,
      s: "Centuries passed and fact became regarded as legend,\nthen myth. This story was only acknowledged\nby a select few." },

    { n: "X",    t: "The Horizon",       art: artHorizon,
      s: "But then trouble started brewing on the horizon,\nand people turned for answers. Could this be the sign\nof the bringer of destruction? Who will be the unnamed hero?" }
];

// ---- the slideshow -------------------------------------------------------

$G.intro_step = function (what) {
    if (what === "next") {
        slide++;
        if (slide >= INTRO.length) { slide = 0; go_to("Setup_Intro"); }
    } else if (what === "prev") {
        slide--;
        if (slide < 0) { slide = 0; go_to("Menu"); }
    } else if (what === "skip") {
        slide = 0;
        go_to("Setup_Intro");
    }
    slide_t = 0;
};

$G.Storyline = function () {

    if (slide < 0) { slide = 0; }
    if (slide >= INTRO.length) { slide = INTRO.length - 1; }
    var sl = INTRO[slide];

    // arrow keys and space page through it as well as the buttons
    if (key_tapped(KEY.right) || key_tapped(KEY.space)) { button_action("Slide", "next"); return; }
    if (key_tapped(KEY.left)) { button_action("Slide", "prev"); return; }

    smoke();
    fill(0, 0, 0, 170);
    rect(0, 0, 400, 400);

    clipped(sl.art);

    // each slide fades up rather than snapping in
    slide_t++;
    var fade = min(255, slide_t * 14);
    fill(8, 8, 14, 255 - fade);
    rect(PX, PY, PW, PH);

    noFill();
    stroke(126, 112, 86, fade * 0.7);
    strokeWeight(2);
    rect(PX, PY, PW, PH);
    noStroke();

    textAlign(CENTER, CENTER);
    fill(198, 176, 120, fade);
    textSize(12);
    text(sl.n + ".  " + sl.t, 200, PY - 13);

    fill(236, 234, 228, fade);
    textSize(11);
    text(sl.s, 200, 254);

    // progress dots
    for (var k = 0; k < INTRO.length; k++) {
        var dx = 200 - (INTRO.length - 1) * 6 + k * 12;
        fill(k === slide ? color(228, 210, 150) : color(110, 104, 92));
        var ds = k === slide ? 7 : 5;
        rect(dx - ds / 2, 300 - ds / 2, ds, ds);
    }

    Button("Slide", 44, 318, 86, 30, "prev", slide === 0 ? "Menu" : "Back", 13);
    Button("Slide", 270, 318, 86, 30, "next",
           slide === INTRO.length - 1 ? "Begin" : "Next", 13);
    Button("Slide", 163, 360, 74, 22, "skip", "Skip story", 10);

    fill(150, 146, 138);
    textSize(9);
    text("arrow keys or space", 200, 341);
};

}}});
