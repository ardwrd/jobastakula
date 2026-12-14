'use client';
import {useSyncExternalStore} from 'react';
import {initialState,type DemoState} from './data';
const key='jobhuntly-demo-v1',event='jobhuntly-state';
const subscribe=(fn:()=>void)=>{window.addEventListener(event,fn);window.addEventListener('storage',fn);return()=>{window.removeEventListener(event,fn);window.removeEventListener('storage',fn)}};
export const read=()=>localStorage.getItem(key)||'';
export function getState(raw:string):DemoState{try{return raw?JSON.parse(raw):initialState}catch{return initialState}}
export function write(s:DemoState){localStorage.setItem(key,JSON.stringify(s));window.dispatchEvent(new Event(event))}
export const useDemo=()=>getState(useSyncExternalStore(subscribe,read,()=>''));