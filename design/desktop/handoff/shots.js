/* Снимки для архива: node design/desktop/handoff/shots.js <папка ARTRAID-catalog>. Заодно проверка: ошибки, непрогруженные файлы, прокрутка вбок */
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');const R=path.resolve(process.argv[2]),O=R+'/screens';fs.mkdirSync(O,{recursive:true});
(async()=>{const b=await chromium.launch();
const run=async(w,h,f)=>{const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:w>1500?1.5:2,hasTouch:w<1000});p.setDefaultTimeout(8000);
 p.on('pageerror',e=>console.log('ОШИБКА',w,e.message));p.on('requestfailed',r=>r.url().startsWith('file')&&console.log('НЕТ ФАЙЛА',r.url()));
 await p.goto('file://'+R+'/prototype/index.html');await p.waitForTimeout(500);const s=(n,o={})=>p.screenshot({path:`${O}/${n}.jpg`,type:'jpeg',quality:82,...o});
 await f(p,s);console.log(w,'вбок:',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth));await p.close();};
const full=async(p,s,n)=>{await p.evaluate(async()=>{document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager');await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))});await p.waitForTimeout(300);await s(n,{fullPage:true});};
await Promise.all([
 run(1920,1080,async(p,s)=>{await full(p,s,'01-desktop-1920-full');
  await p.locator('.quick-filters .chip').first().click();await p.waitForTimeout(300);await p.locator('.pop .opt').nth(1).click();await p.waitForTimeout(500);await s('02-desktop-filter-open');await p.keyboard.press('Escape');
  await p.locator('.pcard [data-buy]').first().click();await p.waitForTimeout(400);await s('03-desktop-sticky-filters-in-cart')}),
 run(1920,1080,async(p,s)=>{await p.hover('.dh-cat');await p.waitForTimeout(400);await s('04-desktop-catalog-menu');await p.mouse.move(5,1000);await p.locator('.find:visible').first().click();await p.locator('.srch input').fill('колени');await p.waitForTimeout(600);await s('05-desktop-search')}),
 run(1920,1080,async(p,s)=>{await p.locator('[data-callback]:visible').first().click();await p.waitForTimeout(400);await s('06-desktop-callback-form')}),
 run(1366,768,async(p,s)=>s('07-laptop-1366')),
 run(820,1180,async(p,s)=>{await full(p,s,'08-tablet-820-full')}),
 run(820,1180,async(p,s)=>{await p.locator('.burger').click();await p.waitForTimeout(500);await s('09-tablet-side-menu')}),
 run(393,852,async(p,s)=>{await full(p,s,'10-phone-393-full');await p.locator('.quick-filters .chip').first().click();await p.waitForTimeout(600);await s('12-phone-filter-sheet')}),
 run(393,852,async(p,s)=>{await p.locator('#vs button').nth(1).click();await p.evaluate(()=>scrollTo(0,420));await p.waitForTimeout(600);await s('11-phone-two-columns-pinned-phone');await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(500);await p.locator('.find:visible').first().click();await p.locator('.srch input').fill('колени');await p.waitForTimeout(600);await s('13-phone-search')}),
 run(393,852,async(p,s)=>{await p.locator('.burger').click();await p.waitForTimeout(500);await s('14-phone-side-menu')}),
 run(1366,768,async(p,s)=>{await p.locator('.pcard[data-id="233"] [data-buy]').click();await p.locator('.vp .op').nth(1).click();await p.waitForTimeout(400);await s('15-laptop-choose-size')}),
 run(393,852,async(p,s)=>{await p.locator('.pcard[data-id="6883"] [data-buy]').click();await p.locator('.vp .op').first().click();await p.waitForTimeout(400);await s('16-phone-choose-filling')})]);
await b.close()})();
