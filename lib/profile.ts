'use client';
import {useSyncExternalStore} from 'react';
import type {Session} from './session';
export type Experience={id:string;title:string;company:string;type:string;dates:string;location:string;description:string};
export type Profile={name:string;title:string;email:string;location:string;phone:string;experience:Experience[];education:string;educationMeta:string;skills:string[];resume:{name:string;data?:string}|null;preferredLocation:string;employmentType:string};
const key='jobhuntly-profiles-v1',event='jobhuntly-profiles';
const read=()=>localStorage.getItem(key)||'';
const subscribe=(fn:()=>void)=>{window.addEventListener(event,fn);window.addEventListener('storage',fn);return()=>{window.removeEventListener(event,fn);window.removeEventListener('storage',fn)}};
function defaults(s:Session):Profile{return s.id==='demo-candidate'?{name:'Andini Putri',title:'UI/UX Designer',email:'andini.putri@example.com',location:'Yogyakarta, Indonesia',phone:'',experience:[{id:'exp-1',title:'UI/UX Designer',company:'Loka Creative',type:'Internship',dates:'Jan 2025 – Jun 2025',location:'Yogyakarta',description:'Designed user flows, wireframes and prototypes for web products.\nCollaborated with developers on design handoff and usability testing.'}],education:'Bachelor’s degree · Visual Communication Design',educationMeta:'Yogyakarta · 2020 – 2024',skills:['UI Design','UX Research','Figma','Prototyping','Wireframing'],resume:{name:'Andini_Putri_CV.pdf'},preferredLocation:'',employmentType:''}:{name:s.name,title:'Job Seeker',email:s.email,location:'',phone:'',experience:[],education:'',educationMeta:'',skills:[],resume:null,preferredLocation:'',employmentType:''}}
function parse(raw:string):Record<string,Profile>{try{return raw?JSON.parse(raw):{}}catch{return {}}}
export function useProfile(s:Session|null){const raw=useSyncExternalStore(subscribe,read,()=>'' );return s?parse(raw)[s.id]||defaults(s):null}
export function useCandidateProfile(id:string,name:string,title:string):Profile{const raw=useSyncExternalStore(subscribe,read,()=> '');const p=parse(raw)[id];if(p)return p;const base=defaults({id,name,email:name.toLowerCase().replace(/\s+/g,'.')+'@example.test',role:'candidate'});return id==='demo-candidate'?base:{...base,title}}
export function saveProfile(s:Session,p:Profile){localStorage.setItem(key,JSON.stringify({...parse(read()),[s.id]:p}));window.dispatchEvent(new Event(event))}
export function resetProfiles(){localStorage.removeItem(key);window.dispatchEvent(new Event(event))}
export function checklist(p:Profile){return [{label:'Personal information',done:!!(p.name&&p.email&&p.location&&p.title)},{label:'Work experience',done:p.experience.length>0},{label:'Resume uploaded',done:!!p.resume},{label:'Job preferences',done:!!(p.preferredLocation&&p.employmentType)}]}
export function completion(p:Profile){return checklist(p).filter(x=>x.done).length*25}
