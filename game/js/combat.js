// combat.js — the turn-based fight screen.
//
// The original repeated the same four-way `if (Class === ...)` ladder inside
// every one of the four move handlers, which is why all four moves ended up
// doing the same thing. The moves are a table here instead. The numbers and
// the notice strings are exactly the ones the original used — see the note at
// the bottom of this file about the two that are almost certainly unintended.

RPG.module(function ($p, $G) { with ($p) { with ($G) {

// Per class, in button order. dmg = damage dealt, heal = healing to the player.
$G.MOVES = {
    "Mage": [
        { name: "curse", icon: "curse", dmg: 0,  heal: 50, say: "You cursed the enemy..;" },
        { name: "brace", icon: "brace", dmg: 20, heal: 0,  say: "You braced...it did nothing..." },
        { name: "ward", icon: "ward",  dmg: 20, heal: 0,  say: "You punched but he bit back !" },
        { name: "Curse", icon: "Curse", dmg: 20, heal: 0,  say: "You punched but he bit back !" }
    ],
    "Rouge": [
        { name: "stab", icon: "stab",   dmg: 20, heal: 0, say: "" },
        { name: "poison", icon: "poison", dmg: 20, heal: 0, say: "You punched but he bit back !" },
        { name: "dash", icon: "dash",   dmg: 20, heal: 0, say: "You punched but he bit back !" },
        { name: "hurdel", icon: "hurdel", dmg: 20, heal: 0, say: "You punched but he bit back !" }
    ],
    "Warrior": [
        { name: "hack", icon: "hack",   dmg: 20, heal: 0, say: "" },
        { name: "slash", icon: "slash",  dmg: 20, heal: 0, say: "You punched but he bit back !" },
        { name: "wound", icon: "wound",  dmg: 20, heal: 0, say: "You punched but he bit back !" },
        { name: "dagger", icon: "dagger", dmg: 20, heal: 0, say: "You punched but he bit back !" }
    ],
    "Spellsword": [
        { name: "spell dagger", icon: "spell dagger", dmg: 20, heal: 0, say: "" },
        { name: "rune", icon: "rune",         dmg: 20, heal: 0, say: "You punched but he bit back !" },
        { name: "ward", icon: "ward",         dmg: 20, heal: 0, say: "You punched but he bit back !" },
        { name: "Curse", icon: "Curse",        dmg: 20, heal: 0, say: "You punched but he bit back !" }
    ]
};

// The ladder the original hard-coded as nine stacked ifs. Reading it as data
// means the health bar can ask what a full bar is worth at this level.
$G.LEVELS = [
    { exp:    0, hp: 100 },
    { exp:   20, hp: 120 },
    { exp:   40, hp: 130 },
    { exp:   80, hp: 140 },
    { exp:  160, hp: 150 },
    { exp:  320, hp: 170 },
    { exp:  640, hp: 180 },
    { exp: 1280, hp: 190 },
    { exp: 2560, hp: 200 },
    { exp: 5120, hp: 160 }
];

$G.LevelUp = function () {
    for (var k = 0; k < LEVELS.length; k++) {
        if (player_exp >= LEVELS[k].exp) {
            level = k + 1;
            player_max_health = LEVELS[k].hp;
            player_health = LEVELS[k].hp;
        }
    }
};

// Wipes the run so a new character does not inherit the last one's corpses.
$G.reset_game = function () {
    var k;
    for (k = 0; k < dead.length; k++) { dead[k] = false; }
    for (k = 0; k < chest_open.length; k++) { chest_open[k] = false; }
    inventory = [];
    gold = 0;
    inv_sel = -1;
    loot_msg = "";
    loot_timer = 0;
    for (var nm in FOES) { enemy_health[FOES[nm].slot] = FOES[nm].hp; }
    player_health = 100;
    player_max_health = 100;
    player_exp = 0;
    level = 1;
    player_death = false;
    player_move = 0;
    Enemy = "";
    notice = "Nothing has happened...";
    Active_Quest = "Learn How To Play";
    Completed_Quest = "Run The Game";
    stage = "Stage1";
    Time = 0;
    riding = false;
    boat_at = 0;
    go_to_region("Fondasia");
};

$G.combat = function () {

    var foe = FOES[Enemy];
    if (!foe) { page = return_page; return; }

    var slot = foe.slot;
    var moves = MOVES[Class] || MOVES.Mage;

    move1 = moves[0].name;
    move2 = moves[1].name;
    move3 = moves[2].name;
    move4 = moves[3].name;

    // ---- resolve the player's turn ----
    if (player_move >= 1 && player_move <= 4) {
        var mv = moves[player_move - 1];
        notice = mv.say;
        // a blow that lands at all lands harder for what you are carrying
        enemy_health[slot] -= mv.dmg > 0 ? mv.dmg + bonus_dmg() : 0;
        player_health += mv.heal;
        player_move = 10;

    } else if (player_move === 10) {
        // ---- the enemy hits back, less whatever the bag turns aside ----
        player_health -= max(1, foe.dmg - bonus_soak());
        player_move = 0;
    }

    if (enemy_health[slot] <= 0) {
        dead[slot] = true;
        player_exp += foe.exp;
        player_health = 100;
        notice = "Nothing has happened...";
        var got = grant_loot(foe.loot);
        show_loot(got ? Enemy + " drops " + got + "." : Enemy + " carried nothing.");
        page = return_page;
        return;
    }

    if (player_health <= 0) {
        notice = "You lost ? How can you do that ?";
        player_death = true;
        page = "Menu";
        return;
    }

    // ---- draw ----
    background(16, 14, 20);
    fill(26, 23, 32);
    rect(0, 0, 400, 86);
    fill(40, 36, 48);
    rect(0, 84, 400, 2);

    combat_panel(14,  10, name,  level,     player_health,      player_max_health,
                 70, 206, 96);
    combat_panel(206, 10, Enemy, foe.level, enemy_health[slot], foe.hp,
                 214, 72, 66);

    fill(234, 232, 228);
    textAlign(CENTER, CENTER);
    textSize(13);
    text(notice, 200, 112);

    move_button(44,  146, 150, 86, 1, moves[0]);
    move_button(206, 146, 150, 86, 2, moves[1]);
    move_button(44,  248, 150, 86, 3, moves[2]);
    move_button(206, 248, 150, 86, 4, moves[3]);
};

// One combatant's name, level and health. The bar track is a fixed width and
// the fill is the fraction of *that* combatant's maximum — the original
// divided everyone by a hard-coded 200 and 240, so a level-one player at full
// health showed a half-empty bar and most enemies never filled theirs either.
$G.combat_panel = function (x, y, who, lvl, hp, hpMax, r, g, b) {
    var w = 180;

    textAlign(LEFT, CENTER);
    fill(236, 234, 230);
    textSize(13);
    text(who, x, y + 8);

    textAlign(RIGHT, CENTER);
    fill(150, 146, 158);
    textSize(11);
    text("Lv " + lvl, x + w, y + 8);

    var frac = hpMax > 0 ? hp / hpMax : 0;
    frac = max(0, min(1, frac));

    fill(44, 40, 52);                        // track
    rect(x, y + 20, w, 13);
    fill(r * 0.35, g * 0.35, b * 0.35);      // the lost part, kept visible
    rect(x, y + 20, w, 13);
    fill(r, g, b);
    rect(x, y + 20, w * frac, 13);
    fill(255, 255, 255, 40);                 // a highlight along the top
    rect(x, y + 20, w * frac, 4);
    fill(70, 66, 80);                        // and a frame around the lot
    rect(x, y + 20, w, 2);
    rect(x, y + 31, w, 2);
    rect(x, y + 20, 2, 13);
    rect(x + w - 2, y + 20, 2, 13);

    textAlign(LEFT, CENTER);
    fill(206, 204, 200);
    textSize(11);
    text(max(0, hp) + " / " + hpMax, x + 2, y + 44);
};

// A move: its icon above its name. Click handling matches Button(), which is
// edge-triggered, so one press is one move.
$G.move_button = function (x, y, w, h, value, move) {
    var over = mouse_x > x && mouse_x < x + w &&
               mouse_y > y && mouse_y < y + h;

    fill(over ? color(62, 58, 74) : color(42, 39, 50));
    rect(x, y, w, h);
    fill(over ? color(122, 116, 140) : color(74, 70, 88));
    rect(x, y, w, 2);
    rect(x, y + h - 2, w, 2);
    rect(x, y, 2, h);
    rect(x + w - 2, y, 2, h);

    if (over && mouse_clicked) { button_action("Combat", value); }

    draw_move_icon(move.icon, x + w / 2, y + 30);

    textAlign(CENTER, CENTER);
    textSize(13);
    fill(over ? color(255, 255, 255) : color(214, 210, 220));
    text(move.name, x + w / 2, y + h - 16);
};

// Two things carried over from the original that look like bugs rather than
// design, left as they were because they change the game's balance:
//
//  1. The Mage's first move heals +50 and deals no damage, and nothing costs
//     mana, so a Mage can never lose. Give it `dmg` and drop `heal` to fix.
//  2. LevelUp() runs every frame while you walk around and re-assigns
//     player_health, so health refills continuously outside combat. Tracking a
//     separate `player_max_health` and only topping up on an actual level
//     change would fix it.

}}});
