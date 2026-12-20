import { data, portfolioMarkup } from './portfolio-markup.mjs';
function localStorageTheme(){try{return localStorage.getItem('theme')}catch{return null}}
const params=new URLSearchParams(location.search);
const pref=(key)=>{try{return localStorage.getItem('baris-portfolio-'+key)}catch{return null}};
const save=(key,value)=>{try{localStorage.setItem('baris-portfolio-'+key,value)}catch{}};
let lang=(params.get('lang')||pref('lang'))==='en'?'en':'tr';
let mode=(params.get('mode')||pref('mode')||localStorageTheme())==='light'?'light':'dark';
const smallScreen=matchMedia('(max-width:580px)');
let openMenu=false;
const disclosures={tech:false,certs:false};
let welcomeTimer;
function animateWelcome(phrases) {
  clearTimeout(welcomeTimer);
  const texts=[...document.querySelectorAll('[data-greeting]')];
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let phrase=0, count=phrases[0].length, deleting=true;
  function visit(){
    count+=deleting?-1:1;
    const current=phrases[phrase];
    texts.forEach(text=>{text.textContent=current.slice(0,count)});
    if(deleting&&count===0){deleting=false;phrase=(phrase+1)%phrases.length;welcomeTimer=setTimeout(visit,300);return}
    if(!deleting&&count===current.length){deleting=true;welcomeTimer=setTimeout(visit,1900);return}
    welcomeTimer=setTimeout(visit,deleting?44:72);
  }
  welcomeTimer=setTimeout(visit,1900);
}
function render(){
document.documentElement.lang=lang;document.documentElement.dataset.mode=mode;
document.getElementById('app').innerHTML=portfolioMarkup(lang,mode);
const d=data[lang];
animateWelcome(d.greetings);
document.querySelector('.menu-toggle').addEventListener('click',()=>{openMenu=!openMenu;syncMobile()});
document.querySelectorAll('.mobile-nav a').forEach(e=>e.addEventListener('click',()=>{openMenu=false;syncMobile();const section=document.querySelector(e.getAttribute('href'));section.tabIndex=-1;section.focus({preventScroll:true})}));
document.querySelectorAll('[data-disclosure]').forEach(e=>e.addEventListener('click',()=>{const key=e.dataset.disclosure;disclosures[key]=!disclosures[key];syncMobile()}));
syncMobile();
document.querySelectorAll('button[data-lang]').forEach(e=>e.addEventListener('click',()=>{lang=e.dataset.lang;save("lang",lang);render();document.querySelector('button[data-lang='+lang+']').focus()}));
document.querySelectorAll('button[data-mode]').forEach(e=>e.addEventListener('click',()=>{mode=e.dataset.mode;save("mode",mode);render();document.querySelector('button[data-mode='+mode+']').focus()}));
}
function syncMobile(){
  const mobile=smallScreen.matches;
  document.querySelector('.menu-toggle').setAttribute('aria-expanded',String(mobile&&openMenu));
  document.querySelector('.mobile-nav').hidden=!(mobile&&openMenu);
  document.querySelectorAll('[data-disclosure]').forEach(e=>e.setAttribute('aria-expanded',String(disclosures[e.dataset.disclosure])));
  document.querySelectorAll('[data-mobile-panel]').forEach(e=>{e.hidden=mobile&&!disclosures[e.dataset.mobilePanel]});
}
smallScreen.addEventListener('change',()=>{openMenu=false;syncMobile()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&openMenu){openMenu=false;syncMobile();document.querySelector('.menu-toggle').focus()}});
const mobileScroll=document.getElementById('app');
let touchPoint=null;
mobileScroll.addEventListener('touchstart',e=>{
  const t=e.touches.length===1?e.touches[0]:null;
  touchPoint=t?{x:t.clientX,y:t.clientY}:null;
},{passive:true});
mobileScroll.addEventListener('touchmove',e=>{
  if(!smallScreen.matches||!touchPoint||e.touches.length!==1){touchPoint=null;return}
  const t=e.touches[0],dx=t.clientX-touchPoint.x,dy=t.clientY-touchPoint.y;
  touchPoint={x:t.clientX,y:t.clientY};
  if(!e.cancelable||Math.abs(dy)<=Math.abs(dx))return;
  const {scrollTop,scrollHeight,clientHeight}=mobileScroll;
  const aboveStart=dy>0&&scrollTop<=1;
  const belowEnd=dy<0&&scrollTop>=scrollHeight-clientHeight-1;
  if(aboveStart||belowEnd)e.preventDefault();
},{passive:false});

render();
