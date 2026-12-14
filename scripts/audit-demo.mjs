import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile,stat,mkdir,writeFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
const root=resolve('out');
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.png':'image/png','.woff2':'font/woff2','.svg':'image/svg+xml','.json':'application/json','.txt':'text/plain','.webp':'image/webp'};
const server=createServer(async(req,res)=>{try{let path=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(!path.startsWith(root))throw Error('invalid path');if((await stat(path)).isDirectory())path=resolve(path,'index.html');res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'});res.end(await readFile(path))}catch{res.writeHead(404);res.end('Not found')}});
await new Promise(r=>server.listen(4173,'127.0.0.1',r));
const origin='http://127.0.0.1:4173';
await mkdir('audit-results',{recursive:true});
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1440,height:1080},reducedMotion:'reduce'});
const page=await context.newPage();
const results=[],errors=[];
page.on('pageerror',e=>errors.push(e.message));
const assert=(ok,message)=>{if(!ok)throw Error(message)};
const check=async(label,fn)=>{try{await fn();results.push({label,status:'PASS'});console.log('PASS',label)}catch(e){results.push({label,status:'FAIL',error:e.message});console.error('FAIL',label,e.message)}};
const goto=async(path)=>{const r=await page.goto(origin+path,{waitUntil:'networkidle'});assert(r?.ok(),'HTTP '+r?.status()+' '+path);await page.waitForTimeout(250)};
const store=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('jobhuntly-demo-v1')||'{}'));
async function login(role){await goto('/login/');await page.getByRole('button',{name:role==='candidate'?'Job Seeker':'Employer',exact:true}).click();await page.getByLabel('Email address').fill(role+'@example.test');await page.getByLabel('Password',{exact:true}).fill('Demo1234');await page.getByRole('button',{name:'Login',exact:true}).click();await page.waitForURL('**/'+(role==='candidate'?'candidate':'employer')+'/**',{timeout:15000});}
async function admin(){await goto('/admin/');if(await page.getByLabel('Email',{exact:true}).count()){await page.getByLabel('Email',{exact:true}).fill('admin@example.test');await page.getByLabel('Password',{exact:true}).fill('Demo1234');await page.getByRole('button',{name:'Login',exact:true}).click();await page.getByRole('heading',{name:'Platform overview'}).waitFor()}}
const routeGroups=[
['public',[['01-home','/'],['02-find-jobs','/jobs/'],['03-job-detail','/jobs/ui-ux-designer/'],['04-companies','/companies/'],['05-company','/companies/loka-creative/'],['06-login','/login/'],['07-signup','/signup/']]],
['candidate',[['08-dashboard','/candidate/'],['09-profile','/candidate/profile/'],['10-applications','/candidate/applications/'],['11-saved','/candidate/saved/'],['12-interviews','/candidate/interviews/']]],
['employer',[['13-dashboard','/employer/'],['14-jobs','/employer/jobs/'],['15-create','/employer/create/'],['16-pipeline','/employer/pipeline/'],['17-detail','/employer/detail/?id=seed-1'],['18-schedule','/employer/interviews/']]],
['admin',[['19-admin','/admin/'],['20-moderation','/admin/moderation/']]]];
try{
for(const [role,routes] of routeGroups){
 if(role==='candidate'||role==='employer')await check(role+' login',()=>login(role));
 if(role==='admin')await check('admin login',admin);
 for(const [name,path] of routes)await check(name+' desktop rendering',async()=>{await goto(path);assert(!page.url().includes('/login/')||path==='/login/','Unexpected login redirect');assert(await page.locator('h1').count()>0,'No main heading');assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Desktop horizontal overflow');await page.screenshot({path:'audit-results/'+name+'.png',fullPage:true});if(name==='01-home'){const ok=await page.locator('.hero-person').evaluate(img=>img.complete&&img.naturalWidth>0);assert(ok,'Hero image did not decode')}});
}
await check('moderation: verify company and approve listing',async()=>{await goto('/admin/moderation/');await page.getByRole('row').filter({hasText:'Saka Logistik'}).getByRole('button',{name:'Review company'}).click();await page.getByRole('button',{name:'Verify company',exact:true}).click();await page.getByRole('row').filter({hasText:'Junior UI/UX Designer'}).getByRole('button',{name:'Review listing'}).click();await page.getByRole('button',{name:'Approve & publish'}).click();const x=await store();assert(x.verification['saka-logistik']==='Verified','Company not verified');assert(x.listings.some(l=>l.job.id==='moderation-junior-designer'&&l.status==='Published'),'Listing not published')});
await check('approved job appears in public search',async()=>{await goto('/jobs/?q=Junior%20UI%2FUX%20Designer');await page.getByRole('link',{name:'Junior UI/UX Designer',exact:true}).waitFor()});
await check('candidate submits application on approved listing',async()=>{await login('candidate');await goto('/jobs/listing/?id=moderation-junior-designer');await page.getByRole('button',{name:'Apply now',exact:true}).click();await page.getByRole('button',{name:'Submit application',exact:true}).click();const x=await store();assert(x.applications.some(a=>a.jobId==='moderation-junior-designer'&&a.candidateId==='demo-candidate'),'Application missing');await goto('/candidate/applications/');await page.getByText('Junior UI/UX Designer',{exact:true}).first().waitFor()});
await check('employer ATS receives application and changes stage',async()=>{await login('employer');await goto('/employer/pipeline/?job=moderation-junior-designer');await page.getByRole('button').filter({hasText:'Andini Putri'}).first().click();await page.getByLabel('Recruitment stage').selectOption('Shortlisted');await page.getByRole('button',{name:'Save changes',exact:true}).click();const x=await store();assert(x.applications.some(a=>a.jobId==='moderation-junior-designer'&&a.status==='Shortlisted'),'Stage not updated')});
await check('candidate sees ATS status after relogin and refresh',async()=>{await login('candidate');await goto('/candidate/applications/');await page.getByRole('row').filter({hasText:'Junior UI/UX Designer'}).getByText('Shortlisted',{exact:true}).waitFor();await page.reload({waitUntil:'networkidle'});await page.getByRole('row').filter({hasText:'Junior UI/UX Designer'}).getByText('Shortlisted',{exact:true}).waitFor()});
await page.setViewportSize({width:390,height:844});
for(const [role,routes] of routeGroups){if(role==='candidate'||role==='employer')await check(role+' mobile login',()=>login(role));if(role==='admin')await check('admin mobile login',admin);for(const [name,path] of routes)await check(name+' mobile overflow',async()=>{await goto(path);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Mobile horizontal overflow');await page.screenshot({path:'audit-results/'+name+'-mobile.png',fullPage:true})})}
}finally{await writeFile('audit-results/report.json',JSON.stringify({results,errors},null,2));console.log(JSON.stringify({results,errors},null,2));await browser.close();server.close();if(results.some(r=>r.status==='FAIL')||errors.length)process.exitCode=1}
