'use client';
import {useSyncExternalStore} from 'react';
import {initialState,atsSeeds,seedListings,type DemoState} from './data';
const key='jobhuntly-demo-v1',event='jobhuntly-state';
const subscribe=(fn:()=>void)=>{window.addEventListener(event,fn);window.addEventListener('storage',fn);return()=>{window.removeEventListener(event,fn);window.removeEventListener('storage',fn)}};
export const read=()=>localStorage.getItem(key)||'';
export function getState(raw:string):DemoState{let s:DemoState;try{s=raw?JSON.parse(raw):initialState}catch{s=initialState}return s.atsSeeded?s:{...s,atsSeeded:true,listings:s.listings??seedListings,applications:[...s.applications,...atsSeeds.filter(a=>!s.applications.some(b=>b.id===a.id))]}}
export function write(s:DemoState){localStorage.setItem(key,JSON.stringify(s));window.dispatchEvent(new Event(event))}
export const useDemo=()=>getState(useSyncExternalStore(subscribe,read,()=>''));