import assert from 'node:assert/strict';
import {createServer} from 'vite';
const vite=await createServer({configFile:false,server:{middlewareMode:true,hmr:false},appType:'custom',esbuild:{jsx:'automatic',jsxImportSource:'hono/jsx'}});
const originalFetch=globalThis.fetch;
const oldEnv={url:process.env.SUPABASE_URL,key:process.env.SUPABASE_PUBLISHABLE_KEY};
try{
 const {defaultProfile,validateProfile,presentProfile,duration,monthNow}=await vite.ssrLoadModule('/src/data/managed-profile.ts');
 const now=new Date('2026-10-18T00:00:00Z');
 assert.equal(monthNow(now),'2026-10');assert.equal(monthNow(new Date('2026-10-31T20:00:00Z')),'2026-11');
 assert.equal(duration({start:'2026-01',end:'2026-08',current:false},now),'8 months');
 assert.equal(duration({start:'2026-08',current:true},now),'3 months');
 assert.equal(duration({start:'',current:true,months:3},now),'');
 assert.equal(duration({start:'',current:false,months:8},now),'8 months');
 const base=validateProfile(structuredClone(defaultProfile),now);assert.equal(presentProfile(base,now).facts[2].value,'Ongoing');
 const next={...base,status:'graduate',email:'hello@example.com',city:'Pune',location:'Pune, India',social:[{label:'Design journal',href:'https://example.com/'},{label:'Hidden',href:''}],portfolioUrl:''};
 next.experiences.push({institution:'New studio',role:'Designer',text:'Design development.',start:'2026-08',end:'',current:true,months:null});
 const published=presentProfile(validateProfile(next,now),now);
 assert.equal(published.site.social.length,1);assert.ok(!published.profile.lead.includes('fifth'));assert.equal(published.profile.journey.length,4);
 for(const patch of [{email:'x@y.com?subject=bad'},{portfolioUrl:'javascript:alert(1)'},{social:[{label:'Unsafe',href:'https://user:pass@example.com'}]},{studyYear:0},{experiences:[{...next.experiences[2],current:false,end:'2026-07'}]},{experiences:[{...next.experiences[2],start:'2027-01'}]}])assert.throws(()=>validateProfile({...next,...patch},now));
 const {default:app}=await vite.ssrLoadModule('/src/index.tsx');
 globalThis.fetch=async input=>{
  const url=String(input?.url||input);
  let data=url.includes('/studio_profile')?{document:next}:url.includes('/studio_homepage')?{selected_slugs:null,hero_id:null,poster_id:null}:[];
  return new Response(JSON.stringify(data),{headers:{'Content-Type':'application/json'}});
 };
 const env={SUPABASE_URL:'https://test.supabase.co',SUPABASE_PUBLISHABLE_KEY:'test-key'};
 Object.assign(process.env,env);
 for(const route of ['/','/about','/contact','/work']){
  const r=await app.request('http://test'+route,{},env);assert.equal(r.status,200);const html=await r.text();
  assert.ok(!/fifth.year|Year 05/.test(html),route+' has no stale student facts');
  assert.ok(html.includes('hello@example.com'),route+' shares email in menu');assert.ok(html.includes('Design journal'));assert.ok(!html.includes('>Hidden<'));
  if(route==='/about'){assert.ok(html.includes('New studio'));assert.ok(!html.includes('View portfolio booklet'));}
  if(route==='/contact')assert.ok(html.includes('data-email="hello@example.com"'));
 }
 console.log('Profile: duration rollover, graduation, link safety, optional links, added experience, and shared rendering across Home/About/Contact/Work pass.');
}finally{globalThis.fetch=originalFetch;for(const [key,value] of Object.entries({SUPABASE_URL:oldEnv.url,SUPABASE_PUBLISHABLE_KEY:oldEnv.key})){if(value===undefined)delete process.env[key];else process.env[key]=value}await vite.close()}
