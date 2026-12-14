'use client';
import {useSyncExternalStore} from 'react';
export type Role='candidate'|'employer'|'admin';
export type Session={id:string;name:string;email:string;role:Role;companyId?:string};
type Account=Session & {digest:string};
const SESSION='jobhuntly-session-v1',ACCOUNTS='jobhuntly-accounts-v1',EVENT='jobhuntly-auth';
const demos:Session[]=[{id:'demo-admin',name:'Admin',email:'admin@example.test',role:'admin'},{id:'demo-candidate',name:'Andini Putri',email:'candidate@example.test',role:'candidate'},{id:'demo-employer',name:'Dewi Anggraini',email:'employer@example.test',role:'employer',companyId:'loka-creative'}];
function emit(){window.dispatchEvent(new Event(EVENT))}
function readRaw(){return sessionStorage.getItem(SESSION)||localStorage.getItem(SESSION)||''}
function decode(raw:string):Session|null{try{const s=raw?JSON.parse(raw):null;return s?.id==='demo-candidate'&&s.name==='Raka Pratama'?{...s,name:'Andini Putri'}:s}catch{return null}}
function subscribe(fn:()=>void){window.addEventListener(EVENT,fn);window.addEventListener('storage',fn);return()=>{window.removeEventListener(EVENT,fn);window.removeEventListener('storage',fn)}}
export function useSession(){return decode(useSyncExternalStore(subscribe,readRaw,()=>''))}
export function readSession(){return decode(readRaw())}
function accounts():Account[]{try{return JSON.parse(localStorage.getItem(ACCOUNTS)||'[]')}catch{return []}}
async function digest(password:string){const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(password));return Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('')}
function saveSession(s:Session,remember:boolean){localStorage.removeItem(SESSION);sessionStorage.removeItem(SESSION);(remember?localStorage:sessionStorage).setItem(SESSION,JSON.stringify(s));emit();return s}
export function clearSession(){localStorage.removeItem(SESSION);sessionStorage.removeItem(SESSION);emit()}
export function resetAccounts(){localStorage.removeItem(ACCOUNTS);clearSession()}
export async function signIn(role:Role,email:string,password:string,remember:boolean){email=email.trim().toLowerCase();const demo=demos.find(x=>x.email===email&&x.role===role);if(demo&&password==='Demo1234')return saveSession(demo,remember);const registered=accounts().find(x=>x.email===email&&x.role===role);if(registered&&registered.digest===await digest(password)){const {id,name,email,role,companyId}=registered;return saveSession({id,name,email,role,companyId},remember)}throw new Error('Email or password is incorrect for the selected account type.')}
export async function signUp(role:Role,name:string,email:string,password:string){if(role==='admin')throw new Error('Admin registration is not available.');email=email.trim().toLowerCase();name=name.trim();if(!name)throw new Error('Please enter a demo name.');if(!/^[^@\s]+@example\.test$/.test(email))throw new Error('Use a fictional demo email ending in @example.test.');if(password.length<8)throw new Error('Use at least 8 characters.');const existing=accounts();if([...demos,...existing].some(x=>x.email===email))throw new Error('This demo email is already registered.');const s:Session={id:crypto.randomUUID(),name,email,role,...(role==='employer'?{companyId:'loka-creative'}:{})};localStorage.setItem(ACCOUNTS,JSON.stringify([...existing,{...s,digest:await digest(password)}]));return saveSession(s,true)}
export function destination(role:Role){return role==='candidate'?'/candidate':role==='admin'?'/admin':'/employer'}
