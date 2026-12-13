// scenes.js — the title screen and character creation.
// Verbatim from the original apart from the var -> $G rebinding.

RPG.module(function ($p, $G) { with ($p) { with ($G) {

// The noise backdrop behind the menu and the intro.
//
// The cells used to be drawn exactly 10 wide, which left a one-pixel dark
// seam along every edge: the whole frame is drawn through a fractional
// scale(), so two neighbouring antialiased edges never quite add up to full
// coverage and the black background showed through as a grid. Each cell now
// overlaps its neighbour, which covers the seam at any scale.
$G.smoke = function () {
    noStroke();
    background(0, 0, 0);
    var xOff = 0.0;
    for (var x = 0; x < 50; x++) {
        var yOff = 0.0;
        for (var y = 0; y < 50; y++) {
            var bright = map(noise(xOff, yOff, zOff), 0, 1, 0, 255);
            fill(bright - 45);
            rect(x * 10, y * 10, 11, 11);
            yOff += 0.1;
        }
        xOff += 0.1;
    }
    zOff += 0.01;
};

// Intro Scenes

$G.Menu = function(){

        smoke();
        Button("Intro",97,82,198,87,"Storyline","Start",20);
        Button("Page",97,185,198,87,"Coming Soon","Save",20);
        Button("Page",97,289,198,87,"Coming Soon","Use Save",20);
        textSize(31);
        fill(0, 0, 0);
        text("Hero Of Fondaisa",193,48);
        fill(133, 166, 255);
        text("Hero Of Fondaisa",196,48);
       
};

// Storyline now lives in intro.js, as an illustrated slideshow.

$G.Setup_Intro = function(){
    smoke();
    fill(255, 255, 255);
    textSize(10);
    
fill(13, 0, 255);
text(" THE MAGE- The mage is a master\n of magic!  He uses spells to deal \n damage or heal himself! His special \n attack is a  Lightning bolt  that does \n massive  amounts of damage!",292,144);

fill(230, 0, 255);
text("The SPELLSWORD-The spell sword is the \n perfect combination between blade and \n spells. He uses his skills \n to wield a  sword and a destruction \n spell. His ultimate ability is a quick strike that \n does both magic and physical damage. ",103,127);

fill(255, 0, 0);
text("The Warrior- The warrior\n  is a mighty beast of a \nman, a master of strength. \nHe uses a battle axe  that does \n mass amounts of physical damage\n and a shield to protect himself. \nHis special  is he can fortify \n his armor  to take very little \n damage for a short time. ",81,228);

fill(0, 0, 0);
text("THE ROUGH-The rogue is a master of stealth! \n He uses two daggers for a swift attack doing \n double damage, and a siphon ability that drains \n his opponent’s health. His special is fortify stealth. \n It decreases his chance to be hit for a short time.",281,222);
        Button("Page",143,301,100,50,"Gender_Choose","Next",20);
        
    
};

$G.Gender_Choose = function(){
        smoke();
        Button("Gender",90,110,100,100,"Boy","Boy",20);
        Button("Gender",210,110,100,100,"Girl","Girl",20);
};

$G.Class_Choose = function(){
     smoke();
        Button("Class",69,100,100,100,"Mage","Mage",20);
        Button("Class",232,252,100,100,"Warrior","Warrior",20);
        Button("Class",231,100,100,100,"Rouge","Rouge",20);
        Button("Class",69,251,100,100,"Spellsword","Spellsword",20);
};

$G.Name_Choose = function(){
    smoke();
       if(gender === "Girl"){
            Button("Name",10,9,100,100,"Mary","Mary",20); 
            Button("Name",286,9,100,100,"Ash","Ash",20); 
            Button("Name",10,285,100,100,"Jane","Jane",20); 
            Button("Name",289,288,100,100,"Sue","Sue",20); 
       }
       if(gender === "Boy"){
           Button("Name",10,9,100,100,"Larry","Larry",20); 
           Button("Name",289,9,100,100,"John","John",20); 
           Button("Name",10,285,100,100,"Ted","Ted",20); 
           Button("Name",289,288,100,100,"Frank","Frank",20); 
       }
};

// Replaces the original "Nothing Here Yet...." placeholder.
$G.Help = function () {
    background(22, 22, 28);
    fill(235, 232, 226);
    textAlign(CENTER, CENTER);
    textSize(20);
    text("Hero Of Fondaisa", 200, 36);

    // two columns, so the keys and their meanings actually line up
    var keys = ["Arrows / WASD", "E", "M", "B"];
    var what = ["walk (diagonals work)",
                "talk to whoever you are stood by",
                "the world map",
                "show collision boxes"];
    textSize(13);
    for (var k = 0; k < keys.length; k++) {
        var y = 92 + k * 26;
        fill(235, 232, 226);
        textAlign(RIGHT, CENTER);
        text(keys[k], 186, y);
        fill(176, 176, 186);
        textAlign(LEFT, CENTER);
        text(what[k], 206, y);
    }

    textAlign(CENTER, CENTER);
    fill(170, 170, 180);
    textSize(11);
    text("Fondasia is the mainland. The road at its southern edge\n" +
         "runs down to Cape Point, and the ferry at the end of that\n" +
         "town's dock sails to the Island of Lost Hope.", 200, 236);
    text("The dead walk Fondasia beyond the wall. Go armed.", 200, 290);

    Button("Back", 54, 310, 136, 36, "", "Back", 15);
    Button("Page", 210, 310, 136, 36, "Menu", "Quit to menu", 13);
};

}}});
