// state.js — every value shared between modules.
//
// The original sketch kept all of this as `var`s inside one `with (processing)`
// block, so each function could read and write them unqualified. Splitting the
// file breaks that shared scope, so the state lives on one object instead and
// each module is wrapped in `with ($p) { with ($G) { ... } }`. That keeps the
// game code reading exactly as it did — `graphics_X += player_speed` still
// resolves to (and assigns to) the property on $G.
//
// Consequence worth knowing: anything a module wants to share must be assigned
// as `$G.foo = ...`, never declared with `var`. A `var` inside a module is
// local to that file and will silently shadow the shared copy.

RPG.module(function ($p, $G) {

  // ---- Player ----------------------------------------------------------
  $G.Class = "Mage";
  $G.level = 1;
  $G.gender = "Boy";
  $G.turnside = "back";
  $G.walking = false;
  $G.i = 0;
  $G.walkingY = [256, 254, 252, 254, 256, 258, 256, 254];
  $G.walking1Y = [252, 254, 256, 258, 256, 254, 252, 250];
  $G.name = "";
  $G.move1 = "hello";
  $G.move2 = "hello";
  $G.move3 = "hello";
  $G.move4 = "hello";
  $G.player_speed = 5;
  $G.player_move = 0;
  $G.player_health = 100;
  $G.player_max_health = 100;   // what a full bar means at this level
  $G.player_exp = 0;
  $G.player_death = false;

  // ---- Combat ----------------------------------------------------------
  $G.notice = "Nothing has happened...";
  //          John Steve Dave Fred | Marlo Brine | Warden Shade Herald
  //          | Wolf Boar Bandit Rat Ghoul Wraith
  $G.enemy_health = [120, 120, 120, 120, 110, 90, 130, 110, 240,
                      70,  85, 100,  80, 140, 120];
  $G.dead = [false, false, false, false, false, false, false, false,
             false, false, false, false, false, false, false];
  $G.combat_timer = 0;
  $G.Enemy = "";

  // ---- Graphics --------------------------------------------------------
  // the one camera for the whole world; merge.js lays the regions out on it
  $G.graphics_X = -365;
  $G.graphics_Y = -77;
  $G.Time = 0;
  // The darkening day/night cycle, off for now. With it off, everything that
  // used to wait for nightfall (the skeletons, the smugglers) is simply always
  // there — see is_night() in areas.js. Set this true to bring the cycle back.
  $G.day_night_on = false;
  $G.showBox = false;     // flip with B to see every collision box
  $G.collison = false;

  $G.pP = { x: 0, y: 0 };
  $G.p = { x: 155, y: 138, w: 25, h: 76 };  // the player's hitbox, screen-fixed
  $G.pCol = [];
  $G.colCount = 0;
  $G.keyString = "";
  $G.keySplit = [];
  $G.x2 = 0;
  $G.y2 = 0;

  // ---- What you are carrying -------------------------------------------
  $G.inventory = [];      // [{ id, n }]
  $G.gold = 0;
  $G.inv_sel = -1;        // which slot the inventory screen has selected
  $G.chest_open = [];     // one flag per chest, filled in at boot
  $G.loot_msg = "";
  $G.loot_timer = 0;

  // ---- Menu ------------------------------------------------------------
  $G.page = "Menu";
  $G.n = 0;
  $G.zOff = 0;
  $G.slide = 0;    // which intro slide is showing
  $G.slide_t = 0;  // frames since it appeared, for the fade-in

  // ---- Questing --------------------------------------------------------
  $G.Active_Quest = "Learn How To Play";
  $G.Completed_Quest = "Run The Game";
  $G.stage = "Stage1";
  $G.person = "";
  $G.quest_timer = 0;  // was a second `var timer`, which clobbered the first

  // ---- Travel ----------------------------------------------------------
  // Door boxes are ignored for a few frames after a transition, otherwise you
  // land on the far side's return door and bounce straight back.
  $G.door_cooldown = 0;

  // Which map the current fight was started from, so winning does not dump you
  // back in the overworld after a fight on another island.
  $G.return_page = "World";

});
