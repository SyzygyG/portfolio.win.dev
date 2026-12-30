/* core — shared helpers: tiny $, localStorage keys, motion preference, toasts.
   Every other script reads from window.PG; nothing else leaks to global scope. */
window.PG=(function(){
"use strict";
var $=function(s,c){return (c||document).querySelector(s)};
/* v5: layout defaults changed again (desk rearranged to match the target
   screenshot) — saved layouts under older keys are intentionally ignored */
var LS_POS="erwin-desk-v5", LS_NOTES="erwin-notes-local-v1", LS_TIDY="erwin-tidied";
var reduced=false;
try{reduced=matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}

var toastEl=null, toastTimer=null;
function toast(msg){
  toastEl=toastEl||$("#toast");
  toastEl.textContent=msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(function(){toastEl.classList.remove("show")},2400);
}

return {$:$, LS_POS:LS_POS, LS_NOTES:LS_NOTES, LS_TIDY:LS_TIDY,
        reduced:reduced, toast:toast};
})();
