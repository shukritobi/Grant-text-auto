/* GTXTA scene-panel MP4 player. Register only uploaded files in scenes/clips.json. */
"use strict";
function installCinematics(){
 const scene=$("scene"),video=$("cinematicVideo"),controls=$("cinematicControls"),label=$("cinematicLabel"),skip=$("cinematicSkip");
 let clips=new Map(),active=null,timer=0,serial=0,owner=s,ready=false;
 function validFile(p){return typeof p==="string"&&/^scenes\/clips\/[a-zA-Z0-9_-]+\.mp4$/.test(p)}
 function cleanup(){clearTimeout(timer);serial++;video.onended=null;video.onerror=null;video.onplaying=null;video.pause();video.removeAttribute("src");video.load();video.hidden=true;controls.hidden=true;scene.classList.remove("cinematic-playing");globalThis.GTXCinematicActive=false}
 function finish(){if(!active)return;const previous=active;active=null;cleanup();if(owner===s&&previous.pending===s.pending){previous.pending.cinematicSeen=true;save();render()}}
 function play(p,entry){
  owner=s;active={pending:p,id:p.cinematic};globalThis.GTXCinematicActive=true;const mine=++serial;
  video.muted=true;video.playsInline=true;video.loop=false;video.hidden=false;controls.hidden=false;scene.classList.add("cinematic-playing");label.textContent="CINEMATIC / "+p.cinematic;
  video.onended=()=>{if(mine===serial)finish()};video.onerror=()=>{if(mine===serial)finish()};
  video.onplaying=()=>{if(mine!==serial)return;clearTimeout(timer);timer=setTimeout(finish,Math.max(8000,Math.min(30000,(Number.isFinite(video.duration)?video.duration:entry.duration||10)*1000+3000)))};
  timer=setTimeout(finish,5000);video.src=entry.file;
  video.play().catch(()=>{if(mine===serial)finish()});
 }
 globalThis.GTXPlayResultClip=p=>{
  if(active&&owner!==s){active=null;cleanup()}
  if(active)return active.pending===p;
  if(!ready||!p.cinematic||p.cinematicSeen||!clips.has(p.cinematic))return false;
  play(p,clips.get(p.cinematic));return !!active;
 };
 skip.onclick=finish;
 document.addEventListener("keydown",e=>{if(active&&e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();finish()}},true);
 // prevent story or city interaction while a clip owns the panel; pending-result guard still protects state.
 const beforeRender=render;render=()=>{if(active&&(owner!==s||active.pending!==s.pending)){active=null;cleanup()}beforeRender()};
 async function load(){try{const response=await fetch("scenes/clips.json",{cache:"no-cache"});if(!response.ok)return;const data=await response.json();if(!Array.isArray(data.clips))return;for(const x of data.clips){if(/^M\d{2}-C[123]-[RSF]$/.test(x.id)&&validFile(x.file))clips.set(x.id,x)}ready=true}catch(e){}}
 load();
}
