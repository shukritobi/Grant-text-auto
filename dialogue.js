/* GTXTA - offline character dialogue playback. Requires local pack-01-ready.json and MP3s. */
"use strict";
function installDialogue(){
 const prefKey="gtxta-dialogue-prefs-v1";
 let prefs={on:true,volume:90};try{const p=JSON.parse(localStorage.getItem(prefKey)||"null");if(p){prefs.on=p.on!==false;prefs.volume=Number.isFinite(p.volume)?Math.max(0,Math.min(100,p.volume)):90}}catch(e){}
 const writePrefs=()=>{try{localStorage.setItem(prefKey,JSON.stringify(prefs))}catch(e){}};
 let library=new Map(),durations=new Map(),ready=false,attempted=false,current=null,owner=s,timer=0,delay=0,seq=0,userGesture=false,needsTap=false,pausedByUser=false,lastProgress=0,lastPosition=0,watchdog=0;
 const audioElement=new Audio();audioElement.preload="auto";audioElement.setAttribute("playsinline","");
 let speechGain=null,speechContext=null;
 const panel=el("section","dialogue-panel"),top=el("div","dialogue-top"),speaker=el("strong","dialogue-speaker"),progress=el("span","dialogue-progress"),subtitle=el("div","dialogue-text"),buttons=el("div","dialogue-actions"),playBtn=el("button","small","PLAY"),replayBtn=el("button","small","REPLAY"),skipBtn=el("button","small","SKIP");
 panel.id="gtxDialoguePanel";panel.hidden=true;panel.setAttribute("aria-label","John and Eve conversation");subtitle.setAttribute("aria-live","polite");
 top.append(speaker,progress);buttons.append(playBtn,replayBtn,skipBtn);panel.append(top,subtitle,buttons);$("scene").after(panel);
 const settings=el("div","dialogue-settings"),toggle=el("button","small",""),volume=el("input","dialogue-volume"),past=el("select","radio-select"),replayPast=el("button","small","REPLAY"),status=el("div","dialogue-status","Checking voice files...");
 volume.type="range";volume.min=0;volume.max=100;volume.step=1;volume.setAttribute("aria-label","Dialogue volume");past.setAttribute("aria-label","Replay heard conversations");
 settings.append(toggle,volume,past,replayPast,status);$("sound").parentNode.append(settings);
 function ensure(){
  if(!Array.isArray(s.dialogueSeen))s.dialogueSeen=[];
  s.dialogueSeen=s.dialogueSeen.filter(x=>typeof x==="string"&&/^([CB]\d{2})$/.test(x)).slice(0,40);
  if(!Array.isArray(s.dialogueEvents))s.dialogueEvents=[];
  s.dialogueEvents=s.dialogueEvents.filter(x=>typeof x==="string"&&/^B\d{2}$/.test(x)).slice(-20);
  if(!Number.isFinite(s.dialogueLastAction))s.dialogueLastAction=-3;
  if(!s.dialogueResume||typeof s.dialogueResume.id!=="string"||!Number.isInteger(s.dialogueResume.line)||s.dialogueResume.line<0)s.dialogueResume=null;
 }
 function duck(active){globalThis.GTXDialogueActive=active;try{globalThis.GTXSetDialogueDucking?.(active)}catch(e){}}
 function gain(){
  const v=globalThis.GTXMasterMuted?0:prefs.volume/100;
  if(speechGain&&speechContext){speechGain.gain.setTargetAtTime(v,speechContext.currentTime,.03);audioElement.volume=1}
  else audioElement.volume=v;
 }
 globalThis.GTXRefreshDialogueGain=gain;
 function setupAudio(){
  try{if(!speechGain){audio();if(ctx&&typeof ctx.createMediaElementSource==="function"){const src=ctx.createMediaElementSource(audioElement);speechGain=ctx.createGain();speechContext=ctx;src.connect(speechGain);speechGain.connect(ctx.destination)}}if(speechContext?.state==="suspended")speechContext.resume().catch(()=>{});}catch(e){}
  gain();
 }
 function refreshSettings(){
  ensure();toggle.textContent=prefs.on?"DIALOGUE ON":"DIALOGUE OFF";toggle.setAttribute("aria-pressed",String(prefs.on));volume.value=prefs.volume;
  const old=past.value;past.replaceChildren();const none=el("option","","Heard conversations");none.value="";past.append(none);
  for(const id of s.dialogueSeen){const scene=library.get(id);if(!scene)continue;const o=el("option","",scene.title);o.value=id;past.append(o)}
  if(s.dialogueSeen.includes(old))past.value=old;replayPast.disabled=!ready||!s.dialogueSeen.length;toggle.disabled=!ready;volume.disabled=!ready;
  status.textContent=ready?"JOHN / ASH · EVE / CALI":attempted?"Voice files not installed":"Checking voice files...";
 }
 function blocked(){return !!globalThis.GTXCinematicActive||!$("intro").hidden||$("gameMenu").open||$("cityDialog").open||!!s.pending||(s.ended&&!s.empire?.active)||!!document.querySelector("dialog.heist-dialog[open],dialog.gang-report[open]")}
 document.addEventListener("visibilitychange",()=>{lastProgress=performance.now()});function stopAudio(){seq++;clearTimeout(timer);clearInterval(watchdog);timer=0;audioElement.onended=null;audioElement.onerror=null;audioElement.onplaying=null;audioElement.onwaiting=null;audioElement.ontimeupdate=null;audioElement.pause();duck(false)}
 function dismiss(heard=false){
  stopAudio();if(current&&owner===s){ensure();if(heard&&!s.dialogueSeen.includes(current.id))s.dialogueSeen.push(current.id);if(heard){s.dialogueResume=null;s.dialogueLastAction=s.actionCount||0;s.dialogueEvents=s.dialogueEvents.filter(x=>x!==current.id)}else if(!current.replay)s.dialogueResume={id:current.id,line:current.line};save()}
  current=null;needsTap=false;panel.hidden=true;refreshSettings();
 }
 function prepareLine(){
  if(!current||owner!==s)return;
  if(blocked()){dismiss(false);return}
  const scene=library.get(current.id);if(!scene||current.line>=scene.lines.length){dismiss(true);return}
  stopAudio();const n=++seq,line=scene.lines[current.line];
  speaker.textContent=line.speaker.toUpperCase();speaker.dataset.speaker=line.speaker;subtitle.textContent=line.subtitle;progress.textContent=(current.line+1)+" / "+scene.lines.length;panel.hidden=false;
  playBtn.textContent="PAUSE";needsTap=false;pausedByUser=false;
  if(!current.replay){s.dialogueResume={id:current.id,line:current.line};save()}
  function next(){if(n!==seq||!current)return;current.line++;prepareLine()}
  let fallback=false;function textFallback(){if(n!==seq||!current||fallback||pausedByUser||needsTap)return;fallback=true;clearTimeout(timer);clearInterval(watchdog);audioElement.onended=null;audioElement.onplaying=null;audioElement.onerror=null;audioElement.pause();duck(false);playBtn.textContent="PLAY";timer=setTimeout(next,Math.max(1400,Math.min(8500,(durations.get(line.audioFile)||line.subtitle.split(/\s+/).length*.40)*1000+250)))}
  audioElement.src=line.audioFile;
  audioElement.onended=()=>{if(n!==seq||fallback)return;clearTimeout(timer);clearInterval(watchdog);timer=setTimeout(next,120)};
  audioElement.onerror=textFallback;
  audioElement.onplaying=()=>{if(n!==seq||fallback||pausedByUser)return;clearTimeout(timer);lastProgress=performance.now();lastPosition=audioElement.currentTime;duck(true);playBtn.textContent="PAUSE";needsTap=false};
  setupAudio();
  if(typeof speechSynthesis!=="undefined")speechSynthesis.cancel();
  lastProgress=performance.now();lastPosition=0;audioElement.play().catch(err=>{if(n!==seq||fallback||pausedByUser)return;duck(false);if(err.name==="NotAllowedError"){needsTap=true;playBtn.textContent="PLAY";return}textFallback()});
  watchdog=setInterval(()=>{if(n!==seq||fallback||pausedByUser||needsTap||document.hidden)return;if(audioElement.currentTime>lastPosition+.03){lastPosition=audioElement.currentTime;lastProgress=performance.now()}else if(performance.now()-lastProgress>10000)textFallback()},500);
 }
 function start(id,line=0,replay=false){if(!library.has(id)||blocked()||!prefs.on)return false;if(current)dismiss(false);owner=s;current={id,line,replay};prepareLine();return true}
 function queue(id){ensure();if(!s.dialogueSeen.includes(id)&&!s.dialogueEvents.includes(id)){s.dialogueEvents.push(id);save()}}
 function context(){
  if(s.flags.includes("bigfoot"))queue("B01");
  const logs=s.investLog||[];
  if(logs.some(x=>/Luxury bottled air: loss/i.test(x)))queue("B02");
  if(logs.filter(x=>/loss/i.test(x)&&/Royal spoon|Luxury bottled air|Moon Million|Invisible Resort/i.test(x)).length>=3)queue("B15");
  if(s.cash+s.bank>=100000)queue("B05");
  if(s.health<20)queue("B06");
  if(s.flags.includes("affairRumor")||s.history.some(x=>/Delete it\. Keep Eve out/i.test(x.choice)))queue("B09");
  if(s.idx>=4&&s.heat>=3)queue("B14");
  if(s.bond<35)queue("B18");else if(s.bond>=65)queue("B19");
  if(s.idx>=12&&s.bond>=45)queue("B20");
 }
 function eligible(id){
  switch(id){case "B03":return s.heat>=4;case "B04":return s.bond>=40;case "B05":return s.cash+s.bank>=100000;case "B06":return s.health<20;case "B07":return s.bond>=40;case "B12":return s.heat>=4;case "B18":return s.bond<35;case "B19":return s.bond>=65;case "B20":return s.idx>=12&&s.bond>=45;default:return true}
 }
 globalThis.GTXStopDialogue=()=>{if(current)dismiss(false)};function tick(){
  if(owner!==s){stopAudio();current=null;owner=s;panel.hidden=true;refreshSettings()}
  ensure();if(!ready||!prefs.on||!userGesture||blocked()){if(current)dismiss(false);return}
  if(current)return;
  const resume=s.dialogueResume;
  if(resume&&library.has(resume.id)&&!s.dialogueSeen.includes(resume.id)&&resume.line<library.get(resume.id).lines.length){
   const scene=library.get(resume.id);if(scene.trigger.beforeMission&&scene.trigger.beforeMission!==s.idx+1){s.dialogueResume=null;save()}else if(eligible(resume.id)){start(resume.id,resume.line);return}else{s.dialogueResume=null;save()}
  }
  for(const scene of library.values()){if(scene.trigger.beforeMission===s.idx+1&&s.loc===missions[s.idx]?.[1]&&!s.dialogueSeen.includes(scene.id)){start(scene.id);return}}
  context();if((s.actionCount||0)-s.dialogueLastAction<2)return;
  const id=s.dialogueEvents.find(x=>library.has(x)&&!s.dialogueSeen.includes(x)&&eligible(x));
  if(id)start(id);
 }
 function schedule(){if(delay)return;delay=setTimeout(()=>{delay=0;tick()},250)}
 playBtn.onclick=()=>{if(!current)return;userGesture=true;if(!audioElement.paused&&!needsTap){pausedByUser=true;audioElement.pause();clearTimeout(timer);duck(false);playBtn.textContent="PLAY";return}if(pausedByUser){pausedByUser=false;lastProgress=performance.now();setupAudio();audioElement.play().catch(()=>prepareLine());return}prepareLine()};
 replayBtn.onclick=()=>{if(current){current.line=0;prepareLine()}};
 skipBtn.onclick=()=>{dismiss(true);schedule()};
 toggle.onclick=()=>{prefs.on=!prefs.on;writePrefs();if(!prefs.on&&current)dismiss(false);refreshSettings();schedule()};
 volume.oninput=()=>{prefs.volume=Number(volume.value);gain();writePrefs()};
 replayPast.onclick=()=>{if(!past.value||!ready)return;prefs.on=true;writePrefs();const id=past.value;$("gameMenu").close();userGesture=true;start(id,0,true)};
 const oldRender=render;render=()=>{oldRender();schedule()};
 const oldChoose=choose;choose=i=>{if(current)dismiss(true);const before=s.idx;oldChoose(i);if(s.idx!==before){const p=s.pending?.body||"";if(/SCORE COMPLETE/i.test(p))queue("B08");if(/SCORE COMPROMISED/i.test(p)&&s.bond>=40)queue("B07");if(before===3)queue("B14")}schedule()};
 const oldTravel=travel;travel=i=>{const loc=s.loc,heat=s.heat;oldTravel(i);if(s.loc!==loc){if(Math.max(heat,s.heat)>=4)queue("B03");if(Math.max(heat,s.heat)>=5)queue("B12");queue("B16")}schedule()};
 const oldSide=sideJob;sideJob=k=>{const count=s.sideCount;oldSide(k);if(s.sideCount!==count){if(k==="rest"&&s.bond>=40)queue("B04");if(k==="bond")queue("B10");if(k==="work")queue("B17")}schedule()};
 // Observe completed encounter history, not mere encounters opened or ignored.
 let lastHistory=s.history.length;
 const observe=()=>{if(s.history.length<lastHistory)lastHistory=0;if(s.history.length>lastHistory){for(const item of s.history.slice(lastHistory)){if(!item.mission.startsWith("ENCOUNTER:")||/walked away/i.test(item.choice))continue;const e=GTA_ENCOUNTERS.find(x=>"ENCOUNTER: "+x.title===item.mission);if(e?.kind==="WEIRD")queue("B13");if(e?.id==="money9"&&/Bold.*bad/i.test(item.choice)&&s.gun>0&&s.car>0)queue("B11")}lastHistory=s.history.length}};
 const wrappedRender=render;render=()=>{wrappedRender();observe()};
 for(const dialog of [$("cityDialog"),$("gameMenu")])dialog.addEventListener("close",schedule);
 for(const id of ["cityOpen","menuOpen"])$(id).addEventListener("click",()=>{if(current)dismiss(false)});
 const startClick=$("start").onclick,silentClick=$("silent").onclick;
 $("start").onclick=()=>{userGesture=true;startClick?.();if(ready&&prefs.on){setupAudio();tick()}};
 $("silent").onclick=()=>{silentClick?.();prefs.on=false;writePrefs();if(current)dismiss(false);refreshSettings()};
 document.addEventListener("click",()=>{if(!userGesture&&$("intro").hidden){userGesture=true;if(ready&&prefs.on)setupAudio()}schedule()});
 document.addEventListener("keydown",e=>{if(e.repeat)return;if(!userGesture&&$("intro").hidden){userGesture=true;if(ready&&prefs.on)setupAudio()}schedule()});
 async function loadPack(){
  try{
   const [m,r]=await Promise.all([fetch("voice/dialogue-pack-01.json",{cache:"no-cache"}),fetch("voice/pack-01-ready.json",{cache:"no-cache"})]);
   if(!m.ok||!r.ok)throw Error("Audio pack not installed");
   const manifest=await m.json(),pack=await r.json();
   if(pack.count!==85||!Array.isArray(pack.clips)||!Array.isArray(manifest.scenes)||manifest.scenes.length!==25)throw Error("Invalid pack");
   for(const c of pack.clips){if(/^voice\/[cb]\d{2}-(john|eve)-\d{2}\.mp3$/.test(c.file)&&Number.isFinite(c.duration)&&c.duration>0)durations.set(c.file,c.duration)}
   let count=0;for(const scene of manifest.scenes){if(!/^([CB]\d{2})$/.test(scene.id)||!Array.isArray(scene.lines)||!scene.lines.length||!scene.lines.every(l=>durations.has(l.audioFile)&&["John","Eve"].includes(l.speaker)&&typeof l.subtitle==="string"))throw Error("Missing or invalid clip");library.set(scene.id,scene);count+=scene.lines.length}
   if(count!==85||durations.size!==85)throw Error("Incomplete pack");
   // Optional mission pack; Pack 01 remains usable if the new recordings are not yet uploaded.
  try{
   const [m2,r2]=await Promise.all([fetch("voice/dialogue-pack-02.json",{cache:"no-cache"}),fetch("voice/pack-02-ready.json",{cache:"no-cache"})]);
   if(m2.ok&&r2.ok){const p=await m2.json(),r=await r2.json(),d=new Map();
    if(r.count!==30||!Array.isArray(r.clips)||!Array.isArray(p.scenes)||p.scenes.length!==15)throw Error("Incomplete mission pack");
    for(const c of r.clips){if(/^voice\/m\d{2}-(john|eve)-01\.mp3$/.test(c.file)&&Number.isFinite(c.duration)&&c.duration>0)d.set(c.file,c.duration)}
    if(d.size!==30||!p.scenes.every(x=>/^C(?:0[6-9]|1\d|20)$/.test(x.id)&&!library.has(x.id)&&Number.isInteger(x.trigger?.beforeMission)&&x.trigger.beforeMission>=1&&x.trigger.beforeMission<=20&&x.lines.length===2&&x.lines.every(l=>d.has(l.audioFile)&&["John","Eve"].includes(l.speaker)&&typeof l.subtitle==="string")))throw Error("Invalid mission voice pack");
    const covered=new Set([...library.values(),...p.scenes].map(x=>x.trigger?.beforeMission).filter(Number.isInteger));if(covered.size!==20)throw Error("Missing mission");
    for(const [k,v] of d)durations.set(k,v);for(const scene of p.scenes)library.set(scene.id,scene);
   }
  }catch(e){console.warn("Optional mission audio unavailable",e)}
  ready=true;
  }catch(e){ready=false;library.clear();durations.clear()}finally{attempted=true;refreshSettings();schedule()}
 }
 refreshSettings();loadPack();
}
