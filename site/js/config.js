/* config — the numbers and lines you might want to tweak.
   World units: the desk top is a W×D slab, 1 unit = S px in assets/sprites/desk.png.
   An item's anchor (from tools/assets_gen.py) is its bottom contact point,
   so dropping it at world (wx, wy) lands it exactly on the surface. */
window.PG=(function(PG){
"use strict";
PG.DESK_GEO={W:46,D:18,S:16,zTop:11,ox:294,oy:182,pw:1036,ph:700};
PG.ITEM_GEO={
  "monitor.png":[140,309.6,280,288],
  "mug.png":[62.4,126.4,111,120],
  "papers.png":[139.2,167.2,276,162],
  "notebooks.png":[123.8,213.6,243,210],
  "keyboard.png":[208,225.6,416,230],
  "mouse.png":[71.2,103.2,143,108],
  "pencup.png":[52,148.8,104,153],
  "battery.png":[45.6,54.4,92,59],
  "lego.png":[68,178.4,136,183],
  "miku.png":[51.5,115.5,103,151]
};
/* fp = footprint (world units) [width, depth]; the anchor is the centre of
   the item's front-bottom edge, sitting ON the surface (z = zTop). */
PG.DESK_ITEMS=[
  {img:"monitor.png",   wx:31,   wy:6,    fp:[15,2],   prop:true},
  {img:"papers.png",    wx:9.8,  wy:11.2, fp:[9.4,7.9]},
  {img:"notebooks.png", wx:11,   wy:13.3, fp:[8.4,6.7]},
  {img:"miku.png",      wx:12.7, wy:3.4,  fp:[3,3],    prop:true},
  {img:"keyboard.png",  wx:32.7, wy:13.4, fp:[19,6.5]},
  {img:"mouse.png",     wx:16.1, wy:15.1, fp:[3.4,5]},
  {img:"pencup.png",    wx:44,   wy:4.5,  fp:[3,3]},
  {img:"mug.png",       wx:5,    wy:15.5, fp:[3,3]},
  {img:"battery.png",   wx:43,   wy:15.5, fp:[3.2,2]},
  {img:"lego.png",      wx:44.3, wy:10.5, fp:[4,4]}
];
/* pristine copy for "put everything back" — drags mutate the defs above */
PG.DESK_DEFAULTS=PG.DESK_ITEMS.map(function(d){return Object.assign({},d)});
PG.restoreDefaults=function(){
  PG.DESK_ITEMS.forEach(function(d,i){
    for(var kk in d)delete d[kk];
    Object.assign(d,PG.DESK_DEFAULTS[i]);
  });
};
/* Miku's little desk-side asides: silly, standalone, and unrelated to the portfolio. */
PG.MIKU_LINES=[
  "You clicked me! I was just standing here being extremely clickable.",
  "This mug and I are in a staring contest. It's getting intense.",
  "Breaking news: you are doing a great job being here.",
  "If I had a coin for every click, I'd have... one more coin!",
  "I tried to sit down, but I don't have knees.",
  "I put an invisible sticker on your screen. It looks great.",
  "Do you think clouds know they're clouds, or is it a surprise?",
  "I declare this desk a spaceship. You're co-captain. No take-backs.",
  "A tiny high-five for you. Please imagine the sound effect.",
  "I was going to count to ten, but I got distracted by being cute.",
  "Somewhere, a duck is having a very productive day.",
  "The papers are pretending to be a very flat sandwich.",
  "I have no plans today. It's going perfectly.",
  "You have excellent click timing. Very professional.",
  "I'm not saying the mug is haunted, but it keeps looking at me.",
  "I would tell you a joke about a pencil, but it's pointless.",
  "Plot twist: this is actually a tiny Miku fan club. Welcome!",
];
return PG;
})(window.PG||{});
