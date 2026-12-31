'use strict';
window.APP_V='10';
// ====== الإعدادات ======
// ملف البيانات: لازم يتشارك "أي شخص معه الرابط: مشاهد".
// أسماء الأوراق وعناوين الأعمدة (بالإنجليزي) زي ما هي في ورقة readme.
const SHEET_ID='1s15n6kfI6cA1yy0SOVtpFV6g0wMwPFfS84zK2mdSbxs';
const APP_LINK='https://is.gd/MitAfif';
const WA_SVG='<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413"/></svg>';
const FB_SVG='<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.7-1.6h1.5V4.1c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.6H7.7v3.2h2.8V22h3z"/></svg>';
let CITY='دليل قريتنا';
const SECTIONS={
  shops:{label:'المحلات',sub:'محلات القرية وأرقامها',icon:'🏪',tint:'#F7E9D5',tabs:['shops','المحلات','Shops']},
  trades:{label:'أصحاب المهن',sub:'أسطوات وورش',icon:'🛠️',tint:'#E4EEDD',tabs:['اصحاب المهن','أصحاب المهن','Trades']},
  rides:{label:'المواصلات',sub:'السائقين والخطوط',icon:'🚌',tint:'#DCECE6',tabs:['lines','المواصلات','Rides','Transport']},
  tukTuks:{label:'التوك توك',sub:'السائقين والأجرة',icon:'🛺',tint:'#F6EED4',tabs:['tuktuk','التوك توك','TukTuks','Tuk Tuks']},
  services:{label:'خدمات قريتنا',sub:'الجهات وأرقامها',icon:'🛎️',tint:'#DEEAF1',tabs:['services','خدمات المدينة','Services']},
  contacts:{label:'أرقام مهمة',sub:'أشخاص للتواصل',icon:'📇',tint:'#F3E4E3',tabs:['contacts','أرقام مهمة','Contacts']},
  places:{label:'عن قريتنا',sub:'نبذة وأماكن معروفة',icon:'📍',tint:'#E7E7F2',tabs:['places','عن المدينة','Places']},
};
let VIDEOS=[];
const ABOUT_TABS=['about','About'];
// ====== مواقيت الصلاة (ميت عفيف - الباجور، المنوفية) ======
// الحساب محلي بالكامل (بدون إنترنت) بالطريقة المصرية: الفجر 19.5°، العشاء 17.5°
const PRAYER_LAT=30.3888723, PRAYER_LON=31.093954;
const PRAYER_ROWS=[{k:'fajr',label:'الفجر'},{k:'sunrise',label:'الشروق'},{k:'dhuhr',label:'الظهر'},{k:'asr',label:'العصر'},{k:'maghrib',label:'المغرب'},{k:'isha',label:'العشاء'}];
const PRAYERS5=PRAYER_ROWS.filter(p=>p.k!=='sunrise');
const ABOUT_VILLAGE=[
'هذه القرية العزيزة والغالية علينا جميعا هي مسقط رؤوسنا وهي جزء من الوطن الاكبر مصر.',
'والتي يطلق عليها قرية السنية وذلك لاعتدال اهلها ووسطيتهم واندماجهم جميعا بكل طوائفهم مسلمين ومسيحيين، بها المسجد وبها الكنيسة.',
'وبها كان ابائنا واجدادنا وبها خيرة شبابنا.',
'وخرج منها العلماء والمثقفين ومازالت وستظل منارة للعلم.'];
const _dtr=d=>d*Math.PI/180, _rtd=r=>r*180/Math.PI, _fixH=h=>((h%24)+24)%24;
const _julian=(y,m,d)=>{if(m<=2){y--;m+=12}const A=Math.floor(y/100),B=2-A+Math.floor(A/4);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5};
const _sunPos=jd=>{const D=jd-2451545.0,g=_dtr(357.529+0.98560028*D),q=280.459+0.98564736*D,L=_dtr(q+1.915*Math.sin(g)+0.020*Math.sin(2*g)),e=_dtr(23.439-0.00000036*D);
  let RA=_rtd(Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L)))/15;RA=_fixH(RA);
  return{decl:_rtd(Math.asin(Math.sin(e)*Math.sin(L))),eqt:q/15-RA}};
function _midDay(jd,t){return _fixH(12-_sunPos(jd+t).eqt)}
function _timeAngle(jd,lat,alt,t,dir){const s=_sunPos(jd+t);
  const c=(-Math.sin(_dtr(alt))-Math.sin(_dtr(s.decl))*Math.sin(_dtr(lat)))/(Math.cos(_dtr(s.decl))*Math.cos(_dtr(lat)));
  const T=_rtd(Math.acos(Math.min(1,Math.max(-1,c))))/15;
  return _midDay(jd,t)+(dir==='ccw'?-T:T)}
function _asr(jd,lat,t){const s=_sunPos(jd+t);const alt=-_rtd(Math.atan(1/(1+Math.tan(_dtr(Math.abs(lat-s.decl))))));return _timeAngle(jd,lat,alt,t,'cw')}
function prayerTimes(date){
  const tz=-new Date(date.getFullYear(),date.getMonth(),date.getDate(),12).getTimezoneOffset()/60;
  const jd=_julian(date.getFullYear(),date.getMonth()+1,date.getDate())-PRAYER_LON/(15*24);
  let t={fajr:5/24,sunrise:6/24,dhuhr:12/24,asr:13/24,maghrib:18/24,isha:19/24};
  for(let i=0;i<3;i++)t={
    fajr:_timeAngle(jd,PRAYER_LAT,19.5,t.fajr,'ccw')/24,
    sunrise:_timeAngle(jd,PRAYER_LAT,0.833,t.sunrise,'ccw')/24,
    dhuhr:_midDay(jd,t.dhuhr)/24,
    asr:_asr(jd,PRAYER_LAT,t.asr)/24,
    maghrib:_timeAngle(jd,PRAYER_LAT,0.833,t.maghrib,'cw')/24,
    isha:_timeAngle(jd,PRAYER_LAT,17.5,t.isha,'cw')/24};
  const o={};for(const k in t)o[k]=_fixH(t[k]*24+tz-PRAYER_LON/15);
  return o}
const clockStr=()=>{const d=new Date();const ap=d.getHours()<12?'ص':'م';return (d.getHours()%12||12)+':'+String(d.getMinutes()).padStart(2,'0')+' '+ap};
const fmtT=h=>{let H=Math.floor(h),M=Math.round((h-H)*60);if(M===60){M=0;H=(H+1)%24}const ap=H<12?'ص':'م';return (H%12||12)+':'+String(M).padStart(2,'0')+' '+ap};
function nextPrayer(){const now=new Date();const t=prayerTimes(now);const cur=now.getHours()+now.getMinutes()/60+now.getSeconds()/3600;
  for(const p of PRAYERS5){if(t[p.k]>cur)return{k:p.k,label:p.label,h:t[p.k],tomorrow:false}}
  const tm=new Date(now);tm.setDate(tm.getDate()+1);const t2=prayerTimes(tm);return{k:'fajr',label:'الفجر',h:t2.fajr,tomorrow:true}}
function cdString(n){const now=new Date();const base=new Date(now);base.setHours(0,0,0,0);
  const target=new Date(base.getTime()+n.h*3600000+(n.tomorrow?86400000:0));
  let s=Math.max(0,Math.floor((target-now)/1000));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),ss=s%60;
  return 'متبقي '+String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+':'+String(ss).padStart(2,'0')}
function prayerCard(){const n=nextPrayer();return `<div class="prc" id="prc" role="button" tabindex="0" aria-label="مواقيت الصلاة"><div class="prtop"><small>🕌 مواقيت الصلاة</small><button class="rnote" id="rnote" type="button" aria-label="جوّاها إذاعة قرآن — شغّلها">📻 جوّاها إذاعة قرآن</button></div><div class="nx"><b id="prc-name">الصلاة الجاية: ${n.label}</b><span class="tm" id="prc-time">${fmtT(n.h)}</span></div><div class="cd"><span class="clk" id="prc-clk">${clockStr()}</span><span class="dot">•</span><span class="cdv" id="prc-cd"></span></div></div>`}
function aboutBlock(){return `<div class="aboutv"><h2>نبذة عن القرية</h2>${ABOUT_VILLAGE.map(p=>`<p>${p}</p>`).join('')}</div>`}
const YOUTH_TEXT=[
'#قريتنا_ميت_عفيف كلمة شكر وعرفان لهذا الجيل الرائع جيل رابطة شباب ميت عفيف – نواة العمل الجماعي والخدمي بالقرية حيث تبلورت اهدافهم الي الحفاظ على روابط أهل البلد ووحدتهم ككيان واحد ..',
'أسرة واحدة وخدمة البلدة بما يحقق لها الرقي والنهضة ومستقبل أفضل',
'تحيه شكر وتقدير للجميع'];
function youthBlock(){return `<div class="aboutv youth"><h2>رابطة شباب ميت عفيف</h2><img class="yimg" src="assets/youth.jpg" alt="رابطة شباب ميت عفيف">${YOUTH_TEXT.map(p=>`<p>${p}</p>`).join('')}</div>`}

function renderPrayers(){
  const t=prayerTimes(new Date());
  let hijri='';try{hijri=new Intl.DateTimeFormat('ar-EG-u-ca-islamic-umalqura',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date())}catch(e){}
  let h=`<header><button class="ib" id="back" aria-label="رجوع">→</button><h1>مواقيت الصلاة</h1></header><main>`;
  h+=`<div class="prhead"><div class="hj">🌙 ${hijri}</div><div class="loc">📍 ميت عفيف - مركز الباجور، المنوفية</div></div>`;
  h+='<div class="prcard">'+PRAYER_ROWS.map(p=>`<div class="prw" data-k="${p.k}"><span>${p.label}</span><b>${fmtT(t[p.k])}</b></div>`).join('')+'</div>';
  h+='<div class="prcd" id="pr-cd"></div>';
  if(entries.some(e=>e&&e.stream))h+=`<div class="rdcard" id="rdcard" role="button" tabindex="0" aria-label="إذاعة القرآن الكريم"><button class="rdplay" id="rdplay" type="button" aria-label="شغّل إذاعة القرآن الكريم">▶</button><span class="rct"><b>إذاعة القرآن الكريم من القاهرة</b><small>دوس ▶ واسمع البث المباشر</small></span><span class="rch">‹</span></div>`;
  h+='</main>'+nav();
  $.innerHTML=h;
  document.getElementById('back').onclick=()=>history.back();
  wireTheme();wireSnd();
  const rc=document.getElementById('rdcard');
  if(rc)rc.onclick=()=>{const i=entries.findIndex(e=>e&&e.stream);if(i>=0){st.prayers=false;openDetail(i)}};
  const rp=document.getElementById('rdplay');
  if(rp)rp.onclick=ev=>{ev.stopPropagation();radioToggle()};
  try{radioUI()}catch(e){}
  $.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>go(b.dataset.n||null));
  tick();try{miniRadio()}catch(e){}}
function tick(){const n=nextPrayer();const cd=cdString(n);
  const e1=document.getElementById('prc-cd');if(e1)e1.textContent=cd;
  const e0=document.getElementById('prc-clk');if(e0)e0.textContent=clockStr();
  const e2=document.getElementById('prc-name');if(e2)e2.textContent='الصلاة الجاية: '+n.label+(n.tomorrow?' (بكرة)':'');
  const e3=document.getElementById('prc-time');if(e3)e3.textContent=fmtT(n.h);
  const e4=document.getElementById('pr-cd');if(e4)e4.textContent='الصلاة الجاية: '+n.label+' '+fmtT(n.h)+' • '+cd;
  document.querySelectorAll('.prw').forEach(r=>r.classList.toggle('on',r.dataset.k===n.k))}
setInterval(tick,1000);

const RADIO={
  section:'services',title:'إذاعة القرآن الكريم من القاهرة',
  description:'بث مباشر للإذاعة من القاهرة',
  type:'إذاعة',category:'إذاعة',sectionLabel:'الإذاعة',icon:'📻',_f:true,_o:0,
  stream:'https://service.webvideocore.net/CL1olYogIrDWvwqiIKK7eCxOS4PStqG9DuEjAr2ZjZQtvS3d4y9r0cvRhvS17SGN/a_7a4vuubc6mo8.m3u8',
  page:'https://misrquran.gov.eg/home'};
const BUNDLED=[
  {section:'services',title:'الإسعاف',description:'بلاغات الطوارئ الطبية.',phone:'123'},
  {section:'services',title:'شرطة النجدة',description:'بلاغات الطوارئ للشرطة.',phone:'122'},
  {section:'services',title:'المطافئ',description:'بلاغات الحرائق.',phone:'180'}
];
const ALIASES={
  title:['title','name','line_name','driver_name','الاسم','العنوان','اسم المحل','المحل','الجهة','الاسطي','الأسطى','الاسطى'],
  description:['description','details','الوصف','التفاصيل','نبذة','ملاحظات'],
  location:['location','address','area','الموقع','العنوان التفصيلي','المكان','المنطقة','الورشة','الورشه'],
  from:['from','من'],
  to:['to','إلى','الي','الى'],
  time_from:['time_from','من الساعة'],
  time_to:['time_to','حتى','الى الساعة','إلى الساعة'],
  route:['route','line','الخط','خط السير','المسار'],
  driver:['driver','driver_name','السائق','اسم السائق'],
  fare:['fare','price','الأجرة','الاجرة','السعر'],
  phone:['phone','mobile','tel','الهاتف','التليفون','الموبايل','رقم الهاتف','رقم التليفون','رقم','رقم الموبايل','phone 1','phone1','رقم 1','رقم1'],
  phone2:['phone2','phone 2','phone_2','رقم 2','رقم2','الهاتف 2','موبايل 2','موبايل2','رقم الموبايل 2','رقم الموبايل2','تليفون 2','رقم التليفون 2'],
  whatsapp:['whatsapp','whatsapp 1','whats app','واتساب','الواتساب','واتس','واتساب 1'],
  active:['active','enabled','نشط','فعال','مفعل'],
  tag:['category','type','role','التصنيف','النوع','الدور','الوظيفة','المهنه','المهنة'],
  hours:['hours','المواعيد','ساعات العمل'],
  featured:['featured','مميز'],
  order:['order','الترتيب'],
  about:['about','description_long','long_description','about_long','نبذة عن المكان','عن المكان','وصف طويل','الوصف الطويل'],
  lat:['lat','latitude','خط العرض'],
  lng:['lng','lon','longitude','خط الطول'],
  mapurl:['map_url','map','maps','location_url','خريطة','الخريطة','لوكيشن','رابط الخريطة'],
  image:['image','image_url','photo','img','صورة','الصورة','صوره','لوجو','logo'],
  section:['section','القسم']
};
// ====== أدوات ======
const norm=s=>String(s||'').toLowerCase().trim().replace(/[أإآٱ]/g,'ا').replace(/[ىی]/g,'ي').replace(/ة/g,'ه').replace(/[ـ\u064B-\u065F]/g,'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const slug=s=>norm(s).replace(/[^\u0621-\u064Aa-z0-9\s-]/g,'').trim().replace(/[\s-]+/g,'-');
const catNorm=c=>norm(c).replace(/^ال/,'');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// يحوّل أي لينك مشاركة من جوجل درايف لصيغة الصورة الشغالة
// ====== صور محفوظة جوه التطبيق: images-map.json بيربط لينك الشيت بالصورة المنزّلة ======
let IMG={};
async function loadImages(){try{const r=await fetch('images-map.json',{cache:'no-cache'});if(r.ok){const m=await r.json();if(m&&typeof m==='object')IMG=m}}catch(_){}}
const fixPhoto=u=>{u=String(u||'').trim();if(IMG[u])return IMG[u];if(!/drive\.google\.com|drive\.usercontent\.google\.com/.test(u))return u;const m=u.match(/[-\w]{25,}/);return m?'https://drive.google.com/thumbnail?id='+m[0]+'&sz=w1000':u};
function parseCsv(t){const rows=[];let row=[],c='',q=false;
  for(let i=0;i<t.length;i++){const ch=t[i];
    if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}
    else if(ch==='"')q=true;
    else if(ch===','){row.push(c);c=''}
    else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;row.push(c);c='';rows.push(row);row=[]}
    else c+=ch}
  if(c||row.length){row.push(c);rows.push(row)}
  return rows}
function sectionFromText(v){const n=norm(v);
  for(const [k,s] of Object.entries(SECTIONS)){if(norm(s.label)===n||k.toLowerCase()===n)return k}
  for(const [k,s] of Object.entries(SECTIONS)){if(s.tabs.some(x=>norm(x)===n))return k}
  return null}
function entriesFromCsv(csv,def){
  const rows=parseCsv(csv);if(rows.length<2)return[];
  const header=rows[0].map(norm);
  const cols={};
  for(const k in ALIASES){cols[k]=null;for(const a of ALIASES[k]){const i=header.indexOf(norm(a));if(i>=0){cols[k]=i;break}}}
  const cell=(r,k)=>{const i=cols[k];if(i==null||i>=r.length)return undefined;const v=r[i].trim();return v||undefined};
  const out=[];
  rows.slice(1).forEach((r,idx)=>{
    const title=cell(r,'title');if(!title)return;
    if(title.includes('(مثال)'))return; // سطر المثال الأصفر
    const act=cell(r,'active');
    if(act&&['false','no','لا','0','غير نشط','مخفي'].includes(act.toLowerCase()))return;
    const st=cell(r,'section');
    const section=(st&&sectionFromText(st))||def;if(!section)return;
    const from=cell(r,'from'),to=cell(r,'to'),tf=cell(r,'time_from'),tt=cell(r,'time_to');
    let route=cell(r,'route');
    if(!route&&(from||to))route=(from&&to)?('من '+from+' إلى '+to):(from||to);
    let description=cell(r,'description')||cell(r,'tag')||'';
    const hours=cell(r,'hours');
    if(tf||tt){const times=(tf&&tt)?('من '+tf+' إلى '+tt):(tf||tt);description=description?(description+' • المواعيد: '+times):('المواعيد: '+times)}
    const featured=String(cell(r,'featured')||'').toLowerCase()==='yes';
    const orderRaw=parseFloat(cell(r,'order'));
    const driver=cell(r,'driver');
    out.push({section,title,description,category:cell(r,'tag'),location:cell(r,'location'),hours,route,driver:driver===title?undefined:driver,fare:cell(r,'fare'),phone:cell(r,'phone'),phone2:cell(r,'phone2'),whatsapp:cell(r,'whatsapp'),image:cell(r,'image'),mapUrl:cell(r,'mapurl')||((/^-?\d+(\.\d+)?$/.test(cell(r,'lat')||'')&&/^-?\d+(\.\d+)?$/.test(cell(r,'lng')||''))?'https://www.google.com/maps?q='+cell(r,'lat')+','+cell(r,'lng'):undefined),about:cell(r,'about'),_f:featured,_o:isNaN(orderRaw)?null:orderRaw,_i:idx});
  });
  out.sort((a,b)=>{
    if(a._f!==b._f)return a._f?-1:1;
    if(a._o!=null&&b._o!=null&&a._o!==b._o)return a._o-b._o;
    if(a._o!=null&&b._o==null)return -1;
    if(a._o==null&&b._o!=null)return 1;
    return a._i-b._i;
  });
  out.forEach(e=>{delete e._f;delete e._o;delete e._i});
  // تجميع سواقين نفس الخط (كل صف = سواق، واسم الخط يتكرر)
  const grouped=[],byLine={};
  out.forEach(e=>{
    if(e.section!=='rides'){grouped.push(e);return}
    const k=norm(e.title),d=(e.driver||e.phone||e.phone2||e.whatsapp)?{name:e.driver,phone:e.phone,phone2:e.phone2,whatsapp:e.whatsapp}:null;
    const g=byLine[k];
    if(!g){const n=Object.assign({},e,{drivers:d?[d]:[]});byLine[k]=n;grouped.push(n);return}
    ['description','route','fare','location','image','mapUrl','about'].forEach(f=>{if(!g[f]&&e[f])g[f]=e[f]});
    if(d)g.drivers.push(d)});
  grouped.forEach(e=>{if(e.drivers&&e.drivers.length===1&&!e.drivers[0].phone2&&!e.drivers[0].whatsapp){e.driver=e.drivers[0].name;e.phone=e.drivers[0].phone;delete e.drivers}else if(e.drivers){delete e.driver;delete e.phone;if(!e.drivers.length)delete e.drivers}});
  return grouped}
function aboutFromCsv(csv){
  const rows=parseCsv(csv);let city,intro;const covers=[];
  for(const r of rows){if(r.length<2)continue;
    const k=norm(r[0]),v=String(r[1]||'').trim();if(!v)continue;
    if(k===norm('city_name'))city=v;
    if(k===norm('intro'))intro=v;
    // صور تبويب about: كل سطر مفتاحه cover_image (أو image/photo) بيتعرض في «عن قريتنا»
    if(['cover_image','cover','image','photo','صور','صورة'].includes(k)){
      const src=v.split(/[\n|,]+/)[0].trim();if(src&&(isImgUrl(src)||IMG[src])){const u=fixPhoto(src);if(u&&!covers.includes(u))covers.push(u)}}}
  return{city,intro,covers}}
let FAILS=0;
async function fetchTab(tab){
  const url='https://docs.google.com/spreadsheets/d/'+SHEET_ID+'/gviz/tq?tqx=out:csv&headers=1&sheet='+encodeURIComponent(tab);
  try{
    const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),15000);
    const res=await fetch(url,{signal:ctl.signal,cache:'no-store'});clearTimeout(t);
    if(!res.ok){FAILS++;return null}
    const body=await res.text();
    if(body.trimStart().startsWith('<')){FAILS++;return null}
    return body}catch(e){FAILS++;return null}}
async function loadFromSheet(onPart){
  // التبويبات كلها بتتنزل مع بعض بدل ما تتنطر واحدة ورا التانية، وكل قسم بيتعرض أول ما يوصل
  const jobs=Object.keys(SECTIONS).map(async k=>{
    const s=SECTIONS[k];
    for(const name of s.tabs){
      const csv=await fetchTab(name);if(csv==null)continue;
      const list=entriesFromCsv(csv,k);
      if(onPart)try{onPart(k,list)}catch(e){}
      return list}
    return []});
  const aboutJob=(async()=>{for(const name of ABOUT_TABS){const csv=await fetchTab(name);if(csv==null)continue;return aboutFromCsv(csv)}return null})();
  const loaded=(await Promise.all(jobs)).flat();
  if(!loaded.length){await aboutJob;return null}
  const a=await aboutJob;
  if(a){
    if(a.city){CITY=a.city;document.title=a.city}
    if(a.intro||(a.covers&&a.covers.length)){const i=loaded.findIndex(e=>e.section==='places');loaded.splice(i<0?loaded.length:i,0,{section:'places',title:'نبذة عن قريتنا',description:a.intro||'',_covers:a.covers||[]})}
  }
  return loaded}
function matches(e,text){
  const f=[e.title,e.description,e.location,e.hours,e.route,e.driver,e.fare,e.phone,e.phone2,e.whatsapp,...(e.drivers||[]).map(d=>(d.name||'')+' '+(d.phone||'')),SECTIONS[e.section].label].filter(Boolean).join(' ');
  const hay=norm(f);return norm(text).split(/\s+/).every(w=>hay.includes(w))}
// ====== الحالة ======
let entries=BUNDLED;
try{const c=JSON.parse(localStorage.getItem('cg-data')||'null');if(Array.isArray(c)&&c.length)entries=c}catch(e){}
try{const c=localStorage.getItem('cg-city');if(c){CITY=c;document.title=c}}catch(e){}
try{const v=JSON.parse(localStorage.getItem('cg-vid')||'null');if(Array.isArray(v))VIDEOS=v}catch(e){}
let st={shopTab:'all',hub:null,nd:null,section:null,query:'',loading:false,detail:null,installHelp:false,prayers:false,dlmiss:false,fav:false};
const $=document.getElementById('app');
function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}
async function shareApp(){const d={title:CITY,text:'دليل '+CITY+' - خدمات القرية في تطبيق واحد',url:APP_LINK};if(navigator.share){try{await navigator.share(d)}catch(_){}}else{try{await navigator.clipboard.writeText(APP_LINK);toast('اتنسخ لينك التطبيق')}catch(_){toast(APP_LINK)}}}
let extras=null;
async function loadExtras(){if(extras)return;try{const j=await (await fetch('data/places-extra.json',{cache:'no-cache'})).json();extras=Array.isArray(j)?j:(j.places||[])}catch(_){extras=[]}}
function withExtras(list){
  const have=new Set(list.filter(e=>e.section==='places').map(e=>slug(e.title)));
  const add=(extras||[]).filter(x=>x&&x.title&&!have.has(slug(x.title))).map(x=>({section:'places',title:x.title,description:x.description||'',mapUrl:x.map||'',about:x.about||'',image:x.image||''}));
  let out=add.length?list.concat(add):list;
  // الإذاعة سطر جاهز في التطبيق، وبيتشال تلقائي لو اتضاف في الشيت بنفس الاسم
  if(!out.some(e=>e&&e.stream)&&!out.some(e=>slug(e.title||'')===slug(RADIO.title)))out=[RADIO].concat(out);
  return out}
async function reload(){
  st.loading=true;render();
  const extrasP=(async()=>{await loadImages();await loadExtras()})();
  const hubP=loadHub();const galP=loadGallery();const vidP=loadVideosJob();
  const parts={};
  const paint=()=>{
    if(!st.section&&!st.query&&st.detail==null&&!st.prayers&&!st.nd){
      const merged=Object.keys(SECTIONS).map(k=>parts[k]||[]).flat();
      if(merged.length){entries=merged;render()}
    }
  };
  const d=await loadFromSheet((k,list)=>{parts[k]=list;paint()});
  await extrasP;await hubP;await galP;await vidP;
  updateBadge();
  if(d){entries=withExtras(d);lastDataAt=Date.now();try{localStorage.setItem('cg-data',JSON.stringify(d));localStorage.setItem('cg-city',CITY)}catch(e){}}
  else{entries=withExtras(entries);toast('تعذّر تحديث البيانات، بنعرض آخر نسخة محفوظة')}
  loadRatings().then(()=>{if(st.detail!=null)render()}).catch(()=>{});
  st.loading=false;render();if(!openDeepLink())deepLinkMissing()}
function go(section,push=true){
  sfx('open');
  st.hub=section==='hub'?(st.hub||'news'):null;if(section==='hub')section=null;st.nd=null;
  st.section=section;st.shopTab='all';st.query='';st.detail=null;st.prayers=false;st.dlmiss=false;st.fav=false;
  if(push)history.pushState({s:section,d:null,h:st.hub},'');
  render();window.scrollTo(0,0)}
function openDetail(i){sfx('open');st.detail=i;history.pushState({s:st.section,d:i},'');render();window.scrollTo(0,0)}
window.addEventListener('popstate',e=>{
  const v=document.querySelector('.pview');
  if(v){if(v._close)v._close(true);return} // رجوع الموبايل بيقفل الصورة بس، والصفحة اللي تحتها زي ما هي
  const s=e.state||{s:null,d:null};st.section=s.s;st.detail=s.d;st.prayers=!!s.p;st.nd=s.n||null;st.hub=s.h||null;st.fav=!!s.f;st.query='';sfx('back');render()});
history.replaceState({s:null,d:null},'');
// ====== تثبيت التطبيق ======
let deferredPrompt=null;

window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;render()});
window.addEventListener('appinstalled',()=>{deferredPrompt=null;render()});
function isStandalone(){return(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true}
// ====== المفضلة: نجمة على الكارت، بتتحفظ على الموبايل (من غير حساب ولا نت) ======
const FAV_SECTIONS=['shops','trades','tukTuks'];
const FAV_STAR='M12 2.8l2.85 5.8 6.4.93-4.63 4.51 1.1 6.37L12 17.4l-5.72 3.01 1.1-6.37L2.75 9.53l6.4-.93z';
let FAV={};
try{const c=JSON.parse(localStorage.getItem('cg-fav')||'null');if(c&&typeof c==='object')FAV=c}catch(e){}
const favKey=e=>e.section+':'+slug(e.title);
const favHas=e=>!!FAV[favKey(e)];
function favSave(){try{localStorage.setItem('cg-fav',JSON.stringify(FAV))}catch(e){}}
function favSvg(on){
  const p=on?100:0;
  return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${FAV_STAR}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="${FAV_STAR}" fill="currentColor" stroke="none" style="clip-path:inset(0 ${100-p}% 0 0)"/></svg>`}
function favToggle(i){
  const e=entries[i];if(!e)return;
  const k=favKey(e);
  if(FAV[k]){delete FAV[k];toast('اتشالت من المفضلة')}else{FAV[k]=1;toast('اتحفظت في المفضلة')}
  favSave();sfx('tab');render()}
function favStar(e){
  if(FAV_SECTIONS.indexOf(e.section)<0)return '';
  const i=entries.indexOf(e),on=favHas(e);
  return `<button class="favb${on?' on':''}" data-fav="${i}" aria-pressed="${on?'true':'false'}" aria-label="${on?'شيل من المفضلة':'ضيف للمفضلة'}">${favSvg(on)}</button>`}
function favBtn(n){
  return `<button class="ib favh" id="favb" aria-label="المفضلة">${favSvg(n>0)}${n?`<i>${n}</i>`:''}</button>`}

// ====== المواعيد: «فاتح دلوقتي» من عمود hours في الشيت ======
// 12م = 12 بالليل (آخر اليوم)، 12ص = 12 بالليل (أول اليوم)، وأي محل يقفل بعد نص الليل مواعيده بتلف لليوم اللي بعده.
const OH_DAY={'السبت':6,'الاحد':0,'الاثنين':1,'الاتنين':1,'الثلاثاء':2,'التلاتاء':2,'التلات':2,'الثلاث':2,'الاربعاء':3,'الاربع':3,'الخميس':4,'الجمعه':5};
const OH_CLOSED=/(مقفول|مغلق|اجازه|عطله|راحه|closed)/;
const OH_ALWAYS=/(24\s*ساع|علي مدار اليوم|طول اليوم|مفتوح دايما|دايما مفتوح|24\s*\/\s*7)/;
const OH_TIME=/(\d{1,2})(?::(\d{1,2}))?\s*(صباحا|صباح|الصبح|صبح|am|مساء|مسا|بالليل|الليل|ظهرا|الضهر|ظهر|pm|ص|م|ض|ظ)?(?![ا-ي])/g;
const OH_JOIN=/^\s*(?:-|~|الي|ال|ل|حتي|to|till|&)\s*$/;
function ohMin(h,m,mark,is24){
  h=+h;m=m?+m:0;
  if(m>59||h>24)return null;
  if(!mark&&is24)return h*60+m;
  if(mark){
    if(/^(ظهرا|الضهر|ظهر|ض|ظ)$/.test(mark))return h>12?null:(h===12?12:h+12)*60+m;
    if(/^(م|مساء|مسا|بالليل|الليل|pm)$/.test(mark))return h>12?null:(h===12?24:h+12)*60+m;
    return h>12?null:(h===12?0:h)*60+m; // ص
  }
  if(h>=13)return h*60+m;  // ساعة 24
  return null;              // رقم من 1 لـ 12 من غير ص/م: مش بنخمّن
}
function ohParse(raw){
  const s=norm(raw).replace(/[\u060c،]/g,',').replace(/[–—−…]/g,'-').replace(/\.{2,}/g,'-').replace(/\s+/g,' ').trim();
  if(!s)return null;
  if(OH_ALWAYS.test(s))return{always:true,offDays:[]};
  const parts=s.split(/[,;\/]|\s+و\s+/).map(x=>x.trim()).filter(Boolean);
  const ranges=[],offDays=[];let ok=false;
  for(const p of parts){
    const day=Object.keys(OH_DAY).find(d=>new RegExp('(^|\\s)'+d+'($|\\s)').test(p));
    const closed=OH_CLOSED.test(p);
    const toks=[...p.matchAll(OH_TIME)];
    if(day&&closed&&!toks.length){offDays.push(OH_DAY[day]);ok=true;continue}
    if(closed&&!toks.length){if(parts.length===1)return{closedAlways:true,offDays:[]};ok=true;continue}
    let found=0;
    const is24=toks.some(t=>!t[3]&&+t[1]>12); // رقم أكبر من 12 من غير ص/م: الجزء كله بنظام 24 ساعة
    for(let i=0;i<toks.length-1;i++){
      const a=toks[i],b=toks[i+1];
      if(!OH_JOIN.test(p.slice(a.index+a[0].length,b.index)))continue;
      const s1=ohMin(a[1],a[2],a[3],is24),e1=ohMin(b[1],b[2],b[3],is24);
      if(s1==null||e1==null)return null;
      ranges.push([s1,e1<=s1?e1+1440:e1]);found++;i++;
    }
    if(!found)return null; // جزء مش مفهوم: منعرضش شيب ولا نخمّن
    ok=true;
  }
  if(!ok||(!ranges.length&&!offDays.length))return null;
  return{always:false,offDays,ranges};
}
// الساعة في القاهرة مرة واحدة كل ربع دقيقة بدل ما تتحسب لكل محل في كل رسم
let OH_FMT=null;
try{OH_FMT=new Intl.DateTimeFormat('en-US',{timeZone:'Africa/Cairo',hour:'2-digit',minute:'2-digit',hour12:false,weekday:'short'})}catch(e){}
let _ohB=null,_ohV=null;
function ohNow(){
  const t=Date.now(),b=Math.floor(t/15000);
  if(_ohV&&_ohB===b)return _ohV;
  try{
    const f=OH_FMT.formatToParts(new Date(t));
    const g=k=>(f.find(x=>x.type===k)||{}).value;
    let h=+g('hour');if(h===24)h=0;
    const day={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[g('weekday')];
    _ohV={min:h*60+(+g('minute')||0),day:day==null?new Date(t).getDay():day};_ohB=b;return _ohV;
  }catch(e){const d=new Date(t);_ohV={min:d.getHours()*60+d.getMinutes(),day:d.getDay()};_ohB=b;return _ohV}
}
function arTime(min){
  min=((min%1440)+1440)%1440;
  const h=Math.floor(min/60),m=min%60,h12=h%12||12;
  const part=(h<5)?'بالليل':(h<12)?'الصبح':(h<15)?'الضهر':(h<18)?'العصر':(h<20)?'المغرب':'بالليل';
  return h12+(m?':'+String(m).padStart(2,'0'):'')+' '+part;
}
function ohState(e){
  const sp=ohParse(e&&e.hours);if(!sp)return null;
  const now=ohNow();
  if(sp.always)return{open:true,note:'24 ساعه'};
  if(sp.closedAlways)return{open:false,note:''};
  if(sp.offDays.indexOf(now.day)>=0)return{open:false,note:'إجازة النهاردة'};
  const cur=now.min,curT=cur+1440;
  for(const r of sp.ranges){if((cur>=r[0]&&cur<r[1])||(curT>=r[0]&&curT<r[1]))return{open:true,note:'لحد '+arTime(r[1])}}
  if(!sp.ranges.length)return null; // عارفين إنه مقفول النهاردة بس مش عارفين يفتح إمتى
  let best=null;
  for(const r of sp.ranges){const d=((r[0]-cur)%1440+1440)%1440;if(!best||d<best.d)best={d,s:r[0]}}
  return{open:false,note:best?('يفتح '+arTime(best.s)):''};
}
function ohText(s){return s.open?('فاتح دلوقتي'+(s.note?' · '+s.note:'')):('مقفول دلوقتي'+(s.note?' · '+s.note:''))}
function ohChip(e,i){
  const s=ohState(e);if(!s)return '';
  return `<span class="ohc ${s.open?'on':'off'}" data-oh="${i}" data-ohk="c">${s.open?'فاتح':'مقفول'}</span>`;
}
function ohPill(e,i){
  const s=ohState(e);if(!s)return '';
  return `<div class="ohp ${s.open?'on':'off'}" data-oh="${i}" data-ohk="p"><i></i><span>${esc(ohText(s))}</span></div>`;
}
// الشيب والحالة بيتحدّثوا لوحدهم كل دقيقة من غير ما الصفحة تترسم تاني
function ohRefreshAll(){
  $.querySelectorAll('[data-oh]').forEach(el=>{
    const e=entries[+el.dataset.oh];if(!e)return;
    const s=ohState(e),k=el.dataset.ohk||'c';
    if(!s){el.remove();return}
    el.className=(k==='c'?'ohc':'ohp')+' '+(s.open?'on':'off');
    if(k==='c')el.textContent=s.open?'فاتح':'مقفول';
    else el.innerHTML='<i></i><span>'+esc(ohText(s))+'</span>';
  })}
setInterval(()=>{if(!document.hidden)try{ohRefreshAll()}catch(e){}},60000);

// ====== فيديوهات القرية: تبويب «فيديوهات» في الشيت (العنوان، اللينك، الوصف) ======
// العنوان والوصف اختياريين: لو الصف فيه لينك بس بيتعرض برضه.
// الصورة بتيجي من يوتيوب، ولو مش راضية تتحمل الكارت بيرجع لوحده لشكل بدون صورة.
const VID_TAB='فيديوهات';
const VID_T_COLS=['العنوان','عنوان الفيديو','عنوان','title','name','الاسم','اسم الفيديو'];
const VID_L_COLS=['اللينك','الرابط','لينك','link','url','link photos','رابط الفيديو','رابط'];
const VID_D_COLS=['الوصف','وصف','تفاصيل','description','desc'];
const VID_I_COLS=['الصورة','صورة','صورة الفيديو','image','image_url','img','photo','thumbnail','thumb'];
const PLAY_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
function vidSource(u){
  u=String(u||'');
  if(/youtu\.?be|youtube\.com/i.test(u))return 'يوتيوب';
  if(/facebook\.com|fb\.watch|fb\.me/i.test(u))return 'فيسبوك';
  return ''}
function ytId(u){
  const m=String(u||'').match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/);
  return m?m[1]:''}
function vidThumb(u){
  const id=ytId(u);
  return id?('https://img.youtube.com/vi/'+id+'/hqdefault.jpg'):''}
function videosFromCsv(csv){
  if(!csv)return [];
  const rows=parseCsv(csv);
  if(!rows.length)return [];
  const head=rows[0].map(h=>norm(h));
  // لو الشيت رجّع تبويب تاني بالغلط (gviz بيرجّع أول تبويب للاسم المجهول) نرفض القراءة
  if(head.some(h=>h==='category'||h==='phone'||h==='whatsapp'||h==='key'||h==='hours'))return [];
  const find=function(list){for(const a of list){const i=head.indexOf(norm(a));if(i>=0)return i}return -1};
  const iL=find(VID_L_COLS);
  if(iL<0)return [];
  const iT=find(VID_T_COLS),iD=find(VID_D_COLS);
  let iI=find(VID_I_COLS);
  if(iI===iL)iI=-1;                       // نفس عمود اللينك؟ منقراهوش كصورة
  const out=[];
  for(let i=1;i<rows.length;i++){
    const r=rows[i]||[];
    const l=String(r[iL]||'').trim();
    if(!/^https?:\/\//i.test(l))continue;
    const t=String(iT>=0?(r[iT]||''):'').trim();
    const pic=String(iI>=0?(r[iI]||''):'').trim();
    const okPic=/^https?:\/\//i.test(pic)||/^(\.\/|\/)?(assets|img|icons)\//i.test(pic);   // لينك صورة، أو مسار جوّه التطبيق
    out.push({section:'videos',title:t,description:iD>=0?String(r[iD]||'').trim():'',link:l,src:vidSource(l),
      image:okPic?pic:'',thumb:vidThumb(l)})}
  return out}
async function loadVideosJob(){
  const csv=await fetchTab(VID_TAB);
  if(csv==null)return false;                 // الشبكة وقعت: نسيب اللي محفوظ على الجهاز
  VIDEOS=videosFromCsv(csv);
  try{localStorage.setItem('cg-vid',JSON.stringify(VIDEOS))}catch(e){}
  return true}
// عنوان الفيديو من يوتيوب: بس للصفوف اللي عمود «العنوان» فيها فاضي.
// الكارت بيتعرض فورًا بالعنوان الاحتياطي، والعنوان الحقيقي بيتكتب مكانه لما يوصل.
const VT_KEY='cg-vt';
let VT={};
try{const o=JSON.parse(localStorage.getItem(VT_KEY)||'null');if(o&&typeof o==='object'&&!Array.isArray(o))VT=o}catch(e){}
function vtSave(){try{localStorage.setItem(VT_KEY,JSON.stringify(VT))}catch(e){}}
function applyTitles(){
  document.querySelectorAll('.vcard[data-vl]').forEach(function(a){
    if(a.hasAttribute('data-vt'))return;      // عنوانه مكتوب في الشيت: مش بنلمسه
    const t=VT[a.getAttribute('data-vl')];
    if(!t)return;
    const b=a.querySelector('.vtx b');
    if(b&&b.textContent!==t)b.textContent=t})}
function hydrateTitles(){
  applyTitles();
  VIDEOS.forEach(function(v){
    if(v.title)return;                        // عنده عنوان في الشيت: مفيش أي طلب
    if(VT[v.link])return;                     // متجاب قبل كده على الجهاز ده
    const id=ytId(v.link);
    if(!id)return;                            // oembed بتاع يوتيوب بس
    let ctl=null,to=null;
    const opt={};
    if(window.AbortController){ctl=new AbortController();opt.signal=ctl.signal;to=setTimeout(function(){try{ctl.abort()}catch(e){}},5000)}
    fetch('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent('https://www.youtube.com/watch?v='+id),opt)
      .then(function(r){return r.ok?r.json():null})
      .then(function(j){if(to)clearTimeout(to);const t=j&&j.title?String(j.title).trim():'';if(!t)return;VT[v.link]=t;vtSave();applyTitles()})
      .catch(function(){if(to)clearTimeout(to)})})}
function videosBlock(){
  if(!VIDEOS.length)return '';
  return '<h2 class="vidh">🎬 فيديوهات القرية</h2><div class="vidlist">'+VIDEOS.map(videoCard).join('')+'</div>'}
function videoCard(e){
  const yt=e.src==='يوتيوب',fb=e.src==='فيسبوك';
  const pic=e.image?fixPhoto(e.image):'';        // صورة من عمود «الصورة» بتغلب صورة يوتيوب
  const thumb=pic||e.thumb||'';
  const badge=yt?'<span class="vsrc yt">▶ يوتيوب</span>':(fb?'<span class="vsrc fb">f فيسبوك</span>':'');
  const tag=yt?'<span class="vtag yt">▶ يوتيوب</span>':(fb?'<span class="vtag fb">f فيسبوك</span>':'');
  const img=thumb?'<div class="vthumb"><img src="'+esc(thumb)+'" alt="" loading="lazy" onerror="this.closest(\'.vcard\').classList.add(\'nothumb\')"><div class="vplay"><i>'+PLAY_SVG+'</i></div>'+badge+'</div>':'';
  const name=e.title||VT[e.link]||(e.src?('فيديو '+e.src):'فيديو');   // العنوان من الشيت، أو من يوتيوب، أو نوع الفيديو
  return '<a class="vcard'+(thumb?'':' nothumb')+'" data-vl="'+esc(e.link)+'"'+(e.title?' data-vt="1"':'')+' href="'+esc(e.link)+'" target="_blank" rel="noopener">'+img+
    '<div class="vbody"><span class="vcirc">'+PLAY_SVG+'</span><span class="vtx"><b>'+esc(name)+'</b>'+
    (e.description?'<small>'+esc(e.description)+'</small>':'')+tag+'</span></div></a>'}

// ====== العرض ======
function card(e){if(e.section==='videos')return videoCard(e);const i=entries.indexOf(e);const S=SECTIONS[e.section];
  return `<div class="card" data-d="${i}"><div class="ci">${S.icon}</div><div class="tx"><div class="th"><b>${esc(e.title)}</b>${ohChip(e,i)}${favStar(e)}</div><small>${esc(e.section==='trades'?([e.description,e.location].filter(Boolean).join(' • ')||S.label):(e.section==='contacts'?(e.description||''):e.section==='shops'?([e.category,e.location].filter(Boolean).join(' • ')||S.label):e.section==='services'?([e.category,e.route||e.location].filter(Boolean).join(' • ')||S.label):(e.route||e.location||S.label)))}</small></div><div class="ch">‹</div></div>`}
// رقم مصري للعرض زي ما بنقوله: 201100350046 -> 01100350046، والأرضي والخدمات زي ما هي
function fmtPhone(p){
  const raw=String(p==null?'':p).trim();if(!raw)return raw;
  let d=phoneDigits(raw);
  if(!d)return raw;
  if(/^0020/.test(d))d=d.slice(4);
  else if(/^20\d{9,11}$/.test(d))d=d.slice(2);
  if(/^1[0125]\d{8}$/.test(d))return '0'+d;
  if(d.length>=8&&d.charAt(0)!=='0'&&/^[2-9]/.test(d))return '0'+d;
  return d;
}
// أرقام عربية أو فارسية -> لاتينية، وبعدها أرقام بس
function phoneDigits(v){
  return String(v==null?'':v)
    .replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-0x0660))
    .replace(/[\u06F0-\u06F9]/g,c=>String(c.charCodeAt(0)-0x06F0))
    .replace(/[^\d]/g,'')}
// رقم جاهز للاستخدام: بيشيل 00 في الأول، وبيحوّل المصري لصيغة 20...
function phoneIntl(v){
  let d=phoneDigits(v);
  if(!d)return '';
  if(d.slice(0,2)==='00')d=d.slice(2);
  if(d.slice(0,2)==='20'&&d.length>=11&&d.length<=12)return d;
  if(d.length===11&&d.charAt(0)==='0')return '20'+d.slice(1);
  if(/^1[0125]\d{8}$/.test(d))return '20'+d;
  return d}
function telHref(p){
  const d=phoneIntl(p);
  if(!d)return 'tel:';
  if(d.slice(0,2)==='20'&&d.length>=11&&d.length<=12)return 'tel:+'+d;
  return 'tel:'+d}
function waHref(p){const d=phoneIntl(p);return d?('https://wa.me/'+d):''}
function infoRow(icon,label,val,ph){return `<div class="info"><span class="i">${icon}</span><div><small>${label}</small><div class="${ph?'ph':''}">${esc(val)}</div></div></div>`}
function nav(){
  const sel=st.hub||st.nd?4:st.section==='services'?1:st.section==='contacts'?2:st.section==='places'?3:0;
  const t=[['🏠','الرئيسية',null],['🛎️','خدمات قريتنا','services'],['📞','أرقام مهمة','contacts'],['📍','عن قريتنا','places'],['📰','أخبار وعروض','hub']];
  return `<nav><div class="in">${t.map((x,i)=>`<button class="${i===sel?'on':''}" data-n="${x[2]||''}"><span>${x[0]}</span>${x[1]}</button>`).join('')}</div></nav>`}

// ====== أخبار وعروض ======
const HUB_TABS={news:['الأخبار','قائمة أخبار القرية','قائمة اخبار القرية','news','News'],offers:['العروض','قائمة عروض القرية','offers','Offers']};
const HUB_COLS={title:['title','عنوان الخبر','عنوان العرض','العنوان','الخبر','العرض','name'],body:['text','details','body','تفاصيل الخبر','تفاصيل العرض','التفاصيل','النص','الوصف','description'],date:['date','التاريخ','تاريخ','تاريخ الخبر','تاريخ النشر'],phone:['phone','الهاتف','رقم','رقم الهاتف','رقم التليفون','التليفون','الموبايل','تليفون','موبايل'],image:['image','image_url','صورة','الصورة','الصور','صور','images'],active:['active','نشط','فعال']};
let hub={news:[],offers:[]};
try{const c=JSON.parse(localStorage.getItem('cg-hub')||'null');if(c&&c.news&&c.offers)hub=c}catch(e){}
// أرقام عربية أو إنجليزية، وتواريخ بكل الأشكال اللي ممكن تتكتب بيها
const AR_MONTHS={'يناير':1,'فبراير':2,'مارس':3,'ابريل':4,'أبريل':4,'مايو':5,'يونيو':6,'يونيه':6,'يوليو':7,'يوليه':7,'اغسطس':8,'أغسطس':8,'سبتمبر':9,'اكتوبر':10,'أكتوبر':10,'نوفمبر':11,'ديسمبر':12};
const AR_MONTH_NAMES=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function normDigits(v){return String(v==null?'':v).replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-0x0660)).replace(/[\u06F0-\u06F9]/g,c=>String(c.charCodeAt(0)-0x06F0))}
function parseHubDate(v){
  const s=normDigits(v).trim();if(!s)return null;
  let m=s.match(/^(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})/);          // 2026-12-10
  if(m)return new Date(+m[1],+m[2]-1,+m[3]).getTime();
  m=s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/);            // 10/12/2026 (يوم/شهر/سنة)
  if(m){let y=+m[3];if(y<100)y+=2000;return new Date(y,+m[2]-1,+m[1]).getTime()}
  m=s.match(/^(\d{1,2})\s*([\u0600-\u06FF]+)\s*(\d{4})?/);              // 10 ديسمبر 2026
  if(m){const mo=AR_MONTHS[m[2].replace(/[أإآ]/g,'ا')];if(mo){const y=m[3]?+m[3]:new Date().getFullYear();return new Date(y,mo-1,+m[1]).getTime()}}
  const t=Date.parse(s);return isNaN(t)?null:t}
function fmtHubDate(x){if(x.ts!=null){const d=new Date(x.ts);return d.getDate()+' '+AR_MONTH_NAMES[d.getMonth()]+' '+d.getFullYear()}return String(x.date||'').trim()}
function hubDateOk(x){if(x.ts==null)return true;const t0=new Date();t0.setHours(0,0,0,0);return x.ts>=t0.getTime()}
function hubFromCsv(csv,kind){
  const rows=parseCsv(csv);if(rows.length<1)return null;
  const header=rows[0].map(norm),col={};
  for(const k in HUB_COLS){col[k]=null;for(const a of HUB_COLS[k]){const i=header.indexOf(norm(a));if(i>=0){col[k]=i;break}}}
  if(col.title==null)return null;
  const g=(r,k)=>{const i=col[k];return i==null||i>=r.length?'':String(r[i]).trim()};
  const out=[];
  rows.slice(1).forEach((r,i)=>{const title=g(r,'title');if(!title)return;
    if(['false','no','لا','0','غير نشط','مخفي'].includes(g(r,'active').toLowerCase()))return;
    const d=g(r,'date');out.push({title,body:g(r,'body'),date:d,ts:parseHubDate(d),phone:g(r,'phone'),image:fixPhoto(g(r,'image').split(/[\n|,]+/)[0]),i})});
  // خبر تاريخه عدّى بيتشال من القايمة، بس اللينك بتاعه يفضل شغال؛ اللي من غير تاريخ زي ما هو
  if(kind==='news')out.forEach(x=>{x.past=!hubDateOk(x)});
  if(out.some(x=>x.ts!=null))out.sort((a,b)=>(b.ts??-1)-(a.ts??-1)||a.i-b.i);
  return out}
async function loadHub(){
  const res={news:null,offers:null};
  for(const k of ['news','offers']){
    for(const name of HUB_TABS[k]){const csv=await fetchTab(name);if(csv==null)continue;const l=hubFromCsv(csv,k);if(l){res[k]=l;break}}}
  if(res.news||res.offers){hub={news:res.news||hub.news,offers:res.offers||hub.offers};try{localStorage.setItem('cg-hub',JSON.stringify(hub))}catch(e){}}}
// ====== شارة الأيقونة: عدد الأخبار والعروض اللي لسه ماتفتحتش ======
// بتشتغل في المتصفحات اللي فيها Badging API (كروم على أندرويد لما التطبيق متثبت)،
// وفي أي متصفح تاني (آيفون، ديسكتوب) بترجع على طول من غير أي أثر.
// الأخبار بتتحسب بالتاريخ اللي في الشيت وكمان باسمها عشان خبر ينزل في نفس اليوم
// اللي فتح فيه القسم يبان. العروض مفيهاش تاريخ في الشيت، فبتتحسب بالعدد.
const BADGE_KEY='cg-badge';
function badgeState(){try{const c=JSON.parse(localStorage.getItem(BADGE_KEY)||'null');return c&&typeof c==='object'?c:null}catch(e){return null}}
function badgeSave(o){try{localStorage.setItem(BADGE_KEY,JSON.stringify(o))}catch(e){}}
function hubLiveNow(){return{news:(hub.news||[]).filter(x=>!x.past),offers:(hub.offers||[])}}
function badgeCounts(){
  const live=hubLiveNow(),s=badgeState();
  if(!s)return{news:0,offers:0,fresh:true};
  const t=Number(s.t)||0,n=Number(s.n)||0,seen=new Set(Array.isArray(s.k)?s.k:[]);
  // الخبر جديد لو عنوانه مكانش موجود وقت آخر زيارة (والتاريخ بيستخدم كاحتياطي لو مفيش عناوين محفوظة)
  const news=live.news.filter(x=>seen.size?!seen.has(x.title):(x.ts!=null&&x.ts>t)).length;
  const offers=Math.max(0,live.offers.length-n);
  // لو مفيش أي بيانات أخبار/عروض محمّلة (أول تشغيل من غير نت) مابنخمّنش عدد
  if(!live.news.length&&!live.offers.length&&(t>0||n>0))return{news:0,offers:0,fresh:false,unknown:true};
  return{news,offers,fresh:false};
}
function updateBadge(){
  let n=0;
  try{
    const c=badgeCounts();
    if(c.fresh){const live=hubLiveNow();badgeSave({t:Date.now(),n:live.offers.length,k:live.news.map(x=>x.title).slice(0,60)});n=0}
    else if(c.unknown)n=NaN;   // مش عارفين العدد: نقطة حمرا بس
    else n=c.news+c.offers;
  }catch(e){n=0}
  try{
    const dot=!Number.isFinite(n);   // العدد مش معروف: نقطة حمرا من غير رقم
    if(dot||n>0){
      if(typeof navigator.setAppBadge==='function'){
        const r=dot?navigator.setAppBadge():navigator.setAppBadge(n);
        if(r&&r.catch)r.catch(()=>{})
      }
    }else if(typeof navigator.clearAppBadge==='function'){const r=navigator.clearAppBadge();if(r&&r.catch)r.catch(()=>{})}
  }catch(e){}
}
function markHubSeen(){
  const live=hubLiveNow();
  badgeSave({t:Date.now(),n:live.offers.length,k:live.news.map(x=>x.title).slice(0,60)});
  updateBadge();
}

// ====== صور القرية: تبويب في الشيت بيقلّب صور «من قريتنا» ======
const GAL_TAB='صور القرية';
const GAL_COLS=['link photos','link','photo','photos','image','image_url','images','رابط','رابط الصورة','لينك','الصورة','صور','صورة'];
const isImgUrl=u=>/^https?:\/\//i.test(u)&&(/drive\.google\.com|drive\.usercontent\.google\.com|googleusercontent\.com|\.(jpe?g|png|webp|gif|avif)(\?|#|$)|images\.|i\.ibb\.co|imgur\.com/i.test(u));
let gal=[];
try{const c=JSON.parse(localStorage.getItem('cg-gal')||'null');if(Array.isArray(c))gal=c}catch(e){}
function galFromCsv(csv){
  const rows=parseCsv(csv);if(!rows.length)return null;
  const header=rows[0].map(norm);
  if(header.some(h=>h==='category'||h==='name'||h==='phone'))return null;
  let col=-1;
  for(const a of GAL_COLS){const i=header.indexOf(norm(a));if(i>=0){col=i;break}}
  if(col<0)return null;
  const out=[];
  rows.slice(1).forEach(r=>{
    const raw=String(r[col]||'').trim();if(!raw)return;
    raw.split(/[\n|,]+/).forEach(one=>{const src=one.trim();if(!src)return;if(!isImgUrl(src)&&!IMG[src])return;const u=fixPhoto(src);if(u&&!out.includes(u))out.push(u)})});
  return out}
async function loadGallery(){
  const csv=await fetchTab(GAL_TAB);
  if(csv==null)return;
  const list=galFromCsv(csv);
  if(list){gal=list;try{localStorage.setItem('cg-gal',JSON.stringify(gal))}catch(e){}}}
function galPhotos(){return Array.isArray(gal)?gal.filter(Boolean):[]}

/* ====== تقييم الناس: نجوم تحت كل محل واسطى وسواق توك توك ======
   القراية بـ JSONP والكتابة POST، والمفتاح هنا مفتاح تقييمات بس (يقدر يكتب تقييم ومش أكتر). */
const RATINGS_API='https://script.google.com/macros/s/AKfycbwLd4gNvWaAf30wgNOXWHtM6et4zO9pUME0UARSOhNVPY2z6kxZW3zIxj5KzGY1Pjvz3g/exec';
const RATINGS_TOKEN='mit-afif-ratings-1';
const RATEABLE={shops:1,trades:1,tukTuks:1};
let RATINGS={},MYRAT={},CMTS={};
try{const c=JSON.parse(localStorage.getItem('cg-ratings')||'null');if(c&&typeof c==='object')RATINGS=c}catch(e){}
try{const c=JSON.parse(localStorage.getItem('cg-mine')||'null');if(c&&typeof c==='object')MYRAT=c}catch(e){}
try{const c=JSON.parse(localStorage.getItem('cg-cmts')||'null');if(c&&typeof c==='object')CMTS=c}catch(e){}
function deviceId(){let d='';try{d=localStorage.getItem('cg-dev')||''}catch(e){}
  if(!d){d='d'+Math.random().toString(36).slice(2,10)+Date.now().toString(36);try{localStorage.setItem('cg-dev',d)}catch(e){}}
  return d}
function jsonp(url,params){
  return new Promise((res,rej)=>{
    const cb='cgr_'+Math.random().toString(36).slice(2,10);
    const q=new URLSearchParams(params);q.set('cb',cb);
    const s=document.createElement('script');let done=false;
    const clean=()=>{try{delete window[cb]}catch(e){window[cb]=undefined}if(s.parentNode)s.parentNode.removeChild(s)};
    const t=setTimeout(()=>{if(done)return;done=true;clean();rej(new Error('timeout'))},9000);
    window[cb]=j=>{if(done)return;done=true;clearTimeout(t);clean();res(j)};
    s.onerror=()=>{if(done)return;done=true;clearTimeout(t);clean();rej(new Error('net'))};
    s.src=url+'?'+q.toString();document.head.appendChild(s)})}
async function loadRatings(){
  if(!RATINGS_API)return;
  try{const j=await jsonp(RATINGS_API,{a:'ratings',t:RATINGS_TOKEN,d:deviceId()});
    if(j&&j.ok){RATINGS=j.shops||{};MYRAT=j.mine||{};CMTS=j.cmts||{};
      try{localStorage.setItem('cg-ratings',JSON.stringify(RATINGS));localStorage.setItem('cg-mine',JSON.stringify(MYRAT));localStorage.setItem('cg-cmts',JSON.stringify(CMTS))}catch(e){}
    }}catch(e){}
}
function rkey(e){return slug(e.title)}
// آخر التعليقات اللي الناس كتبتها (أحدث ٣) في مربع لوحده تحت إجمالي التقييمات.
// الشيت هو المصدر الوحيد: لو الصف اتشال، التعليق بيختفي.
function cmtsBox(k){
  const cm=(CMTS[k]||[]).filter(x=>x&&String(x.c||'').trim()).slice(0,3);
  if(!cm.length)return '';
  return '<section class="cmtsbox" id="cmtsbox"><h3>آخر التعليقات</h3>'+cm.map(x=>{
    const n=Math.max(1,Math.min(5,Math.round(Number(x.s)||0)));
    return '<div class="rcmt"><div class="rch"><span class="rcs" aria-label="'+n+' من 5">'+'★'.repeat(n)+'</span><b>زائر</b></div><p dir="auto">'+esc(String(x.c).slice(0,140))+'</p></div>';
  }).join('')+'</section>';
}
function rateBlock(e){
  if(!RATEABLE[e.section])return '';
  const k=rkey(e),r=RATINGS[k]||{avg:0,n:0},mine=MYRAT[k];
  const avg=r.n?('تقييم <b><bdi>'+r.avg+'</bdi></b> من <bdi>5</bdi> · <bdi>'+r.n+'</bdi> '+(r.n===1?'تقييم':'تقييمات')):'لسه محدش قيّم';
  const stars=[1,2,3,4,5].map(i=>`<button type="button" data-s="${i}" class="${mine&&mine.stars>=i?'on':''}" aria-label="${i} من 5">★</button>`).join('');
  return `<section class="rate" id="ratebox"><h3>تقييم الناس</h3><p class="avg">${avg}</p>`+
    `<div class="stars" id="rstars">${stars}</div>`+
    `<p class="hint" id="rhint">${mine?('تقييمك '+mine.stars+' من 5 — دوس على النجوم تغيّره'):'دوس على النجوم وقول رأيك'}</p>`+
    `<div id="rform" style="display:none"><textarea id="rtext" maxlength="120" placeholder="تعليق قصير (اختياري)"></textarea><button class="btn f" id="rsend">إرسال التقييم</button></div>`+
    `<p class="thanks" id="rthanks" style="display:none">شكراً! تقييمك اتسجل</p></section>`+
    cmtsBox(k);
}
function wireRate(e){
  const box=document.getElementById('ratebox');if(!box)return;
  const k=rkey(e);let chosen=(MYRAT[k]&&MYRAT[k].stars)||0;
  const btns=[...box.querySelectorAll('#rstars button')];
  const paint=()=>btns.forEach(b=>b.classList.toggle('on',+b.dataset.s<=chosen));
  btns.forEach(b=>b.onclick=()=>{
    chosen=+b.dataset.s;paint();
    const f=document.getElementById('rform');f.style.display='';
    const tx=document.getElementById('rtext');tx.value=(MYRAT[k]&&MYRAT[k].comment)||'';
  });
  const send=document.getElementById('rsend');
  send.onclick=async()=>{
    if(!chosen){toast('اختار النجوم الأول');return}
    if(!RATINGS_API){toast('التقييم مش متاح دلوقتي');return}
    const c=String(document.getElementById('rtext').value||'').trim().slice(0,120);
    send.disabled=true;send.textContent='بيتبعت…';
    try{
      await fetch(RATINGS_API,{method:'POST',body:new URLSearchParams({a:'rate',t:RATINGS_TOKEN,sec:e.section,name:e.title,dev:deviceId(),r:String(chosen),cm:c}),cache:'no-store'});
    }catch(_){}
    await new Promise(r=>setTimeout(r,700));
    await loadRatings();
    const box2=document.getElementById('ratebox');
    if(box2){
      const r2=RATINGS[k]||{avg:0,n:0},m2=MYRAT[k];
      box2.querySelector('.avg').innerHTML=r2.n?('تقييم <b><bdi>'+r2.avg+'</bdi></b> من <bdi>5</bdi> · <bdi>'+r2.n+'</bdi> '+(r2.n===1?'تقييم':'تقييمات')):'لسه محدش قيّم';
      document.getElementById('rhint').textContent=m2?('تقييمك '+m2.stars+' من 5 — دوس على النجوم تغيّره'):'دوس على النجوم وقول رأيك';
      if(m2&&m2.stars===chosen){
        document.getElementById('rform').style.display='none';document.getElementById('rthanks').style.display='';
        const old=document.getElementById('cmtsbox'),nh=cmtsBox(k),rb=document.getElementById('ratebox');
        if(old&&nh)old.outerHTML=nh;else if(!old&&nh&&rb)rb.insertAdjacentHTML('afterend',nh);else if(old&&!nh)old.remove();
      }
      else{send.disabled=false;send.textContent='إرسال التقييم';toast('مش قادر أتأكد إن التقييم وصل — جرّب تاني')}
      paint();
    }
  };
}
function stopCoverFlip(){if(window._covT){clearInterval(window._covT);window._covT=null}}
function startCoverFlip(){
  stopCoverFlip();
  const im=document.getElementById('covimg'),list=window._covList||[];
  if(!im||list.length<2)return;
  let i=0;
  window._covT=setInterval(()=>{
    if(!document.body.contains(im)){stopCoverFlip();return}
    const next=(i+1)%list.length,pre=new Image();
    pre.onload=()=>{if(!document.body.contains(im))return;i=next;im.src=list[i]};
    pre.onerror=()=>{i=next};
    pre.src=list[next]},3000)}
function rotTile(k,src,alt){return `<img class="rot" data-rot="${k}" src="${src}" alt="${esc(alt)}">`}
function stopGallery(){if(window._galT){window._galT.forEach(id=>{clearInterval(id);clearTimeout(id)});window._galT=[]}}
function startGallery(){
  stopGallery();
  const tiles=[...document.querySelectorAll('.photos img.rot')];
  if(!tiles.length)return;
  const ph=galPhotos();
  if(ph.length<2){tiles.forEach(t=>t.classList.remove('rot'));return}
  window._galT=[];
  tiles.forEach((t,k)=>{
    const prev=t.dataset.i;let i=(prev!==undefined&&prev!=='')?+prev:(k%ph.length);
    if(prev===undefined||prev==='')t.src=ph[i];
    t.dataset.i=i;t.classList.add('gready');
    const step=()=>{
      if(!document.body.contains(t))return;
      // اختار الصورة الجاية بحيث متبقاش ظاهرة في مربع تاني في نفس اللحظة
      const used=tiles.filter(o=>o!==t).map(o=>+o.dataset.i);
      let j=(i+1)%ph.length,guard=0;
      while(used.includes(j)&&guard++<ph.length)j=(j+1)%ph.length;
      const next=ph[j];if(!next)return;
      const pre=new Image();
      pre.onload=()=>{if(!document.body.contains(t))return;i=j;t.src=next;t.dataset.i=i};
      pre.onerror=()=>{i=j};
      pre.src=next};
    const start=setTimeout(()=>{if(document.body.contains(t))window._galT.push(setInterval(step,3000))},k*650);
    window._galT.push(start)})}
// الحركة (تقليب الصور والأخبار) بتقف وقت ما التطبيق مش ظاهر وترجع لما يرجع
function stopMotion(){stopCoverFlip();stopGallery();if(window._nbT){clearInterval(window._nbT);window._nbT=null}}
function startMotion(){if(document.hidden)return;startCoverFlip();startGallery();startNewsBar()}
// كل صورة في التطبيق بتتكبر بالدوس — ماعدا الشعارات والأيقونات
function canEnlarge(im){
  if(!im||!im.getAttribute)return false;
  if(im.closest('.pview')||im.closest('#splash'))return false;
  if(im.classList.contains('logo')||im.closest('.ic'))return false;
  if(im.classList.contains('wide')||im.closest('.cover'))return false; // الصورة الرئيسية مش بتتكبر
  if(im.closest('a,button'))return false;
  const src=im.currentSrc||im.src||'';return !!src&&!/^data:/.test(src)}
let _pvHist=false;
function openPhoto(src){
  const d=document.createElement('div');d.className='pview';
  d.innerHTML=`<img src="${esc(src)}" alt=""><button class="px" aria-label="إغلاق">✕</button>`;
  const close=(fromPop)=>{d.remove();document.body.style.overflow='';_pvHist=false};
  d._close=close;
  d.onclick=()=>{if(_pvHist)history.back();else close()};
  document.body.appendChild(d);document.body.style.overflow='hidden';
  // الصورة بتاخد خطوة في تاريخ المتصفح، عشان زرار الرجوع في الموبايل يقفلها هي بس وميخرجش من التطبيق
  try{history.pushState(Object.assign({},history.state||{},{pv:1}),'');_pvHist=true}catch(e){_pvHist=false}}
// زرار Escape بيقفل الصورة المكبّرة بنفس طريقة الدوس برّه — ومش بيعمل حاجة لو مفيش صورة مفتوحة
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'&&e.keyCode!==27)return;
  const v=document.querySelector('.pview');if(!v)return;
  if(_pvHist)history.back();else if(v._close)v._close();else{v.remove();document.body.style.overflow=''}
  e.preventDefault()},true);
let _pt=null;
document.addEventListener('pointerdown',e=>{_pt={x:e.clientX,y:e.clientY}},true);
document.addEventListener('click',e=>{
  const im=e.target&&e.target.closest?e.target.closest('img'):null;
  if(!im||!canEnlarge(im))return;
  if(_pt&&(Math.abs(e.clientX-_pt.x)>12||Math.abs(e.clientY-_pt.y)>12))return; // سحب مش دوس
  openPhoto(im.currentSrc||im.src)},true);

function hubItems(){return [...(hub.news||[]).filter(x=>!x.past).map((x,i)=>({k:'news',i,x})),...(hub.offers||[]).map((x,i)=>({k:'offers',i,x}))]}
function newsBarHtml(){
  const it=hubItems();if(!it.length)return '';
  const f=it[0];
  return `<button class="nbar ${f.k}" id="nbar" aria-label="الأخبار والعروض"><span class="nt">${f.k==='news'?'📰 خبر':'🏷️ عرض'}</span><b class="ntt">${esc(f.x.title)}</b>${it.length>1?`<span class="nd">${it.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</span>`:''}<span class="nch">‹</span></button>`}
function startNewsBar(){
  if(window._nbT){clearInterval(window._nbT);window._nbT=null}
  const bar=document.getElementById('nbar');if(!bar)return;
  const it=hubItems();let n=Math.max(0,it.findIndex(x=>x.k===bar.dataset.k&&String(x.i)===String(bar.dataset.i)));
  const show=i=>{const f=it[i];bar.className='nbar '+f.k;bar.querySelector('.nt').textContent=f.k==='news'?'📰 خبر':'🏷️ عرض';bar.querySelector('.ntt').textContent=f.x.title;bar.querySelectorAll('.nd i').forEach((d,k)=>d.classList.toggle('on',k===i));bar.dataset.k=f.k;bar.dataset.i=f.x.i!=null?f.i:i};
  bar.dataset.k=it[0].k;bar.dataset.i=it[0].i;
  bar.onclick=()=>{st.nd={k:bar.dataset.k,i:+bar.dataset.i};history.pushState({s:null,d:null,n:st.nd},'');render();window.scrollTo(0,0)};
  if(it.length>1)window._nbT=setInterval(()=>{if(!document.body.contains(bar)){clearInterval(window._nbT);return}
    bar.classList.add('fade');setTimeout(()=>{n=(n+1)%it.length;show(n);bar.classList.remove('fade')},250)},4500)}
// ====== زر المظهر: تنفيذ واحد مشترك لكل الشاشات ======
function themePref(){return document.documentElement.getAttribute('data-theme-pref')||'auto'}
function themeBtn(){const p=themePref();const ic=p==='dark'?'\u263e':p==='light'?'\u2600':'\u25d0';
  const nm=p==='dark'?'غامق':p==='light'?'فاتح':'تلقائي زي الموبايل';
  return `<button class="ib thmb" id="thm" aria-label="المظهر: ${nm}" title="المظهر: ${nm}">${ic}</button>`}
// ====== أضف محلك: رسالة واتساب جاهزة لصاحب المحل ======
// الرقم: صف «محمد ايهاب بركات» في تبويب أرقام مهمة بالشيت (201000179581)
const ADD_SHOP_PHONE='201000179581';
function addShopText(){
  return 'عايز أضيف محلي على دليل قريتنا ميت عفيف 🏪\n\n'
    +'اسم المحل: \n'
    +'النوع (بقالة / صيدلية / حلواني / ورشة / غير كده): \n'
    +'رقم التليفون: \n'
    +'المكان (الشارع أو علامة قريبة): \n\n'
    +'ولو تحب تبعت صورة للمحل، ابعتها مع الرسالة 📷';
}
function addShopUrl(){return 'https://wa.me/'+ADD_SHOP_PHONE+'?text='+encodeURIComponent(addShopText())}
function addShopBlock(){
  return `<div class="addshop"><div class="ast"><b>أضف محلك للدليل</b><span>ابعت اسم المحل ونوعه ورقمه ومكانه على واتساب، ونضيفه في الدليل.</span></div>`
    +`<a class="asb" id="addshop" href="${esc(addShopUrl())}" target="_blank" rel="noopener">${WA_SVG}<span>أضف محلك</span></a></div>`;
}
// ====== زر الصوت: نفس فكرة زر المظهر، تنفيذ واحد لكل الشاشات ======
const SPK_ON='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.2v5.6h3.6L13 19V5L7.6 9.2H4z" fill="currentColor" stroke="none"/><path d="M16.4 8.6a5 5 0 0 1 0 6.8"/><path d="M18.9 6.2a8.6 8.6 0 0 1 0 11.6"/></svg>';
const SPK_OFF='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.2v5.6h3.6L13 19V5L7.6 9.2H4z" fill="currentColor" stroke="none"/><path d="M16.6 9.4l4.8 5.2M21.4 9.4l-4.8 5.2"/></svg>';
function sndPref(){return document.documentElement.getAttribute('data-snd')==='off'?'off':'on'}
function sndRow(){const on=sndPref()==='on';
  return `<div class="sndrow"><span class="si">${on?SPK_ON:SPK_OFF}</span><span class="st">صوت التنقل</span><button class="sw${on?' on':''}" id="snd" role="switch" aria-checked="${on}" aria-label="صوت التنقل"><i></i></button></div>`}
function wireSnd(){const b=document.getElementById('snd');if(!b)return;
  b.onclick=()=>{const on=sndPref()==='on';const next=on?'off':'on';window.__setSnd(next);
    if(next==='on'){window.__tick&&window.__tick('tab')}
    toast(next==='on'?'صوت التنقل: مفتوح':'صوت التنقل: مقفول');render()}}
function sfx(kind){window.__tick&&window.__tick(kind)}
function wireTheme(){const b=document.getElementById('thm');if(!b)return;
  b.onclick=()=>{const cur=themePref();const next=cur==='auto'?'light':cur==='light'?'dark':'auto';
    window.__setTheme(next);
    toast(next==='auto'?'المظهر: تلقائي زي الموبايل':next==='light'?'المظهر: فاتح':'المظهر: غامق');
    render()}}
function renderHub(){
  const k=st.hub,all=hub[k]||[],list=all.filter(x=>!x.past);
  let h=`<header><button class="ib" id="back" aria-label="رجوع">→</button><h1>أخبار وعروض</h1><button class="ib" id="rf" ${st.loading?'disabled':''} aria-label="تحديث البيانات">⟳</button></header><main>`;
  if(st.loading)h+='<div class="bar"></div>';
  h+=`<div class="seg" role="tablist"><button role="tab" aria-selected="${k==='news'}" class="${k==='news'?'on':''}" data-h="news">📰 أخبار القرية</button><button role="tab" aria-selected="${k==='offers'}" class="${k==='offers'?'on':''}" data-h="offers">🏷️ عروض القرية</button></div>`;
  if(st.dlmiss)h+='<p class="empty dlmiss">الخبر أو العرض ده مش متاح دلوقتي — يمكن اتشال أو اتغير عنوانه.</p>';
  if(!list.length)h+=`<p class="empty">${k==='news'?'مفيش أخبار دلوقتي.<br>أول ما يتضاف خبر جديد هيظهر هنا.':'مفيش عروض دلوقتي.<br>أول ما يتضاف عرض جديد هيظهر هنا.'}</p>`;
  h+=list.map(x=>`<button class="nw tap" data-ni="${all.indexOf(x)}"><h3>${esc(x.title)}</h3>${(x.ts!=null||x.date)?`<small class="nwd">${esc(fmtHubDate(x))}</small>`:''}${x.body?`<p class="pv">${esc(x.body)}</p>`:''}<span class="nch">‹</span></button>`).join('');
  h+=videosBlock();
  h+='</main>'+nav();
  $.innerHTML=h;bind();try{miniRadio()}catch(e){};if(VIDEOS.length)try{hydrateTitles()}catch(e){}
  $.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{sfx('tab');st.hub=b.dataset.h;st.dlmiss=false;history.replaceState({s:null,d:null,h:st.hub},'');render();window.scrollTo(0,0)});
  $.querySelectorAll('[data-ni]').forEach(b=>b.onclick=()=>{sfx('open');st.nd={k,i:+b.dataset.ni};history.pushState({s:null,d:null,h:st.hub,n:st.nd},'');render();window.scrollTo(0,0)});
  markHubSeen();
}
function renderNewsDetail(){
  const {k,i}=st.nd,x=(hub[k]||[])[i];
  if(!x){st.nd=null;return render()}
  let h=`<header><button class="ib" id="back" aria-label="رجوع">→</button><h1>${k==='news'?'خبر من القرية':'عرض من القرية'}</h1></header><main>`;
  h+=`<article class="nw full ${k}"><span class="nt">${k==='news'?'📰 خبر':'🏷️ عرض'}</span><h3>${esc(x.title)}</h3>${(x.ts!=null||x.date)?`<small class="nwd">${esc(fmtHubDate(x))}</small>`:''}${x.image?`<img src="${esc(x.image)}" alt="" loading="lazy" onerror="this.remove()">`:''}${x.body?`<p>${esc(x.body)}</p>`:''}${x.phone?`<a class="btn f" href="${esc(telHref(x.phone))}">📞 ${esc(fmtPhone(x.phone))}</a>`:''}<button class="btn o" id="shn">📤 مشاركة</button></article>`;
  h+='</main>'+nav();$.innerHTML=h;bind();try{miniRadio()}catch(e){}
  const shn=document.getElementById('shn');if(shn)shn.onclick=()=>shareItem(k,x)}
// ====== لينكات مباشرة لخبر أو عرض ======
// كل خبر/عرض ليه معرّف ثابت مشتق من عنوانه، فاللينك بيفتح العنصر نفسه على طول
const SITE_URL=(location.origin+location.pathname).replace(/index\.html$/,'');
function itemId(k,x){const s=norm(x.title||'');let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return k.charAt(0)+Math.abs(h).toString(36)}
function itemUrl(k,x){return SITE_URL+'?i='+itemId(k,x)}
function findItem(id){if(!id)return null;for(const k of ['news','offers']){const a=hub[k]||[];for(let i=0;i<a.length;i++)if(itemId(k,a[i])===id)return{k,i}}return null}
function deepId(){try{return new URLSearchParams(location.search).get('i')||''}catch(e){return ''}}
let _deepDone='';
function openDeepLink(){
  const id=deepId();if(!id||_deepDone===id)return false;
  const f=findItem(id);if(!f)return false;
  _deepDone=id;
  st.nd={k:f.k,i:f.i};st.hub=null;st.section=null;st.detail=null;st.prayers=false;
  history.replaceState({s:null,d:null,h:f.k},'');
  history.pushState({s:null,d:null,h:f.k,n:st.nd},'');
  render();window.scrollTo(0,0);return true}
function deepLinkMissing(){
  const id=deepId();if(!id||_deepDone===id||findItem(id))return false;
  _deepDone=id;
  st.hub='news';st.section=null;st.nd=null;st.detail=null;st.dlmiss=true;
  history.replaceState({s:null,d:null,h:'news'},'');
  render();toast('الخبر أو العرض ده مش متاح دلوقتي');return true}
function shareText(k,x){const body=String(x.body||'').trim();return (k==='news'?'📰 ':'🏷️ ')+x.title+(body?'\n'+(body.length>240?body.slice(0,240).trim()+'...':body):'')+(x.phone?'\n📞 '+fmtPhone(x.phone):'')+'\n\n'+CITY}
async function shareItem(k,x){const url=itemUrl(k,x),txt=shareText(k,x);if(navigator.share){try{await navigator.share({title:x.title,text:txt,url})}catch(_){}}else{try{await navigator.clipboard.writeText(txt+'\n'+url);toast('اتنسخ الخبر مع اللينك')}catch(_){toast(url)}}}
function renderFav(){
  const list=entries.filter(favHas);
  let h=`<header><button class="ib" id="back" aria-label="رجوع">→</button><h1>المفضلة</h1><button class="ib" id="rf" ${st.loading?'disabled':''} aria-label="تحديث البيانات">⟳</button></header><main>`;
  if(st.loading)h+='<div class="bar"></div>';
  if(!list.length)h+='<p class="empty">لسه مفيش حاجة في المفضلة.<br>دوس النجمة جنب أي محل أو صاحب مهنة أو سواق توك توك، وهيتحفظ هنا على الموبايل.</p>';
  else{h+=`<p class="favnote">${list.length} في المفضلة. النجمة بتشيل الحاجة من هنا.</p>`+list.map(card).join('')}
  h+='</main>'+nav();
  $.innerHTML=h;bind();startCoverFlip();stopGallery();tick();try{miniRadio()}catch(e){}}
function render(){
  if(st.fav)return renderFav();
  if(st.prayers)return renderPrayers();
  if(st.nd)return renderNewsDetail();
  if(st.hub)return renderHub();
  if(st.detail!=null&&entries[st.detail]){return renderDetail(entries[st.detail])}
  const sec=st.section,home=!sec&&!st.query;
  const isPh=e=>norm((e.title||'')+' '+(e.description||'')).includes('صيدل');
  const results=entries.filter(e=>(!sec||e.section===sec)&&!e.stream&&(!st.query||matches(e,st.query))&&!(sec==='shops'&&st.shopTab==='pharm'&&!isPh(e))&&!((sec==='shops'||sec==='trades'||sec==='services')&&st.shopTab.startsWith('c:')&&catNorm(e.category||'')!==st.shopTab.slice(2)));
  const shopCats=[];if(sec==='shops'||sec==='trades'||sec==='services'){const m={};entries.filter(e=>e.section===sec&&(sec!=='shops'||!isPh(e))&&catNorm(e.category||'')).forEach(e=>{const k=catNorm(e.category);(m[k]=m[k]||{k,label:String(e.category).trim(),n:0}).n++});Object.values(m).filter(x=>x.n>=2).forEach(x=>shopCats.push(x));if(st.shopTab.startsWith('c:')&&!shopCats.some(x=>'c:'+x.k===st.shopTab))st.shopTab='all'}
  const routes=entries.filter(e=>e.section==='rides');
  const favN=entries.filter(favHas).length;
  let h=`<header>${sec?'<button class="ib" id="back" aria-label="رجوع">→</button>':''}<h1>${sec?SECTIONS[sec].label:esc(CITY)}</h1>${sec?'':'<img class="logo" src="assets/logo.jpg" alt="شعار القرية">'}<button class="ib" id="rf" ${st.loading?'disabled':''} aria-label="تحديث البيانات">⟳</button></header><main>`;
  if(st.loading)h+='<div class="bar"></div>';
  if(home)h+=`<div class="cover"><img src="assets/banner.jpg" alt="صورة ميت عفيف"></div><div class="banner"><div class="t"><small>دليلك في مكان واحد</small><b>قريتنا أقرب إليك</b><p>دوّر على محل، اعرف خط مواصلات، أو وصل لرقم خدمة في قريتنا.</p></div><div class="ic"><img src="assets/logo-card.jpg" alt="شعار القرية"></div></div>`;
    if(home&&!isStandalone()){h+=`<button class="install" id="ins">⬇️ تحميل التطبيق</button>`;if(st.installHelp)h+=`<div class="inshelp">${/iphone|ipad|ipod/i.test(navigator.userAgent)?'افتح الموقع في سفاري، دوس زر المشاركة (مربع عليه سهم لأعلى)، وبعدين اختار «إضافة إلى الشاشة الرئيسية».':'من قائمة كروم (⋮) اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية». وبعدها هتلاقي التطبيق على موبايلك زي أي تطبيق.'}</div>`}
  if(home)h+=`<div class="shareRow"><button class="shareapp" id="sh">📤 مشاركة التطبيق</button><a class="fbbtn" href="https://www.facebook.com/share/1A3P2eHvvK/" target="_blank" rel="noopener" aria-label="صفحة قريتنا ميت عفيف على فيسبوك">${FB_SVG}<span>فيسبوك</span></a></div>`;
  if(home)h+=prayerCard()+sndRow();
  h+=`<input class="search" id="q" type="search" placeholder="${sec?'ابحث في '+SECTIONS[sec].label:'ابحث عن محل، خط أو خدمة'}" value="${esc(st.query)}">`;
  const PINNED=[{k:'pharm',label:'الصيدليات'},{k:'c:'+catNorm('عيادات'),label:'العيادات'}];
  const restCats=shopCats.filter(x=>!PINNED.some(p=>p.k==='c:'+x.k));
  const pinChips=PINNED.filter(p=>p.k==='pharm'?(sec==='shops'):entries.some(e=>e.section===sec&&catNorm(e.category||'')===p.k.slice(2)));
  const chipsHtml=(pins)=>`<div class="seg chips" style="margin-top:12px"><button data-sh="all" class="${st.shopTab==='all'?'on':''}">الكل</button>${pins.map(p=>`<button data-sh="${esc(p.k)}" class="${st.shopTab===p.k?'on':''}">${esc(p.label)}</button>`).join('')}${restCats.map(x=>`<button data-sh="c:${esc(x.k)}" class="${st.shopTab==='c:'+x.k?'on':''}">${esc(x.label)}</button>`).join('')}</div>`;
  if(sec==='shops')h+=chipsHtml(pinChips);
  else if((sec==='trades'||sec==='services')&&(shopCats.length||pinChips.length))h+=chipsHtml(pinChips);
  if(home){
    const TILE_ORDER=['shops','trades','tukTuks','rides','contacts','hub','services','places'];
    const tiles={...SECTIONS,hub:{label:'أخبار وعروض',sub:'آخر الأخبار والعروض',icon:'📰',tint:'#F4E3C8'}};
    h+='<h2>الأقسام</h2><div class="grid">'+TILE_ORDER.map(k=>{const s=tiles[k];return `<button class="sec" data-s="${k}"><span class="i" style="background:${s.tint}">${s.icon}</span><b>${s.label}</b><span class="sub">${s.sub}</span></button>`}).join('')+'</div>';
    h+='<a class="ency" href="encyclopedia.html"><span class="ei"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.5C10.5 5 8.4 4.3 5.6 4.3c-.7 0-1.2.5-1.2 1.2v11.3c0 .7.5 1.2 1.2 1.2 2.8 0 4.9.7 6.4 2.2 1.5-1.5 3.6-2.2 6.4-2.2.7 0 1.2-.5 1.2-1.2V5.5c0-.7-.5-1.2-1.2-1.2-2.8 0-4.9.7-6.4 2.2z"/><path d="M12 6.5v13.7"/></svg></span><span class="et"><b>الموسوعة التاريخية</b><small>ميت عفيف — قرية العلماء والوزراء والسفراء</small><small class="es">الكتاب كامل — ٢٦٣ صفحة للقراءة جوه التطبيق</small></span><span class="eh">‹</span></a>';
    h+=newsBarHtml();
    h+=`<div class="row" style="margin-top:20px"><h2>من قريتنا</h2></div><div class="photos"><img class="wide" src="assets/village.jpg" alt="دليل قريتنا ميت عفيف">${rotTile(0,'assets/skyline.jpg','ميت عفيف والمئذنة')}${rotTile(1,'assets/mosque.jpg','صلاة في ساحة الجامع')}${rotTile(2,'assets/dua.jpg','اللهم احفظ ميت عفيف وأهلها')}<img src="assets/eid.jpg" alt="صلاة العيد في القرية"></div>`;
  }else{
    if(sec==='places')h+=`<div class="applink"><span>🔗 لينك التطبيق المختصر</span><b dir="ltr">${APP_LINK}</b><button class="btn o" id="sh2">📤 مشاركة التطبيق</button></div><div class="applink"><span>تابعنا وتواصل معنا</span><a class="fblink" href="https://www.facebook.com/share/1A3P2eHvvK/" target="_blank" rel="noopener">${FB_SVG} قريتنا ميت عفيف</a><a class="walink" href="https://chat.whatsapp.com/KvXH5Jd3zgKDuHu7PAGsho" target="_blank" rel="noopener">${WA_SVG} جروب واتساب قريتنا ميت عفيف</a></div>`;
    if(sec==='places')h+=aboutBlock()+youthBlock()+`<div class="privlink"><a href="privacy.html">سياسة الخصوصية</a></div>`;
    if(!sec)h+='<h2>نتائج البحث</h2>';
    if(!results.length)h+=`<p class="empty">${st.query?'مفيش نتائج للكلمة دي. جرّب اسم أو منطقة تانية.':(sec==='shops'&&st.shopTab==='pharm'?'لسه مفيش صيدليات مضافة.<br>أول ما تتضاف صيدلية هتظهر هنا.':sec==='trades'?'لسه مفيش أصحاب مهن مضافين.<br>أول ما يتضاف أسطى هيظهر هنا.':'لسه مفيش بيانات متاحة في القسم ده.')}</p>`;
    h+=results.map(card).join('');
  if(sec==='shops')h+=addShopBlock();
  }
  h+='</main>'+nav();
  const focus=document.activeElement&&document.activeElement.id==='q';
  $.innerHTML=h;
  bind();startNewsBar();startCoverFlip();
  if(home)startGallery();else stopGallery();
  if(focus){const q=document.getElementById('q');q.focus();q.setSelectionRange(q.value.length,q.value.length)}
  tick();try{miniRadio()}catch(e){}} // عشان الساعة والعدّاد يظهروا فورًا مع أي رسم، من غير ثانية فاضية
let RADIO_AUD=null, RADIO_HLS=null, RADIO_LOADING=null, RADIO_ON=false;
// حالة الإذاعة: off / connecting / playing / recovering / offline / failed
let RADIO_STATE='off', RADIO_TRIES=0, RADIO_RETRY=null, RADIO_WD=null, RADIO_URL='', RADIO_LAST=0, RADIO_EDGE=0;
const RADIO_MAX_TRIES=6, RADIO_EDGE_GAP=2.5;
function loadHls(){
  if(window.Hls)return Promise.resolve(window.Hls);
  if(RADIO_LOADING)return RADIO_LOADING;
  RADIO_LOADING=new Promise((res,rej)=>{
    const s=document.createElement('script');
    s.src='vendor/hls.light.min.js';
    s.onload=()=>res(window.Hls||null);
    s.onerror=()=>rej(new Error('hls'));
    document.head.appendChild(s)});
  return RADIO_LOADING}
function dockNavH(){const n=document.querySelector('nav');return n&&n.offsetHeight?n.offsetHeight:0}
function radioStream(){const i=entries.findIndex(e=>e&&e.stream);return i>=0?entries[i].stream:''}
function radioText(){
  if(RADIO_STATE==='playing')return{title:'إذاعة القرآن الكريم',sub:'شغالة دلوقتي',aria:'إذاعة القرآن الكريم — شغالة'};
  if(RADIO_STATE==='connecting')return{title:'إذاعة القرآن الكريم',sub:'بيوصل…',aria:'بيوصل على الإذاعة'};
  if(RADIO_STATE==='recovering')return{title:'إذاعة القرآن الكريم',sub:'بيوصل تاني لوحده…',aria:'بحاول أوصل تاني'};
  if(RADIO_STATE==='offline')return{title:'البث وقف — مفيش نت',sub:'هيرجع لوحده أول ما النت يرجع',aria:'مفيش نت دلوقتي'};
  if(RADIO_STATE==='failed')return{title:'البث وقف',sub:'دوس ▶ جرّب تاني',aria:'البث وقف — جرّب تاني'};
  return{title:'إذاعة القرآن الكريم',sub:'',aria:'إذاعة القرآن الكريم'}}
// آخر نقطة في البث (الحافة الحية): liveSyncPosition من hls.js، وإلا آخر البلاي ليست
function radioEdge(a,hls){
  try{if(hls&&typeof hls.liveSyncPosition==='number'&&isFinite(hls.liveSyncPosition)&&hls.liveSyncPosition>0)return hls.liveSyncPosition}catch(e){}
  try{if(a&&isFinite(a.duration)&&a.duration>0)return Math.max(0,a.duration-RADIO_EDGE_GAP)}catch(e){}
  return null}
function radioJoinLive(a,hls,force){
  const e=radioEdge(a,hls);if(e==null)return false;
  RADIO_EDGE=e;
  try{
    const t=a.currentTime||0;
    if(force||t<e-12||t>e){a.currentTime=e;return true}
  }catch(_){}
  return false}
function radioClearTimers(){clearTimeout(RADIO_RETRY);RADIO_RETRY=null;clearInterval(RADIO_WD);RADIO_WD=null}
function radioTeardown(){
  if(RADIO_HLS){try{RADIO_HLS.destroy()}catch(e){}RADIO_HLS=null}
  if(RADIO_AUD){const a=RADIO_AUD;RADIO_AUD=null;try{a.pause();a.removeAttribute('src');a.load()}catch(e){}}}
function radioSetState(s){RADIO_STATE=s;RADIO_ON=(s==='playing');try{radioUI()}catch(e){}}
function miniRadio(){
  const onRadioPage=st.detail!=null&&entries[st.detail]&&entries[st.detail].stream;
  const showRadio=RADIO_STATE!=='off'&&!onRadioPage;
  let el=document.getElementById('dock');
  document.documentElement.style.setProperty('--navh',dockNavH()+'px');
  if(!el){el=document.createElement('div');el.id='dock';el.className='dock';el.innerHTML='<div class="in"></div>';document.body.appendChild(el)}
  const box=el.querySelector('.in');
  const favN=entries.filter(favHas).length;
  const p=themePref(),tic=p==='dark'?'\u263e':p==='light'?'\u2600':'\u25d0';
  const tnm=p==='dark'?'غامق':p==='light'?'فاتح':'تلقائي زي الموبايل';
  let h='<button class="dbtn dth" id="dth" aria-label="المظهر: '+tnm+'" title="المظهر: '+tnm+'">'+tic+'</button>';
  h+='<button class="dbtn dfav'+(st.fav?' on':'')+'" id="dfav" aria-label="المفضلة" aria-current="'+(st.fav?'page':'false')+'"><span class="fi">'+favSvg(favN?1:0)+'</span><span class="ft">المفضلة</span>'+(favN?'<i class="fn">'+favN+'</i>':'')+'</button>';
  if(showRadio){
    const t=radioText();
    h+='<div class="mini '+RADIO_STATE+'" id="mini" role="button" tabindex="0" aria-label="'+esc(t.aria)+'"><span class="mi">📻</span><span class="mt"><b>'+esc(t.title)+'</b><small>'+esc(t.sub)+'</small></span>'+
       (RADIO_STATE==='failed'?'<button class="mb" id="mretry" aria-label="جرّب تاني">▶</button>':'<button class="mb" id="mstop" aria-label="وقف البث">⏹</button>')+'</div>';}
  box.innerHTML=h;
  box.classList.toggle('solo',!showRadio);
  const th=box.querySelector('#dth');
  if(th)th.onclick=()=>{const cur=themePref();const next=cur==='auto'?'light':cur==='light'?'dark':'auto';
    window.__setTheme(next);
    toast(next==='auto'?'المظهر: تلقائي زي الموبايل':next==='light'?'المظهر: فاتح':'المظهر: غامق');
    render()};
  const fb=box.querySelector('#dfav');
  if(fb)fb.onclick=()=>{if(st.fav){window.scrollTo(0,0);return}sfx('open');st.fav=true;st.detail=null;st.prayers=false;st.nd=null;st.hub=null;history.pushState({s:st.section,d:null,f:1},'');render();window.scrollTo(0,0)};
  const mb=box.querySelector('#mini');
  if(mb)mb.onclick=()=>{const i=entries.findIndex(e=>e&&e.stream);if(i<0)return;st.prayers=false;st.fav=false;st.nd=null;st.hub=null;openDetail(i)};
  const sb=box.querySelector('#mstop');
  if(sb)sb.onclick=ev=>{ev.stopPropagation();stopRadio()};
  const rb=box.querySelector('#mretry');
  if(rb)rb.onclick=ev=>{ev.stopPropagation();radioRetry()};
  document.documentElement.style.setProperty('--dock',(box.offsetHeight+16)+'px')}
function radioUI(){
  const b=document.getElementById('rdbtn'),s=document.getElementById('rdst'),p=document.getElementById('rdplay'),pg=document.getElementById('rdpage');
  const S=RADIO_STATE;
  const btn={off:'▶ اسمع البث المباشر',connecting:'بيحمّل…',playing:'⏹ وقف البث',recovering:'بيوصل تاني…',offline:'مفيش نت — بيحاول',failed:'▶ جرّب تاني'}[S]||'▶ اسمع البث المباشر';
  const sub={off:'بث مباشر من القاهرة',connecting:'بيحمّل البث…',playing:'شغال دلوقتي — دوس وقف عشان تقفله',recovering:'البث اتأخر — بحاول أوصل تاني لوحدي',offline:'مفيش نت دلوقتي — أول ما يرجع هيشتغل لوحده',failed:'البث وقف — دوس ▶ جرّب تاني'}[S]||'بث مباشر من القاهرة';
  if(b){b.textContent=btn;b.disabled=(S==='connecting'||S==='recovering')}
  if(s){delete s.dataset.busy;s.textContent=sub}
  if(p){p.textContent=(S==='playing')?'⏹':(S==='connecting'||S==='recovering')?'…':'▶';p.classList.toggle('on',S==='playing');p.classList.toggle('wait',S==='connecting'||S==='recovering')}
  if(pg)pg.classList.toggle('hot',S==='failed');
  miniRadio()}
function stopRadio(){
  radioClearTimers();radioTeardown();RADIO_TRIES=0;RADIO_STATE='off';RADIO_ON=false;
  if('mediaSession' in navigator){try{navigator.mediaSession.playbackState='paused'}catch(e){}}
  radioUI()}
function radioFail(){stopRadio();const s=document.getElementById('rdst'),pg=document.getElementById('rdpage');
  if(s)s.textContent='مش قادر يشغّل البث دلوقتي — جرّب تاني، أو افتحه من الموقع الرسمي.';
  if(pg)pg.classList.add('hot')}
// ميتاداتا البث: اسم الإذاعة وأزرار التشغيل على شاشة القفل وفي الإشعار
function radioSession(){
  if(!('mediaSession' in navigator))return;
  try{
    navigator.mediaSession.metadata=new MediaMetadata({title:'إذاعة القرآن الكريم من القاهرة',artist:'بث مباشر',album:'دليل قريتنا ميت عفيف'});
    navigator.mediaSession.playbackState='playing';
    navigator.mediaSession.setActionHandler('play',()=>radioRetry());
    navigator.mediaSession.setActionHandler('pause',()=>stopRadio());
    navigator.mediaSession.setActionHandler('stop',()=>stopRadio());
  }catch(e){}}
function radioWatchdog(){
  clearInterval(RADIO_WD);
  RADIO_WD=setInterval(()=>{
    if(RADIO_STATE!=='playing')return;
    const a=RADIO_AUD;if(!a)return;
    const idle=Date.now()-RADIO_LAST;
    if(a.ended){radioRecover('ended');return}
    if(a.paused&&idle>6000){radioRecover('paused');return}
    if(a.readyState<2&&idle>10000){radioRecover('stall');return}
    if(idle>20000){radioRecover('idle');return}
  },4000)}
// محاولة تشغيل واحدة: بتبدأ من الحافة الحية دايمًا
async function radioStart(stream,opts){
  opts=opts||{};
  if(!stream)return false;
  if(RADIO_STATE==='playing'&&!opts.force)return true;
  RADIO_URL=stream;
  radioClearTimers();radioTeardown();
  radioSetState('connecting');
  const a=new Audio();RADIO_AUD=a;a.preload='auto';
  let settled=false,hlsRef=null;
  const finish=ok=>{
    if(settled)return;settled=true;clearTimeout(to);
    if(ok){RADIO_TRIES=0;RADIO_LAST=Date.now();radioSetState('playing');radioSession();radioWatchdog()}
    else radioAttemptFailed()};
  const to=setTimeout(()=>finish(false),14000);
  const join=()=>{if(RADIO_AUD===a)radioJoinLive(a,hlsRef,true)};
  a.addEventListener('loadedmetadata',join);
  a.addEventListener('durationchange',()=>{if(RADIO_AUD===a&&RADIO_STATE!=='playing')join()});
  a.addEventListener('playing',()=>{if(RADIO_AUD!==a)return;radioJoinLive(a,hlsRef,false);RADIO_LAST=Date.now();finish(true)});
  a.addEventListener('timeupdate',()=>{if(RADIO_AUD===a&&!a.paused)RADIO_LAST=Date.now()});
  a.addEventListener('ended',()=>{if(RADIO_AUD===a)radioRecover('ended')});
  a.addEventListener('error',()=>{if(RADIO_AUD===a)finish(false)});
  const Hls=await loadHls().catch(()=>null);
  if(RADIO_AUD!==a)return false;
  if(Hls&&Hls.isSupported()){
    try{
      const h=new Hls({enableWorker:true,lowLatencyMode:false,liveSyncDurationCount:3,liveMaxLatencyDurationCount:10,backBufferLength:30,startPosition:-1});
      hlsRef=h;RADIO_HLS=h;
      h.on(Hls.Events.MANIFEST_PARSED,()=>{join();try{h.startLoad(-1)}catch(_){}});
      h.on(Hls.Events.LEVEL_LOADED,()=>{if(RADIO_STATE!=='playing')join()});
      h.on(Hls.Events.LEVEL_UPDATED,()=>{
        if(RADIO_STATE!=='playing')return;
        const e=radioEdge(a,h);
        if(e!=null&&(e-a.currentTime)>25){try{a.currentTime=e}catch(_){}}});
      h.on(Hls.Events.ERROR,(_,d)=>{if(d&&d.fatal&&RADIO_AUD===a)finish(false)});
      h.loadSource(stream);h.attachMedia(a);
    }catch(_){finish(false);return false}
  }else if(a.canPlayType('application/vnd.apple.mpegurl')){
    a.src=stream;
  }else{finish(false);return false}
  try{await a.play()}catch(_){}
  return new Promise(res=>{const iv=setInterval(()=>{if(settled){clearInterval(iv);res(RADIO_STATE==='playing')}},250);
    setTimeout(()=>{clearInterval(iv);res(RADIO_STATE==='playing')},15000)});
}
function radioAttemptFailed(){
  radioTeardown();radioClearTimers();
  if(typeof navigator!=='undefined'&&navigator.onLine===false){radioSetState('offline');return}
  RADIO_TRIES++;
  if(RADIO_TRIES>RADIO_MAX_TRIES){radioSetState('failed');return}
  radioSetState('recovering');
  RADIO_RETRY=setTimeout(()=>{radioStart(RADIO_URL,{force:true})},Math.min(1500*RADIO_TRIES,8000));
}
function radioRecover(why){
  if(RADIO_STATE==='off'||RADIO_STATE==='failed')return;
  if(RADIO_STATE==='recovering'||RADIO_STATE==='offline')return;
  if(typeof navigator!=='undefined'&&navigator.onLine===false){radioClearTimers();radioTeardown();radioSetState('offline');return}
  radioClearTimers();radioTeardown();
  radioSetState('recovering');
  RADIO_RETRY=setTimeout(()=>radioStart(RADIO_URL,{force:true}),900);
}
function radioRetry(){
  RADIO_TRIES=0;
  radioStart(radioStream()||RADIO_URL,{force:true});
}
async function radioToggle(){
  if(RADIO_STATE==='playing'){stopRadio();return}
  if(RADIO_STATE==='connecting')return;
  if(RADIO_STATE==='failed'||RADIO_STATE==='offline'||RADIO_STATE==='recovering'){radioRetry();return}
  await radioStart(radioStream(),{force:true});
}
async function radioTap(){
  if(RADIO_STATE==='playing'){toast('الإذاعة شغالة — توقفها من الشريط تحت');return}
  if(RADIO_STATE==='failed'||RADIO_STATE==='offline'||RADIO_STATE==='recovering'){radioRetry();return}
  const ok=await radioStart(radioStream(),{force:true});
  if(ok)toast('شغّلت إذاعة القرآن');
}
function wireRadio(e){
  const b=document.getElementById('rdbtn');
  if(!b||!e||!e.stream)return;
  radioUI();
  b.onclick=()=>radioToggle();
}
// النت بيروح ويرجع، والشاشة بتتقفل وبتفتح: نرجع للبث الحقيقي لوحده
window.addEventListener('offline',()=>{
  if(RADIO_STATE==='playing'||RADIO_STATE==='recovering'||RADIO_STATE==='connecting'){
    radioClearTimers();radioTeardown();radioSetState('offline')}});
window.addEventListener('online',()=>{
  if(RADIO_STATE==='offline'){RADIO_TRIES=0;radioStart(RADIO_URL||radioStream(),{force:true})}});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)return;
  if(RADIO_STATE==='playing'){
    const a=RADIO_AUD,idle=Date.now()-RADIO_LAST;
    if(!a||a.paused||a.readyState<2||idle>15000)radioRecover('visible');
  }else if(RADIO_STATE==='offline'&&typeof navigator!=='undefined'&&navigator.onLine){
    RADIO_TRIES=0;radioStart(RADIO_URL||radioStream(),{force:true})}});
try{document.addEventListener('resume',()=>{if(RADIO_STATE==='playing'||RADIO_STATE==='recovering')radioRecover('resume')})}catch(e){}
function bind(){
  $.querySelectorAll('[data-sh]').forEach(b=>b.onclick=()=>{sfx('tab');st.shopTab=b.dataset.sh;render()});
  const onc=$.querySelector('.seg.chips .on');if(onc)onc.scrollIntoView({block:'nearest',inline:'center'});
  $.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>go(b.dataset.s));
  $.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>go(b.dataset.n||null));
  $.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>openDetail(+b.dataset.d));
  $.querySelectorAll('[data-fav]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();favToggle(+b.dataset.fav)});
  const fb=document.getElementById('favb');if(fb)fb.onclick=()=>{sfx('open');st.fav=true;st.detail=null;history.pushState({s:st.section,d:null,f:1},'');render();window.scrollTo(0,0)};
  const bk=document.getElementById('back');if(bk)bk.onclick=()=>history.back();
  const rf=document.getElementById('rf');if(rf)rf.onclick=reload;
  wireTheme();wireSnd();
  const ins=document.getElementById('ins');if(ins)ins.onclick=async()=>{
    if(deferredPrompt){try{deferredPrompt.prompt();await deferredPrompt.userChoice}catch(_){}deferredPrompt=null;render()}
    else{st.installHelp=!st.installHelp;render()}};
  const sh=document.getElementById('sh');if(sh)sh.onclick=shareApp;
  const sh2=document.getElementById('sh2');if(sh2)sh2.onclick=shareApp;
  const prc=document.getElementById('prc');if(prc){prc.onclick=()=>{sfx('open');st.prayers=true;history.pushState({p:1},'');render();window.scrollTo(0,0)};
    prc.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();prc.onclick()}}}
  const rnote=document.getElementById('rnote');if(rnote)rnote.onclick=ev=>{ev.stopPropagation();radioTap()};
  const q=document.getElementById('q');if(q)q.oninput=()=>{st.query=q.value.trim();render()};
}

function albumHtml(urls,title){
  return `<div class="alb" dir="ltr"><div class="trk">${urls.map((u,i)=>`<div class="sl"><img src="${esc(u)}" alt="${esc(title)} ${i+1}" loading="${i?'lazy':'eager'}" onerror="this.closest('.sl').remove()"></div>`).join('')}</div>${urls.length>1?`<button class="ar l" aria-label="السابقة">‹</button><button class="ar r" aria-label="التالية">›</button><div class="dots">${urls.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`:''}</div>`}
function bindAlbum(dh){
  const trk=dh.querySelector('.trk');if(!trk)return;
  const dots=()=>dh.querySelectorAll('.dots i');
  const upd=()=>{const n=trk.children.length,w=trk.clientWidth||1,i=Math.min(n-1,Math.max(0,Math.round(trk.scrollLeft/w)));
    const d=dots();if(d.length!==n){const box=dh.querySelector('.dots');if(box)box.innerHTML=Array.from({length:n},()=>'<i></i>').join('');if(n<2){dh.querySelectorAll('.ar,.dots').forEach(x=>x.style.display='none')}}
    dots().forEach((x,k)=>x.classList.toggle('on',k===i));fit(i);return i};
  const fit=i=>{const sl=trk.children[i];if(sl&&sl.offsetHeight)trk.style.height=sl.offsetHeight+'px'};
  trk.querySelectorAll('img').forEach(im=>{if(!im.complete)im.addEventListener('load',()=>upd())});
  trk.addEventListener('scroll',upd,{passive:true});
  const go=d=>{const n=trk.children.length,i=Math.min(n-1,Math.max(0,upd()+d));trk.scrollTo({left:i*trk.clientWidth,behavior:'smooth'})};
  const l=dh.querySelector('.ar.l'),r=dh.querySelector('.ar.r');if(l)l.onclick=()=>go(-1);if(r)r.onclick=()=>go(1);
  setTimeout(upd,100);setTimeout(upd,700)}
function probeImg(u){return new Promise(res=>{const i=new Image();i.onload=()=>res(true);i.onerror=()=>res(false);i.src=u})}
async function probePlace(dh,e){
  const base='img/places/'+slug(e.title),found=[];
  for(let n=1;n<=6;n++){const u=base+'-'+n+'.jpg';if(await probeImg(u))found.push(u);else break}
  if(!found.length){const u=base+'.jpg';if(await probeImg(u))found.push(u)}
  if(!found.length||!dh.isConnected)return;
  const ph=dh.querySelector('.ov');
  dh.classList.remove('noimg');
  const tmp=document.createElement('div');
  tmp.innerHTML=found.length>1?albumHtml(found,e.title):`<img src="${esc(found[0])}" alt="${esc(e.title)}">`;
  dh.insertBefore(tmp.firstElementChild,ph);
  if(found.length>1)bindAlbum(dh)}

let mapJson=null;
async function setMapBtn(e,fb){
  let u=(e.mapUrl||'').trim(),ab=(e.about||'').trim();
  if(!/^https?:\/\//i.test(u)||!ab){
    try{if(!mapJson)mapJson=await (await fetch('data/places-map.json',{cache:'no-cache'})).json()}catch(_){mapJson={}}
    let j=mapJson[slug(e.title)];if(typeof j==='string')j={map:j};j=j||{};
    const xe=(extras||[]).find(x=>x&&slug(x.title||'')===slug(e.title));if(xe)j={map:j.map||xe.map,about:j.about||xe.about};
    if(!/^https?:\/\//i.test(u))u=String(j.map||'').trim();
    if(!ab)ab=String(j.about||'').trim();
  }
  if(!ab&&fb)ab=fb.split('\n').map(l=>l.replace(/\t+/g,' ').trim()).filter(Boolean).join('\n');
  const b=document.getElementById('mapbtn');
  if(b&&/^https?:\/\//i.test(u)){b.href=u;b.style.display=''}
  const a=document.getElementById('aboutbox');
  if(a&&ab){a.querySelector('p').textContent=ab;a.style.display=''}}
function renderDetail(e){
  const S=e.icon?Object.assign({},SECTIONS[e.section],{icon:e.icon}):SECTIONS[e.section];
  const wa=waHref(e.whatsapp);
  let h=`<header><button class="ib" id="back" aria-label="رجوع">→</button><h1>${esc(e.sectionLabel||S.label)}</h1></header><main>`;
  const urls=String(e.image||'').split(/[\n|,]+/).map(x=>fixPhoto(x)).filter(Boolean);
  const isPlace=e.section==='places';
  const full=String(e.description||'').trim();
  const isLong=isPlace&&(full.length>120||full.includes('\n'));
  let strip=full;
  if(isLong){const m=full.split(/[.!؟?\n]/)[0].trim();strip=m.length>110?m.slice(0,110).replace(/\s+\S*$/,'')+'…':m}
  const cap=`<div class="cap"><h3>${esc(e.title)}</h3>${strip?`<p>${esc(strip)}</p>`:''}</div>`;
  const one=img=>`<img src="${esc(img)}" alt="${esc(e.title)}" loading="lazy" onerror="this.closest('.dhero').classList.add('noimg');this.remove()">`;
  const cov=(e._covers||[]).filter(Boolean);window._covList=cov;
  if(cov.length){
    h+=`<div class="dhero" id="dh" style="background:${S.tint}"><div class="covbox"><img id="covimg" src="${esc(cov[0])}" alt="${esc(e.title)}" loading="lazy"></div><div class="ov"></div><div class="ph">${S.icon}</div>${cap}</div>`;
  }else if(isPlace&&urls.length>1){
    h+=`<div class="dhero" id="dh" style="background:${S.tint}">${albumHtml(urls,e.title)}<div class="ov"></div><div class="ph">${S.icon}</div>${cap}</div>`;
  }else if(isPlace&&!urls.length){
    h+=`<div class="dhero noimg" id="dh" style="background:${S.tint}"><div class="ov"></div><div class="ph">${S.icon}</div>${cap}</div>`;
  }else{
    const img=urls[0]||('img/'+e.section+'/'+slug(e.title)+'.jpg');
    h+=`<div class="dhero" style="background:${S.tint}">${one(img)}<div class="ov"></div><div class="ph">${S.icon}</div>${cap}</div>`;
  }
  h+=ohPill(e,st.detail);
  if(e.stream)h+=`<div class="radio" id="rdbox"><button class="btn f" id="rdbtn">▶ اسمع البث المباشر</button><div class="rdst" id="rdst">بث مباشر من القاهرة</div>${e.page?`<a class="btn o" id="rdpage" href="${esc(e.page)}" target="_blank" rel="noopener">فتح في الموقع الرسمي</a>`:''}</div>`;
  if(isPlace)h+=`<a class="btn f" id="mapbtn" href="#" target="_blank" rel="noopener" style="display:none">🗺️ افتح على الخريطة</a>`;
  if(isPlace)h+=`<section class="about" id="aboutbox" style="display:none"><h2>عن المكان</h2><p></p></section>`;
  if(e.hours)h+=infoRow('🕐','المواعيد',e.hours);
  if(e.location)h+=infoRow('📍',e.section==='trades'?'الورشة':'المكان',e.location);
  if(!e.drivers&&e.driver)h+=infoRow('👤','السائق',e.driver);
  if(e.route)h+=infoRow('🛣️','خط السير',e.route);
  if(e.fare)h+=infoRow('💰','الأجرة',e.fare);
  if(e.drivers){h+=`<h2 class="drh">السواقين</h2>`;e.drivers.forEach(d=>{const dps=[d.phone,d.phone2].map(x=>String(x||'').trim()).filter(Boolean),dwa=d.whatsapp?waHref(d.whatsapp):'';h+=`<div class="drv"><div class="dn">👤 ${esc(d.name||'سواق')}</div>`+dps.map((p,k)=>`<a class="btn ${k?'o':'f'}" href="${esc(telHref(p))}" style="margin-bottom:8px">📞 اتصل&nbsp;<span dir=ltr>${esc(fmtPhone(p))}</span></a>`).join('')+(dwa?`<a class="btn o" href="${esc(dwa)}" target="_blank" rel="noopener" style="margin-bottom:8px">💬 تواصل عبر واتساب&nbsp;<span dir=ltr>${esc(fmtPhone(d.whatsapp))}</span></a>`:'')+`</div>`})}
  const phones=e.drivers?[]:[e.phone,e.phone2].map(x=>String(x||'').trim()).filter(Boolean);
  phones.forEach((p,k)=>{h+=`<a class="btn ${k?'o':'f'}" href="${esc(telHref(p))}">📞 اتصل&nbsp;<span dir=ltr>${esc(fmtPhone(p))}</span></a>`});
  if(phones.length===1)h+=`<button class="btn o" id="cp">⧉ نسخ الرقم</button>`;
  if(wa&&!e.drivers)h+=`<a class="btn o" href="${esc(wa)}" target="_blank" rel="noopener">💬 تواصل عبر واتساب&nbsp;<span dir=ltr>${esc(fmtPhone(e.whatsapp))}</span></a>`;
  h+=rateBlock(e);
  h+='</main>';$.innerHTML=h;startCoverFlip();try{miniRadio()}catch(e){}
  document.getElementById('back').onclick=()=>history.back();
  wireTheme();wireSnd();wireRadio(e);
  if(isPlace)setMapBtn(e,isLong?full:'');
  if(isPlace){const dh=document.getElementById('dh');if(dh){if(urls.length>1)bindAlbum(dh);else if(!urls.length)probePlace(dh,e)}}
  try{wireRate(e)}catch(_){}
  const cp=document.getElementById('cp');
  if(cp)cp.onclick=async()=>{const pn=fmtPhone(phones[0]||'');try{await navigator.clipboard.writeText(pn)}catch(_){const t=document.createElement('textarea');t.value=pn;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}toast('تم نسخ الرقم')}}
// ====== تحديث تلقائي كل 30 ثانية (والصفحة ظاهرة) ======
let pollDelay=30000,pollBusy=false,pollT=null,lastTouch=Date.now(),lastDataAt=0;
['touchstart','click','keydown','scroll','mousemove'].forEach(ev=>window.addEventListener(ev,()=>{lastTouch=Date.now()},{passive:true}));
function schedulePoll(d){clearTimeout(pollT);pollT=setTimeout(pollTick,d)}
async function pollTick(force){
  if(document.hidden&&!force){clearTimeout(pollT);return false} // التطبيق مش ظاهر: مفيش أي طلب بيانات
  if(pollBusy||st.loading){schedulePoll(force?1500:pollDelay);return false}
  if(!force&&Date.now()-lastTouch>30*60000){schedulePoll(pollDelay);return false}
  pollBusy=true;let ok=false;
  try{
    const f0=FAILS,hubBefore=JSON.stringify(hub),galBefore=JSON.stringify(gal),cityBefore=CITY;
    await loadHub();
    await loadGallery();
    const d=await loadFromSheet();
    ok=!!(d&&FAILS===f0);
    const hubChanged=JSON.stringify(hub)!==hubBefore;
    const cityChanged=CITY!==cityBefore;
    const galChanged=JSON.stringify(gal)!==galBefore; // صور جديدة في تبويب «صور القرية»
    let dataChanged=false;
    if(ok){
      const next=withExtras(d);
      dataChanged=JSON.stringify(next)!==JSON.stringify(entries);
      if(dataChanged){
        const cur=st.detail!=null?entries[st.detail]:null;
        entries=next;try{localStorage.setItem('cg-data',JSON.stringify(d));localStorage.setItem('cg-city',CITY)}catch(e){}
        if(st.detail!=null){const i=cur?entries.findIndex(e=>e.section===cur.section&&e.title===cur.title):-1;st.detail=i>=0?i:null;try{history.replaceState({s:st.section,d:st.detail},'')}catch(e){}}
      }
      pollDelay=30000;lastDataAt=Date.now();
    }else pollDelay=force?8000:Math.min(pollDelay*2,120000);
    if(cityChanged)try{localStorage.setItem('cg-city',CITY)}catch(e){}
    updateBadge();
    if((dataChanged||hubChanged||galChanged||cityChanged)&&!st.prayers&&!st.nd){const y=window.scrollY;render();window.scrollTo(0,y)}
  }catch(e){pollDelay=force?8000:Math.min(pollDelay*2,120000)}
  pollBusy=false;if(!document.hidden)schedulePoll(pollDelay);return ok}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){clearTimeout(pollT);stopMotion();return}
  lastTouch=Date.now();startMotion();updateBadge();
  if(Date.now()-lastDataAt>=25000)refreshNow(true);else schedulePoll(1200)});
// ====== أول ما النت يرجع: تحديث فوري من غير إعادة تحميل ولا ما الصفحة تتحرك ======
const syncEl=document.getElementById('synctag');let syncHideT=null,syncWaitT=null;
function syncTag(t){if(!syncEl)return;clearTimeout(syncHideT);if(!t){syncEl.classList.remove('on');syncHideT=setTimeout(()=>{syncEl.textContent=''},250);return}syncEl.textContent=t;syncEl.classList.add('on')}
function refreshNow(quiet){
  if(pollBusy||st.loading){schedulePoll(1500);return}
  clearTimeout(pollT);
  if(quiet){pollTick(true);return}
  syncTag('بيتحدّث…');
  pollTick(true).then(ok=>{if(ok){syncTag('محدّث');syncHideT=setTimeout(()=>syncTag(null),1800)}else{syncTag(null)}})}
function syncNow(){refreshNow(false)}
window.addEventListener('online',()=>{lastTouch=Date.now();clearTimeout(syncWaitT);if(document.hidden){schedulePoll(1500);return}syncWaitT=setTimeout(syncNow,300)});
window.addEventListener('offline',()=>{clearTimeout(syncWaitT);syncTag(null)});
render();
// ====== بديل الإيموجي: لو الجهاز مفيهوش خط إيموجي نعرض أيقونات SVG ======
(function(){
  const P={
    '🏠':'<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    '🚌':'<rect x="4" y="3" width="16" height="14" rx="2"/><path d="M4 11h16M8 21v-4M16 21v-4"/><circle cx="8" cy="14" r=".7"/><circle cx="16" cy="14" r=".7"/>',
    '📞':'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    '📍':'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    '📰':'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h6M7 12h10M7 16h10"/>',
    '🏪':'<path d="M3 9l1-5h16l1 5M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M5 12v8h14v-8M10 20v-5h4v5"/>',
    '🛠':'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    '🛺':'<path d="M3 17v-4l2-5h9l4 5v4"/><path d="M3 13h15"/><circle cx="7" cy="18" r="2"/><circle cx="16" cy="18" r="2"/>',
    '🛎':'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/>',
    '📇':'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M15 9h3M15 13h3M6 16c.5-2 5.5-2 6 0"/>',
    '🕌':'<path d="M4 21v-8h16v8M6 13a6 6 0 0 1 12 0M12 3v4M2 21h20"/>',
    '🌙':'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    '🏷':'<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1"/>',
    '📤':'<path d="M4 12v8h16v-8M16 6l-4-4-4 4M12 2v13"/>',
    '⬇':'<path d="M4 12v8h16v-8M8 11l4 4 4-4M12 3v12"/>',
    '🔗':'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    '🗺':'<path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4zM8 2v16M16 6v16"/>',
    '👤':'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    '🛣':'<path d="M8 3L5 21M16 3l3 18M12 4v3M12 10v4M12 17v3"/>',
    '💰':'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M15 9.5c-1-1-5-1.5-5 .8 0 3 5 1.7 5 4.2 0 2-4 2.3-5.2 1"/>',
    '💬':'<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.4A8 8 0 1 1 21 12z"/>'
  };
  const keys=Object.keys(P);
  const RE=new RegExp('('+keys.join('|')+')\\uFE0F?','g');
  function supported(){
    try{
      if(/[?&]noemoji=1/.test(location.search))return false;
      const c=document.createElement('canvas');c.width=c.height=40;
      const x=c.getContext('2d',{willReadFrequently:true});if(!x)return true;
      x.textBaseline='top';x.font='28px sans-serif';x.fillText('\u{1F3E0}\u{1F68C}',2,2);
      const d=x.getImageData(0,0,40,40).data;
      for(let i=0;i<d.length;i+=4){if(d[i+3]>40&&Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2])>45)return true}
      return false}catch(e){return true}}
  if(supported())return;
  const st=document.createElement('style');
  st.textContent='nav button.on .svgi{color:#fff}.sec .i .svgi{color:#152C52}.svgi{display:inline-flex;vertical-align:-.15em;width:1.1em;height:1.1em}.svgi svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}';
  document.head.appendChild(st);
  const root=document.getElementById('app');
  const mo=new MutationObserver(run);
  function run(){
    mo.disconnect();
    try{
      const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const list=[];
      while(w.nextNode()){RE.lastIndex=0;if(RE.test(w.currentNode.nodeValue))list.push(w.currentNode)}
      list.forEach(n=>{
        const t=n.nodeValue,f=document.createDocumentFragment();let last=0,m;RE.lastIndex=0;
        while((m=RE.exec(t))){
          if(m.index>last)f.appendChild(document.createTextNode(t.slice(last,m.index)));
          const sp=document.createElement('span');sp.className='svgi';sp.setAttribute('aria-hidden','true');
          sp.innerHTML='<svg viewBox="0 0 24 24">'+P[m[1]]+'</svg>';f.appendChild(sp);last=m.index+m[0].length}
        if(last<t.length)f.appendChild(document.createTextNode(t.slice(last)));
        n.parentNode.replaceChild(f,n)})
    }finally{mo.observe(root,{childList:true,subtree:true,characterData:true})}}
  run();
})();
openDeepLink();
reload();schedulePoll(30000);
let waitingSW=null,reloading=false;
function showUpdateBanner(){if(document.getElementById('updb'))return;const d=document.createElement('button');d.id='updb';d.textContent='فيه تحديث جديد، اضغط للتحديث';d.onclick=()=>{if(waitingSW)waitingSW.postMessage('skipWaiting')};document.body.appendChild(d)}
if('serviceWorker' in navigator){
  window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').then(reg=>{
    reg.addEventListener('updatefound',()=>{const w=reg.installing;if(!w)return;w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller){waitingSW=w;showUpdateBanner()}})});
  }).catch(()=>{})});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(reloading)return;reloading=true;location.reload()});
}
