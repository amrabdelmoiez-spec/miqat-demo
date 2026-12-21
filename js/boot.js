/* Miqat demo — boot */
(function(){
 S=load();if(!S){seed();save()}
 const ph=$('#phone');
 ph.insertAdjacentHTML('beforeend',`<div id="switch"><span class="pill"></span><button data-m="c" class="on">📱 تطبيق العميل</button><button data-m="a">🖥 الإدارة والمحاسبة</button><span class="dot"></span></div><canvas id="fx"></canvas><div id="print"></div>`);
 $$('#switch button').forEach(b=>b.onclick=()=>setMode(b.dataset.m));
 M.nav.c=[{v:'splash',p:{}}];M.nav.a=[{v:'aLogin',p:{}}];
 const q=new URLSearchParams(location.search);if(q.get('app')==='admin'){M.mode='a'}
 render('f');setTimeout(updSwitch,80);window.addEventListener('resize',updSwitch);
 document.title=S.settings.short+' | نسخة تجريبية';
 if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
