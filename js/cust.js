/* Miqat demo — customer app */
const me=()=>S.customers.find(c=>c.id===S.me);
const svcOf=id=>S.services.find(s=>s.id===id)||{name:'خدمة',short:'خدمة',icon:'file',img:'',fields:[]};
const svcBg=s=>s.img?`background-image:url(${s.img})`:`background-image:radial-gradient(circle at 30% 20%,rgba(214,174,85,.45),transparent 60%),linear-gradient(140deg,#1d1a12,#0b0b0e)`;
const myNotifs=()=>S.notifs.filter(n=>n.to===S.me);
const cNav=on=>{const un=myNotifs().filter(n=>!n.read).length;const items=[['cHome','home','الرئيسية'],['cOrders','list','طلباتي'],['cNotifs','bell','الإشعارات'],['cProfile','user','حسابي']];
 return `<nav class="nav">${items.map(i=>`<button class="${on===i[0]?'on':''}" data-x="ctab" data-v="${i[0]}">${ic(i[1])}${i[2]}${i[0]==='cNotifs'&&un?`<span class="bd">${un}</span>`:''}</button>`).join('')}</nav>`};
X.ctab=d=>tab(d.v);X.go=d=>go(d.v,d.p?JSON.parse(d.p):{});X.back=()=>back();
const stepsHtml=o=>{const flow=['new','review','processing','done'];const names=['تم الإرسال','المراجعة','التنفيذ','مكتمل'];let idx=flow.indexOf(o.status);if(o.status==='edit')idx=1;if(o.status==='rejected')idx=1;
 const w=idx<=0?0:(idx/3*100);return `<div class="steps"><div class="bar" style="width:calc(${w}% - ${w?20*w/100:0}px)"></div>${names.map((n,i)=>`<div class="s ${i<=idx?'on':''} ${i===idx&&o.status!=='done'?'cur':''}"><i>${i<idx||o.status==='done'?ic('check'):''}</i>${o.status==='rejected'&&i===1?'مرفوض':o.status==='edit'&&i===1?'تعديل مطلوب':n}</div>`).join('')}</div>`};
const tagSt=s=>`<span class="tag st-${s}">${stName(s)}</span>`;

/* splash */
V.splash=()=>({noSwitch:false,cls:'splash',html:`<div class="bgimg"></div><div class="stars">${[...Array(40)].map(()=>`<i style="left:${Math.random()*100}%;top:${Math.random()*70}%;animation-delay:${Math.random()*3}s"></i>`).join('')}</div>
 <img class="lg" src="${markSrc()}" alt=""><div class="nm">${esc(S.settings.short)}</div><div class="tg">حج • عمرة • طيران • باص</div><div class="ld"><i></i></div>`,
 after(){clearTimeout(M.flags.spT);M.flags.spT=setTimeout(()=>{if(cur_().v==='splash'&&M.mode==='c')replace(M.flags.loggedIn?'cHome':'onb')},2800)}});

/* onboarding */
const ONB=[['img/kaaba_day.jpg','تأشيرة العمرة<br>من جوالك','ارفع جوازك وبيانات المستضيف، وتابع طلبك خطوة بخطوة حتى تصدر التأشيرة.'],['img/tawaf.jpg','رحلة الحج<br>بكل طمأنينة','قدّم طلب الحج بمستنداتك، وفريقنا يتابع معك كل التفاصيل.'],['img/flight.jpg','طيران وباص<br>في مكان واحد','احجز تذاكر الطيران والباص، وادفع بالطريقة التي تناسبك.']];
V.onb=()=>({cls:'onb',html:`<div class="slides">${ONB.map((s,i)=>`<div class="sl ${i?'':'on'}"><div class="im" style="background-image:url(${s[0]})"></div></div>`).join('')}</div>
 <button class="skip" data-x="onbSkip">تخطي</button>
 <div class="txt"><h1 id="onbT">${ONB[0][1]}</h1><p id="onbP">${ONB[0][2]}</p><div class="dots">${ONB.map((s,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div><button class="btn gold" data-x="onbNext">التالي ${ic('chev')}</button></div>`,
 after(el){M.flags.onb=0;clearInterval(M.flags.onbI);M.flags.onbI=setInterval(()=>{if(!el.isConnected)return clearInterval(M.flags.onbI);onbTo((M.flags.onb+1)%3,el)},4200)}});
function onbTo(i,el=$('#app .onb')){if(!el)return;M.flags.onb=i;$$('.sl',el).forEach((s,j)=>s.classList.toggle('on',j===i));$$('.dots i',el).forEach((s,j)=>s.classList.toggle('on',j===i));
 const t=$('#onbT',el),p=$('#onbP',el);[t,p].forEach(x=>{x.style.animation='none';x.offsetWidth;x.style.animation='fu .6s ease both'});t.innerHTML=ONB[i][1];p.innerHTML=ONB[i][2];$('[data-x=onbNext]',el).innerHTML=i===2?'ابدأ الآن '+ic('chev'):'التالي '+ic('chev')}
X.onbNext=()=>{if(M.flags.onb>=2){clearInterval(M.flags.onbI);replace('login')}else{clearInterval(M.flags.onbI);onbTo(M.flags.onb+1)}};
X.onbSkip=()=>{clearInterval(M.flags.onbI);replace('login')};

/* login */
V.login=p=>({cls:'login',html:`<div class="hero"><div class="lg"><img src="${logoSrc()}" alt=""><b class="gold-t">${esc(S.settings.short)}</b></div></div>
 <div class="bx">${p.otp?`<h2>رمز التحقق</h2><p class="muted" style="font-size:13.5px">أرسلنا رمزاً من 4 أرقام إلى <b class="amt" style="color:#f3dc98">${esc(M.flags.phone||me().phone)}</b></p>
 <div class="otp">${[0,1,2,3].map(i=>`<input inputmode="numeric" maxlength="1" data-otp="${i}">`).join('')}</div><p class="muted" style="text-align:center;font-size:12.5px;margin-bottom:18px">للتجربة: أي 4 أرقام</p>
 <button class="btn gold" data-x="otpGo">تأكيد ودخول</button>`:
 `<h2>أهلاً بك 👋</h2><p class="muted" style="font-size:13.5px;margin-bottom:18px">سجّل دخولك برقم جوالك لمتابعة طلباتك</p>
 <div class="fld"><label style="color:#cfc4ad">رقم الجوال</label><div class="inp-wrap"><input class="inp" id="lgPhone" inputmode="tel" dir="ltr" style="text-align:left;padding-right:70px" value="771 234 567"><span class="pre">+967</span></div></div>
 <button class="btn gold" data-x="lgGo" style="margin-top:6px">إرسال رمز التحقق</button>
 <button class="btn line" style="margin-top:10px;color:#e9dcc0;box-shadow:inset 0 0 0 1.5px #2b2b33" data-x="lgGo">إنشاء حساب جديد</button>
 <p class="muted" style="text-align:center;font-size:11.5px;margin-top:auto;padding-top:16px">بالدخول أنت توافق على الشروط وسياسة الخصوصية</p>`}</div>`,
 after(el){const o=$$('[data-otp]',el);o.forEach((x,i)=>x.addEventListener('input',()=>{if(x.value&&o[i+1])o[i+1].focus();if(o.every(y=>y.value))X.otpGo()}));if(o[0])setTimeout(()=>o[0].focus(),400)}});
X.lgGo=()=>{M.flags.phone='+967 '+($('#lgPhone')?.value||'');replace('login',{otp:1})};
X.otpGo=()=>{M.flags.loggedIn=true;toast('تم تسجيل الدخول ✓');tab('cHome')};

/* home */
V.cHome=()=>{const u=me();const act=S.orders.filter(o=>o.cid===S.me&&!['done','rejected'].includes(o.status)).sort((a,b)=>b.ts-a.ts)[0];const srv=S.services.filter(s=>s.on);
 const slides=[['img/kaaba_day.jpg','عرض الحجز المبكر','تأشيرة العمرة خلال 3 - 5 أيام','ارفع مستنداتك الآن وتابع طلبك لحظة بلحظة'],['img/medina.jpg','زيارة','المدينة المنورة','أضف الزيارة لبرنامج عمرتك'],['img/flight.jpg','طيران','رحلاتك بأفضل الأسعار','نرسل لك أفضل سعر خلال 24 ساعة']];
 return{html:`<div class="scroll"><div class="c-head rv"><div class="av">${esc(u.name[0])}</div><div class="hi"><span>السلام عليكم،</span><b>${esc(u.name)}</b></div><button class="ib" data-x="ctab" data-v="cNotifs">${ic('bell')}${myNotifs().some(n=>!n.read)?`<span class="bd">${myNotifs().filter(n=>!n.read).length}</span>`:''}</button></div>
 <div class="sec rv" style="--i:1;margin-top:14px"><div class="search"><input class="inp" placeholder="ابحث عن خدمة..." id="cSearch">${ic('search')}</div></div>
 <div class="hero-c rv" style="--i:2">${slides.map((s,i)=>`<div class="hs ${i?'':'on'}"><div class="im" style="background-image:url(${s[0]})"></div><div class="hc"><small>${s[1]}</small><h3>${s[2]}</h3><p>${s[3]}</p></div></div>`).join('')}<div class="hd">${slides.map((s,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div></div>
 ${act?`<div class="sec rv" style="--i:3"><div class="track" data-x="go" data-v="cOrder" data-p='{"id":"${act.id}"}'><div class="tr-h"><div class="ib" style="background:rgba(214,174,85,.15);color:#f3dc98;box-shadow:none">${ic(svcOf(act.svc).icon)}</div><div style="flex:1"><b>${esc(svcOf(act.svc).short)} <span class="amt" style="color:#d6ae55">#${act.no}</span></b><span>آخر تحديث ${ago(act.log[act.log.length-1].ts)}</span></div>${tagSt(act.status)}</div>${stepsHtml(act)}</div></div>`:''}
 <div class="sec rv" style="--i:4"><div class="sec-h"><h3>خدماتنا</h3><span class="muted" style="font-size:12px">${srv.length} خدمات</span></div>
 <div class="srv" id="srvGrid">${srv.map((s,i)=>`<div class="sv ${srv.length%2&&i===srv.length-1?'wide':''}" data-x="go" data-v="cSvc" data-p='{"id":"${s.id}"}' data-name="${esc(s.name)}"><div class="im" style="${svcBg(s)}"></div><div class="em">${ic(s.icon||'star')}</div><div class="ttl"><b>${esc(s.short)}</b><span>${s.mode==='quote'?'يبدأ من ':''}${money(s.price,'SAR')}</span></div></div>`).join('')}</div></div>
 <div class="sec rv" style="--i:5"><div class="why"><div>${ic('shield')}متابعة لحظية<br>لكل طلب</div><div>${ic('clock')}سرعة في<br>الإنجاز</div><div>${ic('wallet')}طرق دفع<br>متعددة</div></div></div>
 <div class="sec rv" style="--i:6"><div class="wa" data-x="waTap"><div class="wi">${ic('wa')}</div><div style="flex:1"><b>تحتاج مساعدة؟</b><span>كلّمنا على واتساب ${esc(S.settings.whatsapp)}</span></div>${ic('chev')}</div></div>
 </div>${cNav('cHome')}`,
 after(el){let i=0;clearInterval(M.flags.hcI);M.flags.hcI=setInterval(()=>{if(!el.isConnected)return clearInterval(M.flags.hcI);i=(i+1)%3;$$('.hs',el).forEach((s,j)=>s.classList.toggle('on',j===i));$$('.hd i',el).forEach((s,j)=>s.classList.toggle('on',j===i))},4000);
  const sb=$('#cSearch',el);sb&&sb.addEventListener('input',()=>{const q=sb.value.trim();$$('#srvGrid .sv',el).forEach(c=>c.style.display=!q||c.dataset.name.includes(q)?'':'none')});
  const bar=$('.steps .bar',el);if(bar){const w=bar.style.width;bar.style.width='0';setTimeout(()=>bar.style.width=w,250)}
  $$('.sv',el).forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(600px) rotateY(${x*8}deg) rotateX(${-y*8}deg)`});c.addEventListener('pointerleave',()=>c.style.transform='')})}}};
X.waTap=()=>toast('سيتم فتح محادثة واتساب مع الشركة');

/* service form */
function formInit(svcId,editId){const o=editId&&S.orders.find(x=>x.id===editId);M.form={svc:svcId,edit:editId||null,vals:o?{...o.data}:{},docs:{},cur:o?o.cur:'SAR',pay:o?o.pay:(S.settings.pay.find(p=>p.on)||{}).id,note:''};
 if(o){o.docs.filter(d=>!d.byAdmin).forEach(d=>{(M.form.docs[d.k]=M.form.docs[d.k]||[]).push({src:docSrc(d),name:d.label,keep:d})})}}
V.cSvc=p=>{const s=svcOf(p.id);if(!M.form||M.form.svc!==p.id||(p.edit||null)!==M.form.edit)formInit(p.id,p.edit);const F=M.form;const o=p.edit&&S.orders.find(x=>x.id===p.edit);
 const pays=S.settings.pay.filter(x=>x.on);const price=o&&o.price?o.price:s.price;
 return{html:`<div class="scroll" style="padding-bottom:calc(var(--sb) + 120px)"><div class="f-hero"><div class="im" style="${svcBg(s)}"></div><button class="ib back" data-x="back">${ic('back')}</button><div class="ft"><b>${esc(s.name)}</b><span>${esc(s.desc||'')}</span></div></div>
 <div class="sec" style="margin-top:6px">
 ${o&&o.editReq?`<div class="alert rv" style="margin-bottom:14px">${ic('alert')}<div><b>مطلوب تعديل من الإدارة:</b><br>${esc(o.editReq)}</div></div>`:''}
 <div class="alert info rv" data-x="autofill" style="--i:1;margin-bottom:16px;cursor:pointer">${ic('info')}<div>مدة التنفيذ المتوقعة: <b>${esc(s.days||'—')}</b>.<br><span class="lnk" style="text-decoration:underline">✨ تجربة سريعة: اضغط هنا لملء البيانات تلقائياً</span></div></div>
 ${s.fields.map((f,i)=>fieldHtml(f,F,i)).join('')}
 <div class="fld rv" style="--i:${s.fields.length+2}"><label>ملاحظات (اختياري)</label><textarea class="inp" data-fv="__note" placeholder="أي تفاصيل إضافية تحب توصلها لنا">${esc(F.vals.__note||'')}</textarea></div>
 <div class="price rv" style="--i:${s.fields.length+3};margin:6px 0 16px"><div class="pr"><div><small>${s.mode==='quote'&&!(o&&o.price)?'السعر المبدئي (تحدده الإدارة بعد المراجعة)':'السعر حسب تسعيرة الإدارة'}</small><div class="big" id="pBig">${money(price,F.cur)}</div></div><div style="text-align:left"><small>يشمل</small><div style="font-size:12px;color:#e6d8b6">رسوم الخدمة</div></div></div>
 <div class="seg">${S.settings.currencies.map(c=>`<button class="${F.cur===c.code?'on':''}" data-x="fCur" data-c="${c.code}">${c.flag} ${c.name}</button>`).join('')}</div></div>
 <div class="sec-h rv" style="--i:${s.fields.length+4}"><h3 style="font-size:16px">طريقة الدفع</h3><span class="muted" style="font-size:11.5px">حسب إعدادات الإدارة</span></div>
 <div class="pm rv" style="--i:${s.fields.length+5}">${pays.map(x=>`<div class="pmo ${F.pay===x.id?'on':''}" data-x="fPay" data-id="${x.id}"><span class="rd"></span><div style="flex:1"><b style="display:block">${esc(x.name)}</b><span>${esc(x.desc)}</span></div>${ic(x.id==='bank'?'bank':x.id==='cash'?'cash':x.id==='exch'?'swap':'wallet')}</div>`).join('')}</div>
 </div></div><div class="foot"><button class="btn gold" data-x="fSubmit">${o?'إرسال التعديل':'إرسال الطلب'} ${ic('chev')}</button></div>`,
 after(el){$$('[data-fv]',el).forEach(i=>i.addEventListener('input',()=>{F.vals[i.dataset.fv]=i.value}))}}};
function fieldHtml(f,F,i){const v=F.vals[f.k]||'';const st=`style="--i:${i+2}"`;
 if(f.t==='file'){const n=f.multi||1;const got=F.docs[f.k]||[];let h='';for(let j=0;j<n;j++){const d=got[j];h+=`<div class="up ${d?'has':''}" data-x="fUp" data-k="${f.k}" data-j="${j}" style="margin-bottom:8px"><div class="th">${d?`<img src="${d.src}" alt="">`:ic(f.gen==='photo'?'user':f.gen==='iqama'||f.gen==='id'?'id':'pass')}</div><div class="tx"><b>${esc(f.l)}${n>1?' ('+(j+1)+')':''}</b><span>${d?'تم الرفع ✓ — اضغط للتغيير':'اضغط لرفع صورة أو التقاطها بالكاميرا'}</span></div>${d?`<span class="ok">${ic('check')}</span>`:`<span class="ib" style="width:36px;height:36px;box-shadow:none;background:rgba(198,153,59,.12);color:var(--gold3)">${ic('upload')}</span>`}</div>`}
  return `<div class="fld rv" ${st}><label>${esc(f.l)} ${f.req?'<b>*</b>':''}</label>${h}</div>`}
 if(f.t==='city'){const list=f.list==='bus'?CITIES_BUS:CITIES_AIR;return `<div class="fld rv" ${st}><label>${esc(f.l)} ${f.req?'<b>*</b>':''}</label><select class="inp" data-fv="${f.k}"><option value="">اختر المدينة</option>${list.map(c=>`<option ${v===c?'selected':''}>${c}</option>`).join('')}</select></div>`}
 const type=f.t==='tel'?'tel':f.t==='date'?'date':'text';
 return `<div class="fld rv" ${st}><label>${esc(f.l)} ${f.req?'<b>*</b>':''}</label><input class="inp" type="${type}" data-fv="${f.k}" value="${esc(v)}" placeholder="${esc(f.ph||(f.t==='tel'?'7xxxxxxxx':''))}" ${f.t==='tel'?'dir="ltr" style="text-align:right"':''} ${f.t==='date'?`min="${today()}"`:''}></div>`}
X.fCur=d=>{M.form.cur=d.c;const s=svcOf(M.form.svc);const o=M.form.edit&&S.orders.find(x=>x.id===M.form.edit);$('#pBig').innerHTML=money(o&&o.price?o.price:s.price,d.c);$$('.price .seg button').forEach(b=>b.classList.toggle('on',b.dataset.c===d.c))};
X.fPay=d=>{M.form.pay=d.id;$$('.pmo').forEach(b=>b.classList.toggle('on',b.dataset.id===d.id))};
X.fUp=d=>pickFile(files=>{if(!files.length)return;const F=M.form;const arr=F.docs[d.k]=F.docs[d.k]||[];arr[+d.j]=files[0];rerender();toast('تم رفع المستند ✓')});
X.autofill=()=>{const F=M.form,s=svcOf(F.svc),u=me();s.fields.forEach(f=>{if(f.t==='file'){const n=f.multi||1;F.docs[f.k]=[...Array(n)].map(()=>({src:f.gen==='pass'?'img/passport.jpg':docImg(f.gen,u.name),name:f.l,gen:f.gen==='pass'?'':f.gen}))}
 else if(f.t==='tel')F.vals[f.k]=f.k==='hostPhone'?'0551234567':'771234567';else if(f.t==='date')F.vals[f.k]=dAgo(-14);else if(f.t==='city')F.vals[f.k]=f.k==='from'?'صنعاء':(f.list==='bus'?'الرياض':'جدة');else if(f.k==='hostIqamaNo')F.vals[f.k]='2412345678';else F.vals[f.k]=u.name});rerender();toast('تم ملء البيانات للتجربة')};
X.fSubmit=()=>{const F=M.form,s=svcOf(F.svc);$$('[data-fv]').forEach(i=>F.vals[i.dataset.fv]=i.value);
 const miss=s.fields.find(f=>f.req&&(f.t==='file'?((F.docs[f.k]||[]).filter(Boolean).length<(f.multi||1)):!String(F.vals[f.k]||'').trim()));
 if(miss){toast('أكمل: '+miss.l);const el=$$('.fld').find(x=>x.textContent.includes(miss.l));if(el){el.scrollIntoView({behavior:'smooth',block:'center'});el.animate([{transform:'translateX(0)'},{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'translateX(0)'}],{duration:350})}return}
 if(F.vals.from&&F.vals.from===F.vals.to){toast('اختر مدينتين مختلفتين');return}
 const docs=[];s.fields.filter(f=>f.t==='file').forEach(f=>(F.docs[f.k]||[]).forEach((d,j)=>docs.push({k:f.k,label:f.l+((f.multi||1)>1?' '+(j+1):''),src:d.keep?d.keep.src:(d.gen?'':d.src),gen:d.keep?d.keep.gen:d.gen||'',who:me().name})));
 const data={...F.vals};const note=data.__note;delete data.__note;
 if(F.edit){const o=S.orders.find(x=>x.id===F.edit);const fin=o.docs.filter(d=>d.byAdmin);Object.assign(o,{data,docs:[...docs,...fin],cur:F.cur,pay:F.pay,status:'review',editReq:'',seen:false});o.log.push({s:'review',ts:Date.now(),by:'العميل (تعديل)'});if(note)o.notes.push({by:'العميل',t:note,ts:Date.now()});
  S.notifs.unshift({id:uid(),to:S.me,t:'تم إرسال التعديل',b:'طلبك #'+o.no+' رجع للمراجعة.',ts:Date.now(),read:false,ic:'edit'});save();M.form=null;replace('cDone',{id:o.id,edit:1});return}
 const u=me();const o={id:uid(),no:S.seq.order++,cid:S.me,name:u.name,phone:u.phone,svc:F.svc,ts:Date.now(),status:'new',price:s.mode==='quote'?0:s.price,est:s.price,cur:F.cur,pay:F.pay,paid:0,data,docs,notes:note?[{by:'العميل',t:note,ts:Date.now()}]:[],log:[{s:'new',ts:Date.now(),by:'العميل'}],seen:false,editReq:'',fresh:true};
 S.orders.push(o);S.notifs.unshift({id:uid(),to:S.me,t:'تم استلام طلبك',b:s.short+' — رقم الطلب #'+o.no+'. سنراجع مستنداتك ونبلغك بأي تحديث.',ts:Date.now(),read:false,ic:s.icon});save();M.form=null;replace('cDone',{id:o.id})};
V.cDone=p=>{const o=S.orders.find(x=>x.id===p.id);const s=svcOf(o.svc);return{html:`<div class="scroll" style="display:flex;flex-direction:column;justify-content:center;padding:calc(var(--st) + 70px) 24px 30px"><div class="ok-burst"><div class="ring"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
 <h3>${p.edit?'تم إرسال التعديل':'تم إرسال طلبك بنجاح'}</h3><p class="muted" style="font-size:13.5px;margin-top:6px">${esc(s.name)}</p><div class="no">#${o.no}</div><p class="muted" style="font-size:13px;line-height:1.9">احتفظ برقم الطلب. ستصلك إشعارات عند كل تحديث،<br>وتقدر تتابع حالته من «طلباتي».</p></div>
 <div class="card light-steps" style="margin:18px 0">${stepsHtml(o)}</div>
 <button class="btn gold" data-x="go" data-v="cOrder" data-p='{"id":"${o.id}"}'>متابعة الطلب</button><button class="btn line" style="margin-top:10px" data-x="ctab" data-v="cHome">العودة للرئيسية</button></div>`,after(){setTimeout(burst,250)}}};

/* orders */
V.cOrders=p=>{const f=p.f||'all';const all=S.orders.filter(o=>o.cid===S.me).sort((a,b)=>b.ts-a.ts);const groups=[['all','الكل'],['open','الحالية'],['done','المكتملة'],['rejected','المرفوضة']];
 const list=all.filter(o=>f==='all'||(f==='open'?!['done','rejected'].includes(o.status):o.status===f));
 return{html:`<div class="top"><h2>طلباتي<div class="sub">${all.length} طلبات</div></h2><button class="ib" data-x="ctab" data-v="cHome">${ic('plus')}</button></div>
 <div class="sec" style="margin-top:0"><div class="chips">${groups.map(g=>`<button class="chip ${f===g[0]?'on':''}" data-x="cOf" data-f="${g[0]}">${g[1]}</button>`).join('')}</div></div>
 <div class="scroll" style="padding-top:12px"><div class="sec" style="margin-top:0">${list.length?list.map((o,i)=>{const s=svcOf(o.svc);return `<div class="o-card rv" style="--i:${i}" data-x="go" data-v="cOrder" data-p='{"id":"${o.id}"}'><div class="oh"><div class="oi" style="${svcBg(s)}"></div><div class="ot"><b>${esc(s.short)}</b><span class="amt">#${o.no}</span> <span>• ${dFmt(new Date(o.ts).toISOString().slice(0,10))}</span></div>${tagSt(o.status)}</div>
  <div class="of"><span class="muted">${o.data.from?esc(o.data.from)+' ← '+esc(o.data.to):'المبلغ'}</span><b>${o.price?money(o.price,o.cur):'<span class="muted">بانتظار التسعير</span>'}</b></div></div>`}).join(''):`<div class="empty">${ic('inbox')}لا توجد طلبات هنا</div>`}</div></div>${cNav('cOrders')}`}};
X.cOf=d=>replace('cOrders',{f:d.f});
V.cOrder=p=>{const o=S.orders.find(x=>x.id===p.id);const s=svcOf(o.svc);const rem=Math.max(0,o.price-o.paid);const pm=S.settings.pay.find(x=>x.id===o.pay);
 return{html:`<div class="scroll"><div class="f-hero" style="height:200px"><div class="im" style="${svcBg(s)}"></div><button class="ib back" data-x="back">${ic('back')}</button><div class="ft"><b>${esc(s.short)} <span class="amt gold-t">#${o.no}</span></b><span>${dFmt(new Date(o.ts).toISOString().slice(0,10))} • ${tFmt(o.ts)}</span></div></div>
 <div class="sec" style="margin-top:4px"><div class="track rv"><div class="tr-h"><b>حالة الطلب</b>${tagSt(o.status)}</div>${stepsHtml(o)}</div></div>
 ${o.status==='edit'?`<div class="sec rv" style="--i:1"><div class="alert">${ic('alert')}<div style="flex:1"><b>الإدارة طلبت تعديل البيانات</b><br>${esc(o.editReq)}<button class="btn sm" style="margin-top:10px" data-x="go" data-v="cSvc" data-p='{"id":"${o.svc}","edit":"${o.id}"}'>${ic('edit')} تعديل البيانات</button></div></div></div>`:''}
 ${o.status==='rejected'?`<div class="sec rv" style="--i:1"><div class="alert">${ic('x')}<div><b>تم رفض الطلب</b><br>${esc((o.notes[o.notes.length-1]||{}).t||'تواصل معنا لمعرفة التفاصيل')}</div></div></div>`:''}
 <div class="sec rv" style="--i:2"><div class="sec-h"><h3>الدفع</h3></div><div class="card"><div class="kv"><span>المبلغ</span><b>${o.price?money(o.price,o.cur):'بانتظار تسعير الإدارة'}</b></div><div class="kv"><span>المدفوع</span><b class="pos">${money(o.paid,o.cur)}</b></div><div class="kv"><span>المتبقي</span><b class="${rem?'neg':''}">${money(rem,o.cur)}</b></div><div class="kv"><span>طريقة الدفع</span><b>${esc(pm?pm.name:'—')}</b></div></div></div>
 <div class="sec rv" style="--i:3"><div class="sec-h"><h3>البيانات</h3></div><div class="card">${s.fields.filter(f=>f.t!=='file').map(f=>`<div class="kv"><span>${esc(f.l)}</span><b ${f.t==='tel'?'class="amt"':''}>${esc(f.t==='date'?dFmt(o.data[f.k]):o.data[f.k]||'—')}</b></div>`).join('')}</div></div>
 <div class="sec rv" style="--i:4"><div class="sec-h"><h3>المستندات</h3><span class="muted" style="font-size:12px">${o.docs.length} ملفات</span></div><div class="docs">${o.docs.map((d,i)=>`<div class="doc" data-x="docView" data-o="${o.id}" data-i="${i}" ${d.byAdmin?'style="box-shadow:0 0 0 2px var(--gold)"':''}><img src="${docSrc(d)}" alt=""><span>${d.byAdmin?'⭐ ':''}${esc(d.label)}</span></div>`).join('')}</div></div>
 <div class="sec rv" style="--i:5"><div class="sec-h"><h3>سجل الطلب</h3></div><div class="card"><div class="tl">${o.log.slice().reverse().map((l,i)=>`<div class="ti ${i?'':'on'}"><b>${stName(l.s)}</b><span>${dFmt(new Date(l.ts).toISOString().slice(0,10))} • ${tFmt(l.ts)}</span></div>`).join('')}</div></div></div>
 ${o.notes.filter(n=>n.pub!==false).length?`<div class="sec rv" style="--i:6"><div class="sec-h"><h3>الملاحظات</h3></div>${o.notes.filter(n=>n.pub!==false).map(n=>`<div class="ntf"><div class="ni">${ic('note')}</div><div><b>${esc(n.by)}</b><p>${esc(n.t)}</p><span>${ago(n.ts)}</span></div></div>`).join('')}</div>`:''}
 <div class="sec rv" style="--i:7"><div class="wa" data-x="waTap"><div class="wi">${ic('wa')}</div><div style="flex:1"><b>استفسار عن الطلب #${o.no}</b><span>تواصل مع خدمة العملاء</span></div>${ic('chev')}</div></div>
 </div>`,after(el){const bar=$('.steps .bar',el);if(bar){const w=bar.style.width;bar.style.width='0';setTimeout(()=>bar.style.width=w,300)}}}};
X.docView=d=>{const o=S.orders.find(x=>x.id===d.o);const doc=o.docs[+d.i];viewer(docSrc(doc),doc.label)};

/* notifications */
V.cNotifs=()=>{const n=myNotifs().sort((a,b)=>b.ts-a.ts);setTimeout(()=>{n.forEach(x=>x.read=true);save()},1500);
 return{html:`<div class="top"><h2>الإشعارات</h2></div><div class="scroll"><div class="sec" style="margin-top:0">${n.map((x,i)=>`<div class="ntf rv ${x.read?'':'unread'}" style="--i:${i}"><div class="ni">${ic(x.ic||'bell')}</div><div><b>${esc(x.t)}</b><p>${esc(x.b)}</p><span>${ago(x.ts)}</span></div></div>`).join('')||`<div class="empty">${ic('bell')}لا توجد إشعارات</div>`}</div></div>${cNav('cNotifs')}`}};

/* profile */
V.cProfile=()=>{const u=me();const mine=S.orders.filter(o=>o.cid===S.me);
 return{html:`<div class="top"><h2>حسابي</h2></div><div class="scroll"><div class="prof rv"><div class="av">${esc(u.name[0])}</div><b>${esc(u.name)}</b><span>${esc(u.phone)}</span>
 <div style="display:flex;gap:10px;margin-top:14px">${[['طلباتي',mine.length],['مكتملة',mine.filter(o=>o.status==='done').length],['حالية',mine.filter(o=>!['done','rejected'].includes(o.status)).length]].map(x=>`<div style="flex:1;padding:10px;border-radius:14px;background:rgba(255,255,255,.08);text-align:center"><b style="font-family:var(--font);font-size:20px" data-count="${x[1]}">0</b><span style="text-align:center;font-size:11px">${x[0]}</span></div>`).join('')}</div></div>
 <div class="sec rv" style="--i:1"><div class="list">${[['user','البيانات الشخصية'],['pass','مستنداتي المحفوظة'],['globe','اللغة: العربية'],['bell','إعدادات الإشعارات']].map(x=>`<div class="li" data-x="soon"><div class="lic">${ic(x[0])}</div><div class="lt"><b>${x[1]}</b></div>${ic('chev','chev')}</div>`).join('')}</div></div>
 <div class="sec rv" style="--i:2"><div class="sec-h"><h3>تواصل معنا</h3></div><div class="list"><div class="li" data-x="waTap"><div class="lic" style="background:rgba(37,211,102,.15);color:#1a9e52">${ic('wa')}</div><div class="lt"><b>واتساب</b><span class="amt">${esc(S.settings.whatsapp)}</span></div></div><div class="li"><div class="lic">${ic('phone')}</div><div class="lt"><b>اتصال</b><span class="amt">${esc(S.settings.phone)}</span></div></div><div class="li"><div class="lic">${ic('mail')}</div><div class="lt"><b>البريد</b><span>${esc(S.settings.email)}</span></div></div><div class="li"><div class="lic">${ic('pin')}</div><div class="lt"><b>العنوان</b><span>${esc(S.settings.address)}</span></div></div></div></div>
 <div class="sec rv" style="--i:3"><button class="btn line" data-x="cLogout">${ic('logout')} تسجيل الخروج</button><p class="muted" style="text-align:center;font-size:11px;margin-top:14px">${esc(S.settings.company)} • نسخة تجريبية</p></div>
 </div>${cNav('cProfile')}`}};
X.soon=()=>toast('متاحة في النسخة النهائية');
X.cLogout=()=>{M.flags.loggedIn=false;tab('login')};
