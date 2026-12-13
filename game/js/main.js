// main.js — global hotkeys and the page switch. Loaded last.

RPG.module(function ($p, $G) { with ($p) { with ($G) {

// Lets you deep-link into a page while working on it: game.html?page=Cape Point
$G.boot = function () {

    // Stitch the three regions into one plane. Grass is expanded to single
    // blades on the way through, so every blade sorts on its own root.
    build_world();

    var q = window.location.search;
    var m = /[?&]page=([^&]+)/.exec(q);
    if (m) {
        if (!name) { name = "Larry"; }
        page = decodeURIComponent(m[1].replace(/\+/g, " "));
    }
    m = /[?&]who=([^&]+)/.exec(q);
    if (m) { person = decodeURIComponent(m[1].replace(/\+/g, " ")); }
    m = /[?&]enemy=([^&]+)/.exec(q);
    if (m) { Enemy = decodeURIComponent(m[1].replace(/\+/g, " ")); }
    m = /[?&]cls=([^&]+)/.exec(q);
    if (m) { Class = decodeURIComponent(m[1]); }
    // &at=x,y drops you at that world position
    m = /[?&]at=(-?\d+),(-?\d+)/.exec(q);
    if (m) {
        graphics_X = p.x - parseInt(m[1], 10);
        graphics_Y = p.y - parseInt(m[2], 10);
    }
    // &region=Cape Point drops you at a region's arrival point
    m = /[?&]region=([^&]+)/.exec(q);
    if (m) { go_to_region(decodeURIComponent(m[1].replace(/\+/g, " "))); }
    if (/[?&]boat=1/.test(q)) { riding = true; }
    if (/[?&]box=1/.test(q)) { showBox = true; }
    if (/[?&]night=1/.test(q)) { Time = 120; }
};

$G.draw = function () {

    // Hotkeys, but only while you are actually stood in a map.
    if (AREAS[page]) {
        if (key_tapped(KEY.b)) { showBox = !showBox; }
        if (key_tapped(KEY.m)) { return_page = page; go_to("Map"); }
        if (key_tapped(KEY.i)) { return_page = page; go_to("Inventory"); }
    }

    switch (page) {

    case "Menu":          Menu();          break;
    case "Storyline":     Storyline();     break;
    case "Setup_Intro":   Setup_Intro();   break;
    case "Gender_Choose": Gender_Choose(); break;
    case "Setup":         Class_Choose();  break;
    case "Name_Choose":   Name_Choose();   break;

    case "World":         World();         break;

    case "Combat":        combat();        break;
    case "Talking":       test();          break;
    case "Map":           mp();            break;
    case "Inventory":     Inventory();     break;
    case "Coming Soon":   Help();          break;

    default:              Menu();          break;
    }
};

}}});
