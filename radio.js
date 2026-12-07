/* Grand Text Auto — original game soundtrack: "After Hours".
 * 32-bit-era sampler aesthetic; no external assets, samples or melodies.
 */
"use strict";
const GTA_RADIO = (() => {
 const BPM=116, BARS=32, RATE=24000, BEAT=60/BPM, STEP=BEAT/4, TAU=Math.PI*2;
 const chords=[
  {root:42,notes:[54,57,61,64,68]}, // F# minor 9
  {root:38,notes:[54,57,61,64,66]}, // D major 9
  {root:45,notes:[57,59,61,64,69]}, // A add9
  {root:40,notes:[56,59,61,64,68]}  // E6/9
 ];
 const freq=n=>440*Math.pow(2,(n-69)/12);
 const leadA=[[2,69,2],[5,68,1],[7,64,2],[11,66,2],[14,61,1]];
 const leadB=[[0,66,2],[3,69,2],[6,73,1],[9,71,2],[13,68,2]];
 const leadC=[[1,76,2],[4,73,2],[8,71,1],[10,69,2],[14,68,1]];
 function render(rate=RATE){
  const length=Math.round(BARS*4*BEAT*rate), left=new Float32Array(length),right=new Float32Array(length);
  let seed=123456789;
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296*2-1};
  function add(start,duration,pan,amp,voice){
   const n=Math.ceil(duration*rate), off=Math.round(start*rate);
   const l=Math.cos((pan+1)*Math.PI/4)*amp, r=Math.sin((pan+1)*Math.PI/4)*amp;
   for(let i=0;i<n;i++){const v=voice(i/rate,i,n);const k=(off+i)%length;left[k]+=v*l;right[k]+=v*r}
  }
  const env=(t,d,a=.008,r=.06)=>Math.min(1,t/a,Math.max(0,(d-t)/r));
  const pump=t=>{const phase=(t%BEAT)/BEAT;return .34+.66*Math.min(1,phase*3)};
  const saw=(p)=>2*(p-Math.floor(p+.5));
  const soft=(x)=>x/(1+Math.abs(x));
  function bass(start,n,d,amp){
   const f=freq(n);
   add(start,d,0,amp,t=>{
    const ph=f*t, filter=.45+.55*Math.exp(-t*8);
    const osc=Math.sin(TAU*ph)*.74+Math.sin(TAU*ph*2)*.21+Math.sin(TAU*ph*3)*.12+filter*(saw(ph+.003)*.22+saw(ph*1.005)*.12);
    return soft(osc*1.6)*env(t,d,.007,.048)*(.68+.32*Math.exp(-t*6));
   });
  }
  function pad(start,n,d,pan,amp){
   const f=freq(n);
   add(start,d,pan,amp,t=>{
    const vib=.006*Math.sin(TAU*.7*t);
    const a=TAU*f*t+vib;
    const x=Math.sin(a)*.52+Math.sin(a*1.003+1.1)*.24+Math.sin(a*.997-.7)*.24+Math.sin(a*2)*.13+Math.sin(a*3)*.035;
    return x*env(t,d,.23,.42)*pump(start+t)*(.8+.2*Math.sin(TAU*.25*t+pan));
   });
  }
  function key(start,n,d,pan,amp,echo=true){
   const f=freq(n);
   add(start,d,pan,amp,t=>{
    const a=TAU*f*t, mod=1.35*Math.exp(-t*7);
    const x=Math.sin(a+mod*Math.sin(a*2.003))*.66+Math.sin(a*2.001)*.19+Math.sin(a*3)*.08;
    return x*env(t,d,.012,.08)*Math.exp(-t*2.2);
   });
   if(echo)add(start+STEP*3,d,-pan,amp*.23,t=>Math.sin(TAU*f*t+.6*Math.sin(TAU*f*2*t))*env(t,d,.012,.07)*Math.exp(-t*3));
  }
  function lead(start,n,d,pan,amp){
   const f=freq(n);
   add(start,d,pan,amp,t=>{
    const phase=f*t+.021*Math.sin(TAU*5.1*t),a=TAU*phase;
    const wave=Math.sin(a)*.65+Math.sin(a*2)*.24+Math.sin(a*3)*.13+Math.sin(a*5)*.04+Math.sin(TAU*phase*1.004)*.18;
    return soft(wave*1.25)*env(t,d,.035,.11);
   });
   add(start+STEP*3,d,-pan,amp*.23,t=>Math.sin(TAU*f*t)*env(t,d,.015,.1)*Math.exp(-t*2));
  }
  function kick(start,amp){
   add(start,.27,0,amp,t=>Math.sin(TAU*(47*t+6.7*(1-Math.exp(-t*27))))*Math.exp(-t*14)*Math.min(1,t/.003)+rand()*.045*Math.exp(-t*95));
  }
  function snare(start,amp){
   let last=0;
   add(start,.22,.05,amp,t=>{const x=rand(),hi=x-last*.86;last=x;return (hi*.48+Math.sin(TAU*174*t)*.28)*Math.exp(-t*19)*Math.min(1,t/.002)});
   for(let i=0;i<3;i++)add(start+i*.011,.08,i===1?-.28:.26,amp*.22,t=>rand()*Math.exp(-t*38));
  }
  function hat(start,open,amp,pan){
   let last=0;const d=open?.22:.057;
   add(start,d,pan,amp,t=>{const x=rand(),h=x-last;last=x;return h*.55*Math.exp(-t/(open?.056:.014))*Math.min(1,t/.001)});
  }
  function fill(start){
   for(let j=0;j<4;j++)snare(start+j*STEP,.075+j*.013);
  }
  for(let bar=0;bar<BARS;bar++){
   const time=bar*BEAT*4,section=Math.floor(bar/8),ch=chords[Math.floor(bar/2)%4],busy=section===1||section===3,breakdown=section===2;
   for(let j=0;j<ch.notes.length;j++)pad(time-.001+ (bar===0?.001:0),ch.notes[j],BEAT*4+.22,(j-2)*.31,breakdown?.038:.028);
   // Pitched bass line, syncopated octave accents and controlled breathing room.
   const steps=breakdown?[0,6,10,14]:busy?[0,3,6,8,10,13,15]:[0,3,6,8,11,14];
   steps.forEach((st,i)=>{let n=ch.root+(i===2||i===5?12:i===steps.length-1&&bar%2?7:0);bass(time+st*STEP,n,STEP*(st===15?.88:1.65),breakdown?.15:.24)});
   for(let b=0;b<4;b++){
    if(!breakdown||b===0||b===2||bar%8>=6)kick(time+b*BEAT,breakdown?.22:.34);
    if(b===1||b===3)snare(time+b*BEAT,breakdown?.13:.21);
    hat(time+b*BEAT+STEP*2,true,breakdown?.065:.11,b%2?.5:-.4);
    if(busy||b%2===0)hat(time+b*BEAT+STEP,false,.054,-.46);
    if(busy)hat(time+b*BEAT+STEP*3,false,.048,.43);
   }
   if(bar%8===7&&!breakdown)fill(time+BEAT*3);
   const arp=breakdown?[1,7,12]:busy?[1,3,5,7,9,11,13,15]:[1,5,9,13];
   arp.forEach((st,i)=>key(time+st*STEP,ch.notes[(i+(bar%2)*2)%ch.notes.length]+(i%3===1?12:0),STEP*(breakdown?2.6:1.8),i%2?.62:-.62,breakdown?.11:.075));
   if(section!==0||bar>=4){
    const phrase=section===2?leadC:bar%2===0?leadA:leadB;
    phrase.forEach(([st,n,du],i)=>lead(time+st*STEP,n+(section===3&&bar%4===3&&i===0?12:0),STEP*du*.94,i%2?.27:-.24,breakdown?.115:.10));
   }
   // Transitional synth sweep rises over the end of each eight-bar section.
   if(bar%8===7)add(time+BEAT*2,BEAT*2,0,.045,t=>{const d=BEAT*2;return Math.sin(TAU*(130*t+190*t*t))*(t/d)*env(t,d,.1,.055)});
  }
  // Normalize gently, then apply a short wrap-around de-click for a seamless loop.
  let peak=0;for(let i=0;i<length;i++)peak=Math.max(peak,Math.abs(left[i]),Math.abs(right[i]));
  const gain=Math.min(2,.79/Math.max(.01,peak));
  for(let i=0;i<length;i++){left[i]=soft(left[i]*gain*1.2)*1.65;right[i]=soft(right[i]*gain*1.2)*1.65}
  const edge=Math.floor(rate*.018);
  for(const channel of [left,right]){
   const mid=(channel[0]+channel[length-1])*.5;
   for(let j=0;j<edge;j++){let w=j/edge;channel[j]=mid*(1-w)+channel[j]*w;channel[length-1-j]=mid*(1-w)+channel[length-1-j]*w}
  }
  return {left,right,rate,length,seconds:length/rate};
 }
 return {render,BPM,BARS,RATE};
})();
function installRadio(){
 const KEY="gta-radio-settings-v1";let prefs={on:true,volume:38};
 try{const stored=JSON.parse(localStorage.getItem(KEY)||"null");if(stored&&typeof stored==="object"){prefs.on=stored.on!==false;prefs.volume=Number.isFinite(stored.volume)?Math.max(0,Math.min(100,stored.volume)):38}}catch(e){}
 let source=null,buffer=null,bus=null,duck=null,building=false,failed=false,offset=0,startedAt=0,active=false,duckUntil=0;
 const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(prefs))}catch(e){}};
 const controls=el("div","radio-controls"), toggle=el("button","small radio-toggle",""), slider=el("input","radio-volume"),label=el("span","radio-label","AFTER HOURS / 116 BPM");
 toggle.type="button";slider.type="range";slider.min=0;slider.max=100;slider.step=1;slider.value=prefs.volume;slider.setAttribute("aria-label","Music volume");controls.append(toggle,slider,label);$("sound").parentNode.append(controls);
 const refresh=()=>{toggle.textContent=failed?"MUSIC RETRY":building?"TUNING...":!prefs.on?"MUSIC OFF":active?"MUSIC ON":"MUSIC ▶";toggle.setAttribute("aria-pressed",String(prefs.on));label.textContent=failed?"TAP TO RETRY":building?"LOADING RADIO": "AFTER HOURS / 116 BPM";slider.value=prefs.volume};
 const volume=()=>{if(bus&&ctx)bus.gain.setTargetAtTime(Math.pow(prefs.volume/100,1.45)*.95,ctx.currentTime,.065)};
 function stop(){
  if(source&&ctx){offset=(offset+Math.max(0,ctx.currentTime-startedAt))%(buffer?.duration||1);try{source.stop()}catch(e){}try{source.disconnect()}catch(e){}source=null}
  active=false;refresh();
 }
 function play(){
  if(!prefs.on||building)return;
  if(source){try{if(ctx.state==="suspended")ctx.resume().catch(()=>{})}catch(e){}return}
  failed=false;building=true;refresh();
  try{
   // Called from a real user gesture, including Continue on an existing save.
   audio();
   if(!ctx)throw Error("Audio unavailable");
   if(!buffer){const song=GTA_RADIO.render();buffer=ctx.createBuffer(2,song.length,song.rate);buffer.getChannelData(0).set(song.left);buffer.getChannelData(1).set(song.right)}
   if(!bus){bus=ctx.createGain();duck=ctx.createGain();duck.gain.value=1;bus.connect(duck);duck.connect(ctx.destination)}
   volume();source=ctx.createBufferSource();source.buffer=buffer;source.loop=true;source.loopStart=0;source.loopEnd=buffer.duration;source.connect(bus);startedAt=ctx.currentTime;source.start(0,offset%buffer.duration);active=true;
   if(ctx.state==="suspended")ctx.resume().catch(()=>{failed=true;stop()});
  }catch(e){failed=true;stop()}finally{building=false;refresh()}
 }
 toggle.onclick=()=>{if(failed){prefs.on=true;failed=false;play()}else if(active||!prefs.on){prefs.on=!prefs.on;if(prefs.on)play();else stop()}else{prefs.on=true;play()}persist();refresh()};
 slider.oninput=()=>{prefs.volume=Math.max(0,Math.min(100,Number(slider.value)||0));volume();persist()};
 const start=$("start").onclick,silent=$("silent").onclick;
 $("start").onclick=()=>{start?.();prefs.on=true;persist();play()};
 $("silent").onclick=()=>{silent?.();prefs.on=false;stop();persist()};
 const oldFX=fx;
 fx=k=>{
  oldFX(k);
  if(!enabled||!duck||!ctx||!active)return;
  const levels={car:[.67,1.6],siren:[.38,2.8],gun:[.4,1.1],scream:[.47,.85],heist:[.65,.65],event:[.7,.45],cash:[.73,.5]};
  const d=levels[k];if(!d)return;const t=ctx.currentTime;duckUntil=Math.max(duckUntil,t+d[1]);
  duck.gain.cancelScheduledValues(t);duck.gain.setTargetAtTime(d[0],t,.035);duck.gain.setTargetAtTime(1,duckUntil,.19);
 };
 document.addEventListener("click",e=>{
  if(!$("intro").hidden||e.target===toggle||e.target===slider||e.target===$("silent")||!prefs.on)return;
  if(!active&&!failed)play();else if(active&&ctx?.state==="suspended")ctx.resume().catch(()=>{});
 });
 document.addEventListener("keydown",e=>{if(!$("intro").hidden||!prefs.on||e.repeat)return;if(!active&&!failed)play();else if(ctx?.state==="suspended")ctx.resume().catch(()=>{})});
 refresh();
}
