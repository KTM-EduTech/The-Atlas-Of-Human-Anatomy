import {useCallback,useEffect,useState} from 'react';

export type Theme='light'|'dark';

// The same key and logic run before first paint in web/index.html, so the page never flashes the wrong theme.
const STORAGE_KEY='human-atlas-theme';
const THEME_COLOR:Record<Theme,string>={light:'#f3f4f4',dark:'#0f1024'};

function savedTheme():Theme|null{
 try{const value=localStorage.getItem(STORAGE_KEY);return value==='dark'||value==='light'?value:null;}catch{return null;}
}
function systemTheme():Theme{
 return typeof matchMedia==='function'&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
}

export function applyTheme(theme:Theme,animate=false){
 const root=document.documentElement;
 if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  root.classList.add('theme-switching');
  window.setTimeout(()=>root.classList.remove('theme-switching'),400);
 }
 root.classList.toggle('dark',theme==='dark');
 document.querySelector('meta[name="theme-color"]')?.setAttribute('content',THEME_COLOR[theme]);
}

/** Light by default; follows the device setting until the visitor picks a theme, then remembers their choice. */
export function useTheme(){
 const [theme,setTheme]=useState<Theme>(()=>savedTheme()??systemTheme());
 useEffect(()=>{applyTheme(theme);},[theme]);
 useEffect(()=>{
  if(typeof matchMedia!=='function')return;
  const query=matchMedia('(prefers-color-scheme: dark)');
  const follow=()=>{if(!savedTheme())setTheme(query.matches?'dark':'light');};
  query.addEventListener('change',follow);
  return()=>query.removeEventListener('change',follow);
 },[]);
 const toggle=useCallback(()=>{
  const next:Theme=theme==='dark'?'light':'dark';
  applyTheme(next,true);
  try{localStorage.setItem(STORAGE_KEY,next);}catch{/* storage unavailable: the choice lasts for this visit */}
  setTheme(next);
 },[theme]);
 return {theme,toggle};
}
