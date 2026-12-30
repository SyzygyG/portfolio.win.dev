/* desk — the iso engine: geometry, item build, drag & persist, reset,
   reveal-on-scroll. Reads layout data from PG config; owns PG.items. */
window.PG=(function(PG){
"use strict";
var $=PG.$, LS_POS=PG.LS_POS, LS_TIDY=PG.LS_TIDY;
var DESK_GEO=PG.DESK_GEO, ITEM_GEO=PG.ITEM_GEO, DESK_ITEMS=PG.DESK_ITEMS;
var deskTop=$("#deskTop"), deskSection=$("#desk");
var IMG_PATH="assets/sprites/";
var items=PG.items=[]; /* live array — miku.js reads it too */
var order=0, deskShown=false;

function k(){return deskTop.clientWidth/DESK_GEO.pw}
function toScreen(wx,wy,zAbove){
  var g=DESK_GEO;
  return {x:g.ox+(wx-wy)*g.S,
          y:g.oy+(wx+wy)*g.S/2-(g.zTop+(zAbove||0))*g.S};
}
function toWorld(px,py){ /* px,py in desk.png pixel coords at surface level */
  var g=DESK_GEO;
  var yy=py+(g.zTop*g.S);            /* undo the surface lift */
  var a=(px-g.ox)/g.S, b=(yy-g.oy)*2/g.S;
  return {wx:(a+b)/2, wy:(b-a)/2};
}
function place(el,img,wx,wy,zAbove){
  var geo=ITEM_GEO[img], kk=k(), p=toScreen(wx,wy,zAbove);
  el.style.width=(geo[2]*kk)+"px";
  el.style.left=(p.x-geo[0])*kk+"px";
  el.style.top=(p.y-geo[1])*kk+"px";
}
function clampWorld(w){
  /* footprint rect is [wx-fpw..wx] x [wy-fpd..wy] — keep all of it on the slab */
  var fpw=w.fp?w.fp[0]:3, fpd=w.fp?w.fp[1]:3;
  w.wx=Math.max(fpw+0.3,Math.min(DESK_GEO.W-0.3,w.wx));
  w.wy=Math.max(fpd+0.3,Math.min(DESK_GEO.D-0.3,w.wy));
  return w;
}

function makeItem(def){
  var geo=ITEM_GEO[def.img];
  var el=document.createElement("div");
  el.className="desk-item hoverable";
  el.style.setProperty("--i",order++);
  if(def.img==="miku.png"){
    /* fixed like the monitor, but still talks when clicked or activated */
    el.tabIndex=0;
    el.setAttribute("role","button");
    el.setAttribute("aria-label","Hatsune Miku figurine (activate to hear a line)");
    el.addEventListener("keydown",function(e){
      if(e.key==="Enter"||e.key===" "){PG.mikuSays(true);e.preventDefault()}
    });
  }else if(!def.prop){
    el.tabIndex=0;
    el.setAttribute("role","img");
    el.setAttribute("aria-label","a "+def.img.replace(".png","")+" on the desk (draggable with arrow keys)");
  }
  var img=document.createElement("img");
  img.src=IMG_PATH+def.img; img.alt=""; img.draggable=false;
  el.appendChild(img);
  if(def.img==="miku.png")el.classList.add("miku-bob");
  return el;
}

function buildItems(){
  deskTop.querySelectorAll(".desk-item").forEach(function(e){e.remove()});
  items.length=0;
  order=0;
  var saved={};
  try{saved=JSON.parse(localStorage.getItem(LS_POS)||"{}")}catch(e){}
  DESK_ITEMS.forEach(function(def){
    if(def.on){ /* rider starts on top of its base item */
      var base=DESK_ITEMS.filter(function(d){return d.img===def.on})[0];
      def.wx=base.wx-base.fp[0]/2+def.fp[0]/2+0.6;
      def.wy=base.wy;
      def.z=6; /* notebook stack height */
    }
    var pos=saved[def.img];
    if(pos&&!def.prop){def.wx=pos.wx;def.wy=pos.wy;def.z=0}
    var el=makeItem(def);
    if(!saved[def.img])clampWorld(def);
    place(el,def.img,def.wx,def.wy,def.z);
    deskTop.appendChild(el);
    items.push({el:el,def:def});
    if(!def.prop){
      attachDrag(el,def);
      el.addEventListener("keydown",function(e){
        var st=12/DESK_GEO.S, dx=0, dy=0;
        if(e.key==="ArrowLeft")dx=-st; else if(e.key==="ArrowRight")dx=st;
        else if(e.key==="ArrowUp")dy=-st; else if(e.key==="ArrowDown")dy=st; else return;
        e.preventDefault();
        def.wx+=dx; def.wy+=dy; clampWorld(def);
        place(el,def.img,def.wx,def.wy,0);
        save();
      });
    }
  });
}

function save(){
  var out={};
  items.forEach(function(it){
    if(it.def.prop)return;
    out[it.def.img]={wx:+it.def.wx.toFixed(3),wy:+it.def.wy.toFixed(3)};
  });
  try{localStorage.setItem(LS_POS,JSON.stringify(out))}catch(e){}
  try{localStorage.setItem(LS_TIDY,String(Date.now()))}catch(e){}
}

/* ---------- drag & persist ---------- */
function attachDrag(el,def){
  var startX,startY,grabDX,grabDY,moved=false;
  function down(e){
    if(e.button!==undefined&&e.button!==0)return;
    moved=false;
    var t=e.touches?e.touches[0]:e;
    startX=t.clientX; startY=t.clientY;
    var d=deskTop.getBoundingClientRect();
    /* keep the grab offset so the item doesn't jump to the cursor */
    var w=toWorld((t.clientX-d.left)/k(),(t.clientY-d.top)/k());
    grabDX=def.wx-w.wx; grabDY=def.wy-w.wy;
    el.classList.add("dragging");
    document.body.classList.add("dragging");
    e.preventDefault();
    document.addEventListener("pointermove",move);
    document.addEventListener("pointerup",up);
    document.addEventListener("pointercancel",up);
  }
  function move(e){
    var t=e.touches?e.touches[0]:e;
    var dx=t.clientX-startX, dy=t.clientY-startY;
    if(Math.abs(dx)+Math.abs(dy)>3)moved=true;
    var d=deskTop.getBoundingClientRect();
    var w=toWorld((t.clientX-d.left)/k(),(t.clientY-d.top)/k());
    def.wx=w.wx+grabDX; def.wy=w.wy+grabDY; def.z=0;
    clampWorld(def);
    place(el,def.img,def.wx,def.wy,0);
    e.preventDefault();
  }
  function up(){
    el.classList.remove("dragging");
    document.body.classList.remove("dragging");
    document.removeEventListener("pointermove",move);
    document.removeEventListener("pointerup",up);
    document.removeEventListener("pointercancel",up);
    save();
    if(moved&&Math.random()<0.22)PG.mikuSays(true);
  }
  el.addEventListener("pointerdown",down);
}

$("#resetDesk").addEventListener("click",function(){
  try{localStorage.removeItem(LS_POS)}catch(e){}
  PG.restoreDefaults();
  buildItems();
  revealDesk(true);
  PG.toast("Desk reset. Miku approves.");
  PG.mikuSays(true,"Thank you. It was getting… creative in here.");
});

/* ---------- reveals & motion ---------- */
function revealDesk(force){
  if(deskShown&&!force)return;
  deskShown=true;
  deskSection.classList.add("revealed");
  setTimeout(function(){ if(!PG.reduced&&deskShown)PG.mikuSays(true,"Desk's ready. Welcome."); },900);
}
PG.markDeskRevealed=function(){deskShown=true}; /* loader skip path: reveal without speech */
var io=new IntersectionObserver(function(entries){
  entries.forEach(function(en){
    if(!en.isIntersecting)return;
    if(en.target===deskSection){revealDesk(false);return}
    en.target.classList.add("inview");
    io.unobserve(en.target);
  });
},{threshold:0.18});
io.observe(deskSection);
document.querySelectorAll(".reveal").forEach(function(el){io.observe(el)});

PG.k=k; PG.toScreen=toScreen; PG.buildItems=buildItems; PG.revealDesk=revealDesk;
return PG;
})(window.PG||{});
