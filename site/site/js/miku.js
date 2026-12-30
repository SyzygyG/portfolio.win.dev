/* miku — speech bubble: positioning over the figurine, line rotation,
   click-to-talk (pointer) on the desk surface. */
window.PG=(function(PG){
"use strict";
var $=PG.$;
var deskTop=$("#deskTop");
var MIKU_LINES=PG.MIKU_LINES;
var lineIdx=0, speechTimer=null;

function mikuSays(temp,txt){
  var sp=$("#speech"), tx=$("#speechTxt");
  tx.textContent=txt||MIKU_LINES[lineIdx++%MIKU_LINES.length];
  var miku=null;
  PG.items.forEach(function(it){if(it.def.img==="miku.png")miku=it});
  if(miku){
    var kk=PG.k();
    sp.style.visibility="hidden";
    sp.classList.add("show");
    var sw=sp.offsetWidth/kk, sh=sp.offsetHeight/kk;
    var anchor=PG.toScreen(miku.def.wx,miku.def.wy,miku.def.z);
    var x=anchor.x-sw/2, yb=anchor.y-PG.ITEM_GEO["miku.png"][1]-14;
    sp.style.left=Math.max(8,Math.min(PG.DESK_GEO.pw-sw-8,x))*kk+"px";
    sp.style.top=Math.max(-150,(yb-sh))*kk+"px";
    sp.style.visibility="visible";
  }
  clearTimeout(speechTimer);
  speechTimer=setTimeout(function(){sp.classList.remove("show")},temp?4200:5200);
}
PG.mikuSays=mikuSays;

deskTop.addEventListener("click",function(e){
  var el=e.target.closest(".desk-item");
  if(el){PG.items.forEach(function(it){if(it.el===el&&it.def.img==="miku.png")mikuSays()})}
});

return PG;
})(window.PG||{});
