import { chromium } from 'playwright';
import assert from 'node:assert/strict';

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
}
async function ending(page,cash=100000000){
 await page.evaluate(cash=>{s=validate({...fresh(),idx:missions.length,ended:{title:'Daylight',desc:'Test completed story.',type:'truth'},cash,stock:5});document.querySelector('#intro').hidden=true;render()},cash);
 await page.getByRole('dialog',{name:'Campaign complete'}).waitFor({state:'visible'});
 await page.getByRole('button',{name:/Continue in Empire Mode/}).click();
 await page.locator('#cityDialog').waitFor({state:'visible'});
}
async function switchView(page,name){await page.locator('.empire-nav').getByRole('button',{name,exact:true}).click()}
for(const width of [390,1280]){
 const context=await browser.newContext({viewport:{width,height:844}});
 const page=await context.newPage();const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await setup(page);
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
  await page.locator('#eventModal.city-event').waitFor({state:'visible'});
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
  assert.equal(await page.locator('.empire-nav button').count(),5);
 });
 await check(width+'px: property ownership, tier unlock, rent and resale',async()=>{
  await switchView(page,'PROPERTIES');
  for(let i=0;i<5;i++)await clickText(page,'#side','Buy property');
  let st=await snap(page);assert.equal(st.empire.owned.length,5);
  assert((await page.locator('#side').innerText()).includes('12 unlocked'));
  await switchView(page,'OVERVIEW');const prior=st.cash;
  await clickText(page,'#side','Advance one day');const afterRent=await snap(page);assert(afterRent.day===st.day+1);assert(afterRent.log.some(x=>x.includes('Property income')));assert(afterRent.log.some(x=>x.includes('Daily expenses')));const rent=Number(afterRent.log.find(x=>x.includes('Property income')).split('
  await switchView(page,'PROPERTIES');await clickText(page,'#side','Sell property');
  st=await snap(page);assert.equal(st.empire.owned.length,4);assert(st.empire.discovered>=5);
 });
 await check(width+'px: drug market and bank transaction accounting',async()=>{
  await page.evaluate(()=>{s.hour=5;render()});
  await switchView(page,'DRUG MARKET');
  let st=await snap(page);const price=await page.evaluate(()=>globalThis.GTXMarketPrice(0));
  await clickText(page,'#side','Buy');
  let next=await snap(page);assert.equal(next.empire.stock[0],st.empire.stock[0]+1);assert.equal(next.cash,st.cash-price);
  await clickText(page,'#side','Sell');
  next=await snap(page);assert.equal(next.empire.stock[0],st.empire.stock[0]);assert(next.cash<st.cash);
  await switchView(page,'OVERVIEW');const before=await snap(page);
  await clickText(page,'#side','Deposit savings');assert.equal((await snap(page)).bank,before.bank+10000);
  await clickText(page,'#side','Withdraw savings');assert.equal((await snap(page)).bank,before.bank);
 });
 await check(width+'px: loadout and campaign stat isolation',async()=>{
  await switchView(page,'LOADOUT');
  const before=await snap(page);
  await page.locator('#side select').selectOption('4');
  await clickText(page,'#side','Purchase loadout');await clickText(page,'#side','Power rating 0/5');
  const next=await snap(page);assert.equal(next.empire.weapon,4);assert.equal(next.empire.upgrades[4][0],1);assert.equal(next.gun,before.gun);
  assert(await page.locator('.weapon-table svg').isVisible());
 });
 await check(width+'px: heist success, failure, costs, three-member cap',async()=>{
  await page.evaluate(()=>{s.empire.influence=100;s.empire.wins=40;s.hour=3;render()});
  await switchView(page,'HEISTS');
  assert.equal(await page.locator('#side select option').count(),12);
  await page.locator('#side select').selectOption('11');
  for(let i=0;i<3;i++)await page.locator('#side input[type=checkbox]').nth(i).check();
  await page.locator('#side input[type=checkbox]').nth(3).click();
  assert.equal(await page.locator('#side input:checked').count(),3);
  const old=await snap(page);
  await page.evaluate(()=>{s.seed=1;save()});
  await clickText(page,'#side','Launch heist');
  const won=await snap(page);assert.equal(won.empire.wins,old.empire.wins+1);
  assert(await page.getByRole('button',{name:/Launch heist/}).isDisabled());
  await clickText(page,'#side','Wait for crew');
  await page.evaluate(()=>{s.seed=127773;s.health=10;render()});
  const before=await snap(page);
  await clickText(page,'#side','Launch heist');
  const lost=await snap(page);assert.equal(lost.empire.losses,before.empire.losses+1);assert.equal(lost.health,1);
  assert(lost.cash<before.cash);assert.equal(lost.empire.influence,before.empire.influence-1);
 });
 await check(width+'px: save and reload preserves empire',async()=>{
  const before=await snap(page);await page.reload({waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>typeof globalThis.GTXMarketPrice==='function');
  const after=await snap(page);assert.deepEqual(after.empire.owned,before.empire.owned);assert.equal(after.cash,before.cash);assert.equal(after.empire.wins,before.empire.wins);assert.equal(after.ended.title,before.ended.title);
  assert.equal(errors.length,0,errors.join('; '));
 });
 await context.close();
}
await browser.close();
console.log(results.join('\n'));
if(failures.length){console.error(failures.join('\n'));process.exitCode=1}
).pop().replaceAll(',',''));const expense=Number(afterRent.log.find(x=>x.includes('Daily expenses')).split('
  await switchView(page,'PROPERTIES');await clickText(page,'#side','Sell property');
  st=await snap(page);assert.equal(st.empire.owned.length,3);assert(st.empire.discovered>=4);
 });
 await check(width+'px: drug market and bank transaction accounting',async()=>{
  await page.evaluate(()=>{s.hour=5;render()});
  await switchView(page,'DRUG MARKET');
  let st=await snap(page);const price=await page.evaluate(()=>globalThis.GTXMarketPrice(0));
  await clickText(page,'#side','Buy');
  let next=await snap(page);assert.equal(next.empire.stock[0],st.empire.stock[0]+1);assert.equal(next.cash,st.cash-price);
  await clickText(page,'#side','Sell');
  next=await snap(page);assert.equal(next.empire.stock[0],st.empire.stock[0]);assert(next.cash<st.cash);
  await switchView(page,'OVERVIEW');const before=await snap(page);
  await clickText(page,'#side','Deposit savings');assert.equal((await snap(page)).bank,before.bank+10000);
  await clickText(page,'#side','Withdraw savings');assert.equal((await snap(page)).bank,before.bank);
 });
 await check(width+'px: loadout and campaign stat isolation',async()=>{
  await switchView(page,'LOADOUT');
  const before=await snap(page);
  await page.locator('#side select').selectOption('4');
  await clickText(page,'#side','Purchase loadout');await clickText(page,'#side','Power rating 0/5');
  const next=await snap(page);assert.equal(next.empire.weapon,4);assert.equal(next.empire.upgrades[4][0],1);assert.equal(next.gun,before.gun);
  assert(await page.locator('.weapon-table svg').isVisible());
 });
 await check(width+'px: heist success, failure, costs, three-member cap',async()=>{
  await page.evaluate(()=>{s.empire.influence=100;s.empire.wins=20;s.hour=3;render()});
  await switchView(page,'HEISTS');
  assert.equal(await page.locator('#side select option').count(),12);
  await page.locator('#side select').selectOption('11');
  for(let i=0;i<3;i++)await page.locator('#side input[type=checkbox]').nth(i).check();
  await page.locator('#side input[type=checkbox]').nth(3).click();
  assert.equal(await page.locator('#side input:checked').count(),3);
  const old=await snap(page);
  await page.evaluate(()=>{s.seed=1;save()});
  await clickText(page,'#side','Launch heist');
  const won=await snap(page);assert.equal(won.empire.wins,old.empire.wins+1);
  await page.evaluate(()=>{s.seed=127773;s.health=10;render()});
  const before=await snap(page);
  await clickText(page,'#side','Launch heist');
  const lost=await snap(page);assert.equal(lost.empire.losses,before.empire.losses+1);assert.equal(lost.health,1);
  assert(lost.cash<before.cash);
 });
 await check(width+'px: save and reload preserves empire',async()=>{
  const before=await snap(page);await page.reload({waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>typeof globalThis.GTXMarketPrice==='function');
  const after=await snap(page);assert.deepEqual(after.empire.owned,before.empire.owned);assert.equal(after.cash,before.cash);assert.equal(after.empire.wins,before.empire.wins);assert.equal(after.ended.title,before.ended.title);
  assert.equal(errors.length,0,errors.join('; '));
 });
 await context.close();
}
await browser.close();
console.log(results.join('\n'));
if(failures.length){console.error(failures.join('\n'));process.exitCode=1}
).pop().replaceAll(',',''));assert.equal(afterRent.cash,prior+rent-expense);
  await switchView(page,'PROPERTIES');await clickText(page,'#side','Sell property');
  st=await snap(page);assert.equal(st.empire.owned.length,3);assert(st.empire.discovered>=4);
 });
 await check(width+'px: drug market and bank transaction accounting',async()=>{
  await page.evaluate(()=>{s.hour=5;render()});
  await switchView(page,'DRUG MARKET');
  let st=await snap(page);const price=await page.evaluate(()=>globalThis.GTXMarketPrice(0));
  await clickText(page,'#side','Buy');
  let next=await snap(page);assert.equal(next.empire.stock[0],st.empire.stock[0]+1);assert.equal(next.cash,st.cash-price);
  await clickText(page,'#side','Sell');
  next=await snap(page);assert.equal(next.empire.stock[0],st.empire.stock[0]);assert(next.cash<st.cash);
  await switchView(page,'OVERVIEW');const before=await snap(page);
  await clickText(page,'#side','Deposit savings');assert.equal((await snap(page)).bank,before.bank+10000);
  await clickText(page,'#side','Withdraw savings');assert.equal((await snap(page)).bank,before.bank);
 });
 await check(width+'px: loadout and campaign stat isolation',async()=>{
  await switchView(page,'LOADOUT');
  const before=await snap(page);
  await page.locator('#side select').selectOption('4');
  await clickText(page,'#side','Purchase loadout');await clickText(page,'#side','Power rating 0/5');
  const next=await snap(page);assert.equal(next.empire.weapon,4);assert.equal(next.empire.upgrades[4][0],1);assert.equal(next.gun,before.gun);
  assert(await page.locator('.weapon-table svg').isVisible());
 });
 await check(width+'px: heist success, failure, costs, three-member cap',async()=>{
  await page.evaluate(()=>{s.empire.influence=100;s.empire.wins=20;s.hour=3;render()});
  await switchView(page,'HEISTS');
  assert.equal(await page.locator('#side select option').count(),12);
  await page.locator('#side select').selectOption('11');
  for(let i=0;i<3;i++)await page.locator('#side input[type=checkbox]').nth(i).check();
  await page.locator('#side input[type=checkbox]').nth(3).click();
  assert.equal(await page.locator('#side input:checked').count(),3);
  const old=await snap(page);
  await page.evaluate(()=>{s.seed=1;save()});
  await clickText(page,'#side','Launch heist');
  const won=await snap(page);assert.equal(won.empire.wins,old.empire.wins+1);
  await page.evaluate(()=>{s.seed=127773;s.health=10;render()});
  const before=await snap(page);
  await clickText(page,'#side','Launch heist');
  const lost=await snap(page);assert.equal(lost.empire.losses,before.empire.losses+1);assert.equal(lost.health,1);
  assert(lost.cash<before.cash);
 });
 await check(width+'px: save and reload preserves empire',async()=>{
  const before=await snap(page);await page.reload({waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>typeof globalThis.GTXMarketPrice==='function');
  const after=await snap(page);assert.deepEqual(after.empire.owned,before.empire.owned);assert.equal(after.cash,before.cash);assert.equal(after.empire.wins,before.empire.wins);assert.equal(after.ended.title,before.ended.title);
  assert.equal(errors.length,0,errors.join('; '));
 });
 await context.close();
}
await browser.close();
console.log(results.join('\n'));
if(failures.length){console.error(failures.join('\n'));process.exitCode=1}
