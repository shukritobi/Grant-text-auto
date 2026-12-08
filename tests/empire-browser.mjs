import { chromium } from 'playwright';
import assert from 'node:assert/strict';

import fs from 'node:fs';
const artManifest=fs.existsSync('artwork/manifest.json')?JSON.parse(fs.readFileSync('artwork/manifest.json','utf8')):null;
const browser=await chromium.launch({headless:true});
const base='http://127.0.0.1:8765';
let failures=[];
const results=[];
const check=async(name,fn)=>{try{await fn();results.push('PASS '+name)}catch(e){failures.push(name+': '+e.stack);results.push('FAIL '+name)}};
const snap=page=>page.evaluate(()=>JSON.parse(JSON.stringify(s)));
const clickText=(page,selector,label)=>page.locator(selector).getByRole('button',{name:label,exact:false}).first().click();
async function setup(page){
 await page.addInitScript(()=>{localStorage.setItem('gta-radio-settings-v1',JSON.stringify({on:false}));localStorage.setItem('gtxta-dialogue-prefs-v1',JSON.stringify({on:false}));localStorage.setItem('gtxta-voices','off');});
 await page.route('**/scenes/clips.json',route=>route.fulfill({json:{clips:[]}}));
 await page.goto(base,{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>typeof globalThis.GTXMarketPrice==='function');
 if(await page.locator('#intro').isVisible())await page.locator('#silent').click();
 await page.waitForFunction(()=>document.querySelector('#intro').hidden);
 if(artManifest)await page.waitForFunction(()=>globalThis.GTXArt?.has('artwork/properties/property-00.webp'));
}
async function loaded(page,selector,count=1){
 const images=page.locator(selector);
 assert.equal(await images.count(),count,selector);
 for(const img of await images.all()){await img.evaluate(e=>{e.loading='eager'});await img.evaluate(e=>e.decode());assert(await img.evaluate(e=>e.naturalWidth>0),selector)}
}
async function ending(page,cash=100000000){
 await page.evaluate(cash=>{s=validate({...fresh(),idx:missions.length,ended:{title:'Daylight',desc:'Test completed story.',type:'truth'},cash,stock:5});document.querySelector('#intro').hidden=true;render()},cash);
 await page.getByRole('dialog',{name:'Campaign complete'}).waitFor({state:'visible'});if(artManifest)await loaded(page,'dialog[aria-label="Campaign complete"] .game-art');
 await page.getByRole('button',{name:/Continue in Empire Mode/}).click();
 await page.locator('#empireContent').waitFor({state:'visible'});assert(!(await page.locator('#cityDialog').isVisible()));
}
async function switchView(page,name){await page.locator('.empire-nav').getByRole('button',{name,exact:true}).click()}
for(const width of [390,1280]){
 const context=await browser.newContext({viewport:{width,height:844}});
 const page=await context.newPage();const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await setup(page);
 if(artManifest)await check(width+'px: imported artwork registry and all WebP decodes',async()=>{
 assert.equal(artManifest.assets.length,318);
 const failures=await page.evaluate(async assets=>{let bad=[];for(let i=0;i<assets.length;i+=12)await Promise.all(assets.slice(i,i+12).map(async a=>{try{const im=new Image();im.src=a.path;await im.decode();if(im.naturalWidth!==a.width||im.naturalHeight!==a.height)bad.push(a.path)}catch(e){bad.push(a.path)}}));return bad},artManifest.assets);
 assert.deepEqual(failures,[]);
 });
 await check(width+'px: menu, mute, activity log and layout',async()=>{
  await page.locator('#menuOpen').click();
  assert(await page.locator('.settings-group').count()>=4);
  assert.equal(await page.locator('main #log').count(),0);
  assert.equal(await page.locator('#gameMenu #log').count(),1);
  await page.locator('.progress-details summary').click();
  assert(await page.locator('#log').isVisible());
  await page.locator('#menuClose').click();
  let b=page.locator('#masterMute'),previous=await b.getAttribute('aria-pressed');
  await b.click();assert.notEqual(await b.getAttribute('aria-pressed'),previous);
  await b.click();assert.equal(await b.getAttribute('aria-pressed'),previous);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow');
 });
 await check(width+'px: lavender city encounter and green campaign aftermath',async()=>{
  await page.locator('#cityOpen').click();
  await page.locator('#tabs').getByRole('button',{name:'ENCOUNTERS',exact:true}).click();
  await clickText(page,'#side','Explore the district');
  await page.locator('#eventModal.city-event').waitFor({state:'visible'});if(artManifest)await loaded(page,'#eventModal .game-art');
  assert.equal(await page.locator('#eventModal .eventbox').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(229, 220, 243)');
  await page.locator('#eventModal .choice').last().click();
  await page.locator('#eventModal.city-event').waitFor({state:'visible'});
  await page.evaluate(()=>{s.pending=null;s.idx=0;s.loc=missions[0][1];render()});
  await page.locator('#story .choice').first().click();
  await page.locator('#eventModal:not(.city-event)').waitFor({state:'visible'});
  assert.notEqual(await page.locator('#eventModal .eventbox').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(229, 220, 243)');
  await page.evaluate(()=>{s.pending=null;render()});
 });
 await check(width+'px: campaign completion and post-story unlock',async()=>{
  await ending(page);
  const st=await snap(page);
  assert(st.empire.active&&st.empire.prompted);assert.equal(st.empire.stock[0],5);assert.equal(st.ended.title,'Daylight');
  assert.equal(await page.locator('.empire-nav button').count(),5);assert(await page.locator('.empire-balance').isVisible());assert.equal(await page.locator('.empire-nav button').evaluateAll(bs=>new Set(bs.map(b=>Math.round(b.getBoundingClientRect().top))).size),1);
 });
 await check(width+'px: property ownership, tier unlock, rent and resale',async()=>{
  await switchView(page,'PROPERTIES');assert.equal(await page.locator('.property-photo svg').count(),0);if(artManifest){await loaded(page,'.property-photo .game-art',6);assert(await page.locator('.property-photo').evaluateAll(ns=>ns.every(n=>n.childElementCount===1&&n.firstElementChild.tagName==='IMG')))}assert.equal(await page.locator('.empire-paging').count(),0);
  for(let i=0;i<5;i++)await clickText(page,'#empireContent','Buy property');
  let st=await snap(page);assert.equal(st.empire.owned.length,5);
  assert((await page.locator('#empireContent').innerText()).includes('12 unlocked'));
  await switchView(page,'OVERVIEW');const prior=st.cash;
  await clickText(page,'#empireContent','Advance one day');const afterRent=await snap(page);assert.equal(afterRent.day,st.day+1);assert(afterRent.log.some(x=>x.includes('Property income')));assert(afterRent.log.some(x=>x.includes('Daily expenses')));const value=label=>Number(afterRent.log.find(x=>x.includes(label)).split(String.fromCharCode(36)).pop().replaceAll(',',''));assert.equal(afterRent.cash,prior+value('Property income')-value('Daily expenses'));
  await switchView(page,'PROPERTIES');await clickText(page,'#empireContent','Sell property');
  st=await snap(page);assert.equal(st.empire.owned.length,4);assert(st.empire.discovered>=5);
 });
 await check(width+'px: drug market and bank transaction accounting',async()=>{
  await page.evaluate(()=>{s.hour=5;render()});
  await switchView(page,'DRUG MARKET');
  let st=await snap(page);const price=await page.evaluate(()=>globalThis.GTXMarketPrice(0));
  await clickText(page,'#empireContent','Buy');
  let next=await snap(page);assert.equal(next.empire.stock[0],st.empire.stock[0]+1);assert.equal(next.cash,st.cash-price);
  await clickText(page,'#empireContent','Sell');
  next=await snap(page);assert.equal(next.empire.stock[0],st.empire.stock[0]);assert(next.cash<st.cash);
  await switchView(page,'OVERVIEW');const before=await snap(page);
  await clickText(page,'#empireContent','Deposit savings');assert.equal((await snap(page)).bank,before.bank+10000);
  await clickText(page,'#empireContent','Withdraw savings');assert.equal((await snap(page)).bank,before.bank);
 });
 await check(width+'px: loadout and campaign stat isolation',async()=>{
  await switchView(page,'LOADOUT');
  const before=await snap(page);
  await page.locator('#empireContent select').selectOption('4');
  await clickText(page,'#empireContent','Purchase loadout');await clickText(page,'#empireContent','Power rating 0/5');
  const next=await snap(page);assert.equal(next.empire.weapon,4);assert.equal(next.empire.upgrades[4][0],1);assert.equal(next.gun,before.gun);
  assert.equal(await page.locator('.weapon-table svg').count(),0);if(artManifest){await loaded(page,'.weapon-table .game-art');await loaded(page,'#empireContent img[src*="/armor/"]');assert.equal(await page.locator('.weapon-table > *').count(),1)}
 });
 await check(width+'px: heist success, failure, costs, three-member cap',async()=>{
  await page.evaluate(()=>{s.empire.influence=100;s.empire.wins=40;s.hour=3;render()});
  await switchView(page,'HEISTS');
  assert.equal(await page.locator('#empireContent select option').count(),14);
  await page.locator('#empireContent select').selectOption('11');if(artManifest){await loaded(page,'#empireContent img[src*="/heists/"]');await loaded(page,'.crew-art-row .game-art',18)}
  for(let i=0;i<3;i++)await page.locator('#empireContent input[type=checkbox]').nth(i).check();
  await page.locator('#empireContent input[type=checkbox]').nth(3).click();
  assert.equal(await page.locator('#empireContent input:checked').count(),3);
  const old=await snap(page);
  await page.evaluate(()=>{s.seed=1;save()});
  await clickText(page,'#empireContent','Launch heist');
  await page.getByRole('dialog',{name:'Heist result'}).getByRole('heading',{name:'SCORE COMPLETE'}).waitFor();await page.getByRole('dialog',{name:'Heist result'}).getByRole('button',{name:/Continue/}).click();const won=await snap(page);assert.equal(won.empire.wins,old.empire.wins+1);
  assert(await page.getByRole('button',{name:/Launch heist/}).isDisabled());
  await clickText(page,'#empireContent','Wait for crew');
  await page.evaluate(()=>{s.seed=127773;s.health=10;render()});
  const before=await snap(page);
  await clickText(page,'#empireContent','Launch heist');
  await page.getByRole('dialog',{name:'Heist result'}).getByRole('heading',{name:'SCORE COMPROMISED'}).waitFor();await page.getByRole('dialog',{name:'Heist result'}).getByRole('button',{name:/Continue/}).click();const lost=await snap(page);assert.equal(lost.empire.losses,before.empire.losses+1);assert.equal(lost.health,1);
  assert(lost.cash<before.cash);assert.equal(lost.empire.influence,before.empire.influence-1);
 });
 await check(width+'px: restored city, character, work, training, investments, fleet and gang',async()=>{
  const nav=page.locator('.empire-extra-nav');await nav.getByRole('button',{name:'CITY',exact:true}).click();
  assert.equal(await page.locator('#empireContent img[src*="/districts/"]').count(),6);
  await page.evaluate(()=>{s.empire.nextEncounter=0;s.seed=1;render()});
  await clickText(page,'#empireContent','Travel to Old Town');
  assert.equal((await snap(page)).loc,2);
  if(await page.locator('#eventModal').isVisible()){await page.locator('#eventModal .choice').last().click();await page.locator('#eventModal .choice').last().click()}
  await page.evaluate(()=>{s.empire.nextEncounter=0;render()});
  await clickText(page,'#empireContent','Explore the district');
  await page.locator('#eventModal.city-event').waitFor({state:'visible'});
  await page.locator('#eventModal .choice').last().click();await page.locator('#eventModal .choice').last().click();
  assert((await snap(page)).empire.active);
  await nav.getByRole('button',{name:'JOBS & SKILLS',exact:true}).click();
  let before=await snap(page);await clickText(page,'#empireContent','Switch character');assert.notEqual((await snap(page)).who,before.who);
  await page.evaluate(()=>{s.hour=1;s.empire.shiftAt=0;s.empire.shiftDay=0;s.empire.shiftHistory=[];s.empire.trainDay=0;s.empire.trainCount=0;render()});
  before=await snap(page);await clickText(page,'#empireContent','Work a shift');assert.equal((await snap(page)).cash,before.cash,'Work must be blocked at low health');await page.evaluate(()=>{s.health=100;render()});before=await snap(page);await clickText(page,'#empireContent','Work a shift');let after=await snap(page);assert.equal(after.cash,before.cash+350);
  for(let i=0;i<10;i++)await clickText(page,'#empireContent','Work a shift');assert.equal((await snap(page)).cash,after.cash);
  await page.evaluate(()=>{s.day++;s.hour=1;render()});await clickText(page,'#empireContent','Work a shift');assert.equal((await snap(page)).cash,after.cash,'Real-time cooldown bypassed');
  await clickText(page,'#empireContent','Practice stealth');await clickText(page,'#empireContent','Practice stealth');let trained=await snap(page);await clickText(page,'#empireContent','Practice stealth');assert.equal((await snap(page)).skills.stealth,trained.skills.stealth);assert.equal(trained.empire.trainCount,2);await page.evaluate(()=>{s.empire.activityAt=0;s.empire.activityDay=0;render()});await clickText(page,'#empireContent','Street race');const raced=await snap(page);await clickText(page,'#empireContent','Fight club');assert.equal((await snap(page)).cash,raced.cash,'Street activity repeat bypass');
  await nav.getByRole('button',{name:'INVESTMENTS',exact:true}).click();await clickText(page,'#empireContent','Invest $1,200');await page.locator('#eventModal').waitFor({state:'visible'});await page.locator('#eventModal .choice').last().click();assert((await snap(page)).holdings.some(x=>x.id==='garageCo'));
  await nav.getByRole('button',{name:'GARAGE',exact:true}).click();assert.equal(await page.locator('#empireContent img[src*="/vehicles/"]').count(),4);
  await page.evaluate(()=>{s.empire.influence=100;render()});
  await page.locator('#empireContent .empire-card').filter({has:page.getByRole('heading',{name:'Tank',exact:true})}).last().getByRole('button',{name:/Purchase vehicle/}).click();assert((await snap(page)).empire.fleet.includes(6));assert.equal((await snap(page)).empire.vehicle,6);
  await nav.getByRole('button',{name:'GANG',exact:true}).click();await page.getByRole('textbox',{name:'Gang name'}).fill('Harbor Crew');await clickText(page,'#empireContent','Found gang');assert.equal((await snap(page)).empire.gang.name,'Harbor Crew');
  await clickText(page,'#empireContent','Recruit member');assert.equal((await snap(page)).empire.gang.members.length,1);
  await page.evaluate(()=>{s.empire.gang.lastAttack=0;s.empire.gang.report=null;for(let i=0;i<100&&!s.empire.gang.report;i++)time(24);render()});
  await page.getByRole('dialog',{name:'Rival gang attack'}).waitFor({state:'visible'});let attacked=await snap(page);assert(attacked.empire.gang.report.loss>0);assert(attacked.empire.gang.report.damage>=0);await page.getByRole('dialog',{name:'Rival gang attack'}).getByRole('button',{name:/Continue/}).click();
  assert.equal((await snap(page)).empire.gang.report,null);
 });
 await check(width+'px: save and reload preserves empire',async()=>{
  const before=await snap(page);await page.reload({waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>typeof globalThis.GTXMarketPrice==='function');
  const after=await snap(page);assert.deepEqual(after.empire.owned,before.empire.owned);assert.equal(after.cash,before.cash);assert.equal(after.empire.wins,before.empire.wins);assert.equal(after.ended.title,before.ended.title);assert.deepEqual(after.empire.fleet,before.empire.fleet);assert.deepEqual(after.empire.gang,before.empire.gang);assert.equal(after.who,before.who);
  assert.equal(errors.length,0,errors.join('; '));
 });
 await context.close();
}
await browser.close();
console.log(results.join('\n'));
if(failures.length){console.error(failures.join('\n'));process.exitCode=1}
