// items.js — what you can carry, and the screen you carry it on.
//
// Items are a flat table: an id, a name, a kind, and whatever that kind needs.
// Potions are drunk from the inventory screen; trinkets do their work simply by
// being in the bag, which is read by combat.js. Treasure is worth gold if you
// ever get a merchant, and for now is just worth having.
//
// Icons follow the house style: rectangles only. Each draws in a ~26x26 box
// centred on (cx, cy).

RPG.module(function ($p, $G) { with ($p) { with ($G) {

$G.ITEMS = {
    draught: {
        name: "Healing Draught", kind: "potion", heal: 40,
        say: "Restores 40 health.",
        icon: function (cx, cy) {
            fill(176, 184, 188);  rect(cx - 4, cy - 13, 8, 5);
            fill(198, 206, 210);  rect(cx - 7, cy - 8, 14, 20);
            fill(206, 62, 58);    rect(cx - 6, cy - 1, 12, 12);
            fill(246, 134, 126);  rect(cx - 4, cy + 2, 4, 4);
        }
    },
    strong_draught: {
        name: "Strong Draught", kind: "potion", heal: 90,
        say: "Restores 90 health.",
        icon: function (cx, cy) {
            fill(176, 184, 188);  rect(cx - 5, cy - 14, 10, 5);
            fill(198, 206, 210);  rect(cx - 9, cy - 9, 18, 22);
            fill(150, 48, 160);   rect(cx - 8, cy - 4, 16, 16);
            fill(214, 128, 226);  rect(cx - 5, cy, 5, 5);
            fill(246, 206, 90);   rect(cx - 9, cy - 9, 18, 3);
        }
    },
    whetstone: {
        name: "Whetstone", kind: "trinket", dmg: 4,
        say: "Adds 4 to every blow you land.",
        icon: function (cx, cy) {
            fill(78, 76, 72);     rect(cx - 12, cy - 2, 24, 10);   // the stone
            fill(116, 114, 108);  rect(cx - 12, cy - 6, 24, 5);
            fill(158, 156, 148);  rect(cx - 10, cy - 5, 11, 3);
            fill(206, 212, 220);  rect(cx - 6, cy - 12, 14, 5);    // the edge on it
            fill(240, 244, 250);  rect(cx - 6, cy - 12, 14, 2);
        }
    },
    charm: {
        name: "Ward Charm", kind: "trinket", soak: 3,
        say: "Takes 3 off every hit you take.",
        icon: function (cx, cy) {
            fill(140, 190, 230, 90);  ellipse(cx, cy, 26, 26);   // its light
            fill(92, 112, 150);   rect(cx - 8, cy - 9, 16, 12);
            rect(cx - 5, cy + 3, 10, 6);
            fill(150, 182, 220);  rect(cx - 5, cy - 6, 10, 8);
            fill(236, 212, 110);  rect(cx - 2, cy - 14, 4, 5);
        }
    },
    pearl: {
        name: "Black Pearl", kind: "treasure", worth: 120,
        say: "Dark, heavy, and worth a great deal.",
        icon: function (cx, cy) {
            // a dark pearl on a dark panel needs a rim to be seen at all
            fill(150, 150, 184);  rect(cx - 9, cy - 7, 18, 14);
            rect(cx - 7, cy - 9, 14, 18);
            fill(56, 54, 72);     rect(cx - 7, cy - 5, 14, 10);
            rect(cx - 5, cy - 7, 10, 14);
            fill(118, 116, 150);  rect(cx - 4, cy - 4, 6, 6);
            fill(226, 224, 245);  rect(cx - 3, cy - 3, 3, 3);
        }
    },
    crown: {
        name: "Drowned Crown", kind: "treasure", worth: 300,
        say: "It came off something that is still down there.",
        icon: function (cx, cy) {
            fill(198, 160, 58);   rect(cx - 11, cy - 1, 22, 9);
            rect(cx - 11, cy - 9, 4, 9);
            rect(cx - 2, cy - 11, 4, 11);
            rect(cx + 7, cy - 9, 4, 9);
            fill(234, 200, 90);   rect(cx - 9, cy + 1, 18, 3);
            fill(90, 180, 160);   rect(cx - 2, cy + 2, 4, 4);
        }
    },
    key: {
        name: "Rusted Key", kind: "quest",
        say: "Too big for a door. Something on the island, then.",
        icon: function (cx, cy) {
            fill(138, 104, 54);   rect(cx - 2, cy - 4, 4, 16);
            rect(cx - 2, cy + 6, 7, 3);
            rect(cx - 2, cy + 11, 6, 3);
            fill(160, 124, 66);   rect(cx - 7, cy - 12, 14, 9);
            fill(70, 56, 38);     rect(cx - 3, cy - 9, 6, 4);
        }
    },
    sigil: {
        name: "Sigil of Saather", kind: "quest",
        say: "Cold to the touch, and getting colder.",
        icon: function (cx, cy) {
            fill(150, 70, 210, 90);  ellipse(cx, cy, 28, 28);    // its light
            fill(48, 36, 62);     rect(cx - 10, cy - 10, 20, 20);
            fill(176, 100, 236);  rect(cx - 2, cy - 7, 4, 14);
            rect(cx - 7, cy - 2, 14, 4);
            fill(226, 192, 255);  rect(cx - 2, cy - 2, 4, 4);
        }
    }
};

// ---- the bag -------------------------------------------------------------

$G.item_count = function (id) {
    for (var k = 0; k < inventory.length; k++) {
        if (inventory[k].id === id) { return inventory[k].n; }
    }
    return 0;
};

$G.add_item = function (id, n) {
    if (!ITEMS[id]) { return; }
    for (var k = 0; k < inventory.length; k++) {
        if (inventory[k].id === id) { inventory[k].n += n; return; }
    }
    inventory.push({ id: id, n: n });
};

$G.drop_item = function (id, n) {
    for (var k = 0; k < inventory.length; k++) {
        if (inventory[k].id !== id) { continue; }
        inventory[k].n -= n;
        if (inventory[k].n <= 0) { inventory.splice(k, 1); }
        return;
    }
};

$G.use_item = function (id) {
    var it = ITEMS[id];
    if (!it || it.kind !== "potion" || item_count(id) <= 0) { return false; }
    if (player_health >= player_max_health) {
        show_loot("You are already whole.");
        return false;
    }
    player_health = min(player_max_health, player_health + it.heal);
    drop_item(id, 1);
    show_loot("You drink the " + it.name + ".");
    return true;
};

// What the bag is doing for you in a fight. Trinkets work by being carried.
$G.bonus_dmg = function () {
    var total = 0;
    for (var k = 0; k < inventory.length; k++) {
        var it = ITEMS[inventory[k].id];
        if (it && it.dmg) { total += it.dmg * inventory[k].n; }
    }
    return total;
};

$G.bonus_soak = function () {
    var total = 0;
    for (var k = 0; k < inventory.length; k++) {
        var it = ITEMS[inventory[k].id];
        if (it && it.soak) { total += it.soak * inventory[k].n; }
    }
    return total;
};

// ---- loot ----------------------------------------------------------------

// A loot list is [["gold", 40], ["draught", 1], ...].
$G.grant_loot = function (list) {
    var parts = [], k;
    if (!list) { return ""; }
    for (k = 0; k < list.length; k++) {
        var id = list[k][0], n = list[k][1];
        if (id === "gold") {
            gold += n;
            parts.push(n + " gold");
        } else if (ITEMS[id]) {
            add_item(id, n);
            parts.push(n > 1 ? (n + "x " + ITEMS[id].name) : ITEMS[id].name);
        }
    }
    return parts.join(", ");
};

// A line that sits on screen for a few seconds after you pick something up.
$G.show_loot = function (txt) {
    loot_msg = txt;
    loot_timer = 150;
};

$G.draw_loot_msg = function () {
    if (loot_timer <= 0 || !loot_msg) { return; }
    loot_timer--;
    textSize(13);
    textAlign(CENTER, CENTER);
    var w = textWidth(loot_msg) + 28;
    fill(0, 0, 0, 190);
    rect(200 - w / 2, 212, w, 28);
    fill(246, 220, 130);
    rect(200 - w / 2, 212, w, 2);
    fill(255, 246, 220);
    text(loot_msg, 200, 227);
};

// ---- the inventory screen ------------------------------------------------

$G.Inventory = function () {
    background(26, 23, 30);
    fill(36, 32, 42);
    rect(0, 0, 400, 44);
    fill(56, 50, 64);
    rect(0, 42, 400, 2);

    textAlign(LEFT, CENTER);
    fill(236, 232, 226);
    textSize(17);
    text("Inventory", 18, 22);

    textAlign(RIGHT, CENTER);
    fill(246, 220, 130);
    textSize(14);
    text(gold + " gold", 382, 22);

    var cols = 5, sw = 68, sh = 64, ox = 18, oy = 58, k;

    for (k = 0; k < cols * 3; k++) {
        var sx = ox + (k % cols) * sw;
        var sy = oy + floor(k / cols) * sh;
        var entry = inventory[k];
        var over = mouse_x > sx && mouse_x < sx + sw - 8 &&
                   mouse_y > sy && mouse_y < sy + sh - 8;

        if (over && mouse_clicked) { inv_sel = entry ? k : -1; }

        fill(inv_sel === k ? color(74, 66, 90) : color(40, 36, 48));
        rect(sx, sy, sw - 8, sh - 8);
        fill(over || inv_sel === k ? color(136, 126, 158) : color(60, 54, 72));
        rect(sx, sy, sw - 8, 2);
        rect(sx, sy + sh - 10, sw - 8, 2);
        rect(sx, sy, 2, sh - 8);
        rect(sx + sw - 10, sy, 2, sh - 8);

        if (!entry) { continue; }
        ITEMS[entry.id].icon(sx + (sw - 8) / 2, sy + 22);
        if (entry.n > 1) {
            textAlign(RIGHT, CENTER);
            fill(236, 232, 226);
            textSize(11);
            text("x" + entry.n, sx + sw - 14, sy + 44);
        }
    }

    // what is selected
    fill(34, 30, 40);
    rect(18, 266, 364, 70);
    fill(56, 50, 64);
    rect(18, 266, 364, 2);

    textAlign(LEFT, CENTER);
    if (inv_sel >= 0 && inventory[inv_sel]) {
        var it = ITEMS[inventory[inv_sel].id];
        fill(236, 232, 226);
        textSize(14);
        text(it.name, 30, 286);
        fill(166, 160, 178);
        textSize(11);
        text(it.say, 30, 306);
        if (it.kind === "treasure") {
            fill(246, 220, 130);
            text("Worth " + it.worth + " gold to the right buyer.", 30, 322);
        }
        if (it.kind === "potion") {
            Button("UseItem", 274, 294, 96, 30, inventory[inv_sel].id, "Drink", 13);
        }
    } else {
        fill(130, 124, 142);
        textSize(12);
        text(inventory.length ? "Pick something up off the shelf."
                              : "Your bag is empty.", 30, 300);
    }

    // what the bag is doing for you
    fill(150, 170, 150);
    textSize(11);
    textAlign(LEFT, CENTER);
    text("+" + bonus_dmg() + " damage dealt", 24, 352);
    text("-" + bonus_soak() + " damage taken", 24, 370);

    Button("Back", 262, 344, 120, 32, "", "Back", 14);
    textAlign(CENTER, CENTER);
};

}}});
