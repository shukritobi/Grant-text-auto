/* GTXTA sound bank. All effects are synthesized or use device speech. */
"use strict";
const GTX_VOICES={
 fuck:["Fuck!",.92,.82],fuckyes:["Fuck yes!",1.11,1.03],nooo:["Nooooo!",.72,.89],
 move:["Move!",1.18,.95],go:["Go, go, go!",1.22,.91],run:["Run!",1.17,1.13],
 down:["Get down!",1.14,.91],ohshit:["Oh shit!",1.12,1.07],hellyeah:["Hell yeah!",1.05,.95],
 damn:["Damn!",.92,.85],comeon:["Come on!",1.14,.95],idiot:["You idiot!",1.1,1.08],
 letsgo:["Let's go!",1.1,.93],backoff:["Back off!",1.04,.81],dropit:["Drop it!",1.18,.86],
 hit:["I'm hit!",1.16,1.06],whatthehell:["What the hell?!",1.06,1.1],eatshit:["Eat shit!",1.13,.87],
 dirtydogs:["Die, you dirty dogs!",1.08,.88],notgood:["This ain't good.",.95,.88],
 jackpot:["That's the score, baby!",1.05,1.04],policeradio:["All units, respond.",1.04,.79]
};
const GTX_FOLEY=["pistol","shotgun","burst","ricochet","reload","casing","tires","crash","door","glass","cashrustle","lockclick","explosion","laugh","nervouslaugh","drunklaugh","gasp","clap","scream2","screamhigh","panicyell","grunt","breathing","radiosquawk","footsteps","phone","heartbeat","punch","metalhit","alarm","brake","engineidle","whoosh","thunder","success","failsting"];
const GTX_SOUND_KEYS=[...Object.keys(GTX_VOICES),...GTX_FOLEY];
function installSoundBank(){
 let voicesOn=true;
 try{voicesOn=localStorage.getItem("gtxta-voices")!=="off"}catch(e){}
 let lastSpeech=0;
 const base=fx;
 const T=(type,a,b,d,v,delay=0)=>tone(type,a,b,d,v,delay);
 const N=(d,v,delay=0,f=2400)=>noise(d,v,delay,f);
 const voice=(k)=>{
  if(!voicesOn||!enabled||globalThis.GTXMasterMuted||globalThis.GTXDialogueActive||globalThis.GTXCinematicActive)return;
  const [words,rate,pitch]=GTX_VOICES[k];
  try{
   if(typeof speechSynthesis!=="undefined"&&typeof SpeechSynthesisUtterance!=="undefined"){
    const now=Date.now();if(now-lastSpeech<450)return;lastSpeech=now;
    const u=new SpeechSynthesisUtterance(words);u.lang="en-US";u.rate=rate;u.pitch=pitch;u.volume=Math.min(1,(s.volume||85)/100);
    const available=speechSynthesis.getVoices().filter(v=>v.lang?.toLowerCase().startsWith("en"));if(available.length){const preferred=available.find(v=>v.localService&&/US/i.test(v.lang))||available[0];u.voice=preferred}
    speechSynthesis.cancel();speechSynthesis.speak(u);return;
   }
  }catch(e){}
  // Vocal-style formant bark when device speech is unavailable; not intelligible speech.
  T("sawtooth",160,120,.28,.13);T("triangle",640,480,.3,.1);N(.16,.1,0,2800);
 };
 function effect(k){
  if(!enabled||globalThis.GTXMasterMuted)return;
  if(GTX_VOICES[k]){voice(k);return}
  try{
   switch(k){
    case "pistol":N(.12,.65,0,7600);T("triangle",170,40,.17,.35);N(.22,.16,.05,1250);break;
    case "shotgun":N(.32,.7,0,5800);T("sine",115,30,.32,.43);N(.42,.2,.1,780);break;
    case "burst":for(let i=0;i<5;i++){N(.11,.48,i*.105,5900);T("triangle",160,43,.11,.25,i*.105)}break;
    case "ricochet":T("sine",2400,700,.19,.19);N(.055,.13,0,9000);break;
    case "reload":N(.07,.14,0,6000);T("square",640,260,.055,.09,.1);N(.09,.2,.22,4900);break;
    case "casing":T("triangle",3400,2300,.06,.13);T("sine",2800,1600,.07,.09,.09);T("sine",2200,1300,.05,.06,.18);break;
    case "tires":N(.8,.3,0,4300);T("sawtooth",1100,440,.75,.11);T("triangle",400,150,.6,.09);break;
    case "crash":N(.45,.49,0,5300);T("sine",85,28,.45,.4);N(.5,.17,.15,1300);break;
    case "door":N(.1,.3,0,1500);T("triangle",190,48,.2,.28);N(.09,.13,.15,5000);break;
    case "glass":for(let i=0;i<9;i++){T("triangle",2500-i*120,850+i*160,.1,.045,i*.027);N(.045,.065,i*.026,8000)}break;
    case "cashrustle":for(let i=0;i<5;i++)N(.065,.14,i*.046,3900);T("sine",780,1200,.12,.12,.22);break;
    case "lockclick":T("square",950,450,.025,.07);T("triangle",1250,630,.035,.08,.13);break;
    case "explosion":N(.95,.6,0,2700);T("sine",100,23,.8,.45);N(.8,.2,.2,700);break;
    case "laugh":case "nervouslaugh":case "drunklaugh":{
     const low=k==="drunklaugh",n=k==="nervouslaugh"?4:6;
     for(let i=0;i<n;i++){let d=low?.21:.12;let f=(low?145:230)+Math.sin(i*1.7)*45;T("sawtooth",f,f*.72,d,.12,i*d);T("triangle",f*3,f*2,d,.09,i*d);N(d*.7,.07,i*d,2300)}break;
    }
    case "gasp":N(.32,.24,0,3600);T("triangle",390,550,.15,.08,.07);break;
    case "clap":for(let i=0;i<4;i++){N(.08,.22,i*.23,5500);N(.045,.12,i*.23+.023,2500)}break;
    case "scream2":case "screamhigh":case "panicyell":{
     const f=k==="screamhigh"?570:k==="panicyell"?310:410,d=k==="panicyell"?.55:1.02;T("sawtooth",f,f*1.7,d,.16);T("triangle",f*2.2,f*.8,d,.2,.04);T("sine",f*3.2,f*1.4,d*.84,.08,.06);N(d,.18,.02,4500);break;
    }
    case "grunt":T("sawtooth",135,67,.26,.19);N(.22,.12,0,1250);break;
    case "breathing":for(let i=0;i<3;i++){N(.36,.11,i*.63,2400);N(.26,.075,i*.63+.38,1300)}break;
    case "radiosquawk":N(.14,.19,0,4600);T("square",960,840,.07,.08,.08);N(.38,.12,.15,2800);break;
    case "footsteps":for(let i=0;i<4;i++){N(.13,.12,i*.26,850);T("triangle",90,35,.08,.09,i*.26)}break;
    case "phone":for(let i=0;i<2;i++){T("sine",730,730,.12,.13,i*.22);T("sine",980,980,.12,.08,i*.22)}break;
    case "heartbeat":for(let i=0;i<3;i++){T("sine",84,40,.16,.19,i*.72);T("sine",67,32,.12,.14,i*.72+.23)}break;
    case "punch":N(.1,.27,0,1900);T("triangle",180,42,.14,.25);break;
    case "metalhit":T("triangle",1750,890,.21,.2);T("sine",1210,1110,.3,.09);N(.05,.14,0,4600);break;
    case "alarm":for(let i=0;i<4;i++)T("square",800,950,.18,.12,i*.29);break;
    case "brake":N(.42,.19,0,4800);T("sawtooth",840,240,.39,.12);break;
    case "engineidle":for(let i=0;i<5;i++){T("sawtooth",51,61,.25,.12,i*.22);T("triangle",94,110,.25,.1,i*.22)}break;
    case "whoosh":N(.28,.23,0,4200);T("triangle",850,120,.29,.13);break;
    case "thunder":N(1.5,.33,0,650);T("sine",67,24,1.3,.24);break;
    case "success":[523,659,784,1047].forEach((f,i)=>T("triangle",f,f,.15,.18,i*.1));break;
    case "failsting":T("sawtooth",220,40,.55,.14);T("triangle",440,90,.5,.09);break;
   }
  }catch(e){}
 }
 fx=k=>{
  if(GTX_SOUND_KEYS.includes(k)){effect(k);return}
  base(k);if(!enabled)return;
  if(k==="gun"){effect("pistol");setTimeout(()=>effect("casing"),220);setTimeout(()=>effect("reload"),670)}
  else if(k==="car"){setTimeout(()=>effect("tires"),180)}
  else if(k==="siren"){effect("radiosquawk");setTimeout(()=>effect("policeradio"),420)}
  else if(k==="scream"){effect(Math.random()<.5?"scream2":"screamhigh")}
  else if(k==="cash"){effect("cashrustle")}
  else if(k==="event"){effect("phone")}
  else if(k==="fail"){effect("failsting")}
 };
 const group=el("div","sfx-menu"),toggle=el("button","small",""),pick=el("select","radio-select"),test=el("button","small","PREVIEW SFX");
 toggle.type="button";test.type="button";pick.setAttribute("aria-label","Sound effect preview");
 for(const k of GTX_SOUND_KEYS){const o=el("option","",GTX_VOICES[k]?GTX_VOICES[k][0]:k.replace(/([a-z])([A-Z])/g,"$1 $2").toUpperCase());o.value=k;pick.append(o)}
 const paint=()=>{toggle.textContent=voicesOn?"VOICES ON":"VOICES OFF";toggle.setAttribute("aria-pressed",String(voicesOn))};
 toggle.onclick=()=>{voicesOn=!voicesOn;try{localStorage.setItem("gtxta-voices",voicesOn?"on":"off")}catch(e){}if(!voicesOn&&typeof speechSynthesis!=="undefined")speechSynthesis.cancel();paint()};
 test.onclick=()=>{if(!enabled){toggleSound()}fx(pick.value||GTX_SOUND_KEYS[0])};
 group.append(toggle,pick,test);$("sound").parentNode.append(group);paint();
 const oldToggle=toggleSound;toggleSound=()=>{oldToggle();if(!enabled&&typeof speechSynthesis!=="undefined")speechSynthesis.cancel();try{localStorage.setItem("gtxta-sfx",enabled?"on":"off")}catch(e){}};
 $("sound").onclick=toggleSound;
 try{if(localStorage.getItem("gtxta-sfx")==="on"){enabled=true;$("sound").textContent="SOUND ON"}}catch(e){};
}
function GTX_REACTION(title,body,sound){
 if(!enabled)return;
 const t=(title+" "+body).toLowerCase();
 let k;
 if(t.includes("compromised")||t.includes("went sideways"))k="fuck";
 else if(t.includes("bigfoot is real"))k="whatthehell";
 else if(t.includes("barry"))k="laugh";
 else if(t.includes("ditch eve")||t.includes("sold out your ride-or-die"))k="nooo";
 else if(t.includes("score complete"))k="fuckyes";
 else if(t.includes("setup")||t.includes("scam")||t.includes("cops ruin"))k="ohshit";
 else if(t.includes("ending")||t.includes("quiet fortune"))k="hellyeah";
 else if(t.includes("walk away grinning")||t.includes("actually worked"))k="hellyeah";
 else if(t.includes("well, fuck")||t.includes("disaster"))k="damn";
 else if(sound==="gun")k="go";
 else if(sound==="fail")k="notgood";
 else if(sound==="car")k="letsgo";
 const foley=[];
 if(/window|glass|diamond|arcade/.test(t))foley.push("glass");
 if(/phone|message|napkin|text thread/.test(t))foley.push("phone");
 if(/vault|reserve|keycard|locked drawer/.test(t))foley.push("lockclick","metalhit");
 if(/chase|pursu|getaway|rolls downhill|flood warning/.test(t))foley.push("brake","tires");
 if(/crash|rolls down|smash/.test(t))foley.push("crash");
 if(/bigfoot|hairy bastard|monster|ghost/.test(t))foley.push("heartbeat","gasp");
 if(/barry|clown|mime|pigeon|spoon|lamp|biscuit|mannequin/.test(t))foley.push("laugh","nervouslaugh");
 if(/storm|blackout|thunder/.test(t))foley.push("thunder");
 if(/checkpoint|cops|police/.test(t))foley.push("radiosquawk","alarm");
 if(/score complete|in the bag|pays you|cash/.test(t))foley.push("cashrustle","success");
 if(/score compromised|went sideways|injur/.test(t))foley.push("grunt","failsting");
 if(sound==="gun")foley.push("ricochet","burst","punch","door");
 const owner=s,pending=s.pending,stillCurrent=()=>s===owner&&s.pending===pending&&!globalThis.GTXMasterMuted&&!globalThis.GTXDialogueActive&&!globalThis.GTXCinematicActive;if(foley.length)setTimeout(()=>{if(stillCurrent())fx(foley[Math.floor(Math.random()*foley.length)])},sound==="gun"?310:130);
 if(k){const variants={fuck:["fuck","damn","ohshit","notgood"],fuckyes:["fuckyes","hellyeah","jackpot","letsgo"],go:["go","move","down","run"],nooo:["nooo","whatthehell"],notgood:["notgood","damn","idiot"],letsgo:["letsgo","comeon","move"]};const list=variants[k]||[k];const line=(k==="fuckyes"||k==="nooo"||k==="fuck")&&Math.random()<.65?k:list[Math.floor(Math.random()*list.length)];setTimeout(()=>{if(stillCurrent())fx(line)},sound==="gun"?950:300)}
}
