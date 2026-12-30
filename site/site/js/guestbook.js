/* guestbook — the "leave a note" overlay.
   Talks to /api/notes (see _worker.js: KV-backed, newest 100, rate-limited).
   When the API isn't deployed (e.g. local static preview), notes fall back
   to on-device storage so the feature still works. */
window.PG=(function(PG){
"use strict";
var $=PG.$, LS_NOTES=PG.LS_NOTES;
var overlay=$("#notesOverlay"), noteText=$("#noteText"), noteName=$("#noteName"),
    wall=$("#notesWall"), stateEl=$("#notesState");
var liveMode=false;

function localNotes(){
  try{return JSON.parse(localStorage.getItem(LS_NOTES)||"[]")}catch(e){return[]}
}
function renderNotes(notes,source){
  wall.innerHTML="";
  if(source==="local"){
    var d=document.createElement("div");
    d.className="local-note";
    d.textContent="The guestbook is offline right now. Your note stays on this device.";
    wall.appendChild(d);
  }
  (notes||[]).slice().reverse().forEach(function(n){
    var d=document.createElement("div");
    d.className="n";
    var head=document.createElement("div");head.className="head";
    var nm=document.createElement("b");nm.textContent=n.name||"anonymous";
    var dt=document.createElement("span");dt.textContent=new Date(n.t).toLocaleDateString();
    head.appendChild(nm);head.appendChild(dt);
    var body=document.createElement("div");body.textContent=n.txt;
    d.appendChild(head);d.appendChild(body);
    wall.appendChild(d);
  });
}
function openNotes(){
  overlay.classList.add("show");
  wall.innerHTML="";
  stateEl.textContent="fetching the guestbook…";
  fetch("/api/notes").then(function(r){return r.ok?r.json():Promise.reject(r.status)})
    .then(function(data){
      liveMode=true;
      stateEl.textContent="signed by "+data.notes.length+" so far";
      renderNotes(data.notes,"live");
    })
    .catch(function(){
      liveMode=false;
      stateEl.textContent="";
      renderNotes(localNotes(),"local");
    });
  setTimeout(function(){noteName.focus()},80);
}
function closeNotes(){overlay.classList.remove("show")}
$("#openNotes").addEventListener("click",openNotes);
$("#openNotesDock").addEventListener("click",openNotes);
$("#closeNotes").addEventListener("click",closeNotes);
overlay.addEventListener("click",function(e){if(e.target===overlay)closeNotes()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeNotes()});
noteText.addEventListener("input",function(){$("#noteCount").textContent=noteText.value.length});

$("#saveNote").addEventListener("click",function(){
  var txt=noteText.value.trim(), name=noteName.value.trim()||"anonymous";
  if(!txt){PG.toast("write something first");return}
  if(liveMode){
    $("#saveNote").disabled=true;
    fetch("/api/notes",{
      method:"POST",headers:{"content-type":"application/json"},
      body:JSON.stringify({name:name,txt:txt})
    }).then(function(r){return r.json()}).then(function(res){
      $("#saveNote").disabled=false;
      if(res.ok){noteText.value="";$("#noteCount").textContent="0";openNotes();PG.toast("Note pinned to the guestbook")}
      else if(res.error==="slow-down")PG.toast("One note per half minute. Miku's rules.");
      else PG.toast("The guestbook hiccuped. Try again.");
    }).catch(function(){
      $("#saveNote").disabled=false;
      PG.toast("The guestbook hiccuped. Try again.");
    });
  }else{
    var ns=localNotes(); ns.push({t:Date.now(),name:name,txt:txt});
    try{localStorage.setItem(LS_NOTES,JSON.stringify(ns))}catch(e){}
    noteText.value="";$("#noteCount").textContent="0";
    renderNotes(ns,"local");
    PG.toast("note kept on this device");
  }
});

return PG;
})(window.PG||{});
