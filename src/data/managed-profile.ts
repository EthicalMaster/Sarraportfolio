import { useRequestContext } from 'hono/jsx-renderer'
import { profile } from './profile'
import { site } from './site'
import { publicClient } from './cloud-projects'
export const defaultProfile = {
 email:site.email, location:site.location, city:'Indore', social:site.social,
 portfolioUrl:profile.portfolioUrl, status:'student', studyYear:5,
 professionalRole:'Architecture graduate', college:profile.college, degree:profile.degree,
 educationText:profile.journey[0].text,
 bioFocus:'exploring how spaces take shape — and how they feel to the people within them.',
 homeFocus:'exploring the relationships between space, light and everyday life.',
 experiences:profile.journey.slice(1).map((j,i)=>({institution:j.institution,role:j.role,text:j.text,start:'',end:'',current:i===1,months:i===0?8:null})),
}
export type ManagedProfile=typeof defaultProfile
const words=['','first','second','third','fourth','fifth','sixth','seventh','eighth']
export function monthNow(now=new Date()){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit'}).format(now).replace(/^(\d{2})\/(\d{4})$/,'$2-$1')}
export function validateProfile(value:any,now=new Date()):ManagedProfile {
 if(!value||typeof value!=='object')throw Error('Invalid profile.')
 const text=(v:any,label:string,max=200,optional=false)=>{if(typeof v!=='string'||v.trim().length>max||(!optional&&!v.trim())||/[\u0000-\u0008\u000b-\u001f]/.test(v))throw Error(`Check ${label}.`);return v.trim()}
 const url=(v:any)=>{const s=text(v,'link',1000,true);if(!s)return '';try{const u=new URL(s);if(u.protocol!=='https:'||u.username||u.password)throw 0;return u.href}catch{throw Error('Links must be complete https:// addresses.')}}
 const email=text(value.email,'email',254);if(!/^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email))throw Error('Enter a valid email address.')
 if(!['student','graduate','professional'].includes(value.status))throw Error('Choose an education status.')
 const studyYear=Number(value.studyYear);if(!Number.isInteger(studyYear)||studyYear<1||studyYear>8)throw Error('Study year must be between 1 and 8.')
 if(!Array.isArray(value.social)||value.social.length>8)throw Error('Use up to eight social links.')
 if(!Array.isArray(value.experiences)||value.experiences.length>20)throw Error('Use up to twenty experience entries.')
 const date=(v:any)=>{if(v==='')return '';if(typeof v!=='string'||!/^20\d\d-(0[1-9]|1[0-2])$/.test(v)||v>monthNow(now))throw Error('Use a valid month that is not in the future.');return v}
 return {email,location:text(value.location,'location'),city:text(value.city,'city'),social:value.social.map((s:any)=>({label:text(s.label,'link label',70),href:url(s.href)})),portfolioUrl:url(value.portfolioUrl),status:value.status,studyYear,professionalRole:text(value.professionalRole,'professional title',100),college:text(value.college,'college'),degree:text(value.degree,'degree'),educationText:text(value.educationText,'education description',1500),bioFocus:text(value.bioFocus,'About introduction',1000),homeFocus:text(value.homeFocus,'Home introduction',1000),experiences:value.experiences.map((e:any)=>{if(typeof e.current!=='boolean')throw Error('Choose the experience status.');const start=date(e.start),end=e.current?'':date(e.end);if(end&&(!start||end<start))throw Error('An end month needs a start month and cannot precede it.');if(start&&!e.current&&!end)throw Error('Completed dated roles need an end month.');const months=e.months===''||e.months==null?null:Number(e.months);if(months!==null&&(!Number.isInteger(months)||months<1||months>600))throw Error('Fixed duration must be 1–600 months.');return {institution:text(e.institution,'company'),role:text(e.role,'role'),text:text(e.text,'experience description',1500),start,end,current:e.current,months}})}
}
export function duration(e:ManagedProfile['experiences'][number],now=new Date()){
 if(e.start){const end=e.current?monthNow(now):e.end;if(!end)return '';const [y,m]=e.start.split('-').map(Number),[ey,em]=end.split('-').map(Number);const n=Math.max(1,(ey-y)*12+em-m+1);return `${n} ${n===1?'month':'months'}`}
 return !e.current&&e.months?`${e.months} ${e.months===1?'month':'months'}`:''
}
export function presentProfile(d:ManagedProfile,now=new Date()){
 const role=d.status==='student'?`${words[d.studyYear]}-year architecture student`:d.status==='graduate'?'architecture graduate':d.professionalRole
 const stage=d.status==='student'?`${words[d.studyYear]} year · undergraduate`:d.status==='graduate'?'Graduate':d.professionalRole
 const lead=`I’m ${role.match(/^[aeiou]/i)?'an':'a'} ${role} based in ${d.city}, ${d.bioFocus}`
 const journey=[{time:stage,institution:d.college,role:d.degree,text:d.educationText,note:''},...d.experiences.map(e=>({time:[e.start?`${e.start} — ${e.current?'Present':e.end}`:'',duration(e,now),e.current?'Ongoing':'Completed'].filter(Boolean).join(' · '),institution:e.institution,role:e.role,text:e.text,note:''}))]
 const facts=[{value:d.status==='student'?String(d.studyYear).padStart(2,'0'):d.status==='graduate'?'Graduate':'Practice',label:d.status==='student'?'Year of undergraduate study':d.degree},...d.experiences.slice(-2).map(e=>({value:duration(e,now)||(e.current?'Ongoing':'Completed'),label:`${e.institution} · ${e.current?'current':'completed'}`}))]
 return {site:{...site,email:d.email,location:d.location,social:d.social.filter(s=>s.href),role,year:now.getFullYear()},profile:{...profile,college:d.college,degree:d.degree,stage,lead,portfolioUrl:d.portfolioUrl,journey},homeLead:`I’m Sarra, ${role.match(/^[aeiou]/i)?'an':'a'} ${role} ${d.homeFocus}`,facts,role}
}
export async function loadProfile(c:any){
 const db=publicClient(c);if(!db)return presentProfile(defaultProfile)
 const {data,error}=await db.from('studio_profile').select('document').eq('id',true).maybeSingle()
 if(error)throw Error('Profile temporarily unavailable')
 return presentProfile(data?.document?validateProfile(data.document):defaultProfile)
}
export function currentProfile(){return (useRequestContext() as any).get('managedProfile')||presentProfile(defaultProfile)}
