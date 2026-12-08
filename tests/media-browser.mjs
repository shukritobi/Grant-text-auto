import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:390,height:844}});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
try{
 await page.addInitScript(()=>{
  if(!localStorage.getItem('gta-radio-settings-v1'))localStorage.setItem('gta-radio-settings-v1',JSON.stringify({on:false,volume:25,track:9,repeat:'all',shuffle:false}));
  localStorage.setItem('gtxta-dialogue-prefs-v1',JSON.stringify({on:true,volume:80}));localStorage.setItem('gtxta-voices','off');
  const Native=window.Audio;window.Audio=function(...args){const a=new Native(...args);window.__voiceAudio=a;return a};window.Audio.prototype=Native.prototype;
 });
 await page.goto('http://127.0.0.1:8765',{waitUntil:'domcontentloaded'});
 await page.locator('#start').click();
 await page.waitForFunction(()=>document.getElementById('cinematicVideo').currentTime>.3,{},{timeout:20000});
 console.log('PASS actual intro MP4 playback');
 await page.locator('#menuOpen').click();const pausedAt=await page.locator('#cinematicVideo').evaluate(v=>v.currentTime);await page.waitForTimeout(500);assert(Math.abs(await page.locator('#cinematicVideo').evaluate(v=>v.currentTime)-pausedAt)<.2);
 await page.locator('#menuClose').click();await page.waitForFunction(t=>document.getElementById('cinematicVideo').currentTime>t+.2,pausedAt);
 await page.locator('#cinematicSkip').click();
 await page.waitForFunction(()=>window.__voiceAudio?.currentTime>.3&&globalThis.GTXDialogueActive,{},{timeout:15000});
 const voice=page.locator('#gtxDialoguePanel');await voice.getByRole('button',{name:'PAUSE',exact:true}).click();const pos=await page.evaluate(()=>window.__voiceAudio.currentTime);await page.waitForTimeout(500);assert(Math.abs(await page.evaluate(()=>window.__voiceAudio.currentTime)-pos)<.2);
 await voice.getByRole('button',{name:'PLAY',exact:true}).click();await page.waitForFunction(t=>window.__voiceAudio.currentTime>t+.2,pos);
 console.log('PASS dialogue actual playback and pause/resume without restart');
 await voice.getByRole('button',{name:'SKIP',exact:true}).click();
 await page.evaluate(()=>{globalThis.GTXStopDialogue?.();s.idx=1;s.loc=missions[1][1];s.pending=null;s.cinematicIntros=['M01-INTRO','M02-INTRO'];render()});
 await page.waitForFunction(()=>window.__voiceAudio?.src.includes('m02-john-01.mp3')&&window.__voiceAudio.currentTime>.2,{},{timeout:15000});
 await page.waitForFunction(()=>window.__voiceAudio?.src.includes('m02-eve-01.mp3')&&window.__voiceAudio.currentTime>.2,{},{timeout:15000});
 console.log('PASS Pack 02 John-to-Eve automatic line transition');
 await voice.getByRole('button',{name:'SKIP',exact:true}).click();
 await page.route('**/scenes/clips/m03-intro.mp4',route=>route.abort());await page.route('**/voice/m03-eve-01.mp3',route=>route.abort());
 await page.evaluate(()=>{s.idx=2;s.loc=missions[2][1];s.pending=null;render()});
 await page.waitForTimeout(1300);assert(!(await page.locator('#cinematicVideo').isVisible()));assert(await page.locator('#story .choice').first().isVisible());
 console.log('PASS failed MP4 does not lock the story');await page.waitForFunction(()=>window.__voiceAudio?.src.includes('m03-john-01.mp3')&&window.__voiceAudio.currentTime>.2,{},{timeout:18000});console.log('PASS failed voice clip falls back to subtitle and advances to next spoken line');await voice.getByRole('button',{name:'SKIP',exact:true}).click();
 await page.locator('#menuOpen').click();await page.getByRole('combobox',{name:'Choose radio track'}).selectOption('9');await page.getByRole('button',{name:'Toggle music'}).click();
 await page.waitForFunction(()=>globalThis.GTXRadioState().active&&globalThis.GTXRadioState().offset>.5,{},{timeout:45000});
 await page.evaluate(()=>window.dispatchEvent(new Event('pagehide')));let saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('gta-radio-settings-v1')));assert.equal(saved.track,9);assert(saved.offset>.3);
 await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>typeof globalThis.GTXRadioState==='function');let restored=await page.evaluate(()=>globalThis.GTXRadioState());assert.equal(restored.track,9);assert(restored.offset>=saved.offset-.1);
 console.log('PASS radio retains track and playback position on reload');
 assert.deepEqual(errors,[]);
}finally{await browser.close()}
