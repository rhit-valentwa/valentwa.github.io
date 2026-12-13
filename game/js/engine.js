// engine.js — bootstrap, display scaling, input, and the module registry.
//
// Every drawing routine in this game is written against a fixed 400x400
// coordinate space (that is what the original Khan Academy sketch used, and
// every hand-placed rect depends on it). Rather than rescale thousands of
// coordinates, the canvas is given a large backing store and the whole frame
// is drawn through a single scale() — so the art is rasterised at the display's
// native resolution and stays sharp instead of being a stretched 400px bitmap.

var RPG = (function () {

  var LOGICAL = 400;      // the coordinate space all game code draws in
  var MAX_BACKING = 2048; // ceiling on canvas pixels, to keep the fill rate sane
  var MIN_CSS = 240;

  var modules = [];
  var api = { LOGICAL: LOGICAL };

  // Each js/*.js file calls this to register itself. Modules run in load order,
  // once, before the first frame.
  api.module = function (fn) { modules.push(fn); };

  api.start = function (canvasId) {

    var canvas = document.getElementById(canvasId || "canvas");
    var G = {};        // shared game state; every module reads/writes through it
    api.state = G;

    new Processing(canvas, function (pr) {

      // exposed so test harnesses can draw with the same instance
      api.processing = pr;

      // ---- display ------------------------------------------------------
      // cssSize  : on-screen size of the square, in CSS pixels
      // backing  : canvas pixel buffer (cssSize * dpr, capped)
      // viewScale: backing / 400, applied once per frame
      var cssSize = LOGICAL, viewScale = 1;

      function layout() {
        var avail = Math.min(window.innerWidth, window.innerHeight);
        cssSize = Math.max(MIN_CSS, Math.floor(avail));

        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var backing = Math.min(Math.round(cssSize * dpr), MAX_BACKING);

        pr.size(backing, backing);
        canvas.style.width = cssSize + "px";
        canvas.style.height = cssSize + "px";
        viewScale = backing / LOGICAL;

        // size() resets the drawing state, and the game relies on these being
        // set globally (the original set them once at startup and never again).
        pr.noStroke();
        pr.textAlign(pr.CENTER, pr.CENTER);
        pr.frameRate(60);

        G.view_scale = viewScale;
        G.css_size = cssSize;
      }

      layout();

      var resizeTimer = null;
      window.addEventListener("resize", function () {
        if (resizeTimer) { clearTimeout(resizeTimer); }
        resizeTimer = setTimeout(layout, 150);
      });

      // ---- mouse --------------------------------------------------------
      // The original fired a button on every frame the mouse was held down,
      // so holding the button over "attack" let you hit several times a second.
      // Clicks are edge-triggered here: one press, one activation.
      var mouseHeld = false, pendingClick = false;
      pr.mousePressed = function () { mouseHeld = true; pendingClick = true; };
      pr.mouseReleased = function () { mouseHeld = false; };

      // ---- keyboard -----------------------------------------------------
      // Tracked off the DOM rather than Processing's single `keyCode`, so that
      // diagonal movement works and so key taps can be edge-detected.
      var held = {}, tapped = {};
      var SWALLOW = { 37: 1, 38: 1, 39: 1, 40: 1, 32: 1 }; // arrows + space

      window.addEventListener("keydown", function (e) {
        if (!held[e.keyCode]) { tapped[e.keyCode] = true; }
        held[e.keyCode] = true;
        if (SWALLOW[e.keyCode]) { e.preventDefault(); }
      });
      window.addEventListener("keyup", function (e) { held[e.keyCode] = false; });
      window.addEventListener("blur", function () { held = {}; });

      G.key_down = function (code) { return held[code] === true; };
      G.key_tapped = function (code) { return tapped[code] === true; };

      G.KEY = {
        left: 37, up: 38, right: 39, down: 40,
        a: 65, w: 87, d: 68, s: 83,
        e: 69, m: 77, b: 66, i: 73, esc: 27, space: 32
      };

      // ---- Khan Academy compatibility shims -----------------------------
      G.getImage = function (s) {
        var url = "https://www.kasandbox.org/programming-images/" + s + ".png";
        pr.externals.sketch.imageCache.add(url);
        return pr.loadImage(url);
      };

      // the sketch's art calls rotate() in degrees
      var rotateFn = pr.rotate;
      pr.rotate = function (angle) { rotateFn.call(pr, pr.radians(angle)); };

      // ---- run the modules ----------------------------------------------
      for (var i = 0; i < modules.length; i++) { modules[i](pr, G); }

      if (G.boot) { G.boot(); }

      // ---- frame ---------------------------------------------------------
      pr.draw = function () {
        G.mouse_clicked = pendingClick;
        pendingClick = false;
        G.mouseIsPressed = mouseHeld;

        // Processing reports the mouse in CSS pixels relative to the element,
        // which is independent of the backing store, so map through cssSize.
        var k = LOGICAL / cssSize;
        G.mouse_x = pr.mouseX * k;
        G.mouse_y = pr.mouseY * k;

        // resetMatrix() rather than pushMatrix()/popMatrix(): the sketch's art
        // has unbalanced popMatrix() calls in places, and an extra pop would
        // otherwise throw away the display scale for the rest of the run.
        // Starting each frame from identity means a stray pop costs one frame
        // instead of every frame after it.
        pr.resetMatrix();
        pr.scale(viewScale);
        if (G.draw) { G.draw(); }

        if (G.door_cooldown > 0) { G.door_cooldown--; }
        tapped = {};
      };
    });
  };

  return api;
}());
