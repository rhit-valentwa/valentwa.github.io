// art.js — the original scenery props, verbatim apart from one noted fix.
// Every one of these takes a top-left (x, y) in world space; the caller adds
// the camera offset.

RPG.module(function ($p, $G) { with ($p) { with ($G) {

$G.Tree1 = function(x,y){
      
    stroke(0, 0, 0);
    fill(143, 94, 16);
    rect(x + 148,y + 194,47,113);
    
    var R = function(x,y){
       rect(x + 100,y + 87,49,46);
     };
     
    fill(7, 227, 44);
    R(x + 76,y + 96);
    fill(84, 255, 113);
    R(x + 92,y + 69);
    fill(6, 207, 40);
    R(x + 39,y + 63);
    fill(50, 227, 79);
    R(x + 74,y + 48);
    fill(64, 255, 96);
    R(x + 58,y + 26);
    fill(56, 207, 81);
    R(x + 23,y + 41);
    fill(52, 186, 72);
    R(x + 1,y + 76);
    fill(45, 181, 68);
    R(x + 17,y + 28);
    fill(33, 222, 65);
    R(x + 22,y + 90);

noStroke();
};

$G.Mini_Forest = function(x,y){
    
    Tree1(x + 100,y + 0);
    Tree1(x + 200,y + 0);
    Tree1(x + 100,y + 100);
    Tree1(x + 200,y + 100);
    Tree1(x + 100,y + 200);
    Tree1(x + 200,y + 200);
    Tree1(x + 100,y + 300);
    Tree1(x + 200,y + 300);
};

$G.House = function(x,y){
   
    pushMatrix();
    stroke(0, 0, 0);
    fill(166, 114, 51);
    rect(x + 100,y + 100,200,200);
    fill(43, 20, 6);
    rect(x + 100,y + 83,200,96);
    fill(48, 26, 9);
    rect(x + 211,y + 200,20,100);
    fill(87, 45, 13);
    rect(x + 192,y + 200,20,100);
    fill(130, 74, 31);
    rect(x + 174,y + 200,20,100);
    fill(116, 177, 252);
    rect(x + 240,y + 200,50,50);
    rect(x + 115,y + 200,50,50);
    fill(219, 217, 255);
     rect(x + 240,y + 200,50,26);
    rect(x + 115,y + 200,50,27);
    fill(99, 64, 8);
    rect(x + 198,y + 170,9,25);
    fill(255, 238, 0,60);
     rect(x + 188,y + 152,30,30);
     fill(219, 119, 37,100);
     rect(x + 193,y + 160,20,20);
    fill(255, 217, 0,120);
     rect(x + 198,y + 165,10,10);
     popMatrix();
    noStroke();
};

$G.grass = function(x,y){
    
     stroke(0, 0, 0);
     fill(57, 255, 13);
     rect(x + 32,y,5,49); 
     rect(x + 19,y,-6,29);
     rect(x + 22,y + 37,4,18); 
     rect(x + 52,y + 30,-4,29);
     rect(x + 56,y,5,36); 
     rect(x + 49,y,-6,29);
     rect(x + 22,y + 37,4,18); 
     rect(x + 52,y + 30,-4,29);
     rect(x + 71,y + -15,5,49); 
     rect(x + 19,y,-6,29);
     rect(x + 22,y + 37,4,18); 
     rect(x + 52,y + 30,-4,29);
     rect(x + 56,y,5,36); 
     rect(x + 28,y + -19,-5,29);
     rect(x + 66,y + 37,4,18); 
     rect(x + 59,y + -32,-4,29);
     rect(x + 75,y + 51,4,18); 
     rect(x + 52,y + 30,-4,29);
     rect(x + 80,y,5,36); 
     rect(x + 49,y,-6,29);
     rect(x + 39,y + 37,4,18); 
     rect(x + 52,y + 30,-4,29);
     rect(x + 4,y + -17,5,49); 
     rect(x + 42,y,-6,29);
     rect(x + 10,y + 44,4,18); 
     rect(x + 52,y + 30,-4,29);
     rect(x + 37,y + -44,7,36); 
     rect(x + 28,y + -54,-5,29);
     rect(x + 88,y + 37,4,18); 
     rect(x + -3,y + -32,-4,29);
     noStroke();
};

$G.skel = function(x,y){
    
    stroke(0, 0, 0);
    fill(209, 209, 209);
    rect(x + 214,y + 250,6,20);
    rect(x + 200,y + 250,6,20);
    rect(x + 200,y + 214,20,5);
    rect(x + 200,y + 225,20,5);
    rect(x + 200,y + 237,20,5);
    rect(x + 190,y + 214,10,5);
    rect(x + 220,y + 214,10,5);
    rect(x + 207,y + 214,6,37);
    rect(x + 183,y + 214,7,7);
    rect(x + 230,y + 214,7,7);
    rect(x + 184,y + 221,5,15);
    rect(x + 231,y + 221,5,15);
    ellipse(x + 210,y + 200,25,30);
    fill(0, 0, 0);
    rect(x + 201,y + 196,6,3);
    rect(x + 212,y + 196,6,3);
    fill(255, 0, 0);
    rect(x + 203,y + 204,13,3);
    noStroke(); 
};

$G.water = function(x,y){
    
    noStroke();
    
    var t =  function(x,y){
       rect(x + 95,y + 100, 60 , 66);
};
    
    fill(22, 22, 227);
    t(x + 40,y + 16);
    t(x + 50,y + 122);
    t(x + 22,y + 79);
    fill(4, 45, 227);
    t(x + 101,y + 70);
    t(x + 84,y + 24);
    t(x + -19,y + 82);
    fill(8, 69, 201);
    t(x + -9,y + 33);
    t(x + 60,y + -9);
    t(x + 15,y + -24);
    fill(0, 54, 230);
    t(x + -54,y + 48);
    t(x + -34,y + 2);
    t(x + 94,y + 117);
    t(x + -1,y + 114);
    t(x + -49,y + 82);
    fill(22, 35, 222);
    t(x + 86,y + -36);
    t(x + 60,y + -9);
    t(x + 60,y + 65);
    t(x + -4,y + -36);
    t(x + 60,y + 152);
    t(x + 132,y + 18);
    
};

$G.Torch = function(x,y){
    
    pushMatrix();
    
    translate(x,y);
    
    fill(94, 34, 0);
    
    rect(100,100,5,40);
    
    fill(158, 158, 158);
    
    rect(100,100,5,12);
    
    noStroke();
    
    for(var i = 1; i < 89;++i){  // from 1: at i=0 the height is 165/0 = Infinity
    
    fill(255, 85, 0,i);
    
    ellipse(103,106,22 ,165 / i + 14);
    
    }
    
   
    
    popMatrix();
    
};

$G.Stones = function(x,y){
    
    pushMatrix();
    
    translate(x,y);
    
    fill(163, 163, 163);
    
    rect(100,100,10,10);
    
    rect(119,112,10,10);
    
    rect(81,112,10,10);
    
    fill(110, 110, 110);
    
    rect(100,107,10,3);
    
    rect(119,118,10,3);
    
    rect(81,119,10,3);
    
    popMatrix();
    
};

$G.soldier = function(x,y){
    
    pushMatrix();
    
    translate(x,y);
    fill(0, 0, 0);
    rect(214,250,6,20);
    rect(200,250,6,20);
    fill(117, 117, 117);
    rect(200,200,20,50);
    rect(195,214,5,25);
    rect(220,214,5,25);
    fill(255, 217, 161);
    ellipse(210,200,25,30);
    fill(255, 255, 255);
    rect(201,196,6,3);
    rect(212,196,6,3);
    fill(0, 43, 255);
    rect(204,196,3,3);
    rect(212,196,3,3);
    fill(0, 0, 0);
    rect(203,204,13,1);
    fill(255, 0, 0);
    rect(211,217,30,50);
    fill(145, 145, 145);
    rect(216,222,20,40);
    fill(79, 79, 79);
    rect(219,187,6,18);
    rect(194,187,6,18);
    rect(194,174,31,18);
    
    popMatrix();
    
};

}}});
