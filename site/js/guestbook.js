/* guestbook — note entry, the sticky-note wall, and owner-only featuring. */
window.PG=(function(PG){
"use strict";
var $=PG.$, LS_NOTES=PG.LS_NOTES;
var overlay=$("#notesOverlay"), noteText=$("#noteText"), noteName=$("#noteName"),
    wall=$("#notesWall"), stateEl=$("#notesState"), notesTitle=$("#notesTitle"),
    notesCaption=$("#notesCaption"), ownerPanel=$("#ownerPanel"), ownerState=$("#ownerState");
var liveMode=false, notesLoaded=false, notesPromise=null, cachedNotes=[], ownerMode=false, ownerKey="", returnFocus=null;

function localNotes(){
  try{
    var notes=JSON.parse(localStorage.getItem(LS_NOTES)||"[]");
    return Array.isArray(notes)?notes:[];
  }catch(e){return[]}
}
function sortNotes(notes){
  return (notes||[]).slice().sort(function(a,b){
    return Number(Boolean(b.featured))-Number(Boolean(a.featured)) || Number(b.t||0)-Number(a.t||0);
  });
}
function clearWall(){
  while(wall.firstChild)wall.removeChild(wall.firstChild);
}
function renderNotes(notes,source){
  clearWall();
  var ordered=sortNotes(notes);
  if(source==="local"){
    var warning=document.createElement("div");
    warning.className="local-note";
    warning.textContent="The guestbook is offline. Notes you write are saved only on this device.";
    wall.appendChild(warning);
  }
  if(!ordered.length){
    var empty=document.createElement("p");
    empty.className="notes-empty";
    empty.textContent="No notes here yet — leave the first one!";
    wall.appendChild(empty);
  }
  ordered.forEach(function(n){
    var card=document.createElement("article");
    card.className="n"+(n.featured?" featured":"");
    var head=document.createElement("div");
    head.className="head";
    var name=document.createElement("b");
    name.textContent=n.name||"anonymous";
    var date=document.createElement("span");
    date.className="date";
    date.textContent=n.t?new Date(n.t).toLocaleDateString():"just now";
    head.appendChild(name);
    head.appendChild(date);
    card.appendChild(head);
    if(n.featured){
      var badge=document.createElement("span");
      badge.className="featured-label";
      badge.textContent="★ featured";
      card.appendChild(badge);
    }
    var body=document.createElement("div");
    body.textContent=n.txt||"";
    card.appendChild(body);
    if(ownerMode&&source==="live"&&n.id){
      var feature=document.createElement("button");
      feature.className="note-feature";
      feature.type="button";
      feature.textContent=n.featured?"★ unfeature":"☆ feature";
      feature.setAttribute("aria-label",(n.featured?"Remove featured status from ":"Feature ")+(n.name||"anonymous")+"'s note");
      feature.addEventListener("click",function(){toggleFeatured(n,feature)});
      card.appendChild(feature);
    }
    wall.appendChild(card);
  });
  $("#notesCount").textContent=String(ordered.length);
}
function loadNotes(){
  if(notesPromise)return notesPromise;
  stateEl.textContent="fetching the guestbook…";
  notesPromise=fetch("/api/notes",{cache:"no-store"})
    .then(function(r){
      if(!r.ok)return Promise.reject(new Error("notes-unavailable"));
      return r.json();
    })
    .then(function(data){
      if(!data.ok||!Array.isArray(data.notes))throw new Error("invalid-notes-response");
      liveMode=true;
      cachedNotes=data.notes;
      renderNotes(cachedNotes,"live");
      stateEl.textContent=cachedNotes.length+" note"+(cachedNotes.length===1?"":"s")+" on the wall.";
    })
    .catch(function(){
      liveMode=false;
      cachedNotes=localNotes();
      renderNotes(cachedNotes,"local");
      stateEl.textContent="Guestbook offline — your note will stay on this device.";
    })
    .then(function(){
      notesLoaded=true;
      notesPromise=null;
    });
  return notesPromise;
}
function setView(view){
  var reading=view==="wall";
  $("#noteForm").hidden=reading;
  wall.hidden=!reading;
  $("#showWall").hidden=reading;
  $("#showForm").hidden=!reading;
  notesTitle.textContent=reading?"Notes left by other people":"Leave a note";
  notesCaption.textContent=reading
    ?"Little notes from people who stopped by the site! >.<"
    :"Leave a little note for Erwin. Your message stays on this device if the guestbook is offline.";
  if(reading){
    if(!notesLoaded&&!notesPromise)loadNotes();
    notesTitle.focus();
  }else{
    setTimeout(function(){noteName.focus()},50);
  }
}
function openNotes(event){
  returnFocus=event&&event.currentTarget;
  overlay.classList.add("show");
  document.documentElement.classList.add("notes-open");
  document.body.classList.add("notes-open");
  ownerPanel.hidden=true;
  $("#ownerToggle").setAttribute("aria-expanded","false");
  setView("form");
  notesLoaded=false;
  loadNotes();
}
function closeNotes(){
  overlay.classList.remove("show");
  document.documentElement.classList.remove("notes-open");
  document.body.classList.remove("notes-open");
  if(returnFocus&&typeof returnFocus.focus==="function")returnFocus.focus();
}
function ownerToken(){
  return ownerKey;
}
function lockOwner(){
  ownerKey="";
  ownerMode=false;
  $("#ownerToken").value="";
  $("#lockOwner").hidden=true;
  $("#ownerToggle").textContent="•••";
  $("#ownerToggle").setAttribute("aria-pressed","false");
  ownerPanel.hidden=true;
  $("#ownerToggle").setAttribute("aria-expanded","false");
  ownerState.textContent="";
  renderNotes(cachedNotes,liveMode?"live":"local");
}
function toggleFeatured(note,button){
  var token=ownerToken();
  if(!token){lockOwner();return}
  button.disabled=true;
  fetch("/api/notes/feature",{
    method:"POST",
    headers:{"content-type":"application/json","authorization":"Bearer "+token},
    body:JSON.stringify({id:note.id,featured:!note.featured})
  }).then(function(r){
    return r.json().then(function(data){return {ok:r.ok,status:r.status,data:data}});
  }).then(function(result){
    if(!result.ok){
      button.disabled=false;
      if(result.status===401){
        lockOwner();
        PG.toast("Access expired. Enter your code again.");
      }
      else PG.toast("Could not update that note. Try again.");
      return;
    }
    loadNotes().then(function(){PG.toast(note.featured?"Note unfeatured":"Note featured at the top")});
  }).catch(function(){
    button.disabled=false;
    PG.toast("Could not reach the guestbook. Try again.");
  });
}

$("#openNotes").addEventListener("click",openNotes);
$("#openNotesDock").addEventListener("click",openNotes);
$("#closeNotes").addEventListener("click",closeNotes);
$("#showWall").addEventListener("click",function(){setView("wall")});
$("#showForm").addEventListener("click",function(){setView("form")});
overlay.addEventListener("click",function(e){if(e.target===overlay)closeNotes()});
document.addEventListener("keydown",function(e){
  if(!overlay.classList.contains("show"))return;
  if(e.key==="Escape"){closeNotes();return}
  if(e.key==="Tab"){
    var focusable=Array.prototype.slice.call(overlay.querySelectorAll("button,input,textarea"))
      .filter(function(el){return !el.disabled&&el.getClientRects().length>0});
    if(!focusable.length)return;
    var first=focusable[0],last=focusable[focusable.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
});
noteText.addEventListener("input",function(){$("#noteCount").textContent=noteText.value.length});

$("#ownerToggle").addEventListener("click",function(){
  ownerPanel.hidden=!ownerPanel.hidden;
  this.setAttribute("aria-expanded",String(!ownerPanel.hidden));
  if(!ownerPanel.hidden){
    $("#ownerToken").value="";
    $("#ownerToken").focus();
  }
});
$("#unlockOwner").addEventListener("click",function(){
  var token=$("#ownerToken").value.trim();
  if(!token){ownerState.textContent="Enter the access code to continue.";return}
  this.disabled=true;
  ownerState.textContent="checking access…";
  fetch("/api/owner",{headers:{"authorization":"Bearer "+token},cache:"no-store"})
    .then(function(r){
      return r.json().then(function(data){return {ok:r.ok,status:r.status,data:data}});
    })
    .then(function(result){
      if(!result.ok){
        ownerState.textContent=result.status===503
          ?"Private controls aren't available right now."
          :result.status===401?"Code not recognized. Check it and try again.":"Couldn't verify access. Try again.";
        return;
      }
      ownerKey=token;
      ownerMode=true;
      $("#ownerToken").value="";
      $("#lockOwner").hidden=false;
      $("#ownerToggle").setAttribute("aria-pressed","true");
      ownerState.textContent="Private controls unlocked for this session.";
      renderNotes(cachedNotes,liveMode?"live":"local");
    }).catch(function(){
      ownerState.textContent="Couldn't check the code. Check your connection and try again.";
    }).then(function(){
      $("#unlockOwner").disabled=false;
    });
});
$("#lockOwner").addEventListener("click",lockOwner);

$("#saveNote").addEventListener("click",function(){
  var txt=noteText.value.trim(), name=noteName.value.trim()||"anonymous", button=this;
  if(!txt){PG.toast("write something first");return}
  button.disabled=true;
  if(liveMode){
    fetch("/api/notes",{
      method:"POST",headers:{"content-type":"application/json"},
      body:JSON.stringify({name:name,txt:txt})
    }).then(function(r){
      return r.json().then(function(data){return {ok:r.ok,status:r.status,data:data}});
    }).then(function(result){
      if(!result.ok){
        if(result.status===429)PG.toast("One note per half minute. Miku's rules.");
        else PG.toast("The guestbook hiccuped. Try again.");
        return;
      }
      noteText.value="";
      $("#noteCount").textContent="0";
      loadNotes().then(function(){setView("wall");PG.toast("Note pinned to the guestbook")});
    }).catch(function(){PG.toast("The guestbook hiccuped. Try again.")})
      .then(function(){button.disabled=false});
  }else{
    var notes=localNotes();
    notes.push({t:Date.now(),name:name,txt:txt});
    try{
      localStorage.setItem(LS_NOTES,JSON.stringify(notes));
    }catch(e){
      button.disabled=false;
      PG.toast("Browser storage is blocked, so that note could not be saved.");
      return;
    }
    noteText.value="";
    $("#noteCount").textContent="0";
    cachedNotes=notes;
    notesLoaded=true;
    renderNotes(notes,"local");
    stateEl.textContent="Guestbook offline — your note is saved only on this device.";
    button.disabled=false;
    PG.toast("note kept on this device");
  }
});

fetch("/api/visits",{cache:"no-store"})
  .then(function(r){if(!r.ok)throw new Error("counter-unavailable");return r.json()})
  .then(function(data){
    if(!data.ok||!Number.isFinite(Number(data.visitorCount)))throw new Error("invalid-counter-response");
    $("#visitorCount").textContent=Number(data.visitorCount).toLocaleString();
  })
  .catch(function(){$("#visitorCount").textContent="unavailable"});

return PG;
})(window.PG||{});
