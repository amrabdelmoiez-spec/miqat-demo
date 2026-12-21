/* Miqat demo — seed data + ledger helpers */
const CITIES_AIR=['صنعاء','عدن','سيئون','المكلا','الرياض','جدة','المدينة المنورة','الدمام','القاهرة','دبي','عمّان','إسطنبول'];
const CITIES_BUS=['صنعاء','مأرب','سيئون','عدن','منفذ الوديعة','الرياض','جدة','مكة المكرمة','المدينة المنورة','الطائف'];
const STATUSES=[{k:'new',n:'جديد'},{k:'review',n:'قيد المراجعة'},{k:'processing',n:'جاري التنفيذ'},{k:'done',n:'مكتمل'},{k:'rejected',n:'مرفوض'},{k:'edit',n:'مطلوب تعديل'}];
const stName=k=>(STATUSES.find(s=>s.k===k)||{}).n||k;
const MODULES=[['orders','الطلبات'],['customers','العملاء'],['accounts','الحسابات والقيود'],['sales','المبيعات'],['purchases','المشتريات'],['expenses','المصروفات'],['banks','البنوك والصرافة'],['reports','التقارير'],['settings','الإعدادات'],['users','المستخدمين']];
const PERMS=[['view','👁','مشاهدة'],['add','➕','إضافة'],['edit','✏','تعديل'],['del','🗑','حذف'],['print','🖨','طباعة'],['approve','💰','اعتماد مالي'],['reports','📊','التقارير']];
const ROLES=[{k:'manager',n:'المدير',d:'جميع الصلاحيات'},{k:'accountant',n:'المحاسب',d:'الحسابات والمبيعات والمشتريات والمصروفات والتقارير'},{k:'orders',n:'موظف الطلبات',d:'استقبال الطلبات ومراجعتها وتنفيذها'},{k:'bookings',n:'موظف الحجوزات',d:'الطيران والباص والحجوزات'},{k:'support',n:'خدمة العملاء',d:'العملاء والطلبات فقط'}];

function defaultPerms(){const all=PERMS.map(p=>p[0]);const m={};
 const set=(role,mods,perms)=>{m[role]=m[role]||{};mods.forEach(x=>m[role][x]=[...perms])};
 set('manager',MODULES.map(x=>x[0]),all);
 set('accountant',['accounts','sales','purchases','expenses','banks','reports','customers'],all);set('accountant',['orders'],['view','print']);
 set('orders',['orders'],['view','add','edit','print']);set('orders',['customers'],['view']);
 set('bookings',['orders'],['view','add','edit','print']);set('bookings',['purchases'],['view','add']);
 set('support',['orders','customers'],['view']);
 return m}

function seed(){
 const now=Date.now(),D=86400000;
 const s={v:1,
 settings:{company:'ميقات للحج والعمرة والسفر',short:'ميقات',logo:'',address:'صنعاء — شارع الستين، مقابل مجمع الحرمين',phone:'+967 777 100 200',whatsapp:'+967 777 100 200',email:'info@miqat-travel.com',
  invoiceStart:1001,printFooter:'شكراً لثقتكم — نسخة تجريبية',paper:'A4',baseCur:'SAR',
  currencies:[{code:'SAR',name:'ريال سعودي',flag:'🇸🇦',sym:'ر.س',rate:1},{code:'YER',name:'ريال يمني',flag:'🇾🇪',sym:'ر.ي',rate:1/140},{code:'USD',name:'دولار أمريكي',flag:'🇺🇸',sym:'$',rate:3.75}],
  pay:[{id:'cash',name:'نقداً في المكتب',desc:'تدفع عند زيارة الفرع',on:true},{id:'bank',name:'تحويل بنكي',desc:'بنك الكريمي — حساب الشركة',on:true},{id:'exch',name:'حوالة عبر الصرافة',desc:'ترسل رقم الحوالة بعد الدفع',on:true},{id:'wallet',name:'محفظة إلكترونية',desc:'جوالي / فلوسك',on:true},{id:'card',name:'بطاقة بنكية',desc:'تُفعّل لاحقاً',on:false}]},
 services:[
  {id:'umrah',name:'إصدار تأشيرة العمرة',short:'تأشيرة العمرة',icon:'kaaba',img:'img/kaaba_day.jpg',price:650,mode:'fixed',days:'3 - 5 أيام عمل',on:true,rev:'4101',desc:'تأشيرة عمرة بزيارة عائلية عبر مستضيف مقيم في المملكة',fields:[
   {k:'passport',t:'file',l:'صورة الجواز',req:1,gen:'pass'},{k:'phone',t:'tel',l:'رقم جوال المعتمر',req:1},{k:'hostIqama',t:'file',l:'صورة إقامة المستضيف',req:1,gen:'iqama'},{k:'hostIqamaNo',t:'text',l:'رقم إقامة المستضيف',req:1,ph:'مثال: 2412345678'},{k:'hostPhone',t:'tel',l:'رقم جوال المستضيف',req:1,ph:'05xxxxxxxx'}]},
  {id:'hajj',name:'خدمات الحج',short:'الحج',icon:'hajj',img:'img/tawaf.jpg',price:18500,mode:'fixed',days:'حسب موسم الحج',on:true,rev:'4102',desc:'باقة الحج كاملة: التأشيرة والسكن والتنقلات',fields:[
   {k:'name',t:'text',l:'الاسم الكامل (كما في الجواز)',req:1},{k:'passport',t:'file',l:'صورة الجواز',req:1,gen:'pass'},{k:'idcard',t:'file',l:'صورة البطاقة',req:1,gen:'id'},{k:'photos',t:'file',l:'صورتان شخصية 4×6',req:1,gen:'photo',multi:2},{k:'phone',t:'tel',l:'رقم الجوال',req:1}]},
  {id:'flight',name:'حجز تذاكر الطيران',short:'تذاكر الطيران',icon:'plane',img:'img/flight.jpg',price:950,mode:'quote',days:'تأكيد خلال 24 ساعة',on:true,rev:'4103',desc:'الإدارة تراجع الرحلات المتاحة وترسل لك السعر النهائي',fields:[
   {k:'passport',t:'file',l:'صورة الجواز',req:1,gen:'pass'},{k:'phone',t:'tel',l:'رقم الجوال',req:1},{k:'date',t:'date',l:'تاريخ السفر',req:1},{k:'from',t:'city',l:'من',req:1,list:'air'},{k:'to',t:'city',l:'إلى',req:1,list:'air'}]},
  {id:'bus',name:'حجز تذاكر الباص',short:'تذاكر الباص',icon:'bus',img:'img/bus.jpg',price:220,mode:'fixed',days:'تأكيد فوري',on:true,rev:'4104',desc:'رحلات برية يومية بين اليمن والمملكة',fields:[
   {k:'name',t:'text',l:'الاسم الكامل',req:1},{k:'passport',t:'file',l:'صورة الجواز',req:1,gen:'pass'},{k:'phone',t:'tel',l:'رقم الجوال',req:1},{k:'date',t:'date',l:'تاريخ السفر',req:1},{k:'from',t:'city',l:'من',req:1,list:'bus'},{k:'to',t:'city',l:'إلى',req:1,list:'bus'}]}
 ],
 customers:[
  {id:'c1',name:'عبدالله الحميري',phone:'+967 771 234 567',city:'صنعاء'},{id:'c2',name:'محمد الأهدل',phone:'+967 733 556 120',city:'الحديدة'},{id:'c3',name:'فاطمة باوزير',phone:'+967 711 880 342',city:'المكلا'},
  {id:'c4',name:'سالم العمودي',phone:'+967 770 445 908',city:'سيئون'},{id:'c5',name:'خالد الشرعبي',phone:'+967 777 903 215',city:'تعز'},{id:'c6',name:'نورة القحطاني',phone:'+966 55 410 7788',city:'الرياض'},
  {id:'c7',name:'أحمد المقطري',phone:'+967 734 220 671',city:'عدن'},{id:'c8',name:'مريم السقاف',phone:'+967 772 118 430',city:'صنعاء'},{id:'c9',name:'ياسر الذيباني',phone:'+967 736 900 112',city:'إب'}],
 suppliers:[{id:'2111',name:'وكيل التأشيرات — جدة',phone:'+966 12 650 1100'},{id:'2112',name:'شركة النقل الجماعي البري',phone:'+967 1 444 500'},{id:'2113',name:'مكتب الحجز الجوي (GDS)',phone:'+967 1 222 900'},{id:'2114',name:'سكن ومخيمات الحج',phone:'+966 12 540 8800'}],
 employees:[{id:'2211',name:'أمين الصبري',job:'محاسب'},{id:'2212',name:'رهف العريقي',job:'موظفة طلبات'},{id:'2213',name:'هشام الوصابي',job:'موظف حجوزات'}],
 banks:[{id:'1121',name:'بنك الكريمي',no:'3001 2457 8890',cur:'YER',color:'linear-gradient(135deg,#0f5132,#0a2e1f)'},{id:'1122',name:'بنك التضامن',no:'4410 0098 1276',cur:'USD',color:'linear-gradient(135deg,#1e3a8a,#0f1b44)'},{id:'1123',name:'مصرف الراجحي',no:'SA44 8000 0123 6080 1016 7519',cur:'SAR',color:'linear-gradient(135deg,#2c2415,#0c0b09)'}],
 boxes:[{id:'1111',name:'الصندوق الرئيسي'},{id:'1112',name:'صندوق الفرع'}],
 users:[{id:'u1',name:'م. عبدالرحمن الكبسي',user:'admin',role:'manager',on:true},{id:'u2',name:'أمين الصبري',user:'amin',role:'accountant',on:true},{id:'u3',name:'رهف العريقي',user:'rahaf',role:'orders',on:true},{id:'u4',name:'هشام الوصابي',user:'hisham',role:'bookings',on:true},{id:'u5',name:'سارة الحداد',user:'sara',role:'support',on:false}],
 perms:defaultPerms(),
 orders:[],notifs:[],entries:[],fx:[],me:'c1',seq:{order:1001,entry:1,rcpt:501,pay:301}
 };
 S=s;
 // orders
 const mk=(svc,cid,daysAgo,status,extra={})=>{const sv=s.services.find(x=>x.id===svc),c=s.customers.find(x=>x.id===cid);const ts=now-daysAgo*D-Math.random()*D*.6;
  const o={id:uid(),no:s.seq.order++,cid,name:c.name,phone:c.phone,svc,ts,status,price:extra.price!=null?extra.price:sv.price,cur:extra.cur||'SAR',pay:extra.pay||'bank',paid:0,data:{},docs:[],notes:[],log:[{s:'new',ts,by:'العميل'}],seen:true,editReq:''};
  sv.fields.forEach(f=>{if(f.t==='file'){const n=f.multi||1;for(let i=0;i<n;i++)o.docs.push({k:f.k,label:f.l+(n>1?' '+(i+1):''),gen:f.gen==='pass'?'':f.gen,who:c.name,src:f.gen==='pass'?'img/passport.jpg':''})}
   else if(f.t==='tel')o.data[f.k]=f.k==='hostPhone'?'0551234567':c.phone;else if(f.t==='date')o.data[f.k]=new Date(ts+12*D).toISOString().slice(0,10);
   else if(f.t==='city')o.data[f.k]=f.k==='from'?(svc==='bus'?'صنعاء':'صنعاء'):(svc==='bus'?'الرياض':'جدة');else if(f.k==='hostIqamaNo')o.data[f.k]='24'+String(10000000+Math.floor(Math.random()*89999999));else o.data[f.k]=c.name});
  Object.assign(o.data,extra.data||{});
  const flow=['new','review','processing','done'];const idx=flow.indexOf(status);
  if(idx>0)for(let i=1;i<=idx;i++)o.log.push({s:flow[i],ts:ts+i*D*.4,by:i===1?'رهف العريقي':'هشام الوصابي'});
  if(status==='rejected')o.log.push({s:'review',ts:ts+D*.3,by:'رهف العريقي'},{s:'rejected',ts:ts+D*.5,by:'رهف العريقي'});
  if(status==='edit'){o.log.push({s:'review',ts:ts+D*.2,by:'رهف العريقي'},{s:'edit',ts:ts+D*.3,by:'رهف العريقي'});o.editReq='صورة إقامة المستضيف غير واضحة، نرجو رفع صورة أوضح.'}
  if(extra.paid!=null)o.paid=extra.paid;else if(status==='done')o.paid=o.price;else if(status==='processing')o.paid=Math.round(o.price*.5);
  if(extra.note)o.notes.push({by:'رهف العريقي',t:extra.note,ts:ts+D*.2});
  s.orders.push(o);return o};
 mk('hajj','c8',30,'done',{pay:'bank'});mk('umrah','c6',29,'done',{pay:'bank'});mk('flight','c7',29,'done',{price:1240,data:{from:'عدن',to:'جدة'}});mk('umrah','c5',27,'done',{pay:'exch'});mk('bus','c9',25,'done',{pay:'cash'});mk('umrah','c2',23,'done',{pay:'cash'});mk('flight','c1',18,'done',{price:1420,pay:'bank',data:{from:'صنعاء',to:'الرياض'}});mk('bus','c3',14,'done',{pay:'cash'});
 mk('umrah','c4',28,'done',{pay:'exch'});mk('bus','c2',26,'done',{pay:'cash'});mk('flight','c6',24,'done',{price:1380,data:{from:'الرياض',to:'عدن'}});
 mk('umrah','c3',21,'done');mk('hajj','c5',19,'processing',{pay:'bank',paid:9250});mk('bus','c7',16,'done',{pay:'cash',data:{from:'عدن',to:'جدة'}});
 mk('flight','c8',13,'processing',{price:1150,data:{from:'صنعاء',to:'القاهرة'},note:'تم حجز مبدئي على رحلة الثلاثاء'});mk('umrah','c9',11,'rejected',{note:'الإقامة منتهية الصلاحية'});
 mk('umrah','c1',9,'done',{pay:'bank'});mk('bus','c1',6,'processing',{pay:'cash',paid:220,data:{from:'صنعاء',to:'منفذ الوديعة'}});
 mk('umrah','c2',4,'edit',{paid:0});mk('hajj','c3',3,'review',{paid:0});mk('flight','c4',2,'review',{price:0,paid:0,data:{from:'سيئون',to:'جدة'}});
 mk('umrah','c1',1,'review',{paid:0});mk('bus','c5',.3,'new',{paid:0,data:{from:'مأرب',to:'الرياض'}});mk('flight','c9',.15,'new',{price:0,paid:0,data:{from:'عدن',to:'دبي'}});
 s.orders.forEach(o=>{if(o.status==='new')o.seen=false});
 // ledger
 const E=(date,t,desc,lines,ref='')=>{s.entries.push({id:uid(),no:s.seq.entry++,date,t,desc,ref,lines})};
 const L=(a,c,amt,side)=>({a,c,r:s.settings.currencies.find(x=>x.code===c).rate,dr:side==='d'?amt:0,cr:side==='c'?amt:0});
 E(dAgo(32),'opening','قيد افتتاحي — رأس المال',[L('1111','SAR',45000,'d'),L('1111','YER',2800000,'d'),L('1121','YER',4200000,'d'),L('1122','USD',6000,'d'),L('1123','SAR',38000,'d'),L('3101','SAR',45000+20000+30000+22500+38000,'c')]);
 const revAcc={umrah:'4101',hajj:'4102',flight:'4103',bus:'4104'};
 const costPct={umrah:.4,hajj:.66,flight:.82,bus:.58};const supOf={umrah:'2111',hajj:'2114',flight:'2113',bus:'2112'};
 s.orders.forEach(o=>{if(['new','review','rejected','edit'].includes(o.status)||!o.price)return;const d=new Date(o.ts+86400000*.5).toISOString().slice(0,10);
  E(d,'sale','فاتورة مبيعات — طلب #'+o.no+' '+o.name,[L('113-'+o.cid,'SAR',o.price,'d'),L(revAcc[o.svc],'SAR',o.price,'c')],'#'+o.no);
  const cost=Math.round(o.price*costPct[o.svc]);E(d,'purchase','مشتريات — تكلفة طلب #'+o.no,[L('5105','SAR',cost,'d'),L(supOf[o.svc],'SAR',cost,'c')],'#'+o.no);
  if(o.paid){const acc=o.pay==='cash'?'1111':o.pay==='bank'?'1123':'1111';E(d,'receipt','سند قبض — '+o.name+' طلب #'+o.no,[L(acc,'SAR',o.paid,'d'),L('113-'+o.cid,'SAR',o.paid,'c')],'R-'+(s.seq.rcpt++));}
 });
 E(dAgo(27),'expense','إيجار المكتب — شهر',[L('5102','SAR',1800,'d'),L('1111','SAR',1800,'c')],'P-'+(s.seq.pay++));
 E(dAgo(20),'expense','كهرباء وإنترنت',[L('5103','YER',42000,'d'),L('1111','YER',42000,'c')],'P-'+(s.seq.pay++));
 E(dAgo(15),'expense','حملة إعلانية — موسم العمرة',[L('5104','USD',150,'d'),L('1122','USD',150,'c')],'P-'+(s.seq.pay++));
 E(dAgo(8),'payment','سند صرف — دفعة لوكيل التأشيرات',[L('2111','SAR',1800,'d'),L('1123','SAR',1800,'c')],'P-'+(s.seq.pay++));
 E(dAgo(7),'payment','سند صرف — دفعة لشركة النقل',[L('2112','SAR',300,'d'),L('1111','SAR',300,'c')],'P-'+(s.seq.pay++));
 E(dAgo(9),'payment','سلفة موظف — أمين الصبري',[L('2211','SAR',500,'d'),L('1111','SAR',500,'c')],'P-'+(s.seq.pay++));
 E(dAgo(5),'expense','رواتب الموظفين',[L('5101','YER',420000,'d'),L('1121','YER',420000,'c')],'P-'+(s.seq.pay++));
 E(dAgo(5),'expense','عمولة بنكية',[L('5106','SAR',45,'d'),L('1123','SAR',45,'c')],'P-'+(s.seq.pay++));
 E(dAgo(4),'revenue','إيراد عمولة — تحويل أموال',[L('1111','SAR',350,'d'),L('4501','SAR',350,'c')],'R-'+(s.seq.rcpt++));
 E(dAgo(3),'transfer','تحويل من الصندوق إلى بنك الراجحي',[L('1123','SAR',10000,'d'),L('1111','SAR',10000,'c')]);
 // exchange ops
 fxOp('buy','USD','SAR',1500,3.73,15,dAgo(10),true);fxOp('sell','USD','YER',400,530,0,dAgo(6),true);fxOp('buy','SAR','YER',5000,141.5,0,dAgo(2),true);
 // notifications for current customer
 s.notifs=[{id:uid(),to:'c1',t:'تم استلام طلبك',b:'طلب تأشيرة العمرة #'+s.orders.find(o=>o.cid==='c1'&&o.status==='review').no+' قيد المراجعة الآن.',ts:now-D*.8,read:false,ic:'kaaba'},
  {id:uid(),to:'c1',t:'رحلتك قيد التنفيذ',b:'تم تأكيد مقعدك في رحلة الباص، وسنرسل لك التذكرة قريباً.',ts:now-D*5,read:true,ic:'bus'},
  {id:uid(),to:'c1',t:'تأشيرتك جاهزة 🎉',b:'تم إصدار تأشيرة العمرة. تقدر تحمّلها من تفاصيل الطلب.',ts:now-D*8,read:true,ic:'check'},
  {id:uid(),to:'c1',t:'عروض موسم رجب',b:'خصم على تأشيرات العمرة للحجز المبكر. تواصل معنا على واتساب.',ts:now-D*12,read:true,ic:'star'}];
 // final ticket docs on done orders
 s.orders.filter(o=>o.status==='done').forEach(o=>o.docs.push({k:'final',label:o.svc==='umrah'?'التأشيرة الصادرة':o.svc==='flight'||o.svc==='bus'?'التذكرة':'مستند الحجز',gen:'ticket',who:o.name,src:'',byAdmin:true}));
 return s}

/* ---------- chart of accounts ---------- */
function accountsList(){const a=[
 ['1','الأصول',''],['11','الأصول المتداولة','1'],['111','الصناديق','11'],['112','البنوك','11'],['113','العملاء','11'],['12','الأصول الثابتة','1'],['1201','أثاث وأجهزة المكتب','12'],
 ['2','الخصوم',''],['21','الموردون','2'],['22','مستحقات الموظفين','2'],
 ['3','حقوق الملكية',''],['31','رأس المال','3'],['3101','رأس مال المالك','31'],
 ['4','الإيرادات',''],['41','إيرادات الخدمات','4'],['4101','إيرادات تأشيرات العمرة','41'],['4102','إيرادات الحج','41'],['4103','إيرادات تذاكر الطيران','41'],['4104','إيرادات تذاكر الباص','41'],['45','إيرادات أخرى','4'],['4501','عمولات وتحويلات','45'],['4502','أرباح فروقات الصرافة','45'],
 ['5','المصروفات',''],['51','مصروفات تشغيلية','5'],['5101','الرواتب والأجور','51'],['5102','الإيجار','51'],['5103','الكهرباء والإنترنت','51'],['5104','الدعاية والتسويق','51'],['5105','تكلفة الخدمات المباعة','51'],['5106','عمولات بنكية','51'],['5107','مصروفات متنوعة','51']];
 S.boxes.forEach(b=>a.push([b.id,b.name,'111']));S.banks.forEach(b=>a.push([b.id,b.name,'112']));
 S.customers.forEach(c=>a.push(['113-'+c.id,c.name,'113']));S.suppliers.forEach(c=>a.push([c.id,c.name,'21']));S.employees.forEach(c=>a.push([c.id,c.name,'22']));
 return a.map(x=>({code:x[0],name:x[1],parent:x[2]}))}
const accName=code=>{const a=accountsList().find(x=>x.code===code);return a?a.name:code};
const isUnder=(code,root)=>code===root||code.startsWith(root)&&(root.length<code.length);
function lineSar(l){return (l.dr-l.cr)*l.r}
function balance(code,{from,to}={}){let b=0;S.entries.forEach(e=>{if(from&&e.date<from||to&&e.date>to)return;e.lines.forEach(l=>{if(isUnder(l.a,code))b+=lineSar(l)})});return b}
function balanceByCur(code){const m={};S.entries.forEach(e=>e.lines.forEach(l=>{if(isUnder(l.a,code))m[l.c]=(m[l.c]||0)+(l.dr-l.cr)}));return m}
function statement(code,{from,to}={}){let run=0;const rows=[];S.entries.slice().sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:a.no-b.no).forEach(e=>e.lines.forEach(l=>{if(!isUnder(l.a,code))return;const v=lineSar(l);run+=v;if(from&&e.date<from||to&&e.date>to)return;rows.push({date:e.date,no:e.no,desc:e.desc,ref:e.ref,c:l.c,amt:l.dr||l.cr,dr:l.dr*l.r,cr:l.cr*l.r,bal:run})}));return rows}
function addEntry(t,desc,lines,ref='',date=today()){const e={id:uid(),no:S.seq.entry++,date,t,desc,ref,lines};S.entries.push(e);save();return e}
function Ln(a,c,amt,side,r){return {a,c,r:r!=null?r:rate(c),dr:side==='d'?+amt:0,cr:side==='c'?+amt:0}}
function fxOp(kind,c1,c2,amt,fxr,com,date,silent){/* buy: company buys c1 paying c2 at fxr (c2 per 1 c1); sell: company sells c1 receiving c2 */
 const box='1111';const rec={id:uid(),kind,c1,c2,amt,fxr,com,date:date||today()};S.fx.push(rec);
 const v1=amt*rate(c1),v2=amt*fxr*rate(c2);const lines=[];
 if(kind==='buy'){lines.push(Ln(box,c1,amt,'d'),Ln(box,c2,amt*fxr,'c'))}else{lines.push(Ln(box,c2,amt*fxr,'d'),Ln(box,c1,amt,'c'))}
 const diff=kind==='buy'?(v1-v2):(v2-v1);if(Math.abs(diff)>.001)lines.push(Ln(diff>0?'4502':'4502','SAR',Math.abs(diff),diff>0?'c':'d'));
 if(com){lines.push(Ln(box,'SAR',com,'d'),Ln('4501','SAR',com,'c'))}
 S.entries.push({id:uid(),no:S.seq.entry++,date:rec.date,t:'fx',desc:(kind==='buy'?'شراء ':'بيع ')+cur(c1).name+' مقابل '+cur(c2).name,ref:'FX',lines});if(!silent)save();return rec}
const TYPES={opening:'افتتاحي',sale:'مبيعات',purchase:'مشتريات',receipt:'سند قبض',payment:'سند صرف',expense:'مصروف',revenue:'إيراد',transfer:'تحويل',fx:'صرافة',journal:'قيد يدوي',deposit:'إيداع',withdraw:'سحب'};
