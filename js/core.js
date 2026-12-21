/* Miqat demo — core */
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const M=window.M={mode:'c',nav:{c:[],a:[]},flags:{}};

/* ---------- icons ---------- */
const P={
back:'<path d="M9 5l7 7-7 7"/>',chev:'<path d="M15 5l-7 7 7 7"/>',
home:'<path d="M3.5 10.5L12 3.5l8.5 7V20a1 1 0 01-1 1h-5v-6h-5v6h-5a1 1 0 01-1-1z"/>',
list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.2"/><circle cx="4.5" cy="12" r="1.2"/><circle cx="4.5" cy="18" r="1.2"/>',
bell:'<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 21h4"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.4-6 8-6s6.8 2 8 6"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.9-3.4 3.4-5 6.5-5s5.6 1.6 6.5 5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.3c2.6-.3 4.8 1.2 5.5 4.2"/>',
plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>',
kaaba:'<path d="M4 8l8-4 8 4v9l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v9"/><path d="M4 11l8 4 8-4" stroke-width="2.6"/>',
hajj:'<path d="M3 20h18M5 20V11l7-6 7 6v9"/><path d="M9 20v-5a3 3 0 016 0v5"/><path d="M12 2.5v2.5"/>',
plane:'<path d="M10.5 3.5c.6-1 2.4-1 3 0l.5 6 6.5 4v2.2l-6.5-2-.5 4.3 2.5 2v1.5l-4-1-4 1V20l2.5-2-.5-4.3-6.5 2V13.5l6.5-4z"/>',
bus:'<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 18v2.5M16 18v2.5"/><circle cx="8" cy="14.5" r="1"/><circle cx="16" cy="14.5" r="1"/><path d="M8 6.5h8"/>',
file:'<path d="M7 3h7l5 5v12a1 1 0 01-1 1H7a1 1 0 01-1-1V4a1 1 0 011-1z"/><path d="M14 3v5h5"/>',
cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',note:'<path d="M5 4h14v12l-4 4H5z"/><path d="M15 20v-4h4M9 9h6M9 13h4"/>',
money:'<rect x="3" y="6" width="18" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.8"/><path d="M6.5 9.5v.01M17.5 14.5v.01"/>',
print:'<path d="M7 8V3h10v5"/><rect x="3" y="8" width="18" height="9" rx="2"/><path d="M7 14h10v7H7z"/>',
upload:'<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 002 2h12a2 2 0 002-2v-3"/>',
chart:'<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
pie:'<path d="M12 3a9 9 0 109 9h-9z"/><path d="M15 3.5A9 9 0 0120.5 9H15z"/>',
wallet:'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18"/><circle cx="16.5" cy="14.5" r="1.2"/>',
bank:'<path d="M3 9l9-5 9 5M5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 20h18"/>',
swap:'<path d="M7 4L3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M4.2 6l2.6 1.5M17.2 16.5l2.6 1.5M4.2 18l2.6-1.5M17.2 7.5L19.8 6M2.5 12h3M18.5 12h3"/>',
shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
lock:'<rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 018 0v3"/>',
phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z"/>',
wa:'<path d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-3.9-1z"/><path d="M9 9.5c.3 2.3 2.2 4.3 4.6 4.8l1-1.2 1.8.8c-.2 1.2-1.2 1.8-2.3 1.7-3.3-.4-6-3.1-6.3-6.4 0-1.1.6-2 1.7-2.2l.8 1.8z" fill="currentColor" stroke="none"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/>',
pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0112 2.5a7 7 0 017 7C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/>',
cal:'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
logout:'<path d="M15 4h3a2 2 0 012 2v12a2 2 0 01-2 2h-3M10 8l-4 4 4 4M6 12h10"/>',
tree:'<rect x="9" y="3" width="6" height="5" rx="1.2"/><rect x="3" y="16" width="6" height="5" rx="1.2"/><rect x="15" y="16" width="6" height="5" rx="1.2"/><path d="M12 8v4M6 16v-4h12v4"/>',
receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
up:'<path d="M12 19V5M6 11l6-6 6 6"/>',down:'<path d="M12 5v14M6 13l6 6 6-6"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/>',
star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.8z"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
alert:'<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.01"/>',
grid:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
box:'<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
cash:'<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9v6M18 9v6"/>',
book:'<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3z"/><path d="M5 17a3 3 0 013-3h11"/>',
inbox:'<path d="M4 13l2.5-8h11l2.5 8v6H4z"/><path d="M4 13h5l1 2h4l1-2h5"/>',
coin:'<ellipse cx="12" cy="7" rx="7" ry="3"/><path d="M5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/>',
truck:'<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
id:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="11" r="2.2"/><path d="M5.5 16c.6-1.6 1.9-2.4 3.5-2.4s2.9.8 3.5 2.4M14.5 10h4M14.5 13.5h3"/>',
pass:'<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3.2"/><path d="M9 16.5h6"/>',
dl:'<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
refresh:'<path d="M20 11a8 8 0 10-2.3 5.7M20 4v7h-7"/>',
spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
moon:'<path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z"/>'
};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[n]||''}</svg>`;

/* ---------- formatting ---------- */
const nf=(n,d=0)=>Number(n||0).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const today=()=>new Date().toISOString().slice(0,10);
const dAgo=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.toISOString().slice(0,10)};
const dFmt=s=>{if(!s)return '';const d=new Date(s);const m=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];return d.getDate()+' '+m[d.getMonth()]+' '+d.getFullYear()};
const tFmt=ts=>{const d=new Date(ts);let h=d.getHours(),m=String(d.getMinutes()).padStart(2,'0');const ap=h>=12?'م':'ص';h=h%12||12;return h+':'+m+' '+ap};
const ago=ts=>{const s=(Date.now()-ts)/1000;if(s<60)return 'الآن';if(s<3600)return 'قبل '+Math.floor(s/60)+' د';if(s<86400)return 'قبل '+Math.floor(s/3600)+' س';return dFmt(new Date(ts).toISOString().slice(0,10))};
const uid=()=>Math.random().toString(36).slice(2,9);

/* ---------- store ---------- */
const KEY='miqat_demo_v2';
let S;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){/* quota: drop uploaded images, keep data */try{const c=JSON.parse(JSON.stringify(S));c.orders.forEach(o=>o.docs.forEach(d=>{if(d.src&&d.src.startsWith('data:'))d.src=''}));localStorage.setItem(KEY,JSON.stringify(c))}catch(_){}}}
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===1)return s}catch(e){}return null}

/* ---------- currencies ---------- */
const cur=c=>S.settings.currencies.find(x=>x.code===c)||S.settings.currencies[0];
const rate=c=>cur(c).rate; // value of 1 unit in SAR
const toSar=(a,c)=>a*rate(c);
const fromSar=(a,c)=>a/rate(c);
const sym=c=>cur(c).sym;
const money=(sar,c='SAR',d)=>{const v=fromSar(sar,c);const dd=d!=null?d:(c==='YER'?0:(Math.abs(v)%1?2:0));return `<span class="amt">${nf(v,dd)} ${sym(c)}</span>`};

/* ---------- toast / ripple / fx ---------- */
let tT;
function toast(t){const e=$('#toast');e.innerHTML=t;e.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>e.classList.remove('on'),2300)}
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn,.act,.gm,.chip,.sv,.pmo');if(!b)return;const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height);const i=document.createElement('span');i.className='rip';i.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;if(getComputedStyle(b).position==='static')b.style.position='relative';b.style.overflow='hidden';b.appendChild(i);setTimeout(()=>i.remove(),650)});
function burst(){const c=$('#fx');const ph=$('#phone');c.width=ph.clientWidth*2;c.height=ph.clientHeight*2;const x=c.getContext&&c.getContext('2d');if(!x)return;x.scale(2,2);const W=ph.clientWidth,H=ph.clientHeight;
 const cols=['#f7e5a8','#d6ae55','#a57a2c','#ffffff','#1d9a68'];const ps=[...Array(140)].map(()=>({x:W/2,y:H*.38,vx:(Math.random()-.5)*12,vy:Math.random()*-13-3,s:Math.random()*6+3,r:Math.random()*6,vr:(Math.random()-.5)*.4,c:cols[Math.random()*cols.length|0],sh:Math.random()<.5}));
 let f=0;(function tick(){x.clearRect(0,0,W,H);ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.vx*=.99;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.globalAlpha=Math.max(0,1-f/110);if(p.sh){x.beginPath();x.moveTo(0,-p.s);x.lineTo(p.s*.35,0);x.lineTo(0,p.s);x.lineTo(-p.s*.35,0);x.fill()}else x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});if(++f<120)requestAnimationFrame(tick);else x.clearRect(0,0,W,H)})()}
function countUp(root=document){$$('[data-count]',root).forEach(el=>{const to=+el.dataset.count,dec=+(el.dataset.dec||0),suf=el.dataset.suf||'';const t0=performance.now(),dur=1100;el.textContent=nf(0,dec)+suf;(function f(){const k=Math.min(1,Math.max(0,(performance.now()-t0)/dur)),e=1-Math.pow(1-k,3);el.textContent=nf(k>=1?to:to*e,dec)+suf;if(k<1)requestAnimationFrame(f)})();setTimeout(()=>{el.textContent=nf(to,dec)+suf},dur+150)})}

/* ---------- sheet ---------- */
let shT;
function sheet(title,body,{dark=M.mode==='a',onOpen}={}){clearTimeout(shT);const r=$('#sheet-root');r.innerHTML=`<div class="sh-bg" data-x="close"></div><div class="sh ${dark?'dark':''}"><div class="grab"></div><div class="sh-h"><h3>${title}</h3><button class="ib" data-x="close">${ic('x')}</button></div><div class="sh-b">${body}</div></div>`;r.classList.toggle('dark',dark);void r.offsetWidth;r.classList.add('open');onOpen&&onOpen($('.sh',r));return $('.sh',r)}
function closeSheet(){const r=$('#sheet-root');r.classList.remove('open');clearTimeout(shT);shT=setTimeout(()=>{if(!r.classList.contains('open'))r.innerHTML=''},380)}
function viewer(src,cap=''){const v=document.createElement('div');v.className='viewer';v.innerHTML=`<button class="x">${ic('x')}</button><img src="${src}" alt=""><div class="cap">${esc(cap)}</div>`;v.onclick=()=>v.remove();$('#phone').appendChild(v)}

/* ---------- files ---------- */
function pickFile(cb,{multiple=false}={}){const i=document.createElement('input');i.type='file';i.accept='image/*,application/pdf';if(multiple)i.multiple=true;i.style.display='none';document.body.appendChild(i);
 i.onchange=async()=>{const out=[];for(const f of i.files)out.push(await readImg(f));i.remove();cb(out)};i.click()}
function readImg(f){return new Promise(res=>{if(!f.type.startsWith('image/')){res({src:docImg('pdf',f.name),name:f.name});return}
 const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);res({src:c.toDataURL('image/jpeg',.72),name:f.name})};im.onerror=()=>res({src:r.result,name:f.name});im.src=r.result};r.readAsDataURL(f)})}
/* generated sample documents (cards drawn on canvas, no real IDs) */
const _docCache={};
function docImg(kind,name='—'){const k=kind+name;if(_docCache[k])return _docCache[k];const c=document.createElement('canvas');c.width=640;c.height=420;const x=c.getContext && c.getContext('2d');if(!x)return 'img/passport.jpg';
 const g=x.createLinearGradient(0,0,640,420);const pal={iqama:['#e9f2ec','#b9d6c4','#1d6b47'],id:['#eef0f7','#c3cbe6','#2c4a9a'],photo:['#f3f3f3','#dcdcdc','#555'],pdf:['#fff4f4','#f1d2d2','#b23a48'],ticket:['#fff8e8','#f0dca8','#a57a2c']}[kind]||['#f5f1e6','#e0d3b4','#8a6a22'];
 g.addColorStop(0,pal[0]);g.addColorStop(1,pal[1]);x.fillStyle=g;x.fillRect(0,0,640,420);x.fillStyle=pal[2];x.globalAlpha=.08;for(let i=0;i<14;i++){x.beginPath();x.arc(560,60,30+i*28,0,7);x.lineWidth=3;x.strokeStyle=pal[2];x.stroke()}x.globalAlpha=1;
 if(kind==='photo'){x.fillStyle='#cfd6de';x.fillRect(0,0,640,420);x.fillStyle='#8c97a3';x.beginPath();x.arc(320,170,80,0,7);x.fill();x.beginPath();x.ellipse(320,420,170,150,0,0,7);x.fill();x.fillStyle='#fff';x.font='bold 26px sans-serif';x.textAlign='center';x.fillText('4 × 6',320,40);_docCache[k]=c.toDataURL('image/jpeg',.8);return _docCache[k]}
 x.fillStyle=pal[2];x.fillRect(0,0,640,70);x.fillStyle='#fff';x.font='bold 30px sans-serif';x.textAlign='right';x.direction='rtl';
 x.fillText({iqama:'إقامة — نسخة تجريبية',id:'بطاقة شخصية — نسخة تجريبية',pdf:'مستند PDF',ticket:'تذكرة — نسخة تجريبية'}[kind]||'مستند',610,47);
 x.fillStyle='#ffffff';x.fillRect(30,100,150,190);x.strokeStyle=pal[2];x.lineWidth=3;x.strokeRect(30,100,150,190);x.fillStyle='#c8cdd3';x.beginPath();x.arc(105,170,40,0,7);x.fill();x.beginPath();x.ellipse(105,290,62,60,0,Math.PI,0);x.fill();
 x.fillStyle='#222';x.font='bold 30px sans-serif';x.fillText(name,610,130);x.font='22px sans-serif';x.fillStyle='#444';
 ['الرقم: ••••••••','تاريخ الانتهاء: ••/••/••••','الجنسية: ••••••'].forEach((t,i)=>x.fillText(t,610,180+i*40));
 x.fillStyle=pal[2];x.globalAlpha=.85;for(let i=0;i<34;i++)x.fillRect(30+i*17,350,i%3?6:10,42);x.globalAlpha=1;
 _docCache[k]=c.toDataURL('image/jpeg',.8);return _docCache[k]}
function docSrc(d){return d.src||(d.gen?docImg(d.gen,d.who):'img/passport.jpg')}

/* ---------- navigation ---------- */
const V={};
function cur_(){const st=M.nav[M.mode];return st[st.length-1]}
function go(v,p={}){M.nav[M.mode].push({v,p});render('l')}
function back(){const st=M.nav[M.mode];if(st.length>1){st.pop();render('r');return true}return false}
function tab(v,p={}){M.nav[M.mode]=[{v,p}];render('f')}
function replace(v,p={}){const st=M.nav[M.mode];st[st.length-1]={v,p};render('f')}
window.__appBack=()=>{if($('.viewer')){$('.viewer').remove();return true}if($('#print.on')){closePrint();return true}if($('#sheet-root.open')){closeSheet();return true}return back()};
function render(dir='f'){const c=cur_();const fn=V[c.v];if(!fn){console.warn('no view',c.v);return}
 const out=fn(c.p||{});const el=document.createElement('div');el.className='view in-'+dir+(M.mode==='a'?' dark':'')+(out.cls?' '+out.cls:'');el.innerHTML=out.html;
 const app=$('#app');const old=[...app.children];app.appendChild(el);setTimeout(()=>old.forEach(o=>o.remove()),dir==='f'?0:60);
 $('#phone').classList.toggle('dark',M.mode==='a');
 $('#switch').classList.toggle('hide',!!out.noSwitch);
 out.after&&out.after(el);countUp(el);updSwitch()}
function rerender(){const sc=$('#app .view:last-child .scroll');const y=sc?sc.scrollTop:0;render('n');const sc2=$('#app .view:last-child .scroll');if(sc2)sc2.scrollTop=y}

/* ---------- switcher ---------- */
function updSwitch(){const w=$('#switch');if(!w)return;$$('button',w).forEach(b=>b.classList.toggle('on',b.dataset.m===M.mode));const on=$('button.on',w);const pill=$('.pill',w);if(on&&pill){pill.style.right=(w.getBoundingClientRect().right-on.getBoundingClientRect().right)+'px';pill.style.width=on.offsetWidth+'px'}
 const unseen=S.orders.filter(o=>!o.seen).length;$('.dot',w).style.display=(M.mode==='c'&&unseen)?'block':'none'}
function setMode(m){if(m===M.mode)return;M.mode=m;closeSheet();if(!M.nav[m].length)M.nav[m]=[{v:m==='c'?'splash':'aLogin',p:{}}];render('f')}

/* ---------- print ---------- */
function openPrint(title,html){const p=$('#print');p.innerHTML=`<div class="pbar"><button class="ib" data-x="closePrint" style="background:#26262d;color:#fff">${ic('x')}</button><b>${title}</b><button style="background:var(--goldg);color:#1b1407" data-x="doPrint">${ic('print','')} طباعة / PDF</button></div><div class="pwrap"><div class="paper">${paperHead()}${html}<div class="pf"><span>${esc(S.settings.company)} — ${esc(S.settings.address)}</span><span>طُبع ${dFmt(today())}</span></div></div></div>`;p.classList.add('on')}
function closePrint(){$('#print').classList.remove('on')}
function paperHead(){const s=S.settings;return `<div class="ph"><img src="${s.logo||'img/icon.png'}" alt=""><div><b>${esc(s.company)}</b><span>${esc(s.address)}</span><span class="amt">${esc(s.phone)} • ${esc(s.email)}</span></div></div>`}
function doPrint(){if(window.AndroidBridge&&AndroidBridge.print){AndroidBridge.print();return}try{window.print()}catch(e){toast('افتح الرابط من المتصفح للطباعة')}}

/* ---------- global click delegation ---------- */
const X={close:closeSheet,closePrint,doPrint};
document.addEventListener('click',e=>{const t=e.target.closest('[data-x]');if(!t)return;const fn=X[t.dataset.x];if(fn){e.preventDefault();fn(t.dataset,t,e)}});
