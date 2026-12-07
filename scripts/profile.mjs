import {chromium} from '@playwright/test';
import fs from 'node:fs/promises';
const phase=process.argv[2]||'before';const origin=process.env.PROFILE_ORIGIN||'http://localhost:5173';const out=`artifacts/${phase}`;await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const summary=[];
for(const [width,height] of [[1440,900],[1920,1080],[768,1024],[390,844]]){
 const page=await browser.newPage({viewport:{width,height}});await page.addInitScript(()=>{sessionStorage.setItem('dcoder-boot','1');window.__longTasks=[];new PerformanceObserver(list=>window.__longTasks.push(...list.getEntries().map(e=>({start:e.startTime,duration:e.duration})))).observe({type:'longtask',buffered:true});});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(origin);await page.locator('h1').waitFor();await page.locator('.computer canvas').waitFor({timeout:15000}).catch(()=>{});await page.waitForTimeout(1800);
 const cdp=await page.context().newCDPSession(page);await cdp.send('Performance.enable');const before=await cdp.send('Performance.getMetrics');
 const idle=await page.evaluate(()=>new Promise(resolve=>{const frames=[];let last=performance.now(),start=last;function loop(now){frames.push(now-last);last=now;if(now-start<1500)requestAnimationFrame(loop);else resolve(frames);}requestAnimationFrame(loop);}));
 const after=await cdp.send('Performance.getMetrics');const metric=(m,n)=>m.metrics.find(x=>x.name===n)?.value??0;
 const canvas=page.locator('.computer canvas');const bounds=await canvas.boundingBox();if(bounds){await page.mouse.move(bounds.x+bounds.width*.8,bounds.y+bounds.height*.4);await page.waitForTimeout(600);}
 await page.mouse.move(5,5);await page.waitForTimeout(700);await page.screenshot({path:`${out}/home-${width}.png`,fullPage:true});
 for(const route of ['about','events','projects']){await page.goto(`${origin}/${route}`);await page.locator('h1').waitFor();await page.waitForTimeout(route==='about'?4500:300);await page.screenshot({path:`${out}/${route}-${width}.png`,fullPage:true});}
 const timings=await page.evaluate(()=>({longTasks:window.__longTasks,resources:performance.getEntriesByType('resource').map(r=>({name:r.name,bytes:r.transferSize}))}));idle.sort((a,b)=>a-b);summary.push({width,height,idleMedianFrameMs:idle[Math.floor(idle.length*.5)],idleP95FrameMs:idle[Math.floor(idle.length*.95)],idleFrames:idle.length,scriptSeconds:metric(after,'ScriptDuration')-metric(before,'ScriptDuration'),taskSeconds:metric(after,'TaskDuration')-metric(before,'TaskDuration'),errors,...timings});await page.close();
}
await fs.writeFile(`${out}/profile.json`,JSON.stringify({note:'Local Chromium, SwiftShader software renderer; development build unless PROFILE_ORIGIN overrides it. RAF intervals measure browser scheduling, not a hardware-GPU FPS guarantee.',results:summary},null,2));console.log(JSON.stringify(summary.map(({width,idleP95FrameMs,scriptSeconds,taskSeconds,errors})=>({width,idleP95FrameMs,scriptSeconds,taskSeconds,errors})),null,2));await browser.close();
