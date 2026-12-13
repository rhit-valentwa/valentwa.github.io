// player.js — the player sprite: four classes x four facings, drawn as rects.
//
// Lifted verbatim from the original sketch. One change: the class blocks used
// to also require `gender === "Boy"`, and the matching "Girl" blocks were all
// empty stubs — so choosing Girl gave you an invisible character. The gender
// test is dropped so both choices render; the art is still the original set.

RPG.module(function ($p, $G) { with ($p) { with ($G) {

$G.Player = function(x,y){
    this.x = x;
    this.y = y;
};

$G.Player.prototype.draw = function() {
     fill(255, 255, 255);
     if(Class === "Mage"){
         pushMatrix();
           scale(0.8);
         if(turnside === "left"){
            
if(walking){i++;if(i >= 8){i = 0;}}


fill(0, 0, 255);
if(walking){
rect(208,walkingY[i] - 16,6,20);
rect(206,walking1Y[i] - 8,6,20);
} else {
rect(208,239,6,20);
rect(206,246,6,20);
}
fill(0, 0, 255);
rect(203,200,13,50);
fill(255, 217, 161);
rect(206,218,6,25);
ellipse(209,200,20,30);
         }
         if(turnside === "right"){
       
if(walking){i++;if(i >= 8){i = 0;}}


fill(0, 0, 255);
if(walking){
rect(208,walkingY[i] - 16,6,20);
rect(206,walking1Y[i] - 8,6,20);
} else {
rect(208,239,6,20);
rect(206,246,6,20);
}
fill(0, 0, 255);
rect(203,200,13,50);
fill(255, 217, 161);
rect(206,218,6,8);
ellipse(210,200,15,30);
fill(163,76,0);
rect(206,197,6,67);
         }
         if(turnside === "back"){

if(walking){i++;if(i >= 8){i = 0;}}


fill(0,0,255);
if(walking){
rect(214,walkingY[i] - 8,6,20);
rect(200,walking1Y[i] - 8,6,20);
} else {
rect(214,247,6,20);
rect(200,246,6,20);
}
fill(0, 0, 255);
rect(200,200,20,50);
fill(44, 44, 125);
rect(200,200,6,50);
rect(214,200,6,49);
fill(255, 217, 161);
rect(195,214,5,25);
rect(220,214,11,7);
fill(163, 76, 0);
rect(230,200,7,70);
fill(255, 217, 161);
ellipse(210,200,25,30);


fill(255, 255, 255);


         }
         if(turnside === "front"){
             
if(walking){i++;if(i >= 8){i = 0;}}

          
        
fill(0,0,255);
if(walking){
rect(214,walkingY[i] - 8,6,20);
rect(200,walking1Y[i] - 8,6,20);
} else {
rect(214,247,6,20);
rect(200,246,6,20);
}
fill(0, 0, 255);
rect(200,200,20,50);
fill(44, 44, 125);
rect(200,200,6,50);
rect(214,200,6,49);
fill(255, 217, 161);
rect(195,214,5,25);
rect(220,214,11,7);
fill(163, 76, 0);
rect(230,200,7,70);
fill(255, 217, 161);
ellipse(210,200,25,30);
fill(255, 255, 255);
rect(201,196,6,3);
rect(212,196,6,3);
fill(0, 4, 255);
rect(204,196,3,3);
rect(212,196,3,3);
fill(255, 0, 0);
rect(203,204,13,1);
fill(255, 255, 255);

         }
         popMatrix();
     }
     pushMatrix();
     translate(-43,-48);
     if(Class === "Rouge"){
        
         if(turnside === "left"){
          
if(walking){i++;if(i >= 8){i = 0;}}



    fill(0, 0, 0);
    if(walking){
rect(208,walkingY[i] - 16,6,20);
rect(206,walking1Y[i] - 8,6,20);
} else {
rect(208,239,6,20);
rect(206,246,6,20);
}

   
    rect(203,200,13,50);
    
    rect(207,218,5,25);
    ellipse(210,200,18,30);
     fill(255, 0, 0);
     rect(207,213,5,25);
     rect(207,250,5,18);
         }
         if(turnside === "right"){
           
if(walking){i++;if(i >= 8){i = 0;}}



    fill(0, 0, 0);
    if(walking){
rect(208,walkingY[i] - 16,6,20);
rect(206,walking1Y[i] - 8,6,20);
} else {
rect(208,239,6,20);
rect(206,246,6,20);
}
   
    rect(203,200,13,50);
    
    rect(207,218,5,25);
    ellipse(210,200,18,30);
     fill(255, 0, 0);
     rect(207,213,5,25);
     rect(207,250,5,18); 
         }
         if(turnside === "back"){
          
if(walking){i++;if(i >= 8){i = 0;}}



fill(0, 0, 0);
if(walking){
rect(214,walkingY[i] - 8,6,20);
rect(200,walking1Y[i] - 8,6,20);
} else {
rect(214,247,6,20);
rect(200,246,6,20);
}
rect(200,200,20,50);
rect(195,214,5,25);
rect(220,214,5,25);
ellipse(210,200,25,30);
pushMatrix();

rotate(10);
fill(176, 176, 176);
rect(243,177,5,28);
fill(255, 0, 0);
rect(242,173,7,6);
rect(239,177,13,6);
popMatrix();
         }
         if(turnside === "front"){
           
if(walking){i++;if(i >= 8){i = 0;}}



fill(0, 0, 0);
if(walking){
rect(214,walkingY[i] - 8,6,20);
rect(200,walking1Y[i] - 8,6,20);
} else {
rect(214,247,6,20);
rect(200,246,6,20);
}
fill(0, 0, 0);
rect(200,200,20,50);
fill(0, 0, 0);
rect(195,214,5,25);
rect(220,214,5,25);
fill(0, 0, 0);
ellipse(210,200,25,30);
fill(255, 196, 0);
rect(201,196,17,5);
fill(255, 255, 255);
rect(201,196,6,3);
rect(212,196,6,3);
fill(0, 30, 255);
rect(202,196,3,3);
rect(212,196,3,3);
fill(112, 112, 112);
rect(204,204,13,1);
fill(255, 0, 0);
rect(196,215,5,19);
rect(219,215,5,19);
rect(214,250,5,14);
rect(201,250,5,14);  
         }
     }
     popMatrix();
     // This pushMatrix() used to sit inside the if below, while its matching
     // popMatrix() sat outside it — so every class except Spellsword popped a
     // matrix it had never pushed. In the original that popped an empty stack
     // and did nothing; now that the whole frame is drawn inside one scale(),
     // it threw that scale away and drew the HUD at 1:1. Hoisted out so the
     // push and the pop are both unconditional, as they are for the other
     // three classes.
     pushMatrix();
     translate(-42,-51);
     if(Class === "Spellsword"){

         if(turnside === "left"){
             
if(walking){i++;if(i >= 8){i = 0;}}


fill(0, 0, 0);
if(walking){
rect(210,walkingY[i] - 8,6,20);
rect(208,walking1Y[i] - 8,6,20);
} else {
rect(210,247,6,20);
rect(208,246,6,20);
}
fill(125, 125, 125);
rect(203,200,15,71);
fill(56, 56, 56);
rect(207,200,6,50);
fill(148, 92, 13);
rect(207,214,6,25);
ellipse(210,200,25,30);

         }
         if(turnside === "right"){
             
if(walking){i++;if(i >= 8){i = 0;}}


fill(0, 0, 0);
if(walking){
rect(210,walkingY[i] - 8,6,20);
rect(208,walking1Y[i] - 8,6,20);
} else {
rect(210,247,6,20);
rect(208,246,6,20);
}
fill(125, 125, 125);
rect(203,200,15,71);
fill(56, 56, 56);
rect(207,200,6,50);
fill(148, 92, 13);
rect(207,222,5,14);
fill(115, 124, 255,100);
rect(206,220,7,31);
rect(206,220,7,6);
rect(206,238,7,6);
rect(206,230,7,6);
fill(148, 92, 13);
ellipse(210,200,25,30);

         }
         if(turnside === "back"){
             
if(walking){i++;if(i >= 8){i = 0;}}

         
fill(0, 0, 0);
if(walking){
rect(214,walkingY[i] - 8,6,20);
rect(200,walking1Y[i] - 8,6,20);
} else {
rect(214,247,6,20);
rect(200,246,6,20);
}
fill(125, 125, 125);
rect(200,200,20,71);
fill(56, 56, 56);
rect(200,200,6,50);
rect(214,200,6,49);
fill(148, 92, 13);
rect(195,214,5,25);
rect(220,214,11,7);
fill(115, 124, 255,100);
rect(230,205,7,31);
rect(237,218,7,6);
rect(237,230,7,6);
rect(237,205,7,6);
fill(148, 92, 13);
ellipse(210,200,25,30);


fill(255, 255, 255);


         }
         if(turnside === "front"){
         
if(walking){i++;if(i >= 8){i = 0;}}

         
fill(0, 0, 0);
if(walking){
rect(214,walkingY[i] - 8,6,20);
rect(200,walking1Y[i] - 8,6,20);
} else {
rect(214,247,6,20);
rect(200,246,6,20);
}
fill(125, 125, 125);
rect(200,200,20,71);
fill(56, 56, 56);
rect(200,200,6,50);
rect(214,200,6,49);
fill(148, 92, 13);
rect(195,214,5,25);
rect(220,214,11,7);
fill(115, 124, 255,100);
rect(230,205,7,31);
rect(237,218,7,6);
rect(237,230,7,6);
rect(237,205,7,6);
fill(148, 92, 13);
ellipse(210,200,25,30);    
fill(255, 255, 255);
rect(201,194,6,6);
rect(213,194,6,6);
fill(56, 56, 56);
rect(204,196,3,3);
rect(213,196,3,3);
fill(56, 56, 56);
rect(205,204,11,3);

         
         }
    
    
     }
     popMatrix();
     
     pushMatrix();
     translate(-44,-44);
     if(Class === "Warrior"){
         
         if(turnside === "left"){
               if(walking){i++;if(i >= 8){i = 0;}}
     fill(130, 130, 130);
if(!walking){
    rect(206,250,7,20);
    rect(205,250,7,20);
}
if(walking){
    rect(208,walkingY[i] - 16,6,20);
    rect(206,walking1Y[i] - 8,6,20);
}   
fill(0, 0, 0);
    rect(203,200,13,61);
    rect(207,218,5,25);
    fill(128, 77, 0);
    ellipse(210,200,15,30);
fill(163, 101, 0);
rect(207,198,4,28);
fill(99, 99, 99);
rect(202,198,6,6);
rect(200,203,8,6);
         }
         if(turnside === "right"){
                     if(walking){i++;if(i >= 8){i = 0;}}
     fill(130, 130, 130);
if(!walking){
    rect(206,250,7,20);
    rect(205,250,7,20);
}
if(walking){
    rect(208,walkingY[i] - 16,6,20);
    rect(206,walking1Y[i] - 8,6,20);
}   
fill(0, 0, 0);
    rect(203,200,13,61);
    rect(207,218,5,25);
    fill(128, 77, 0);
    ellipse(210,200,15,30);
fill(163, 101, 0);
rect(207,198,4,28);
fill(99, 99, 99);
rect(210,198,6,6);
rect(209,203,8,6);
         }
         if(turnside === "back"){
                   
    if(walking){i++;if(i >= 8){i = 0;}}
    
 
    
if(!walking){
    fill(163, 163, 163);
    rect(214,250,6,20);
    rect(200,250,6,20);
}
if(walking){
    fill(163,163,163);
    rect(214,walkingY[i] - 8,6,20);
    rect(200,walking1Y[i] - 8,6,20);
}
fill(0, 0, 0);
rect(200,200,20,61);
fill(110, 62, 0);
rect(220,214,9,9);
fill(163, 101, 0);
rect(188,198,4,28);
rect(229,198,4,28);
fill(99, 99, 99);
rect(182,198,6,6);
rect(233,198,6,6);
rect(180,203,8,6);
rect(233,203,8,6);
fill(128, 77, 0);
ellipse(210,200,25,30);
rect(191,214,9,9);



         }
         if(turnside === "front"){
                if(walking){i++;if(i >= 8){i = 0;}}
    
if(!walking){
    fill(163, 163, 163);
    rect(214,250,6,20);
    rect(200,250,6,20);
}
if(walking){
    fill(163,163,163);
    rect(214,walkingY[i] - 8,6,20);
    rect(200,walking1Y[i] - 8,6,20);
}
fill(0, 0, 0);
rect(200,200,20,61);
fill(110, 62, 0);
rect(191,214,9,9);
rect(220,214,9,9);
fill(163, 101, 0);
rect(188,198,4,28);
rect(229,198,4,28);
fill(99, 99, 99);
rect(182,198,6,6);
rect(233,198,6,6);
rect(180,203,8,6);
rect(233,203,8,6);
fill(128, 77, 0);
ellipse(210,200,25,30);
fill(255, 255, 255);
rect(201,196,6,3);
rect(212,196,6,3);
fill(0, 255, 64);
rect(203,196,3,3);
rect(212,196,3,3);
fill(255, 0, 0);
rect(207,204,9,3);
         }
         
     }
   popMatrix();
};

$G.player = new $G.Player(200, 200);

}}});
