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
/* FILL ME (miku lines): your own lines here */
PG.MIKU_LINES=[
  "Hi. I'm Miku. I supervise the keyboard.",
  "Erwin built this desk pixel by pixel. I checked.",
  "The tour platform launched with a hundred rooms. I counted.",
  "Careful with the coffee. It's been refilled more times than the docs.",
  "I don't move. I supervise.",
  "Docs first, code second. House rules.",
  "Something broken? There's a manual. No manual? He'll write one.",
  "Press Enter on me and I'll keep talking."
];
return PG;
})(window.PG||{});
