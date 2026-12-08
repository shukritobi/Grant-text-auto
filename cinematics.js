/* GTXTA scene-panel MP4 player. Register only uploaded files in scenes/clips.json. */
"use strict";
function installCinematics(){
 const scene=$("scene"),video=$("cinematicVideo"),controls=$("cinematicControls"),label=$("cinematicLabel"),skip=$("cinematicSkip");
 let failedClips=new Set();
 let clips=new Map(),active=null,timer=0,serial=0,owner=s,ready=false,gesture=false,scheduled=0,lastPosition=0,lastProgress=0,menuPaused=false;
 function validFile(p){return typeof p==="string"&&/^scenes\/clips\/[a-zA-Z0-9_-]+\.mp4$/.test(p)}
 function cleanup(){clearInterval(timer);serial++;video.onended=null;video.onerror=null;video.onplaying=null;video.pause();video.removeAttribute("src");video.load();video.hidden=true;controls.hidden=true;scene.classList.remove("cinematic-playing");globalThis.GTXCinematicActive=false;menuPaused=false;globalThis.GTXSetDialogueDucking?.(false)}
 function finish(seen=true){if(!active)return;const previous=active;active=null;cleanup();if(!seen)failedClips.add(previous.id);if(owner===s){if(!seen){if(previous.pending&&previous.pending===s.pending)previous.pending.cinematicSeen=true;save();render();return;}if(previous.pending&&previous.pending===s.pending){previous.pending.cinematicSeen=true;save();render()}else if(previous.intro){if(!Array.isArray(s.cinematicIntros))s.cinematicIntros=[];if(!s.cinematicIntros.includes(previous.id))s.cinematicIntros.push(previous.id);save();render()}}}
 function play(p,entry,intro=false){
  globalThis.GTXStopDialogue?.();owner=s;active={pending:intro?null:p,id:p.cinematic,intro};globalThis.GTXCinematicActive=true;globalThis.GTXSetDialogueDucking?.(false);const mine=++serial;
  video.muted=true;video.playsInline=true;video.loop=false;video.hidden=false;controls.hidden=false;scene.classList.add("cinematic-playing");label.textContent="CINEMATIC / "+p.cinematic;
  video.onended=()=>{if(mine===serial)finish()};video.onerror=()=>{if(mine===serial)finish(false)};
  video.onplaying=()=>{if(mine!==serial)return;lastProgress=performance.now();lastPosition=video.currentTime};
  lastPosition=0;lastProgress=performance.now();timer=setInterval(()=>{if(mine!==serial||document.hidden||menuPaused)return;if(video.currentTime>lastPosition+.03){lastPosition=video.currentTime;lastProgress=performance.now()}else if(performance.now()-lastProgress>15000)finish(false)},500);video.src=entry.file;scene.scrollIntoView?.({block:"nearest",behavior:"instant"});
  video.play().catch(()=>{if(mine===serial)finish(false)});
 }
 globalThis.GTXPlayResultClip=p=>{
  if(active&&owner!==s){active=null;cleanup()}
  if(active)return active.pending===p;
  if(!ready||!p.cinematic||p.cinematicSeen||failedClips.has(p.cinematic)||!clips.has(p.cinematic))return false;
  play(p,clips.get(p.cinematic));return !!active;
 };
 skip.onclick=()=>finish();
 document.addEventListener("keydown",e=>{if(active&&e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();finish()}},true);
 // prevent story or city interaction while a clip owns the panel; pending-result guard still protects state.
 function checkIntro(){
  if(!ready||!gesture||active||globalThis.GTXDialogueActive||s.pending||s.ended||!$("intro").hidden||$("gameMenu").open||$("cityDialog").open||s.loc!==missions[s.idx]?.[1])return;
  const id="M"+String(s.idx+1).padStart(2,"0")+"-INTRO";
  if(failedClips.has(id)||!clips.has(id)||(Array.isArray(s.cinematicIntros)&&s.cinematicIntros.includes(id)))return;
  play({cinematic:id},clips.get(id),true);
 }
 function schedule(){clearTimeout(scheduled);scheduled=setTimeout(checkIntro,50)}
 const beforeRender=render;render=()=>{if(active&&(owner!==s||(!active.intro&&active.pending!==s.pending)||(active.intro&&(s.pending||s.ended)))){active=null;cleanup()}beforeRender();schedule()};
 const oldChoose=choose;choose=i=>{if(!active)oldChoose(i)};
 const oldTravel=travel;travel=i=>{if(!active)oldTravel(i)};
 $("cityOpen").addEventListener("click",()=>{if(active)finish()});
 $("menuOpen").addEventListener("click",()=>{if(active){menuPaused=true;video.pause()}});$("gameMenu").addEventListener("close",()=>{if(active&&menuPaused){menuPaused=false;lastProgress=performance.now();const mine=serial;video.play().catch(()=>{if(mine===serial)finish(false)})}});document.addEventListener("visibilitychange",()=>{lastProgress=performance.now()});
 const oldStart=$("start").onclick,oldSilent=$("silent").onclick;
 $("start").onclick=()=>{gesture=true;oldStart?.();checkIntro()};
 $("silent").onclick=()=>{gesture=true;oldSilent?.();checkIntro()};
 document.addEventListener("click",()=>{if($("intro").hidden){gesture=true;schedule()}});
 document.addEventListener("keydown",e=>{if(!e.repeat&&$("intro").hidden){gesture=true;schedule()}});

 async function load(){try{const response=await fetch("scenes/clips.json",{cache:"no-cache"});if(!response.ok)return;const data=await response.json();if(!Array.isArray(data.clips))return;for(const x of data.clips){if(/^M\d{2}-(?:INTRO|C[123]-[RSF])$/.test(x.id)&&validFile(x.file))clips.set(x.id,x)}ready=true;if(s.pending?.cinematic&&!s.pending.cinematicSeen)render();schedule()}catch(e){}}
 load();
}
