/* GTXTA FM - twenty original procedural instrumentals.
   No sampled recordings or borrowed melodies. */
"use strict";
const GTA_TRACKS=[{"id":0,"title":"After Hours","genre":"Psychedelic electro","bpm":117.33333333333333,"root":42,"mode":"minor","rhythm":"house","voice":"silk","progression":[0,8,3,10],"motif":[0,3,7,9,2,5,7,3],"bars":88,"originalBpm":116},{"id":1,"title":"Second Sunrise","genre":"Soulful electro","bpm":106.66666666666667,"root":45,"mode":"major","rhythm":"funk","voice":"keys","progression":[0,9,5,7],"motif":[4,2,7,9,7,4,2,0],"bars":80,"originalBpm":104},{"id":2,"title":"Pressure Circuit","genre":"Industrial electro","bpm":128,"root":40,"mode":"minor","rhythm":"industrial","voice":"drive","progression":[0,1,8,7],"motif":[0,1,7,3,6,5,1,0],"bars":96,"originalBpm":128},{"id":3,"title":"Harbor Mirage","genre":"Sunset synth cruise","bpm":96,"root":43,"mode":"dorian","rhythm":"disco","voice":"glass","progression":[0,5,10,7],"motif":[7,9,5,3,2,0,9,7],"bars":72,"originalBpm":98},{"id":4,"title":"Code Red","genre":"Emergency pulse","bpm":144,"root":38,"mode":"minor","rhythm":"break","voice":"pulse","progression":[0,10,1,7],"motif":[0,7,12,10,3,1,7,0],"bars":108,"originalBpm":142},{"id":5,"title":"Electric Orchard","genre":"Psychedelic funk","bpm":106.66666666666667,"root":45,"mode":"dorian","rhythm":"funk","voice":"pluck","progression":[0,5,7,3],"motif":[3,7,9,7,2,5,3,0],"bars":80,"originalBpm":108},{"id":6,"title":"Long Way Home","genre":"Road rock","bpm":117.33333333333333,"root":40,"mode":"major","rhythm":"rock","voice":"guitar","progression":[0,7,9,5],"motif":[7,4,2,0,4,7,11,9],"bars":88,"originalBpm":118},{"id":7,"title":"Two in the City","genre":"Retro dance soul","bpm":112,"root":46,"mode":"major","rhythm":"disco","voice":"brass","progression":[0,5,9,7],"motif":[4,7,9,12,9,7,4,2],"bars":84,"originalBpm":112},{"id":8,"title":"Fast Forward","genre":"Hyperpop arcade","bpm":149.33333333333334,"root":41,"mode":"minor","rhythm":"pop","voice":"chip","progression":[0,8,10,7],"motif":[12,10,7,3,5,7,15,12],"bars":112,"originalBpm":148},{"id":9,"title":"Velvet Fever","genre":"Latin electro club","bpm":122.66666666666667,"root":43,"mode":"minor","rhythm":"latin","voice":"brass","progression":[0,5,8,7],"motif":[7,3,5,8,7,2,0,3],"bars":92,"originalBpm":120},{"id":10,"title":"Easy on the Coast","genre":"Disco pop","bpm":112,"root":44,"mode":"major","rhythm":"disco","voice":"pluck","progression":[0,9,5,2],"motif":[0,4,9,7,2,4,7,11],"bars":84,"originalBpm":114},{"id":11,"title":"Chrome Rhino","genre":"Heavy trap","bpm":74.66666666666667,"root":37,"mode":"minor","rhythm":"trap","voice":"sub","progression":[0,1,10,8],"motif":[0,0,3,1,7,6,3,0],"bars":56,"originalBpm":74},{"id":12,"title":"Rain on Concrete","genre":"Atmospheric hip-hop","bpm":80,"root":39,"mode":"minor","rhythm":"trap","voice":"glass","progression":[0,8,5,10],"motif":[10,7,3,5,2,0,3,7],"bars":60,"originalBpm":82},{"id":13,"title":"Arcade Menace","genre":"Rage trap / chip","bpm":154.66666666666666,"root":41,"mode":"minor","rhythm":"rage","voice":"drive","progression":[0,3,1,8],"motif":[12,7,3,10,6,1,0,7],"bars":116,"originalBpm":156},{"id":14,"title":"Gold Coast Steps","genre":"Afro-electronic groove","bpm":106.66666666666667,"root":43,"mode":"major","rhythm":"afro","voice":"pluck","progression":[0,5,7,9],"motif":[4,2,0,7,9,7,4,2],"bars":80,"originalBpm":105},{"id":15,"title":"Heart in Overdrive","genre":"Eurodance","bpm":138.66666666666666,"root":44,"mode":"minor","rhythm":"house","voice":"pulse","progression":[0,8,10,5],"motif":[7,10,12,15,14,10,7,5],"bars":104,"originalBpm":136},{"id":16,"title":"Red Glass","genre":"Dark synth-pop","bpm":112,"root":39,"mode":"minor","rhythm":"pop","voice":"silk","progression":[0,5,8,3],"motif":[3,2,0,7,5,3,10,7],"bars":84,"originalBpm":110},{"id":17,"title":"One More Night","genre":"Indie dance","bpm":122.66666666666667,"root":47,"mode":"dorian","rhythm":"break","voice":"guitar","progression":[0,3,5,10],"motif":[0,7,5,9,3,7,2,0],"bars":92,"originalBpm":122},{"id":18,"title":"Letters at Dawn","genre":"Cinematic dream pop","bpm":85.33333333333333,"root":45,"mode":"major","rhythm":"slow","voice":"keys","progression":[0,4,5,9],"motif":[9,7,4,2,4,7,2,0],"bars":64,"originalBpm":86},{"id":19,"title":"City of Headlights","genre":"Blues rock / boogie","bpm":122.66666666666667,"root":40,"mode":"dorian","rhythm":"rock","voice":"guitar","progression":[0,5,0,7],"motif":[0,3,5,7,10,7,5,3],"bars":92,"originalBpm":124}];
const GTA_RADIO=(()=>{
 const TAU=Math.PI*2, RATE=24000;
 const freq=n=>440*2**((n-69)/12);
 const rhythms={
 house:{k:[0,4,8,12],s:[4,12],h:[2,6,10,14],b:[0,3,6,8,11,14]},
 funk:{k:[0,3,8,11],s:[4,12],h:[0,2,4,6,8,10,12,14],b:[0,2,5,7,10,13,15]},
 industrial:{k:[0,4,7,8,12,15],s:[4,12],h:[2,6,10,14],b:[0,2,4,6,8,10,12,14]},
 disco:{k:[0,4,8,12],s:[4,12],h:[2,6,10,14],b:[0,2,4,6,8,10,12,14]},
 break:{k:[0,6,8,11,14],s:[4,12],h:[0,3,6,9,10,14],b:[0,3,7,8,12,15]},
 rock:{k:[0,8,10],s:[4,12],h:[0,2,4,6,8,10,12,14],b:[0,4,6,8,12,14]},
 pop:{k:[0,3,8,12],s:[4,12],h:[2,6,10,14],b:[0,3,6,8,12,15]},
 latin:{k:[0,3,6,8,11,14],s:[4,10,12],h:[2,5,7,10,13,15],b:[0,3,6,10,12,15]},
 trap:{k:[0,3,7,10,14],s:[8],h:[0,2,4,6,8,10,12,14,15],b:[0,3,7,10,14]},
 rage:{k:[0,6,8,11,15],s:[8],h:[0,2,4,6,8,10,12,14,15],b:[0,3,6,8,11,14]},
 afro:{k:[0,6,10],s:[4,11,14],h:[1,3,6,9,12,15],b:[0,3,7,10,14]},
 slow:{k:[0,8],s:[4,12],h:[2,10,14],b:[0,6,8,14]}
 };
 const env=(t,d,a=.01,r=.08)=>Math.max(0,Math.min(1,t/a,(d-t)/r));
 const soft=x=>Math.tanh(x);
 function render(index=0,rate=RATE){
  const tr=GTA_TRACKS[index];if(!tr)throw Error("Invalid track");
  const beat=60/tr.bpm,step=beat/4,barD=beat*4,len=Math.round(tr.bars*barD*rate),left=new Float32Array(len),right=new Float32Array(len);
  let seed=(123456789+index*98765431)>>>0;
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1};
  const pattern=rhythms[tr.rhythm], minor=tr.mode!=="major",heavy=["industrial","rage","trap"].includes(tr.rhythm),slow=tr.rhythm==="slow",dance=["house","disco","latin","pop"].includes(tr.rhythm);
  function add(start,dur,pan,amp,voice){
   const n=Math.ceil(dur*rate),off=Math.round(start*rate),l=Math.cos((pan+1)*Math.PI/4)*amp,r=Math.sin((pan+1)*Math.PI/4)*amp;
   for(let i=0;i<n;i++){let k=(off+i)%len;if(k<0)k+=len;const v=voice(i/rate);left[k]+=v*l;right[k]+=v*r}
  }
  function synth(t,n,d,pan,amp,type){
   const f=freq(n);
   add(t,d,pan,amp,x=>{
    const a=TAU*f*x+.018*Math.sin(TAU*5*x),e=env(x,d,type==="silk"?.045:.006,Math.min(.18,d*.45));
    let v;
    switch(type){
     case "drive":v=soft((Math.sin(a)+.7*Math.sin(a*2)+.35*Math.sin(a*3)+.18*Math.sin(a*5))*2);break;
     case "chip":v=(Math.sin(a)>0?1:-1)*.65+.22*Math.sin(a*2);break;
     case "guitar":v=(Math.sin(a)+.57*Math.sin(2*a)+.31*Math.sin(3*a)+.22*Math.sin(4*a))*Math.exp(-x*2.7);break;
     case "brass":v=soft(Math.sin(a)*1.2+Math.sin(a*2)*.62+Math.sin(a*3)*.31)*Math.min(1,x/.045);break;
     case "glass":v=Math.sin(a+.95*Math.exp(-x*3)*Math.sin(a*2.01))*.8+Math.sin(a*3.002)*.15;break;
     case "keys":v=(Math.sin(a)+.45*Math.sin(a*2.005)+.22*Math.sin(a*3.01))*Math.exp(-x*2.8);break;
     case "pluck":v=(Math.sin(a+1.8*Math.exp(-x*14)*Math.sin(a*2))+.2*Math.sin(a*2))*Math.exp(-x*5);break;
     case "pulse":v=(Math.sin(a)+.33*Math.sin(a*3)+.2*Math.sin(a*5))*(.72+.28*Math.sin(TAU*9*x));break;
     case "sub":v=Math.sin(a)*.86+Math.sin(a*2)*.24;break;
     default:v=Math.sin(a)*.6+Math.sin(a*1.004+.7)*.28+Math.sin(a*.997-.5)*.25+Math.sin(a*2)*.14;
    }return v*e;
   });
  }
  function bass(t,n,d,amp){const f=freq(n);add(t,d,0,amp,x=>{const a=TAU*f*x;return soft((Math.sin(a)*1.25+Math.sin(a*2)*.42+Math.sin(a*3)*(heavy?.48:.12))* (heavy?1.7:1))*env(x,d,.006,.045)*(.74+.26*Math.exp(-x*7))})}
  function pad(t,n,d,pan,amp){const f=freq(n);add(t,d,pan,amp,x=>{const a=TAU*f*x,p=dance?.43+.57*Math.min(1,((x%beat)/beat)*3):1;return (Math.sin(a)*.57+Math.sin(a*1.003+1)*.23+Math.sin(a*.996-.7)*.23+Math.sin(a*2)*.13)*env(x,d,.18,.38)*p})}
  function kick(t,amp){add(t,.26,0,amp,x=>Math.sin(TAU*(43*x+6.1*(1-Math.exp(-x*29))))*Math.exp(-x*14)*Math.min(1,x/.003)+rand()*.06*Math.exp(-x*100))}
  function snare(t,amp){let prev=0;add(t,.21,.08,amp,x=>{const r=rand(),q=r-prev*.84;prev=r;return (q*.53+Math.sin(TAU*183*x)*.26)*Math.exp(-x*20)*Math.min(1,x/.002)})}
  function hat(t,amp,pan,open){let prev=0;const d=open?.18:.054;add(t,d,pan,amp,x=>{const r=rand(),v=r-prev;prev=r;return v*.62*Math.exp(-x/(open?.046:.013))*Math.min(1,x/.001)})}
  function perc(t,amp){add(t,.12,.38,amp,x=>(Math.sin(TAU*(390*x+1.2*(1-Math.exp(-x*35))))*.8+rand()*.15)*Math.exp(-x*34))}
  const motif=tr.motif, key=tr.root+24;
  for(let b=0;b<tr.bars;b++){
   const start=b*barD,section=Math.min(7,Math.floor(b*8/tr.bars)),breakdown=section===3||section===6,busy=[2,4,5,7].includes(section);
   const interval=tr.progression[(Math.floor(b/2)+(section===4?1:0))%4],root=tr.root+interval-(interval>7?12:0);
   const chordMinor=tr.mode==="major"?[2,4,9].includes(interval):[0,5,7].includes(interval)&&!(tr.mode==="dorian"&&interval===5);
   const chord=[root+12,root+12+(chordMinor?3:4),root+19,root+22+(chordMinor?0:1),root+26];
   chord.forEach((n,i)=>pad(start,n,barD+.19,(i-2)*.35,slow?.054:heavy?.022:.034));
   const bs=breakdown||section===0&&b<4?pattern.b.filter((_,i)=>i%2===0):pattern.b;
   bs.forEach((st,i)=>{const note=root+(i%5===2?12:i%5===4?7:0);bass(start+st*step,note,step*(heavy?2.2:1.5),heavy?.29:slow?.17:.22)});
   pattern.k.forEach((st,i)=>{if(!breakdown||i%2===0||b%8>=6)kick(start+st*step,heavy?.37:slow?.20:.30)});
   pattern.s.forEach(st=>snare(start+st*step,heavy?.23:slow?.12:.19));
   pattern.h.forEach((st,i)=>hat(start+st*step,(i%2?.075:.055)*(breakdown?.7:1),i%2?.44:-.43,dance&&i%2===0));
   if(["latin","afro"].includes(tr.rhythm))for(const st of [1,5,9,13,15])perc(start+st*step,.11);
   const arps=breakdown?[1,7,12]:busy?[1,3,5,7,9,11,13,15]:[1,5,9,13];
   arps.forEach((st,i)=>{const n=chord[(i+b)%chord.length]+(i%3===0?12:0);synth(start+st*step,n,step*1.7,i%2?.6:-.6,slow?.095:.065,["drive","sub"].includes(tr.voice)?"glass":"pluck")});
   if(section>0||b>=4){
    const timings=slow?[0,5,10]:heavy?[0,2,5,8,11,14]:[1,4,7,10,14];
    timings.forEach((st,i)=>{const mi=(i+b%2*3+section*2)%motif.length;const shift=section===5?12:section===6?-12:0;const n=key+motif[mi]+shift+(busy&&b%8===7&&i===0?12:0);const d=step*(slow?4.0:i%2?1.5:2.6);synth(start+st*step,n,d,i%2?.27:-.28,heavy?.105:.13,tr.voice);if(!heavy)synth(start+(st+3)*step,n,d,i%2?-.65:.65,.029,tr.voice)});
   }
   if(section===5||section===7){const upper=chord[2]+12;[3,11].forEach((st,i)=>synth(start+st*step,upper+(i?7:0),step*2,i?.7:-.7,.045,tr.voice))}if(b%8===7&&!slow)for(let j=0;j<4;j++)snare(start+(12+j)*step,.055+j*.016);
  }
  let peak=0;for(let i=0;i<len;i++)peak=Math.max(peak,Math.abs(left[i]),Math.abs(right[i]));
  const gain=.92/Math.max(.2,peak);for(let i=0;i<len;i++){left[i]=soft(left[i]*gain)*1.16;right[i]=soft(right[i]*gain)*1.16}
  // Fade the wrap to the same sample, preventing clicks on repeat.
  const edge=Math.floor(rate*.018);for(const c of [left,right]){const mid=(c[0]+c[len-1])*.5;for(let j=0;j<edge;j++){const w=j/edge;c[j]=mid*(1-w)+c[j]*w;c[len-1-j]=mid*(1-w)+c[len-1-j]*w}}
  return {left,right,length:len,rate,seconds:len/rate};
 }
 return {render,RATE};
})();
function installRadio(){
 const KEY="gta-radio-settings-v1";let prefs={on:true,volume:30,track:Math.floor(Math.random()*GTA_TRACKS.length),repeat:"all",shuffle:false,offset:0};
 try{const p=JSON.parse(localStorage.getItem(KEY)||"null");if(p){prefs.on=p.on!==false;prefs.volume=Number.isFinite(p.volume)?Math.max(0,Math.min(100,p.volume)):30;prefs.track=Number.isInteger(p.track)&&p.track>=0&&p.track<GTA_TRACKS.length?p.track:0;prefs.repeat=p.repeat==="one"?"one":"all";prefs.shuffle=!!p.shuffle;prefs.offset=Number.isFinite(p.offset)?Math.max(0,Math.min(179.9,p.offset)):0}}catch(e){}
 let source=null,bus=null,duck=null,offset=prefs.offset,started=0,active=false,failed=false,building=false,duckUntil=0;
 const cache=new Map(),jobs=new Map();let worker=null,seq=0,token=0;
 const persist=()=>{try{prefs.offset=source&&ctx?(offset+Math.max(0,ctx.currentTime-started))%(source.buffer?.duration||180):offset;localStorage.setItem(KEY,JSON.stringify(prefs))}catch(e){}};setInterval(persist,5000);window.addEventListener("pagehide",persist);document.addEventListener("visibilitychange",()=>{if(document.hidden)persist()});
 const controls=el("div","radio-controls"),toggle=el("button","small radio-toggle",""),prev=el("button","small","◀"),next=el("button","small","▶"),repeat=el("button","small",""),shuffle=el("button","small",""),slider=el("input","radio-volume"),label=el("span","radio-label",""),select=el("select","radio-select");
 for(const [b,a] of [[prev,"Previous track"],[next,"Next track"],[repeat,"Repeat mode"],[shuffle,"Shuffle playlist"],[toggle,"Toggle music"]]){b.type="button";b.setAttribute("aria-label",a)}
 slider.type="range";slider.min=0;slider.max=100;slider.step=1;slider.setAttribute("aria-label","Music volume");select.setAttribute("aria-label","Choose radio track");
 for(const t of GTA_TRACKS){const o=el("option","",String(t.id+1).padStart(2,"0")+" / "+t.title);o.value=t.id;select.append(o)}
 controls.append(toggle,prev,next,repeat,shuffle,slider,select,label);$("sound").parentNode.append(controls);
 function refresh(){const tr=GTA_TRACKS[prefs.track];toggle.textContent=failed?"RETRY":building?"TUNING...":!prefs.on?"MUSIC OFF":active?"MUSIC ON":"MUSIC ▶";toggle.setAttribute("aria-pressed",String(prefs.on));repeat.textContent=prefs.repeat==="one"?"REPEAT 1":"REPEAT ALL";shuffle.textContent=prefs.shuffle?"SHUFFLE ON":"SHUFFLE";shuffle.setAttribute("aria-pressed",String(prefs.shuffle));slider.value=prefs.volume;select.value=String(prefs.track);label.textContent=failed?"TAP TO RETRY":tr.genre.toUpperCase()+" / "+Math.round(tr.bpm)+" BPM / 3:00";}
 function gain(){if(bus&&ctx)bus.gain.setTargetAtTime((globalThis.GTXMasterMuted?0:Math.pow(prefs.volume/100,1.3)*.8*(globalThis.GTXDialogueActive?.20:globalThis.GTXCinematicActive?.35:1)),ctx.currentTime,.12)}
 globalThis.GTXSetDialogueDucking=()=>gain();globalThis.GTXRadioState=()=>({track:prefs.track,offset:source&&ctx?(offset+Math.max(0,ctx.currentTime-started))%(source.buffer?.duration||180):offset,on:prefs.on,active,building});
 function stop(keep=true){token++;building=false;if(source&&ctx){const old=source;if(keep)offset=(offset+Math.max(0,ctx.currentTime-started))%(old.buffer?.duration||1);source=null;old.onended=null;try{old.stop()}catch(e){}try{old.disconnect()}catch(e){}}active=false;if(!keep)offset=0;persist();refresh()}
 function generate(index){
  if(jobs.has(index))return jobs.get(index);
  let task;
  if(typeof Worker!=="undefined"){
   try{
    if(!worker){worker=new Worker("radio-worker.js?v=30")}
    task=new Promise((resolve,reject)=>{
     const id=++seq;
     const done=e=>{if(e.data.id!==id)return;worker.removeEventListener("message",done);worker.removeEventListener("error",err);if(e.data.error)reject(Error(e.data.error));else resolve(e.data)};
     const err=e=>{worker?.removeEventListener("message",done);worker?.removeEventListener("error",err);reject(Error(e.message||"Radio worker failed"))};
     worker.addEventListener("message",done);worker.addEventListener("error",err);worker.postMessage({id,index});
    });
   }catch(e){task=null}
  }
  if(!task)task=Promise.reject(Error("Background music worker unavailable"));
  let limit;const tracked=Promise.race([task,new Promise((_,reject)=>{limit=setTimeout(()=>reject(Error("Radio generation timed out")),30000)})]).finally(()=>{clearTimeout(limit);jobs.delete(index)});jobs.set(index,tracked);return tracked;
 }
 async function getBuffer(index){if(cache.has(index)){const v=cache.get(index);cache.delete(index);cache.set(index,v);return v}
  const song=await generate(index);if(cache.has(index))return cache.get(index);
  const b=ctx.createBuffer(2,song.length,song.rate);b.getChannelData(0).set(song.left);b.getChannelData(1).set(song.right);cache.set(index,b);while(cache.size>2)cache.delete(cache.keys().next().value);return b;
 }
 function nextIndex(direction=1){if(prefs.shuffle&&direction===1){const choices=GTA_TRACKS.length-1;return (prefs.track+1+Math.floor(Math.random()*choices))%GTA_TRACKS.length}return (prefs.track+direction+GTA_TRACKS.length)%GTA_TRACKS.length}
 async function play(){if(!prefs.on||building)return;if(source){if(ctx?.state==="suspended")ctx.resume().catch(()=>{});return}
  const mine=++token,index=prefs.track;failed=false;building=true;refresh();
  try{audio();if(!ctx)throw Error("No audio");if(ctx.state==="suspended")ctx.resume().catch(()=>{});
   if(!bus){bus=ctx.createGain();duck=ctx.createGain();duck.gain.value=1;bus.gain.value=0;bus.connect(duck);duck.connect(ctx.destination)}
   const b=await getBuffer(index);if(mine!==token||!prefs.on||index!==prefs.track)return;
   gain();const node=ctx.createBufferSource();node.buffer=b;node.loop=prefs.repeat==="one";node.loopStart=0;node.loopEnd=b.duration;node.connect(bus);source=node;started=ctx.currentTime;offset%=b.duration;
   node.onended=()=>{if(source!==node)return;source=null;active=false;offset=0;if(!prefs.on)return;prefs.track=nextIndex();persist();play()};
   node.start(0,offset);active=true;if(ctx.state==="suspended")ctx.resume().catch(()=>{if(mine===token){failed=true;stop()}});
   if(prefs.repeat==="all"&&!prefs.shuffle&&typeof Worker!=="undefined")getBuffer((index+1)%GTA_TRACKS.length).catch(()=>{});
  }catch(e){if(mine===token){failed=true;stop()}}finally{if(mine===token){building=false;refresh()}}
 }
 function tune(index){if(!Number.isInteger(index)||index<0||index>=GTA_TRACKS.length)return;stop(false);prefs.track=index;persist();if(prefs.on)play();refresh()}
 toggle.onclick=()=>{if(failed){prefs.on=true;failed=false;play()}else if(active||building||!prefs.on){prefs.on=!prefs.on;if(prefs.on)play();else stop()}else play();persist();refresh()};
 prev.onclick=()=>tune(nextIndex(-1));next.onclick=()=>tune(nextIndex(1));select.onchange=()=>tune(Number(select.value));
 repeat.onclick=()=>{prefs.repeat=prefs.repeat==="one"?"all":"one";if(source)source.loop=prefs.repeat==="one";persist();refresh()};
 shuffle.onclick=()=>{prefs.shuffle=!prefs.shuffle;persist();refresh()};
 slider.oninput=()=>{prefs.volume=Math.max(0,Math.min(100,Number(slider.value)||0));gain();persist()};
 const start=$("start").onclick,silent=$("silent").onclick;
 $("start").onclick=()=>{start?.();persist();if(prefs.on)play()};
 $("silent").onclick=()=>{silent?.();prefs.on=false;stop();persist()};
 const oldFX=fx;fx=k=>{oldFX(k);if(!enabled||!duck||!ctx||!active)return;const d={car:[.67,1.6],siren:[.38,2.8],gun:[.4,1.1],scream:[.47,.85],heist:[.65,.65],event:[.7,.45],cash:[.73,.5]}[k];if(!d)return;const t=ctx.currentTime;duckUntil=Math.max(duckUntil,t+d[1]);duck.gain.cancelScheduledValues(t);duck.gain.setTargetAtTime(d[0],t,.035);duck.gain.setTargetAtTime(1,duckUntil,.19)};
 document.addEventListener("click",e=>{if(!$("intro").hidden||e.target===$("silent")||!prefs.on||e.target===toggle||e.target===slider||e.target===select||e.target===prev||e.target===next||e.target===repeat||e.target===shuffle)return;if(!active&&!failed&&!globalThis.GTXDialogueActive&&!globalThis.GTXCinematicActive)play();else if(active&&ctx?.state==="suspended")ctx.resume().catch(()=>{})});
 document.addEventListener("keydown",e=>{if(!$("intro").hidden||!prefs.on||e.repeat)return;if(!active&&!failed&&!globalThis.GTXDialogueActive&&!globalThis.GTXCinematicActive)play();else if(ctx?.state==="suspended")ctx.resume().catch(()=>{})});
 refresh();
}
