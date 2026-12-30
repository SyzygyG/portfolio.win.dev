/* misc — the small stuff: dock, footer ticker, contact discs, placeholder
   links, "tidied" stamp, first-visit loader, and boot (build + resize). */
window.PG=(function(PG){
"use strict";
var $=PG.$;

/* dock (appears after scrolling past the desk) */
var dock=$("#dock"), deskBottom=$("#desk").offsetTop+$("#desk").offsetHeight;
window.addEventListener("scroll",function(){
  if(window.scrollY>deskBottom)dock.classList.add("show");
  else dock.classList.remove("show");
},{passive:true});

/* footer ticker: duplicate the track so the loop never shows a gap */
var tt=$("#tickerTrack"); tt.innerHTML+=tt.innerHTML;

/* contact circles pop on click */
document.querySelectorAll(".disc").forEach(function(d){
  d.addEventListener("click",function(){
    d.classList.add("popped");
    setTimeout(function(){d.classList.remove("popped")},2600);
  });
});

/* placeholder links (FILL ME targets) */
document.querySelectorAll("a[data-todo]").forEach(function(a){
  a.addEventListener("click",function(e){e.preventDefault();PG.toast("Erwin hasn't filled this link in yet")});
});

/* "last tidied" stamp under the desk */
try{
  var t=localStorage.getItem(PG.LS_TIDY);
  $("#tidied").textContent=t?new Date(+t).toLocaleDateString(undefined,{month:"short",year:"numeric"}):"today";
}catch(e){}

/* loader — full show on first visit, skipped for 30 days after */
var loader=$("#loader"), bar=$("#loadbar");
var seen=0;
try{seen=Number(localStorage.getItem("erwin-loader-seen")||0)}catch(e){}
var skip=seen&&isFinite(seen)&&(Date.now()-seen)<30*864e5;
if(skip){
  loader.classList.add("done");
  $("#desk").classList.add("revealed");
  PG.markDeskRevealed(); /* reveal without the welcome speech */
}else{
  var pct=0;
  var tick=setInterval(function(){
    pct=Math.min(100,pct+Math.random()*18+6);
    bar.style.width=pct+"%";
    if(pct>=100){clearInterval(tick);setTimeout(function(){loader.classList.add("done")},260)}
  },110);
  setTimeout(function(){try{localStorage.setItem("erwin-loader-seen",String(Date.now()))}catch(e){}},1500);
}

/* boot: first build now, quiet rebuilds on resize */
PG.buildItems();
var rzT=null;
window.addEventListener("resize",function(){
  clearTimeout(rzT);
  rzT=setTimeout(PG.buildItems,200);
});

return PG;
})(window.PG||{});
