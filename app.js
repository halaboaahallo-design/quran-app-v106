var AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const NZ=t=>String(t).replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').toLowerCase();
try{if(!localStorage.getItem('palv3')){/* v65L: the one-time migration to green must not overwrite a palette the user already picked (a fresh profile reset every theme to green) */ if(!localStorage.getItem('pal'))localStorage.setItem('pal','g');localStorage.setItem('palv3','1')}}catch(e){}
window.__isP=()=>matchMedia('(orientation:portrait)').matches||matchMedia('(hover:hover) and (pointer:fine)').matches;
/* v56zj: fit the page into the frame's real height in every orientation; when the readable floor is reached, scroll instead of shrinking further */
window.__fitLand=(m)=>{try{if(!m)return;const R=document.documentElement;const land=R.classList.contains('lsc')||matchMedia('(orientation:landscape)').matches;if(!land)return;
 const fsOf=x=>parseFloat(x.style.fontSize)||parseFloat(getComputedStyle(x).fontSize)||0;
 const nodes=[...m.querySelectorAll('.ln,.sbn,.bsm')].map(x=>({x,f:fsOf(x)})).filter(o=>o.f>0);if(!nodes.length)return;
 const set=k=>nodes.forEach(o=>o.x.style.fontSize=(o.f*k)+'px');
 const fits=()=>m.scrollHeight<=m.clientHeight+2;if(fits())return;
 let k2=1,ok=false;for(let i=0;i<6;i++){k2-=.02;set(k2);if(fits()){ok=true;break}}
 if(!ok){set(1);m.classList.add('scr')}}catch(e){}};
window.__fitH=(m)=>{if(!m)return;if(!document.documentElement.classList.contains('rd'))return;m.classList.remove('scr');
 const R=document.documentElement;
 const land=R.classList.contains('lsc')||matchMedia('(orientation:landscape)').matches;
 const fsOf=x=>parseFloat(x.style.fontSize)||parseFloat(getComputedStyle(x).fontSize)||0;
 const nodes=[...m.querySelectorAll('.ln,.sbn,.bsm')].map(x=>({x,f:fsOf(x)})).filter(o=>o.f>0);
 const set=k=>nodes.forEach(o=>o.x.style.fontSize=(o.f*k)+'px');
 const fits=()=>m.scrollHeight<=m.clientHeight+2;
 if(!nodes.length||fits())return;
 /* v56zp: portrait is zi's own two passes inside fit() (3% steps, max 40 then max 30, .tight from the second step). Nothing is added here. */
 if(!land)return;
 /* landscape: a small shrink is fine; a big one would wreck the line spacing, so scroll instead */
 let k=1,ok=false;
 for(let i=0;i<6;i++){k-=.02;set(k);if(fits()){ok=true;break}}
 if(!ok){set(1);m.classList.add('scr')}};
const setHash=v=>{try{history.replaceState(history.state,'','#'+v)}catch(e){location.hash=v}};
const H0=location.hash;
const API='https://api.alquran.cloud/v1';
const RC=1;const RECITERS=[['ar.alafasy','مشاري العفاسي'],['ar.abdulbasitmurattal','عبد الباسط عبد الصمد (مرتل)'],['ar.husary','محمود خليل الحصري'],['ar.minshawi','محمد صديق المنشاوي'],['ar.abdurrahmaansudais','عبد الرحمن السديس'],['ar.mahermuaiqly','ماهر المعيقلي']];
const $=s=>document.querySelector(s)||{},app=document.querySelector('#app');
const ls=(k,d)=>JSON.parse(localStorage.getItem(k)||JSON.stringify(d));


/* v56zAL: read and audio are declared here, assigned further down; the duplicate definitions are gone. */
var read,audio,toggleFav,favs;
let reciter=localStorage.getItem('reciter')||'ar.alafasy',fav=ls('fav',[]),last=ls('last',null);
let surahs=null;
const MDN=new Set([2,3,4,5,8,9,13,22,24,33,47,48,49,55,57,58,59,60,61,62,63,64,65,66,76,98,99,110]);const TY=n=>MDN.has(+n)?'مدنية':'مكية';
async function getSurahs(){if(!surahs){try{surahs=await (await fetch('surahs.json')).json()}catch(e){const r=await fetch(API+'/surah');surahs=(await r.json()).data}}return surahs}
function show(t,a){document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t==t));return ({home,surahs:listSurahs,audio,books,fav:favs,read})[t]?.(a)}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>show(b.dataset.t));
function home(){app.innerHTML=`<div class=hero>بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div><div class=card><h3>السلام عليكم</h3><p>اقرأ القرآن واستمع إلى التلاوات وتصفح الكتب.</p></div>
${last?`<div class=card><b>تابع القراءة</b><div class=item onclick="show('read',${last})">سورة رقم ${last}</div></div>`:''}
<div class=grid><button class=btn onclick="show('surahs')">المصحف</button><button class=btn onclick="show('audio')">الصوتيات</button><button class=btn onclick="show('books')">الكتب</button><button class=btn onclick="show('fav')">المفضلة</button></div>`}
async function listSurahs(){app.innerHTML='<div class=card><input id=q placeholder="ابحث عن سورة"><div id=l>جارٍ التحميل...</div></div>';const s=await getSurahs();window.__SPm=window.__SPm||{};try{const P=(await tzLoad()).pages;for(let n=1;n<=114;n++){let p=1;for(let i=0;i<P.length;i++){if(P[i][0]<n||(P[i][0]==n&&P[i][1]<=1))p=i+1;else break}__SPm[n]=p}}catch(e){}const draw=f=>$('#l').innerHTML=s.filter(x=>NZ(x.name).includes(NZ(f))||String(x.number)==String(f).trim()||x.englishName.toLowerCase().includes(f.toLowerCase())).map(x=>`<div class=item onclick="show('read',${x.number})"><span>${AR(x.number)}. ${x.name} <small class=sty>${TY(x.number)}</small></span><span class=sti>${__SPm[x.number]?`<small class=nb>صفحة ${AR(__SPm[x.number])}</small>`:''}<small class=nb>${AR(x.numberOfAyahs)} آية</small></span></div>`).join('');draw('');$('#q').oninput=e=>draw(e.target.value)}
/* v56zAL: the reader page, restored as one player. It renders the surah text and a reciter select wired by
   recWire() to the live mp3quran player (playSurah). No second audio implementation, no islamic.network path. */
read=async function(n){last=n;localStorage.setItem('last',n);app.innerHTML='جارٍ التحميل...';const r=await fetch(`${API}/surah/${n}/quran-uthmani`);const d=(await r.json()).data;
app.innerHTML=`<div class=card><h2 style="text-align:center">${d.name}</h2><select id=rc></select><audio id=au controls controlsList="nodownload" preload=none></audio><div id=aerr class=sub>اختر القارئ ثم اضغط تشغيل. مصدر الصوت: mp3quran.net</div></div>
<div class="card ayah">${d.ayahs.map(a=>`${a.text} <span class=num>﴿${AR(a.numberInSurah)}﴾</span><button class=star onclick="toggleFav(${a.number},'${d.name} - آية ${AR(a.numberInSurah)}')">${fav.find(f=>f.id==a.number)?'★':'☆'}</button> `).join('')}</div>`;
try{await recWire(n,'rc')}catch(err){const e=document.querySelector('#aerr');if(e)e.textContent='تعذّر تحميل قائمة القرّاء. تحقق من الاتصال ثم أعد المحاولة.'}};
function toggleFav(id,t){const i=fav.findIndex(f=>f.id==id);i<0?fav.push({id,t}):fav.splice(i,1);localStorage.setItem('fav',JSON.stringify(fav));show('read',last)}
function favs(){app.innerHTML=`<div class=card><h3>المفضلة</h3>${fav.length?fav.map(f=>`<div class=item>${f.t}</div>`).join(''):'لا توجد آيات محفوظة بعد.'}</div>`}
async function books(){app.innerHTML='<div class=card>جارٍ التحميل...</div>';const b=await (await fetch('books.json')).json();const cats=[...new Set(b.map(x=>x.cat))];app.innerHTML=`<div class=card><h3>المكتبة</h3><p class=sub>روابط إلى صفحات الكتب الرسمية على موقع «إسلام هاوس» (islamhouse.com) مع ذكر المصدر. لا ننسخ نصوص الكتب ولا نستضيفها، وتُفتح من موقعها الأصلي.</p></div>`+cats.map(c=>`<div class=sech>${c}</div>`+b.filter(x=>x.cat==c).map(x=>x.soon?`<div class="card item"><span>قريبًا إن شاء الله<br><small class=sub>لم نجد بعد كتابًا مناسبًا بترخيص واضح في هذا القسم</small></span><span class=badge>قريبًا</span></div>`:`<a class="card item" style="display:flex;text-decoration:none;color:inherit" href="${x.url}" target="_blank" rel="noopener noreferrer"><span><b>${x.t}</b><br><small class=sub>${x.a} • المصدر: ${x.url.includes('sunnah.com')?'sunnah.com':'islamhouse.com'}</small></span><span>◀</span></a>`).join('')).join('')+`<div class=sub style="text-align:center;margin-top:8px">التفاصيل في صفحة المصادر.</div>`}
/* v56zAL: the first route runs after the module-level assignments (read/audio are assigned further down) */
setTimeout(function(){const h=location.hash.slice(1).split('/');show(h[0]||'home',h[1])},0)

async function extraAudio(){const e=document.querySelector('#ex');if(e)e.remove()}

const CITIES=[['Alexandria','Egypt','الإسكندرية',5,31.2,29.92],['Cairo','Egypt','القاهرة',5,30.04,31.24],['Damascus','Syria','دمشق',3,33.51,36.29],['Aleppo','Syria','حلب',3,36.2,37.16],['Amman','Jordan','عمّان',23,31.95,35.93],['Makkah','Saudi Arabia','مكة المكرمة',4,21.42,39.83],['Madinah','Saudi Arabia','المدينة المنورة',4,24.47,39.61],['Riyadh','Saudi Arabia','الرياض',4,24.71,46.68],['Istanbul','Turkey','إسطنبول',13,41.01,28.98],['Beirut','Lebanon','بيروت',3,33.89,35.5],
['Berlin','Germany','برلين (ألمانيا)',13,52.52,13.4],['Cologne','Germany','كولن (ألمانيا)',13,50.94,6.96],['Munich','Germany','ميونخ (ألمانيا)',13,48.14,11.58],['Hamburg','Germany','هامبورغ (ألمانيا)',13,53.55,9.99],['Frankfurt','Germany','فرانكفورت (ألمانيا)',13,50.11,8.68],['Stuttgart','Germany','شتوتغارت (ألمانيا)',13,48.78,9.18],
['Ankara','Turkey','أنقرة',13,39.93,32.86],['Jeddah','Saudi Arabia','جدة',4,21.54,39.17],['Dubai','UAE','دبي',16,25.2,55.27],['Abu Dhabi','UAE','أبوظبي',16,24.45,54.38],['Doha','Qatar','الدوحة',10,25.29,51.53],['Kuwait City','Kuwait','مدينة الكويت',9,29.38,47.99],['Manama','Bahrain','المنامة',10,26.23,50.59],['Muscat','Oman','مسقط',8,23.59,58.41],
['Casablanca','Morocco','الدار البيضاء',21,33.57,-7.59],['Rabat','Morocco','الرباط',21,34.02,-6.84],['Algiers','Algeria','الجزائر العاصمة',19,36.75,3.06],['Tunis','Tunisia','تونس العاصمة',18,36.81,10.18],['Tripoli','Libya','طرابلس (ليبيا)',5,32.89,13.19],['Khartoum','Sudan','الخرطوم',5,15.5,32.56],['Baghdad','Iraq','بغداد',3,33.31,44.37],['Jerusalem','Palestine','القدس',3,31.77,35.21],
['Paris','France','باريس',12,48.86,2.35],['Marseille','France','مرسيليا',12,43.3,5.37],['London','UK','لندن',15,51.51,-0.13],['Birmingham','UK','برمنغهام',15,52.49,-1.89],['New York','USA','نيويورك',2,40.71,-74.01],['Toronto','Canada','تورونتو',2,43.65,-79.38],['Karachi','Pakistan','كراتشي',1,24.86,67.01],['Jakarta','Indonesia','جاكرتا',20,-6.2,106.85],['Kuala Lumpur','Malaysia','كوالالمبور',17,3.14,101.69],['Singapore','Singapore','سنغافورة',11,1.35,103.82]];
const ANCH=[[24.09,32.9,5],[25.7,32.64,5],[27.9,34.3,5],[31.26,32.3,5],[26.43,50.1,4],[18.22,42.5,4],[28.38,36.57,4],[38.42,27.14,13],[37.0,35.32,13],[39.9,41.27,13],[37.91,40.24,13],[41.0,39.72,13],[37.07,37.38,13],[48.37,10.9,13],[51.34,12.37,13],[51.23,6.78,13],[49.45,11.08,13],[52.37,9.73,13],[53.08,8.8,13],[49.0,8.4,13],[45.76,4.84,12],[43.6,1.44,12],[47.22,-1.55,12],[50.63,3.06,12],[48.58,7.75,12],[53.48,-2.24,15],[55.95,-3.19,15],[53.8,-1.55,15],[51.45,-2.59,15],[53.35,-6.26,15]];
const PM={0:'الجعفرية (قم)',1:'جامعة العلوم الإسلامية بكراتشي',2:'ISNA (أمريكا الشمالية)',3:'رابطة العالم الإسلامي',4:'أم القرى (السعودية)',5:'الهيئة المصرية العامة للمساحة',8:'منطقة الخليج',9:'الكويت',10:'قطر',11:'سنغافورة (MUIS)',12:'اتحاد المنظمات الإسلامية بفرنسا (UOIF)',13:'ديانت (رسمية في تركيا)',15:'رؤية الهلال (Moonsighting)',16:'دبي',17:'ماليزيا (JAKIM)',18:'تونس',19:'الجزائر',20:'إندونيسيا',21:'المغرب',23:'الأردن'};
const hav=(a,b,c,d)=>{const r=Math.PI/180,x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 12742*Math.asin(Math.sqrt(x))};
function pmAuto(la,lo){let b=3,bd=1e9;for(const a of CITIES.map(c=>[c[4],c[5],c[3]]).concat(ANCH)){const d=hav(la,lo,a[0],a[1]);if(d<bd){bd=d;b=a[2]}}return bd<350?b:3}
/* v62s: the same search, but it also says how far the nearest known place is, so the prayer screen can
   name the method it actually used and the reason for it. A time computed by an unnamed method is not shown. */
function pmNear(la,lo){let b=3,bd=1e9,bn='';for(const a of CITIES.map(c=>[c[4],c[5],c[3],c[2]]).concat(ANCH.map(a=>[a[0],a[1],a[2],''])) ){const d=hav(la,lo,a[0],a[1]);if(d<bd){bd=d;b=a[2];bn=a[3]}}return {m:b,km:Math.round(bd),near:bn}}
const PN=[['Fajr','الفجر'],['Sunrise','الشروق'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']];
const dstr=()=>{const d=new Date();return `${String(d.getDate()).padStart(2,'0')}-${String(d.getMonth()+1).padStart(2,'0')}-${d.getFullYear()}`};
/* v62s: every number the prayer sheet prints goes through the app's Arabic-Indic formatter */
const arNum=v=>String(v==null?'':v).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[+d]);
async function loadPrayer(){
 const box=document.querySelector('#pt');if(!box)return;
 /* v81: no silent default city. Until he picks one, the card asks for the device position; if the
    position is refused the card says so and offers the list instead of showing another city's times. */
 let city=localStorage.getItem('city')||'gps';
 box.innerHTML=`<h3>مواقيت الصلاة</h3><select id=csel>${CITIES.map((c,i)=>`<option value=${i} ${i==city?'selected':''}>${c[2]}</option>`).join('')}<option value=gps ${city=='gps'?'selected':''}>موقعي الحالي</option></select><div id=pb>جارٍ التحميل...</div>`;
 document.querySelector('#csel').onchange=e=>{localStorage.setItem('city',e.target.value);localStorage.removeItem('pm');loadPrayer()};
 try{
  let la,lo,auto;
  let akm=null,anear='';
  /* v84: «موقعي الحالي» ما يسيبش المستخدم على كارت خطأ. لو الإذن مرفوض أو مفيش قراءة،
     ننزل على آخر مدينة استُخدمت، وبعدها الإسكندرية. الشيت لازم يحلّ دايمًا. */
  let usedCity=city,geoFail=false;
  if(city=='gps'){
    try{
      const p=await new Promise((ok,no)=>navigator.geolocation.getCurrentPosition(ok,no,{timeout:8000,maximumAge:600000}));
      la=+p.coords.latitude.toFixed(2);lo=+p.coords.longitude.toFixed(2);
      const nr=pmNear(la,lo);auto=(nr.km<350?nr.m:3);akm=nr.km;anear=(nr.km<350?nr.near:'');
    }catch(_g){geoFail=true;const fb=localStorage.getItem('lastcity');usedCity=(fb&&fb!='gps'&&CITIES[fb])?fb:'0'}
  }
  if(city!='gps'||geoFail){const c=CITIES[usedCity]||CITIES[0];la=c[4];lo=c[5];auto=c[3];if(usedCity!=city)city=usedCity}
  const geoNote=geoFail?(' · تعذّر تحديد موقعك — عرضنا مواقيت '+((CITIES[usedCity]||CITIES[0])[2])):'';
  try{localStorage.setItem('lastcity',city)}catch(_l){}
  const ch=localStorage.getItem('pm')||'',m=(ch!==''&&PM[ch]!=null)?+ch:auto,hl=la>48.6,pl=hl?(localStorage.getItem('pl')||''):'';
  const url=`https://api.aladhan.com/v1/timings/${dstr()}?latitude=${la}&longitude=${lo}&method=${m}${pl?'&latitudeAdjustmentMethod='+pl:''}`,key=`pt2-${m}-${pl}-${la}-${lo}-${dstr()}`;
  /* v81: a cached payload is used only if it was computed for this latitude, this longitude, this
     method and this date. Anything else is refetched, so a time can never be shown for a place or a day
     it was not computed for. */
  let d=localStorage.getItem(key);if(d){try{d=JSON.parse(d);var _m=d&&d.meta||{},_ok=_m.latitude!=null?Math.abs(+_m.latitude-la)<0.02&&Math.abs(+_m.longitude-lo)<0.02:(_m.latitude==null);
     var _dt=(_m.date&&_m.date.gregorian&&_m.date.gregorian.date)||'';
     if(!d||!d.timings||!_ok||(_dt&&_dt!==dstr())){d=null;localStorage.removeItem(key)}}catch(e){d=null}}
  if(!d){d=(await (await fetch(url)).json()).data;if(!d||!d.timings)throw 0;localStorage.setItem(key,JSON.stringify(d))}
  const t=d.timings,h=d.date.hijri,now=new Date(),cur=now.getHours()*60+now.getMinutes();
  const mn=s=>{const [a,b]=s.split(':');return +a*60+ +b};
  const nxt=PN.find(p=>mn(t[p[0]])>cur)||PN[0];
  const mo=now.getMonth()+1,dy=now.getDate(),summer=hl&&((mo==5&&dy>=15)||mo==6||mo==7);
  const pmo=Object.keys(PM).map(k=>`<option value="${k==auto?'':k}" ${k==m?'selected':''}>${PM[k]}${k==auto?' (الافتراضي لهذا المكان)':''}</option>`).join('');
  (document.querySelector('#pb')||{}).innerHTML=`<div class=sub>${h.weekday.ar.replace(/^الاحد$/,'الأحد')} ${arNum(h.day)} ${h.month.ar} ${arNum(h.year)} هـ · ${PM[m]||(d.meta&&d.meta.method&&d.meta.method.name)||''}${geoNote}${akm!=null?' · '+arNum(Math.round(akm))+' كم':''}</div>`+PN.map(p=>`<div class="pr ${p==nxt?'nx':''}"><span>${p[1]}</span><b><bdi>${arNum(t[p[0]])}</bdi></b></div>`).join('')+`<div class=pr2><span>الإمساك: <b><bdi>${arNum(t.Imsak)}</bdi></b></span><span>الإفطار: <b><bdi>${arNum(t.Maghrib)}</bdi></b></span></div><div class=sub>الصلاة القادمة: ${nxt[1]}${h.month.number==9?' • رمضان مبارك':''}</div><div class=pmbox><div class=sub id=pml>طريقة الحساب: <b>${PM[m]}</b> — ${(ch!=='')?'اخترتها أنت من القائمة تحت':(city=='gps'?((akm!=null&&akm>=350)?'موقعك بعيد عن مصر':'تلقائي حسب موقعك'+(anear?' — أقرب مدينة: '+anear:'')):'تلقائي لهذه المدينة')}${(m==15||(m==13&&la>45))?' (افتراضي مقترح وليس رسميًا، قارنه بتقويم مسجدك)':''}</div><label class=sub for=pmsel>غيّر طريقة الحساب لتطابق تقويم مسجدك</label><select id=pmsel>${pmo}</select>${hl?`<label class=sub for=plsel>التعامل مع الفجر والعشاء في العروض العالية</label><select id=plsel><option value="" ${pl==''?'selected':''}>حسب الزاوية (الافتراضي)</option><option value=2 ${pl=='2'?'selected':''}>سُبع الليل</option><option value=1 ${pl=='1'?'selected':''}>منتصف الليل</option></select>`:''}${summer?'<div class=pmwarn>تنبيه: في الصيف عند هذه العروض (منتصف مايو إلى نهاية يوليو) لا يختفي الشفق تمامًا، فالفجر والعشاء تقديريان ويختلفان بين الطرق بالساعة أو أكثر. قارنهما بتقويم مسجدك أو جهتك الدينية.</div>':''}</div>`;
  const ps=document.querySelector('#pmsel');if(ps)ps.onchange=e=>{if(e.target.value==='')localStorage.removeItem('pm');else localStorage.setItem('pm',e.target.value);loadPrayer()};
  const pq=document.querySelector('#plsel');if(pq)pq.onchange=e=>{localStorage.setItem('pl',e.target.value);loadPrayer()};
 }catch(e){if(!window.__pmRetry){window.__pmRetry=1;try{localStorage.setItem('city','0')}catch(_x){}return loadPrayer()}(function(){var pb=document.querySelector('#pb');if(!pb)return;
   pb.innerHTML='<h3>مواقيت الصلاة</h3><div class=sub>تعذّر تحميل المواقيت. اختر مدينة أو أعد المحاولة من هنا.</div>'+
    '<div class=pr2 style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:10px">'+
    '<select id=pbfix>'+CITIES.map(function(c,i){return '<option value='+i+'>'+c[2]+'</option>'}).join('')+'</select>'+
    '<button class=btn id=pbtry style="margin:0">إعادة المحاولة</button></div>';
   var sel=pb.querySelector('#pbfix'),tr=pb.querySelector('#pbtry');
   if(tr)tr.onclick=function(){window.__pmRetry=0;try{localStorage.setItem('city',sel?sel.value:'0')}catch(_e){}loadPrayer()};
   if(sel)sel.onchange=function(){window.__pmRetry=0;try{localStorage.setItem('city',sel.value)}catch(_e){}loadPrayer()};
  })()}
}
const _home=home;home=function(){_home();const hero=document.querySelector('.hero');if(hero){hero.insertAdjacentHTML('afterend','<div class=card id=pt></div>');loadPrayer()}};

const TJ={h:['#adb5bd','همزة وصل'],s:['#adb5bd','حرف ساكن'],l:['#adb5bd','لام شمسية'],n:['#ff922b','مد طبيعي'],p:['#ffc078','مد جائز'],m:['#ff6b9d','مد لازم'],o:['#ff6b9d','مد واجب'],q:['#74c0fc','قلقلة'],c:['#69db7c','إخفاء شفوي'],f:['#69db7c','إخفاء'],w:['#69db7c','إدغام شفوي'],i:['#66d9e8','إقلاب'],a:['#69db7c','إدغام بغنة'],u:['#69db7c','إدغام بلا غنة'],d:['#69db7c','إدغام متجانسين'],b:['#69db7c','إدغام متقاربين'],g:['#f783ac','غنة']};
const tjHtml=t=>t.replace(/\[([a-z])(?::\d+)?\[([^\]]*)\]/g,(m,c,x)=>TJ[c]?`<span style="color:${TJ[c][0]}">${x}</span>`:x);
let tjOn=false/* v56y: tajweed colours removed from the user-facing app; stored 'tj2' is ignored */,tfs=localStorage.getItem('tfs2')||'muyassar';
/* v56zAI: pages 1 and 2 are printed page images, not typeset. Each page has a plain and a tajweed
   rendering, so the toggle below only chooses which file loads. The typeset engine (pages 3-604) is
   not touched by it: tjOn stays false there exactly as v56y left it. */
const PGEXT='.png';
const PGDARK=['n','p','b','g'];   /* v84: الأخضر كمان على مجموعة الصفحات الغامقة — الورق جزء من الثيم */   /* the palettes that get the dark page set */
let twOn=(function(){try{return localStorage.getItem('tw2')==='1'}catch(e){return false}})();
window.__twOn=function(){return twOn};
window.__pgDark=function(){try{return PGDARK.indexOf(localStorage.getItem('pal')||'g')>=0}catch(e){return false}};
/* four files per page: plain/tajweed x light/dark, cropped from the same box, so only the src changes */
window.__pgImg=function(p){return 'pages/p'+p+'.jpg'};  /* v56zAJ: the publisher's page, unchanged */
window.__twSet=function(v){twOn=!!v;try{localStorage.setItem('tw2',twOn?'1':'0')}catch(e){}
 /* v65L: the colour switch and the picture set are the same switch. Writing the colour flag alone left the
    reader up to 900ms behind, so the toolbar could say "off" over a coloured page. */
 try{var _s=twOn?'tajweed':'plain';if(window.__setMushafSet&&localStorage.getItem('mushafSet')!==_s)window.__setMushafSet(_s);}catch(e){}
 try{const b=document.querySelector('#rtj');if(b){b.classList.toggle('on',twOn);b.setAttribute('aria-pressed',twOn?'true':'false')}}catch(e){}
 /* v65L: this re-renders the page after a tajweed switch. It ran with __rp still unset at boot, so
    mpage(0) clamped to page 1 and the app opened the mushaf instead of the home. Only re-render a page
    that is actually on screen. */
 try{if((+window.__rp||0)>0&&document.documentElement.classList.contains('rd'))mpage(window.__rp)}catch(e){}};
const TF={muyassar:['التفسير الميسر',''],'ar.jalalayn':['تفسير الجلالين','']};if(!TF[tfs]){tfs='muyassar';localStorage.setItem('tfs2','muyassar')}
const TFOPT=()=>Object.keys(TF).map(k=>`<option value="${k}" ${tfs==k?'selected':''}>${TF[k][0]}</option>`).join('');
read=async function(n){
 last=n;localStorage.setItem('last',n);app.innerHTML='جارٍ التحميل...';
 const ed='quran-uthmani';
 const d=(await (await fetch(`${API}/surah/${n}/${ed}`)).json()).data;
 let tf=null;
 const tfName=TF[tfs][0];
 app.innerHTML=`<div class=card><h2 style="text-align:center">${d.name}</h2><select id=rc></select><audio id=au controls controlsList="nodownload" preload=none></audio><div id=aerr class=sub></div>
 <div class=opts><select id=tfs>${TFOPT()}</select></div></div>
 <div class="card ayah">${d.ayahs.map(a=>`<span class=av onclick="tafsir(${n},${a.numberInSurah})">${a.text}</span> <span class=num>﴿${AR(a.numberInSurah)}﴾</span><button class=star onclick="toggleFav(${a.number},'${d.name} - آية ${AR(a.numberInSurah)}')">${fav.find(f=>f.id==a.number)?'★':'☆'}</button> `).join('')}</div><div id=tfbox class="card tf" style="display:none"></div>`;
 await recWire(n,'rc');
 $('#tfs').onchange=e=>{tfs=e.target.value;localStorage.setItem('tfs2',tfs)};
};
window.tfGet=async function(slug,n,a){const U=[`https://raw.githubusercontent.com/spa5k/tafsir_api/main/tafsir/${slug}/${n}/${a}.json`,`https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/${slug}/${n}/${a}.json`];let last=null;for(const u of U){try{const r=await fetch(u);if(!r.ok)throw new Error('http '+r.status);const j=await r.json();if(j&&String(j.text||'').trim().length>2)return j.text;last=new Error('empty')}catch(e){last=e}}throw last||new Error('tafsir')};
window.tfHdr=function(n,a){return `<div class=rdx><select aria-label="اختيار التفسير">${TFOPT()}</select>`
 +`<button class="btn" title="الآية السابقة" onclick="tfStep(${n},${a},-1)">◀ السابق</button>`
 +`<button class="btn" title="الآية التالية" onclick="tfStep(${n},${a},1)">التالي ▶</button>`
 +`<button class="btn cp" onclick="copyAyah(${n},${a})">نسخ</button>`
 +`<button class="btn cl" onclick="tfClose()">إغلاق</button></div>`};
/* v80: counts come from the app's own pagemap, never from a hard-coded table */
window.__tfCounts=async function(){if(window.__tfC)return window.__tfC;
 try{const d=await (await fetch('data/pagemap.json')).json();const m={};
  for(const pg in d)for(const k in d[pg]){const w=k.split(':');const s=+w[0],a=+w[1];if(!m[s]||a>m[s])m[s]=a;}
  window.__tfC=m;return m}catch(e){return null}};
window.tfClose=function(){const b=document.getElementById('tfbox');if(!b)return;b.style.display='none';b.classList.remove('tfopen')};
window.tfStep=async function(n,a,d){
 const m=await window.__tfCounts();if(!m)return;
 let N=n,A=a+d;
 if(A<1){N=n-1;A=m[N]||1}
 else if(A>(m[n]||286)){N=n+1;A=1}
 if(N<1||N>114)return;
 window.tafsir(N,A);
};
window.tfWire=function(b,n,a){const sl=b.querySelector('.rdx select');if(sl)sl.onchange=()=>{tfs=sl.value;localStorage.setItem('tfs2',tfs);tafsir(n,a)}};
window.tafsir=async function(n,a){
 /* v56zu: in the reader on a phone the sheet shows the whole page as ayah blocks */
 if(document.documentElement.classList.contains('rd')&&innerWidth<820&&window.__rdTfSheet)return window.__rdTfSheet(n,a);
 /* v56zx: on a wide screen the side panel shows the tafsir and the page stays visible beside it,
    so the bottom sheet must never cover the page there. */
 if(document.documentElement.classList.contains('rd')&&innerWidth>=1000&&window.__tfpw&&window.__tfpw(innerWidth)>0){
  /* v56zAD: opening the panel changes the page box, so the fit is redone once for the new box. */
  setTimeout(function(){try{window.__sv&&window.__sv();window.refit&&window.refit()}catch(e){}},40);
  try{const bx=document.getElementById('tfbox');if(bx)bx.style.display='none';
   localStorage.setItem('tfp','1');window.tfpDraw&&window.tfpDraw();
   let tries=0;const land=()=>{const P=document.getElementById('tfp'),b=P&&P.querySelector('#tfpb');
    const el=P&&P.querySelector('.tfpi[data-k="'+n+':'+a+'"]');
    if(b&&el){b.scrollTop=Math.max(0,el.offsetTop-b.offsetTop-8);el.classList.add('cur');return}
    if(++tries<30)setTimeout(land,120)};setTimeout(land,200)}catch(e){}
  return}
 const b=$('#tfbox');
 /* v80: a press opens, the same ayah again closes. It never closed before. */
 if(b.style.display!=='none'&&b.dataset.k===n+':'+a&&!window.__tfForce){b.style.display='none';b.classList.remove('tfopen');return}
 b.style.display='block';b.dataset.k=n+':'+a;b.classList.add('tfopen');b.innerHTML='جارٍ تحميل التفسير...';b.scrollIntoView({behavior:'smooth',block:'nearest'});
 try{let t,nm;
  if(tfs=='muyassar'){nm=TF[tfs][0];t=await window.__qeText(n,a)}
  else{nm='تفسير الجلالين';const k='jl'+n;let j=window[k];if(!j){j=(await (await fetch(`${API}/surah/${n}/ar.jalalayn`)).json()).data.ayahs;window[k]=j}t=j[a-1].text}
  t=String(t||'').replace(/\s*\[\[[\s\S]*?\]\]/g,'').replace(/<[^>]+>/g,'');const ps=t.split(/\n+/).map(x=>x.trim()).filter(Boolean),LIM=2600;let tot=0,sh='',rest='';ps.forEach(p=>{if(tot<LIM){sh+='<p>'+p+'</p>';tot+=p.length}else rest+='<p>'+p+'</p>'});
  const warn=tfs=='muyassar'?'<details class=tfw><summary>ملاحظة عن المصدر</summary><div class=sub style="line-height:1.8">التفسير الميسر من مجمع الملك فهد لطباعة المصحف الشريف، عبر موسوعة القرآن الكريم QuranEnc.com، النسخة 1.0.1 (آخر تحديث 2026-11-09)، كما صدر دون تعديل أو حذف أو إضافة. لا يُعتمد عليه في النقل والفتوى.</div></details>':'<details class=tfw><summary>ملاحظة عن المصدر</summary><div class=sub>تفسير الجلالين كما ورد من الخدمة، ولم نتحقق من مطابقته للطبعة المطبوعة.</div></details>';
  b.innerHTML=`${tfHdr(n,a)}<b>${nm} - آية ${AR(a)}</b>${warn}<div class=tfx style="line-height:1.9;font-size:16.5px">${sh}${rest?`<div class=more style="display:none">${rest}</div><button class=btn onclick="this.previousElementSibling.style.display='block';this.remove()">عرض المزيد (${AR(ps.length)} فقرة)</button>`:''}</div>`;
 tfWire(b,n,a);
 /* v56zj: land on the tapped ayah's tafsir, not wherever the panel was left */
 try{b.scrollTop=0;const y=b.getBoundingClientRect();if(y.top<0||y.bottom>innerHeight-8||y.height>innerHeight*.9)b.scrollIntoView({block:'start',behavior:'smooth'});else b.scrollIntoView({block:'nearest'})}catch(e){}
 }catch(e){b.innerHTML=tfHdr(n,a)+'<p>تعذّر تحميل التفسير. تحتاج إلى اتصال بالإنترنت، جرّب مرة أخرى أو اختر تفسيرًا آخر.</p>';tfWire(b,n,a)}

};
const SEC=[
 ['mushaf','المصحف','اقرأ المصحف بملء الشاشة بالرسم العثماني','📖','rd'],
 ['audio','الصوتيات','تلاوات كاملة وقراء مختارون','🎧','go:audio'],
 ['library','المكتبة','الكتب والمراجع المتاحة','📚','go:books'],
 ['adhkar','الأذكار والأدعية','أذكار الصباح والمساء وأدعية من حصن المسلم','☀️','adhkar'],
 ['fav','المفضلة','الآيات المحفوظة','❤️','go:fav'],
 ['written','فهرس السور','اختر سورة وافتحها في المصحف','🕌','go:surahs'],
 ['hifz','حفظ وتدبر القرآن','أدوات الحفظ والمراجعة والتدبر','🎓','soon'],
 ['trans','الترجمة والسيرة','ترجمة الشيخ ومعلومات عن الإصدار','🌐','soon'],
 ['dua','أدعية وسنن يومية','أدعية مأثورة وسنن من المراجع الموثوقة','📜','dua'],
 ['khatma','ختمة قراءة واستماع','متابعة ختمتك الشهرية','✅','soon'],
 ['wird','الورد اليومي القصير','ورد يومي قصير من المصحف','🗓️','soon'],
 ['lessons','دروس العلماء','دروس مختارة من علماء السعودية','🎙️','lessons'],
 ['khutab','الخطب','تُفتح من مصادرها الرسمية — بلا نسخ ولا استضافة','🕌','khutab'],
 ['ramadan','رمضان','مواقيت الإمساك والإفطار ودروس ومحاضرات','🌙','ramadan'],
 ['live','إذاعة','البث المباشر للحرمين وللقنوات الرسمية','🔴','liveCh'],
 ['tracker','صلاتي وصيامي','متابعة يومية للصلوات والصيام','🕋','soon']];
const AUD=[
 ['full','المصحف الكامل','سور القرآن كاملة','go:audio'],
 ['sel','التلاوات المختارة','مختارات من أجمل التلاوات','soon'],
 ['khutab','الخطب','تُفتح من مصادرها الرسمية','khutab'],
 ['durus','الدروس','مجالس علمية وشرح العلوم الشرعية','soon'],
 ['adm','الأذان المدني','أذان المسجد النبوي','soon'],
 ['adk','الأذان المكي','أذان المسجد الحرام','soon']];
const act=a=>a=='rd'?'openReader()':a=='liveCh'?'liveCh()':a.startsWith('go:')?`show('${a.slice(3)}')`:`sec('${a}')`;
home=function(){
 app.innerHTML=`<div class=hero>بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>
 ${(localStorage.getItem('pal')=='d'&&matchMedia('(prefers-color-scheme: dark)').matches)?'<div class=card style="font-size:14px;line-height:1.8">هاتفك في الوضع الداكن. إن بدا «نهاري» داكنًا، فالمتصفح يفرض التغميق. اضغط زر الألوان للوصول إلى «نهاري (معالجة)» أو عطّل «الوضع الداكن للمواقع» في إعدادات المتصفح.</div>':''}
 <input id=gs placeholder="ابحث عن سورة" onfocus="__gsf=1;show('surahs')">
 ${(last||localStorage.getItem('lastp'))?`<div class="card item" onclick="openReader()"><span>تابع القراءة من الصفحة ${AR(+(localStorage.getItem('lastp')||1))}</span><span>◀</span></div>`:''}
 <div class=card id=pt></div>
 <div class=sech>الأقسام الرئيسية</div>
 <div class=grid>${SEC.slice(0,4).map(s=>`<div class=tile onclick="${act(s[4])}"><div class=ic>${s[1][s[1].startsWith("ال")?2:0]}</div><b>${s[1]}</b><small>${s[2]}</small></div>`).join('')}</div>
 ${SEC.slice(4).map(s=>`<div class="card row" onclick="${act(s[4])}"><div class=ic>${s[1][s[1].startsWith("ال")?2:0]}</div><div><b>${s[1]}</b><small>${s[2]}</small></div><span class=ch>◀</span></div>`).join('')}
 <div class=sech>الصوتيات</div>
 ${AUD.map(s=>`<div class="card row" onclick="${act(s[3])}"><div class=ic>${s[1][s[1].startsWith("ال")?2:0]}</div><div><b>${s[1]}</b><small>${s[2]}</small></div><span class=ch>◀</span></div>`).join('')}
 <div class=sech>المعرفة والوسائل</div>
 <div class="card row" onclick="sec('know')"><div class=ic>🧠</div><div><b>المعرفة والوسائل</b><small>كتب وصور ومرئيات ومصادر تعليمية</small></div><span class=ch>◀</span></div>`;
 loadPrayer();
};
window.sec=function(id){
 setHash('sec/'+id);
 const s=SEC.find(x=>x[0]==id)||AUD.find(x=>x[0]==id)||['know','المعرفة والوسائل','','🧠'];
 if(id=='khutab'){app.innerHTML=`<div class=card><h3>الخطب</h3><p class=sub>لا ننشر خطبة منسوخة، ولا نستضيف صوت خطيب بغير إذنه. تُفتح الخطب من مصادرها الرسمية على مواقعها:</p></div>`+

  `<a class="card item" style="display:flex;text-decoration:none;color:inherit" href="https://www.moia.gov.sa" target="_blank" rel="noopener noreferrer"><span><b>وزارة الشؤون الإسلامية والدعوة والإرشاد</b><br><small class=sub>الموقع الرسمي</small></span><span>◀</span></a>`+
  `<div class=sub style="text-align:center;margin-top:8px">تُضاف الخطب داخل التطبيق حين يتوفر مصدر رسمي يسمح بذلك.</div>`;return}
 if(id=='adhkar'){app.innerHTML=`<div class=card id=pt></div><div class="card"><h3>أذكار الصباح والمساء</h3><p class=sub>قريبًا: نصوص الأذكار من مصدر مرخّص.</p></div>`;loadPrayer();return}
 app.innerHTML=`<div class="card soon"><div class=ic style="font-size:34px;width:72px;height:72px">${s[1][s[1].startsWith("ال")?2:0]}</div><h2>${s[1]}</h2><p>قريبًا إن شاء الله</p><p class=sub>نجهّز هذا القسم، وسنقرّر معًا ما سيُوضع فيه.</p><button class=btn onclick="show('home')">العودة للرئيسية</button></div>`;
};
{const q=new URLSearchParams(location.search).get('pal');if(q&&/^[gdnpe]$/.test(q))localStorage.setItem('pal',q);
const ap=()=>{const pp=localStorage.getItem('pal')||'g';const day=pp=='d'||pp=='e';const b=document.body;const STATE=['h57on','h57off','tason','adkopen','adkcompact','big','tabbig'];const _keep=STATE.filter(c=>b.classList.contains(c));b.className='p'+(pp=='e'?'d pe':pp)+(/[?&]v=b/.test(location.search)?' vb':'')+(_keep.length?' '+_keep.join(' '):'');document.documentElement.classList.toggle('inv',pp=='e');document.documentElement.style.colorScheme=day?'only light':'only dark';document.querySelectorAll('meta[name=color-scheme],meta[name=supported-color-schemes]').forEach(m=>m.content=day?'only light':'only dark');document.querySelectorAll('meta[name=theme-color]').forEach(m=>m.content=day?'#ffffff':pp=='g'?'#0b3d2a':pp=='n'?'#0b0d10':'#150a26');try{document.documentElement.dataset.theme=(pp=='e'?'pd':'p'+pp)}catch(e){};try{if(window.PALN){var _s=document.querySelector('#pal small');if(_s)_s.textContent=window.PALN[pp]||''}}catch(e){}};window.__ap=ap;ap();
window.PALN=window.PALN||{g:'أخضر',n:'ليلي',p:'بنفسجي',d:'سماوي',e:'نهاري (معالجة)',b:'تباين'};const PL=['g','p','n','d'],PLN=window.PALN;const apl=()=>{{const c=localStorage.getItem('pal')||'g',n=PL[(PL.indexOf(c)+1)%PL.length],b=document.querySelector('#pal');b.innerHTML='<span class=plw>الألوان</span><small>'+PLN[c]+'</small>';b.setAttribute('aria-label','تبديل الألوان، التالي '+PLN[n])}};document.querySelector('#pal').onclick=()=>{const c=localStorage.getItem('pal')||'g';localStorage.setItem('pal',PL[(PL.indexOf(c)+1)%PL.length]);ap();apl()};apl()}
{const h=location.hash.slice(1).split('/');if(h[0]=='sec')sec(h[1]);else show(h[0]||'home',h[1])}

let REC=null;
async function recs(){if(!REC)REC=await (await fetch('reciters.json')).json();return REC}
const rk=r=>r.n+'|'+r.r+'|'+r.s;
const rlabel=r=>`${r.n} — ${r.r}${r.s?' — '+r.s:''}`;
const rsub=r=>[r.r,r.s].filter(Boolean).join(' · ');
const aurl=(r,n)=>r.u+(r.p===0?n:String(n).padStart(3,'0'))+'.mp3';
const can=(r,n)=>!r.l||r.l.includes(n);
function curRec(R){const k=localStorage.getItem('rkey');return R.find(r=>rk(r)==k)||R.find(r=>r.n=='مشاري العفاسي'&&r.s=='مرتّل'&&r.r.startsWith('حفص'))||R[0]}
async function playSurah(n){const R=await recs(),r=curRec(R),au=document.querySelector('#au');if(!au)return;
 const e=document.querySelector('#aerr');if(e)e.textContent='';
 if(!can(r,n)){try{au.pause();au.removeAttribute('src');au.load()}catch(_){}if(e)e.textContent='هذه السورة غير متوفرة لهذا القارئ.';return}
 au.onerror=()=>{if(e)e.textContent='تعذّر تشغيل هذا الملف. جرّب قارئًا آخر.'};
 au.src=aurl(r,n);au.play().catch(()=>{})}
window.playSurah=playSurah;
async function recWire(n,id){const R=await recs(),cur=curRec(R),sel=document.querySelector('#'+id);
 const feat=R.filter(r=>r.c||rk(r)==rk(cur));sel.innerHTML=feat.map(r=>`<option value="${rk(r)}" ${rk(r)==rk(cur)?'selected':''}>${rlabel(r)}</option>`).join('');
 const au=document.querySelector('#au');au.src=aurl(cur,n);au.onerror=()=>{const e=document.querySelector('#aerr');if(e)e.textContent='تعذّر تشغيل هذا الملف. جرّب قارئًا آخر.'};
 sel.onchange=e=>{localStorage.setItem('rkey',e.target.value);playSurah(n)}}
audio=async function(){
 const R=await recs();let f={c:'',r:'',s:'',q:''};
 app.innerHTML=`<div class=card><h3>التلاوات</h3><div class=f57>
 <div class=chips><button data-c="" class=on>الكل</button><button data-c=eg>مصريون</button><button data-c=sa>سعوديون</button><button data-c=kw>كويتيون</button><button data-c=sy>سوريون</button></div>
 <div class=f57sel><select id=fr></select><select id=fs></select></div>
 <input id=fq placeholder="ابحث عن قارئ">
 <div class=f57foot><div id=cnt class=sub></div><button id=rst class=rstlink type=button>إعادة الضبط</button></div></div>
 <select id=rc size=1></select><div id=rfull style="font-weight:700;line-height:1.7;margin:2px 4px 8px"></div>
 <audio id=au controls controlsList="nodownload" preload=none></audio><div id=aerr class=sub>اختر سورة من القائمة لبدء التشغيل. كل سورة تسمعها تُحفظ تلقائيًا في التطبيق لتعمل لاحقًا دون إنترنت.</div><div id=l></div></div><div class=card id=svbox></div><div class=card id=ex></div><div class=sub style="text-align:center">مصدر الصوت: mp3quran.net وcdn.islamic.network (بث مباشر)</div>`;
 const rs=[...new Set(R.map(r=>r.r))].sort(),ss=[...new Set(R.map(r=>r.s).filter(Boolean))];
 $('#fr').innerHTML='<option value="">كل الروايات</option>'+rs.map(x=>`<option>${x}</option>`).join('');
 const MS=['مرتّل','مجوّد','معلّم','تلاوة مميزة'];$('#fs').innerHTML='<option value="">كل الأنماط</option>'+MS.map(x=>`<option>${x}</option>`).join('')+'<option value="__o">أنماط أخرى</option>';
 const draw=()=>{const L=R.filter(r=>(!f.c||r.c==f.c)&&(!f.r||r.r==f.r)&&(!f.s||(f.s=='__o'?!MS.some(m=>r.s.startsWith(m)):r.s.startsWith(f.s)))&&(!f.q||r.n.includes(f.q)));let cur=curRec(R);if(L.length&&!L.includes(cur)){cur=L[0];localStorage.setItem('rkey',rk(cur))}
  $('#rc').innerHTML=(L.includes(cur)?'':`<option value="${rk(cur)}">${cur.n}</option>`)+L.map(r=>`<option value="${rk(r)}" ${rk(r)==rk(cur)?'selected':''}>${r.n}</option>`).join('');
  $('#rc').dataset.n=L.length;$('#cnt').textContent='القرّاء: '+L.length+(L.length==0?' (لا يوجد، خفّف التصفية)':'');$('#rfull').textContent=rsub(cur)};
 const surahList=async()=>{const s=await getSurahs(),r=curRec(R);$('#l').innerHTML=s.filter(x=>can(r,x.number)).map(x=>`<div class=item onclick="playSurah(${x.number})"><span>▶ ${x.name}</span><button class="svb" data-n="${x.number}" onclick="event.stopPropagation();svTap(${x.number})" hidden></button></div>`).join('');window.svMark&&window.svMark()};
 draw();await surahList();window.svBox&&window.svBox();
 $('#rst').onclick=()=>{f={c:'',r:'',s:'',q:''};$('#fr').value='';$('#fs').value='';$('#fq').value='';document.querySelectorAll('.f57 .chips button').forEach(x=>x.classList.toggle('on',x.dataset.c===''));document.querySelectorAll('.f57 select').forEach(x=>x.classList.remove('on'));draw()};
 $('#rc').onchange=e=>{localStorage.setItem('rkey',e.target.value);surahList();$('#rfull').textContent=rsub(R.find(x=>rk(x)==e.target.value)||curRec(R));const a=$('#au');if(a.src)playSurah(+(a.dataset.n||1))};
 document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{f.c=b.dataset.c;document.querySelectorAll('.chips button').forEach(x=>x.classList.toggle('on',x==b));draw();surahList()});
 $('#fr').onchange=e=>{f.r=e.target.value;e.target.classList.toggle('on',!!e.target.value);draw();surahList()};$('#fs').onchange=e=>{f.s=e.target.value;e.target.classList.toggle('on',!!e.target.value);draw();surahList()};$('#fq').oninput=e=>{f.q=e.target.value.trim();draw();surahList()};
 extraAudio();
};
{const h=location.hash.slice(1).split('/');if(h[0]=='audio')audio()}
const _sec=window.sec;
window.sec=async function(id,n){
 if(id!='ramadan')return _sec(id,n);
 setHash('sec/ramadan');
 const L=await (await fetch('ramadan.json')).json();
 app.innerHTML=`<div class=card id=pt></div><div class=card><h3>دروس ومحاضرات عن رمضان</h3>${L.map((x,i)=>`<div class=item style="display:block"><b>${x.t}</b><div class=sub>${x.w}</div><audio controls controlsList="nodownload" preload=none src="${x.u}"></audio><div class=sub style="font-size:12px">الترخيص: <a style="color:var(--ac)" href="${x.lu}">${x.l}</a> | المصدر: <a style="color:var(--ac)" href="${x.s}">archive.org</a></div></div>`).join('')}</div><div class=card><h3>أناشيد رمضان</h3><p class=sub>قريبًا. لم نجد أناشيد بترخيص مفتوح واضح، ولن نضيف إلا ما ثبت ترخيصه.</p></div><button class=btn onclick="show('home')">العودة للرئيسية</button>`;
 loadPrayer();
};
{const h=location.hash.slice(1).split('/');if(h[0]=='sec'&&h[1]=='ramadan')sec('ramadan')}

/* ---- Page-style mushaf view: 604 pages of the KFGQPC Madinah print; page starts and printed line breaks from quran.ws (CC BY 4.0) ---- */

const TJC={n:'n',p:'p',m:'m',o:'m',q:'q',c:'f',f:'f',w:'f',a:'f',u:'x',d:'x',b:'x',i:'f',g:'g',h:'x',s:'x',l:'x'};
const tjTag=t=>t.replace(/\[([a-z])(?::\d+)?\[([^\]]*)\]/g,(m,c,x)=>TJC[c]&&TJC[c]!='x'?`<t${TJC[c]}>${x}</t${TJC[c]}>`:x);
const LEG=[['n','مدّ حركتان','--tjn'],['p','مدّ ٢ أو ٤ أو ٦ جوازًا','--tjp'],['m','مدّ ٦ حركات لزومًا','--tjm'],['o','مدّ واجب ٤ أو ٦','--tjo'],['f','إخفاء وغنّة','--tjf'],['g','إدغام بغنّة','--tjg'],['s','ما لا يُلفظ','--tjs'],['q','قلقلة','--tjq']];
async function mpage(p,sn){
 p=Math.max(1,Math.min(604,+p||1));last=sn||last;setHash('page/'+p);localStorage.setItem('lastp',p);
 app.innerHTML='جارٍ التحميل...';
 const ed='quran-uthmani';
 const d=(await (await fetch(`${API}/page/${p}/${ed}`)).json()).data;
 const A=d.ayahs,first=A[0],juz=first.juz;let cur=0,html='';
 A.forEach(a=>{
  let t=a.text;
  if(a.numberInSurah==1){
   const s=a.surah.number;html+=`<div class=sbn>${a.surah.name}</div>`;
   if(s!=1&&s!=9){html+='<div class=bsm>بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</div>';t=tjOn?tjTag(t):t.split(' ').slice(4).join(' ')}else t=tjTag(t)
  }else t=tjTag(t);
  html+=`<span class=av onclick="tafsir(${a.surah.number},${a.numberInSurah})">${t}</span> <span class=an>${AR(a.numberInSurah)}</span> `});
 const sn0=A[A.length-1].surah.number;
 /* v56zV: hold the first page only when there is really something to wait for. A returning visit has
    the reader font in the service worker cache, so it paints at once with no loader at all. */
 window.__needHold=true;
 app.innerHTML=`<div class=mtools><button class=btn onclick="mpage(${p+1})">◀ التالية</button><input id=pg type=number min=1 max=604 value=${p}><button class=btn onclick="mpage(${p-1})">السابقة ▶</button></div>
 <div class=mframe><div class=mhead><span>${first.surah.name.replace('سُورَةُ','سورة')}</span><span>الجزء ${AR(juz)}</span></div><div class=mtext>${html}</div>
 <div class=mleg>${LEG.map(l=>`<span><i style="background:var(${l[2]})"></i>${l[1]}</span>`).join('')}</div><div class=mpn>${AR(p)}</div></div>
 <div class=card><select id=rc></select><audio id=au controls controlsList="nodownload" preload=none></audio><div id=aerr class=sub></div>
 <div class=opts><select id=tfs>${TFOPT()}</select></div></div>
 <div id=tfbox class="card tf" style="display:none"></div><div class=sub style="text-align:center">ترقيم الصفحات: مصحف المدينة (٦٠٤ صفحة) من بيانات Tanzil/alquran.cloud • تخطيط الصفحة من تصميمنا، لا من صورة أي مصحف مطبوع</div>`;
 await recWire(first.surah.number,'rc');
 $('#tfs').onchange=e=>{tfs=e.target.value;localStorage.setItem('tfs2',tfs)};
 $('#pg').onchange=e=>mpage(e.target.value);
 let x0=0;const f=document.querySelector('.mframe');f.ontouchstart=e=>x0=e.touches[0].clientX;f.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x0;if(dx>70)mpage(p+1);else if(dx<-70)mpage(p-1)};
 window.scrollTo(0,0);
}
window.mpage=mpage;
const _readList=read;
read=async function(n){try{const P=(await tzLoad()).pages;let p=1;for(let i=0;i<P.length;i++){if(P[i][0]<n||(P[i][0]==n&&P[i][1]<=1))p=i+1;else break}localStorage.setItem('last',n);openReader(p)}catch(e){toast('تعذّر فتح السورة. أعد المحاولة.')}};
window.readList=_readList;

/* ---- Credits & sources page ---- */
const CR=[
['قنوات البث المباشر','قناة القرآن الكريم السعودية (SaudiQuranTv) عبر رابط يوتيوب الرسمي (فتح خارجي)؛ إذاعات mp3quran عبر qurango.net (تُبثّ مباشرة ولا تُخزَّن)؛ إذاعة الشارقة من رابط في دليل خارجي (radio-browser)؛ وروابط خارجية رسمية لقناة السنة النبوية وإذاعة القرآن الكريم من القاهرة والشارقة','تُفتح الروابط الرسمية في صفحة جديدة ولا يُنسخ أي بث؛ mp3quran وإذاعة الشارقة غير مرخّصة ترخيصًا مفتوحًا فهي بثّ فقط','unv','بثّ فقط، لا تُخزَّن ولا تُنسخ','https://mp3quran.net/'],
['قصص الأطفال (روابط يوتيوب)','قناة ماسبيرو أطفال (@MasperoKids) على يوتيوب','لا ترخيص مفتوح: نعرض روابط ومشغّل يوتيوب الرسمي المضمَّن فقط، ولا ننسخ ولا نحفظ أي مقطع','unv','الحقوق لأصحاب القنوات. الرجاء مراجعة المقاطع قبل عرضها على الأطفال.','https://www.youtube.com/@MasperoKids'],
['دعاء ختم القرآن (صفحة «دعاء ختم القرآن»)','فتاوى الشيخ ابن باز (binbaz.org.sa/fatwas/4369)، وإسلام ويب (فتوى 111148 و113418)، وأحاديث الأدعية من sunnah.com ونصوص الآيات من Tanzil','نقل نصوص علمية مع العزو، دون ترخيص صريح','unv','لم نؤلف دعاءً. آيات الأدعية من Tanzil دون تغيير حرف، ونصوص الأحاديث منقولة من sunnah.com مع عزو كل دعاء إلى مصدره.','https://binbaz.org.sa/fatwas/4369/%D8%AD%D9%83%D9%85-%D8%AA%D8%AE%D8%B5%D9%8A%D8%B5-%D8%AF%D8%B9%D8%A7%D8%A1-%D9%85%D8%B9%D9%8A%D9%86-%D9%84%D8%AE%D8%AA%D9%85-%D8%A7%D9%84%D9%82%D8%B1%D8%A7%D9%86'],
['التلاوة آية بآية مع تمييز الآية الجارية','EveryAyah.com (ملفات mp3 لكل آية، تُبثّ مباشرة ولا تُنسخ ولا تُضمَّن في التطبيق)','لم نجد صفحة شروط رسمية؛ مصادر خارجية تصفه بالمجاني لغير التجاري','unv','التسجيلات ملك لقرّائها. لم نتحقق من الشروط من الموقع نفسه، فنُبقيه «غير موثّق». ميزة تمييز الآية تستعمل ملف كل آية فلا تخمين فيها.','https://everyayah.com/'],
['نص القرآن المضمَّن في التطبيق (عثماني) وترقيم الصفحات والأجزاء','Tanzil Project (tanzil.net): ملف النص uthmani كما نُزّل دون تغيير، وملف بيانات الأجزاء quran-data.xml. أما ترتيب الصفحات ومواضع السطور فمن quran.ws (انظر السطر التالي)','Creative Commons Attribution 3.0 (CC BY 3.0)','attr','Tanzil Quran Text. Copyright (C) 2007-2021 Tanzil Project. License: Creative Commons Attribution 3.0. File downloaded from tanzil.net (Uthmani, version 1.1, February 2021) with pause marks, sajdah, rub-el-hizb and alef options on and the tatweel option off; text otherwise unchanged. This copy of the Quran text is carefully produced, highly verified and continuously monitored by a group of specialists in Tanzil Project. TERMS OF USE: Permission is granted to copy and distribute verbatim copies of this text, but CHANGING IT IS NOT ALLOWED. This Quran text can be used in any website or application, provided that its source (Tanzil Project) is clearly indicated, and a link is made to tanzil.net to enable users to keep track of changes. This copyright notice shall be included in all verbatim copies of the text, and shall be reproduced appropriately in all files derived from or containing substantial portion of this text. Please check updates at: http://tanzil.net/updates/ . الملف المضمَّن: tanzil/quran-uthmani.txt (يحمل الإشعار كاملًا في رأسه). بيانات الصفحات والأجزاء من quran-data.xml (© 2008-2009 Tanzil.info، ترخيص cc-by) مأخوذة منه كما هي. فواصل الأسطر داخل الصفحة من تصميمنا (توزيع متوازن)، وليست فواصل المصحف المطبوع. تلوين التجويد غير متاح دون اتصال.','https://tanzil.net/docs/text_license'],
['نص القرآن (عثماني) وأرقام الصفحات والأجزاء','Tanzil Project، عبر api.alquran.cloud','CC BY 3.0 (شروط تنزيل)','attr','Tanzil Quran Text © 2007-2021 Tanzil Project. License: Creative Commons Attribution 3.0. المصدر: tanzil.net. النص يُنسخ كما هو ولا يجوز تغييره. ملاحظة: صفحات المصحف تُعرض الآن بنص خط مجمع الملك فهد (البند التالي) وليس بنص Tanzil؛ نص Tanzil يبقى للقراءة الاحتياطية. ترقيم الصفحات (مصحف المدينة، ٦٠٤ صفحة) من حقل page في الخدمة؛ ترخيص حقل الترقيم لم نتحقق منه بشكل مستقل.','https://tanzil.net/docs/text_license'],
['ترتيب الصفحات ومواضع السطور في المصحف (604 صفحة)','quran.ws — مجموعة quran-svg-elements، طبعة مجمع الملك فهد (KFGQPC V4، 1441هـ)','CC BY 4.0 (والموقع يتنازل عن شرط النسب داخل التطبيقات، ونذكرهم هنا استحبابًا)','attr','بيانات الصفحات والسطور فقط (أرقام)، والنص من Tanzil. المصدر: quran.ws/docs/guidelines/licensing','https://quran.ws'],['خدمة النص وواجهة alquran.cloud','Al Quran Cloud','غير موثّق','unv','نستخدم واجهتها المجانية لجلب النص والصفحات والتجويد وتفسير الجلالين. لم نجد شروط ترخيص صريحة للواجهة.','https://alquran.cloud/api'],
['خط المصحف (KFGQPC Hafs V30)','مجمع الملك فهد لطباعة المصحف الشريف — ملف الخط كما نُزّل من موقعه الرسمي دون أي تعديل','ترخيص مضمَّن في ملف الخط: استخدام ونسخ وتوزيع مجانًا، بشرط عدم البيع أو التعديل أو التغيير','attr','الخط يُقدَّم كما هو، بلا قصّ ولا تحويل. ومعه ملف نص الترخيص fonts/KFGQPC-Hafs-V30-EULA.txt. تحويلات العرض (السكون ورسم التنوين) تُطبَّق عند الرسم فقط، والنص المخزَّن من Tanzil لا يتغيّر','https://qurancomplex.gov.sa/fonts/hafs'],['تفسير الجلالين','عبر api.alquran.cloud (ar.jalalayn)','غير موثّق','unv','لم نتحقق من ترخيص هذه النسخة الرقمية. تُعرض للقراءة فقط داخل التطبيق.','https://alquran.cloud/api'],
['التفسير الميسر (لوحة التفسير)','موسوعة القرآن الكريم QuranEnc.com، المفتاح arabic_moyassar. المؤلف: مجمع الملك فهد لطباعة المصحف الشريف','شروط QuranEnc: يجوز التنزيل وإعادة النشر بشرط عدم التعديل أو الحذف أو الإضافة، وذكر الناشر والمصدر ورقم النسخة، وإبقاء بيانات النص، وعدم وضع إعلانات غير لائقة','attr','نعرض النص كما يصدر من الموقع دون تعديل. النسخة 1.0.1، آخر تحديث 2026-11-09 (من ترويسة ملف QuranEnc الرسمي، وطابقنا نص الواجهة معه). نُبقي بيانات النص كما هي ونذكر المصدر.','https://quranenc.com/ar/home/about/terms'],
['تفسير الجلالين (لوحة التفسير)','Tanzil (ar.jalalayn) عبر alquran.cloud','شروط Tanzil للترجمات: للاستخدام غير التجاري، ويلزم رابط إلى صفحتها إن استُخدم أكثر من ثلاث ترجمات','attr','تطبيقنا مجاني غير تجاري. التفسير يُعرض كما هو.','https://tanzil.net/trans/'],
['توزيع الكلمات على أسطر المصحف','أرقام الأسطر من واجهة Quran.com العامة (مصحف المدينة، مجمع الملك فهد)، مطابقة آلية على كلمات Tanzil','لم نجد ترخيصًا صريحًا للبيانات','unv','نخزّن أعداد الكلمات في كل سطر فقط (حقائق عددية) دون أي نص. لا يغيّر حروف نص Tanzil.','https://api.quran.com/api/v4/verses/by_page/1?words=true&word_fields=line_number&mushaf=2'],
['تلاوات القرّاء (٢٩٩ رواية)','mp3quran.net (واجهة عامة بلا مفتاح)','إذن عام من الموقع، لا ترخيص مفتوح رسمي','unv','يذكر الموقع في سياسته: «كل الحقوق متاحة للجميع ونسمح لأي زائر أو مطوّر بنسخ أي مادة أو استخدام أي رابط». هذا إذن من الموقع وليس ترخيصًا مفتوحًا، ولا يثبت حقوق المسجِّلين. نبثّها بالرابط المباشر ولا نخزّنها أو نعيد توزيعها. ولا يُنشر الرابط خارج المستخدم قبل التحقق من الحقوق.','https://www.mp3quran.net/privacy-en.html'],
['تلاوات العفاسي وعبد الباسط (شبكة CDN)','cdn.islamic.network (Al Quran Cloud)','غير موثّق؛ الشبكة «مفتوحة» للتطبيقات','unv','توثّق الشبكة نفسها أنها CDN مفتوحة لتضمين الصوت في التطبيقات. لم نجد ترخيصًا للتسجيلات نفسها. وتعمل لهذه التلاوات فقط (بقية القرّاء تُرجع 403).','https://legacy.alquran.cloud/cdn'],
['مواقيت الصلاة والتاريخ الهجري','Aladhan API (حساب الأوقات بطرق الجهات الرسمية كما تعرّفها الواجهة)','غير موثّق','unv','واجهة مجانية بلا مفتاح؛ لم نراجع شروطها الكاملة. الطريقة الافتراضية لكل مدينة هي طريقة بلدها حيث توفّرها الواجهة (مصر: الهيئة المصرية العامة للمساحة، السعودية: أم القرى، تركيا: ديانت، فرنسا: UOIF، المغرب والجزائر وتونس والأردن والكويت وقطر ودبي: طرق بلدانها)، وإلا فرابطة العالم الإسلامي. في ألمانيا (ديانت) وبريطانيا (رؤية الهلال) لا توجد جهة رسمية واحدة، فالطريقة المختارة افتراضي مقترح وليس رسميًا، وعليك مطابقتها مع تقويم مسجدك. في الشام والعراق وفلسطين وعُمان لا توفّر الواجهة الطريقة المحلية فنستعمل أقرب طريقة. البحرين (قطر) وعُمان (الخليج) وليبيا والسودان (مصر) غير موثّقة: اخترناها بالتقدير ولم نقارنها بتقويم رسمي. الأوقات قد تختلف دقائق عن تقويم مسجدك، ويمكنك تغيير الطريقة من أسفل جدول المواقيت. تحديد الدولة بالموقع تقريبي (أقرب مدينة معروفة ضمن ٣٥٠ كم).','https://aladhan.com/prayer-times-api'],
['تسجيلات الأذكار والأدعية الصوتية','OpenDua (opendua.org): تلاوة محمد جمعة لنصوص «حصن المسلم»','Creative Commons Attribution 4.0 (CC BY 4.0)','attr','Recitation by Muhammad Jumah for OpenDua. الترخيص: CC BY 4.0 (opendua.org/licence/audio). الترخيص يسمح بإعادة ترميز الملفات إلى حجم أصغر؛ وإن قُدّمت الملفات من خادم التطبيق فهي معاد ترميزها دون أي تغيير في الكلام. لا يعني ذلك تزكية من OpenDua للتطبيق. لا يظهر زر الاستماع إلا للأذكار التي طابق نصّها نصَّ التسجيل بعد مقارنة آلية كلمةً بكلمة؛ وبعض الأذكار تُعرض معها عبارات إرشادية (مثل «يقول» أو «ثلاثًا») لا ينطق بها التسجيل. لا نستخدم صوتًا آليًا. لم يستمع مراجع بشري إلى كل ملف بعد.','https://opendua.org/licence/audio'],
['الكتب','—','—','unv','لا كتب مضافة بعد. نضيف فقط ما يملكه المستخدم أو المرخّص أو الملك العام مع توثيقه.','']
];
const BADGE={attr:['يلزم ذكر المصدر','#ffd43b'],unv:['غير موثّق','#ff8787'],ver:['موثّق','#69db7c']};
window.credits=async function(){
 setHash('credits');let R=[];try{R=await (await fetch('ramadan.json')).json()}catch(e){}
 const card=c=>`<div class=card><b>${c[0]}</b><div class=sub>المصدر: ${c[1]}</div><div class=sub>الترخيص: ${c[2]}</div><div style="margin:4px 0"><span class="bdg ${c[3]}">${(BADGE[c[3]]||BADGE.unv)[0]}</span></div><div class=sub style="line-height:1.8">${c[4]}${c[5]?` <a style="color:var(--ac)" href="${c[5]}" target="_blank" rel="noopener noreferrer">الرابط</a>`:''}</div></div>`;
 const rc=R.map(x=>`<div class=item style="display:block"><b>${x.t}</b><div class=sub>الترخيص: <a style="color:var(--ac)" href="${x.lu}" target="_blank" rel="noopener noreferrer">${x.l}</a> | المصدر: <a style="color:var(--ac)" href="${x.su||x.s||'#'}" target="_blank" rel="noopener noreferrer">أرشيف الإنترنت</a></div></div>`).join('');
 app.innerHTML=`<div class=card><h2>المصادر والتراخيص</h2><p class=sub>هذا التطبيق تجريبي وخاص بصاحبه. التصنيف: «يلزم ذكر المصدر» أي أن الترخيص موثّق ويشترط الإسناد، «غير موثّق» أي لم نجد ترخيصًا صريحًا ونبقيه للاستخدام التجريبي فقط. لا يوجد في التطبيق ما صنّفناه «موثّقًا بالكامل» بعد.</p></div>${CR.map(card).join('')}<div class=card><b>محاضرات رمضان</b><div class=sub>٦ منها CC BY-NC-ND 4.0 (أرشيف الإنترنت، رافع: baharalulom)، وواحدة CC BY 4.0 (عبد الله الخليفي). الترخيص يمنع التعديل ولا يسمح بالاستخدام التجاري. يلزم ذكر المصدر.</div>${rc}<div class=sub style="margin-top:6px">علامة «ملك عام» على أرشيف الإنترنت ادّعاء من الرافع. لم نضف أي مادة بهذه العلامة وحدها.</div></div><button class=btn onclick="show('home')">العودة للرئيسية</button>`;window.scrollTo(0,0)};
{const _h=home;home=function(){_h();app.insertAdjacentHTML('beforeend','<div class="card item" onclick="credits()"><span>المصادر والتراخيص</span><span>◀</span></div>')}}
{const h=location.hash.slice(1).split('/');if(h[0]=='credits')credits()}

/* ---- Line-by-line Madina mushaf page (15 lines) with KFGQPC Hafs V30, unmodified ---- */
const TJR_UNUSED={madda_normal:'n',madda_permissible:'p',madda_necessary:'m',madda_obligatory:'o',madda_obligatory_mottasel:'o',madda_obligatory_monfasel:'o',qalqalah:'q',qalaqah:'q',ikhfa:'f',ikhafa:'f',ikhfa_shafawi:'f',ikhafa_shafawi:'f',iqlab:'f',ghunnah:'f',ghunna:'f',idgham_ghunnah:'g',idgham_shafawi:'g',idgham_wo_ghunnah:'s',idgham_mutajanisayn:'s',idgham_mutaqaribayn:'s',ham_wasl:'s',laam_shamsiyah:'s',slnt:'s',tafkhim:'t'};
const rule=h=>h.replace(/<rule class=([a-z_]+)>/g,(m,c)=>TJR[c]?`<t${TJR[c]}>`:'<u>').replace(/<\/rule>/g,'</u>').replace(/<u>/g,'<s0>').replace(/<\/u>/g,'</s0>').replace(/<s0>(.*?)<\/s0>/g,'$1').replace(/<\/rule>/g,'');
/* v56g: a letter and its marks (harakat, sukun, waqf signs) must stay in ONE font run and ONE span.
   Earlier builds wrapped every annotation mark in its own Amiri span and let tajweed tags start with a mark,
   which detached marks from their base letters. Only tag edges move; no character is changed. */
const MKC='[\\u064B-\\u065F\\u0670\\u06D6-\\u06DD\\u06DF-\\u06ED\\u08D3-\\u08FF]';
const _mkA=new RegExp('(<\\/t[a-z]>)('+MKC+'+)','g'),_mkB=new RegExp('(<t[a-z]>)('+MKC+'+)','g');
function keepMarks(h){for(let i=0;i<4;i++){const n=h.replace(_mkA,'$2$1').replace(_mkB,'$2$1');if(n==h)break;h=n}return h}

/* v56y: tajweed colours. Data: quran-ws/quran-tajweed annotations (CC BY 4.0, Quranpedia), mapped by build script onto OUR Tanzil text, one class letter per letter-with-its-marks (tajweed.json). No tajweed rule is computed here; this only paints the classes. EXPERIMENTAL / under review. */
let TJD=null;
async function tjLoad(){if(TJD)return TJD;const r=await fetch('tajweed.json');if(!r.ok)throw 0;const j=await r.json();if(!j||!j.a)throw 0;TJD=j.a;return TJD}
const TJMK=/[\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF\u06DE\u06E9]/,TJCH={};
function tjClusters(s){const c=[];for(let i=0;i<s.length;i++){const ch=s[i];if(ch==' ')continue;if(TJMK.test(ch)){if(c.length)c[c.length-1][1]=i+1;continue}
 if(ch=='\u0627'&&c.length&&c[c.length-1][2]=='\u0640'&&c[c.length-1][1]==i&&/\u0654/.test(s.slice(c[c.length-1][0],i))){c[c.length-1][1]=i+1;c[c.length-1][2]='\u0623';continue}
 c.push([i,i+1,ch])}return c}
function tjChars(k,s){if(TJCH[k])return TJCH[k];const D=TJD&&TJD[k],cl=tjClusters(s),arr=new Array(s.length).fill('.');
 if(D&&D.length==cl.length)cl.forEach((c,j)=>{const x=D[j];if(x!='.')for(let p=c[0];p<c[1];p++)if(s[p]!=' '&&!(p>0&&s[p-1]==' '&&/[\u06D6-\u06DC]/.test(s[p])))arr[p]=x});
 else if(D)window.__tjmis=(window.__tjmis||0)+1;
 return TJCH[k]=arr}
const tjRun=(t,q)=>{let o='',cur='.';for(let i=0;i<t.length;i++){const x=q[i]||'.';if(x!=cur){if(cur!='.')o+='</t'+cur+'>';if(x!='.')o+='<t'+x+'>';cur=x}o+=t[i]}if(cur!='.')o+='</t'+cur+'>';return o};
/* v31: Quran text is bundled: verbatim Tanzil Uthmani text + Tanzil page map (tanzil/). Line breaks are ours (balanced), not the printed mushaf's. Tajweed colours need the online API. */
const AD9=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
let TZ=null;
async function tzLoad(){
 if(TZ)return TZ;
 const ft=async u=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw 0;return r}finally{clearTimeout(t)}};
 const [txt,dat,lay,pgs]=await Promise.all([ft('tanzil/quran-uthmani.txt').then(r=>r.text()),ft('tanzil/quran-data.json').then(r=>r.json()),ft('layout.json').then(r=>r.json()).catch(()=>null),ft('pages.json').then(r=>r.json()).catch(()=>null)]);window.__LAY=Array.isArray(lay)&&lay.length==604?lay:null;
 const T=new Map();txt.split('\n').forEach(l=>{if(!l||l[0]=='#')return;const q=l.split('|');if(q.length<3)return;T.set(q[0]+':'+q[1],q.slice(2).join('|').replace(/\r$/,''))});
 const PG=(Array.isArray(pgs)&&pgs.length==604)?pgs:dat.pages;
 if(T.size!=6236||PG.length!=604)throw new Error('bundle');
 TZ={T,pages:PG,juz:dat.juz};window.__TZ=TZ;{/* v56zy: the surah-opening pages come from the page map, not a hand list (112 openings on 96 pages) */const SS=new Set();for(let s=3;s<=114;s++){let p=1;for(let i=0;i<PG.length;i++){const e=PG[i];if(e[0]<s||(e[0]==s&&e[1]<=1))p=i+1;else break}if(p>2)SS.add(p)}window.__SS=SS;/* v56zE: if a reader page was painted before the page map existed, its frame class and cartouche came
   from an empty set. Sync it once now, so class and name always come from the same source. */
try{window.__ssSync&&window.__ssSync(SS)}catch(e){}}window.__BSM=T.get('1:1');return TZ;
}
window.__ssSync=function(SS){try{const p=+window.__rp;const fr=document.querySelector('.mframe.q');
 if(!(p>2)||!fr)return;const want=(window.__isOpen&&window.__isOpen(p))?'fb':'fg';
 const have=fr.classList.contains('fb')?'fb':(fr.classList.contains('fg')?'fg':(fr.classList.contains('fz')?'fz':''));
 const hasOp=!!fr.querySelector('.opname');
 if(have!==want||((want==='fb')!==hasOp)){window.mpage(p)}}catch(e){}};
window.__isOpen=function(p){try{const PG=window.__TZ&&window.__TZ.pages;if(!PG||!PG[p-1])return false;const e=PG[p-1];return e[1]===1&&e[0]>2}catch(e){return false}};
const tzPage=async p=>{
 const {T,pages,juz}=await tzLoad();
 if(tjOn){try{await tjLoad()}catch(e){window.__tjfail=1}}
 const st=pages[p-1],en=p<604?pages[p]:null;const keys=[];
 let [s,a]=st;
 for(;;){const k=s+':'+a;if(en&&s==en[0]&&a==en[1])break;if(!T.has(k)){if(T.has((s+1)+':1')){s++;a=1;continue}break}keys.push([s,a]);a++}
 const B=T.get('1:1').split(' ');const words=[];
 keys.forEach(([s,a])=>{let t=T.get(s+':'+a).split(' '),pos=0;const SKL=x=>x.replace(/[\u064b-\u065f\u0670\u06d6-\u06ed]/g,'');if(a==1&&s!=1&&s!=9&&t.slice(0,4).map(SKL).join(' ')==B.slice(0,4).map(SKL).join(' ')){pos=t.slice(0,4).join(' ').length+1;t=t.slice(4)}
  const kk=s+':'+a,cc=tjOn&&TJD?tjChars(kk,T.get(kk)):null;
  words.push(...t.map(x=>{const o=pos;pos+=x.length+1;const q=cc?cc.slice(o,o+x.length).join(''):'';return {k:kk,t:x,e:0,tj:/[^.]/.test(q)?q:''}}).filter(w=>w.t),{k:kk,t:AD9(a),e:1})});
 const tot=words.reduce((n,w)=>n+w.t.length+1,0);
 const nl=p<=2?8:Math.max(3,Math.min(15,Math.round(tot/79)));
 let cum=0;words.forEach(w=>{const m=cum+(w.t.length+1)/2;w.l=Math.min(nl,1+Math.floor(m/tot*nl));cum+=w.t.length+1});
 {const LY=window.__LAY&&window.__LAY[p-1];if(LY&&LY.reduce((x,y)=>x+y,0)==words.length){let i=0;LY.forEach((c,li)=>{for(let k=0;k<c;k++)words[i++].l=li+1});window.__layOK=1}else window.__layOK=0}
 let jz=1;for(let i=0;i<juz.length;i++){if(juz[i][0]<keys[0][0]||(juz[i][0]==keys[0][0]&&juz[i][1]<=keys[0][1]))jz=i+1}
 const V=[];words.forEach(w=>{let v=V[V.length-1];if(!v||v.verse_key!=w.k){v={verse_key:w.k,juz_number:jz,words:[]};V.push(v)}v.words.push({position:v.words.length+1,line_number:w.l,char_type_name:w.e?'end':'word',text_qpc_hafs:w.t,tj:w.tj||''})});
 return V;
};
window.loadPageV=async function(p){return await tzPage(p)};
/* v56zg/v56zg: render-time glyph mapping only. The bundled Tanzil text and everything copied out keep the original code points. */
const MAPOPEN=/^[\u0621\u0647\u0639\u062D\u063A\u062E\u0627\u0623\u0625\u0622\u0671]/;
const MAPSYM=/^[\u06D6-\u06ED\u06DE\u06E9]+$/;
const MAPLEAD=/^[\u064B-\u065F\u0670\u06D6-\u06ED]+/;
function mapWord(t,info){
 const next=(info&&info.next)||'';
 if(window.__SUK1===false)return t;
 let o='';
 for(let i=0;i<t.length;i++){
  const c=t[i];
  if(c==='\u0652'){o+='\u06E1';continue}
  if(c==='\u06DF'){o+='\u0652';continue}
  if(c==='\u064B'||c==='\u064C'||c==='\u064D'){
   const nx=t[i+1];
   if(nx==='\u06E2'||nx==='\u06ED'){o+=(c==='\u064B'?'\u064E':c==='\u064C'?'\u064F':'\u0650');continue}
   const lead=next?next.replace(MAPLEAD,''):'';
   const open=!!lead&&!MAPOPEN.test(lead);
   o+=open?(c==='\u064B'?'\u08F0':c==='\u064C'?'\u08F1':'\u08F2'):c;
   continue;
  }
  o+=c;
 }
 if(info&&info.madda&&info.madda.length){let out='',last=0;info.madda.forEach(k=>{out+=o.slice(last,k)+'\u0623\u0653';last=k+4});out+=o.slice(last);o=out}
 return o;
}
/* v56zg: alef-madda is lexical; the table lists the verse and the occurrence index inside it. */
const MADDA={"2:4":[1],"2:8":[1],"2:34":[1],"2:62":[1],"2:86":[1],"2:94":[1],"2:102":[1],"2:114":[1],"2:118":[1],"2:126":[1],"2:130":[1],"2:164":[1],"2:177":[1],"2:200":[1],"2:201":[1],"2:217":[1],"2:219":[1],"2:220":[1],"2:228":[1],"2:232":[1],"2:248":[1],"2:264":[1],"2:266":[1],"3:22":[1],"3:45":[1],"3:49":[2],"3:56":[1],"3:58":[1],"3:77":[1],"3:85":[1],"3:114":[1],"3:118":[1],"3:145":[1],"3:148":[2],"3:152":[1],"3:176":[1],"3:190":[1],"4:38":[1],"4:39":[1],"4:59":[1],"4:67":[1],"4:74":[1],"4:77":[1],"4:119":[1,2],"4:134":[1],"4:136":[1],"4:162":[1],"5:5":[1],"5:27":[1],"5:33":[1],"5:41":[1],"5:69":[1],"5:75":[1],"5:106":[1],"6:32":[1],"6:46":[1],"6:55":[1],"6:65":[1],"6:76":[1],"6:92":[1],"6:97":[1],"6:98":[1],"6:99":[1],"6:105":[1],"6:109":[1],"6:113":[1],"6:126":[1],"6:134":[1],"6:150":[2],"7:11":[1],"7:17":[1],"7:32":[1],"7:45":[1],"7:58":[1],"7:147":[2],"7:156":[1],"7:169":[1],"7:174":[1],"7:205":[1],"8:67":[1],"9:11":[1],"9:18":[1],"9:19":[1],"9:29":[1],"9:38":[1,2],"9:44":[1],"9:45":[1],"9:69":[1],"9:74":[1],"9:99":[1],"9:112":[1],"10:5":[1],"10:6":[1],"10:24":[1],"10:64":[1],"10:67":[1],"10:99":[1],"10:101":[1],"11:16":[1],"11:19":[1],"11:22":[1],"11:103":[1,2],"12:35":[1],"12:36":[1],"12:37":[1],"12:41":[1],"12:57":[1],"12:101":[1],"12:109":[1],"13:2":[1],"13:3":[1],"13:4":[1],"13:15":[1],"13:26":[1],"13:34":[1],"14:3":[1],"14:5":[2],"14:27":[1],"15:75":[1],"15:77":[1],"15:85":[1],"16:11":[1],"16:12":[1],"16:13":[1],"16:22":[1],"16:30":[1],"16:41":[1],"16:60":[1],"16:65":[1],"16:67":[1],"16:69":[1],"16:79":[1],"16:107":[1],"16:109":[1],"16:122":[1],"17:7":[1],"17:10":[1],"17:19":[1],"17:21":[1],"17:45":[1],"17:59":[1,2],"17:61":[1],"17:72":[1],"17:104":[1],"18:5":[1],"18:50":[1],"20:54":[1],"20:116":[1],"20:127":[2],"20:128":[1],"22:11":[1],"22:15":[1],"23:20":[1],"23:30":[1],"23:33":[1],"23:74":[1],"24:2":[1],"24:14":[1],"24:18":[1],"24:19":[1],"24:23":[1],"24:36":[1],"24:58":[1],"24:61":[1],"26:8":[1],"26:64":[1],"26:66":[1],"26:67":[1],"26:84":[1],"26:103":[1],"26:121":[1],"26:139":[1],"26:158":[1],"26:172":[1],"26:174":[1],"26:190":[1],"27:3":[1],"27:4":[1],"27:5":[1],"27:52":[1],"27:66":[1],"27:86":[1],"28:31":[1],"28:70":[1],"28:77":[1],"28:83":[1],"29:5":[1],"29:20":[1],"29:24":[1],"29:27":[1],"29:36":[1],"29:44":[1],"29:50":[1],"29:64":[1],"30:7":[1],"30:16":[2],"30:21":[1],"30:22":[1],"30:23":[1],"30:24":[1],"30:28":[1],"30:37":[1],"31:4":[1],"31:31":[1],"32:13":[1],"32:26":[1],"33:5":[1],"33:14":[1],"33:21":[1],"33:29":[1],"33:57":[1],"34:1":[1],"34:8":[1],"34:9":[1],"34:19":[1],"34:21":[1],"37:66":[1],"37:78":[1],"37:82":[1],"37:108":[1],"37:119":[1],"37:129":[1],"37:136":[1],"38:5":[1],"38:7":[1],"39:9":[1],"39:26":[1],"39:42":[1],"39:45":[1],"39:52":[1],"40:18":[1],"40:39":[1],"40:43":[1],"40:59":[1],"41:7":[1],"41:16":[1],"41:31":[1],"41:53":[1],"42:20":[1,2],"42:33":[1],"43:35":[1],"43:56":[1],"44:33":[1],"45:3":[1],"45:13":[1],"46:27":[1],"53:25":[1],"53:27":[1],"53:57":[1],"56:14":[1],"56:40":[1],"56:49":[1],"56:52":[1],"57:3":[1],"57:17":[1],"57:20":[1],"58:22":[1],"59:3":[1],"60:6":[1],"60:13":[1],"65:2":[1],"68:33":[1],"72:9":[1],"74:16":[1],"74:53":[1],"75:21":[1],"77:17":[1],"79:20":[1],"79:25":[1],"87:17":[1],"92:13":[1],"93:4":[1]};
function nextWordAfter(verseKey,pos,flat,idx){
 for(let j=idx+1;j<flat.length;j++){const w=flat[j];if(w.char_type_name==='end')continue;if(MAPSYM.test(w.text_qpc_hafs))continue;return w.text_qpc_hafs}
 const TZ=window.__TZ;if(!TZ)return'';
 const [s0,a0]=verseKey.split(':').map(Number);let s1=s0,a1=a0+1;
 if(!TZ.T.has(s1+':'+a1)){s1=s0+1;a1=1}
 while(s1<=114&&!TZ.T.has(s1+':'+a1)){s1++;a1=1}
 if(s1>114)return'';
 const t=TZ.T.get(s1+':'+a1).split(' ');
 let k=0;
 if(a1===1&&s1!==1&&s1!==9){const B=(window.__BSM||'').split(' ');const SK=x=>x.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,'');if(t.slice(0,4).map(SK).join(' ')===B.slice(0,4).map(SK).join(' '))k=4}
 for(;k<t.length;k++){if(t[k]&&!MAPSYM.test(t[k]))return t[k]}
 return'';
}
/* v56zE: the surah-opening set has one source - the page map computed on tanzil load. The stale
   hand list here omitted pages 596, 599 and 600 and made the frame class and cartouche disagree. */
window.mpage=async function(p,sn){
 /* v56zW: one render per page. The app restores the reader and the caller opens it too, and two
   renders of the same page fit it twice and can disagree; the first one wins and the second is a no-op. */
 p=Math.max(1,Math.min(604,+p||1));
 /* v56zAI: pages 1 and 2 are printed page images */
 const isImg=true; /* v57: every page is a printed page image */
 if(window.__mpBusy&&window.__mpBusy.p===p&&performance.now()-window.__mpBusy.t<2000)return;
 window.__mpBusy={p:p,t:performance.now()};
 window.__lastGrid='';window.__fitPass=0;last=sn||last;setHash('page/'+p);localStorage.setItem('lastp',p);
 app.innerHTML='جارٍ التحميل...';
 const key='qr'+(tjOn?'t':'n')+p;let V;try{V=JSON.parse(sessionStorage.getItem(key))}catch(e){}
 if(!V){window.__tjfail=0;V=await loadPageV(p);if(!window.__tjfail)try{sessionStorage.setItem(key,JSON.stringify(V))}catch(e){}}
 window.__V=V;/* v56zU: never paint a provisional frame class - wait for the page map before the class is decided */
 if(!(window.__TZ&&window.__TZ.pages)){try{await tzLoad()}catch(e){}}
 const WM=new Map();{const flat=[],keys=[];V.forEach(v=>v.words.forEach(w=>{flat.push(w);keys.push(v.verse_key)}));
  const SEQ='\u0640\u0654\u064E\u0627';
  V.forEach(v=>{const off={};const list=MADDA[v.verse_key]||[];let seen=0;
   v.words.forEach((w,wi)=>{const t=w.text_qpc_hafs;let from=0;for(;;){const k=t.indexOf(SEQ,from);if(k<0)break;seen++;if(list.indexOf(seen)>=0){(off[wi]=off[wi]||[]).push(k)}from=k+4}});
   v.words.forEach((w,wi)=>WM.set(w,{madda:off[wi]||[]}));
  });
  for(let i=0;i<flat.length;i++)WM.get(flat[i]).next=nextWordAfter(keys[i],flat[i].position,flat,i);}
 const L={};V.forEach(v=>v.words.forEach(w=>{(L[w.line_number]=L[w.line_number]||[]).push({w,v})}));{/* a lone waqf sign that starts a line belongs to the end of the line before it */const ks=Object.keys(L).map(Number).sort((x,y)=>x-y);for(let i=1;i<ks.length;i++){const cur=L[ks[i]],prv=L[ks[i-1]];while(cur.length>1&&/^[\u06D6-\u06DC]$/.test(cur[0].w.text_qpc_hafs)){prv.push(cur.shift())}}}
 const names=await getSurahs();const sname=n=>(names.find(x=>x.number==n)||{}).name||'';
 const first=V[0],fs=+first.verse_key.split(':')[0],juz=first.juz_number;let html='',n=15,maxL=Math.max(...Object.keys(L).map(Number));if(p<=2)n=8;else if(maxL<n)n=maxL;
 const seenS=new Set();
 for(let i=1;i<=n;i++){
  const ws=L[i];
  if(!ws){continue}
  const f=ws[0];const fsk=f.v.verse_key.split(':')[0];
  if(f.v.verse_key.endsWith(':1')&&!seenS.has(fsk)){seenS.add(fsk);const s=+fsk;html+=`<div class="ml sbn"><span class=sbnn>${sname(s).replace(/^\s*سُورَةُ\s*/,'').replace(/^\s*سورة\s*/,'').trim()}</span></div>`;if(s!=1&&s!=9)html+='<div class="ml bsm">'+(window.__BSM||'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ')+'</div>'}
  const cen=ws.length<(p<=2?2:4);
  html+=`<div class="ml ln ${cen?'cn':''}" data-n=${ws.length}>${ws.map(o=>{let t=mapWord((tjOn&&o.w.tj?tjRun(o.w.text_qpc_hafs,o.w.tj):o.w.text_qpc_hafs),WM.get(o.w)).replace(/\u06DE/g,'<span class=rb>\u06DE</span>');return `<span class="w${o.w.char_type_name=='end'?' e':''}" data-k="${o.v.verse_key}">${o.w.char_type_name=='end'?'<span class="er">\u06DD'+t+'</span>':t}</span>`}).join(' ')}</div>`;
 }
 /* v56zX: every render is held until its own paint has settled, so the frame and the justify step are
    in place before anything appears. */
 window.__needHold=!isImg;window.__psig='';window.__pstab=0;window.__pt0=0;
 window.__openSeq=(window.__openSeq||0)+1;window.__kashDone=0;
 app.innerHTML=`<div class=mtools><button class=btn onclick="mpage(${p+1})">◀ التالية</button><input id=pg type=number min=1 max=604 value=${p}><button class=btn onclick="mpage(${p-1})">السابقة ▶</button></div>
 <div class=mtools style="margin-top:6px"><button class=btn onclick="copyPage()">نسخ نص الصفحة</button><span id=cpm class=sub></span></div><div class="mframe q${isImg?' mimgp':''}${(p==1||p==2)?' fz':(window.__isOpen&&window.__isOpen(p)?' fb':' fg')}" data-pg="${p}"${window.__needHold?' style="visibility:hidden"':''}><div class=mhead><span>${sname(fs)} · ${TY(fs)}</span><span>الجزء ${AR(juz)}</span></div>${(p>2&&window.__isOpen&&window.__isOpen(p))?`<div class=opname><b>${sname(fs)}</b></div>`:''}${p>2?`<div class=tabR><b>${sname(fs)}</b></div><div class=tabL><b>الجزء ${AR(juz)}</b></div>`:''}<div class="mtext2${isImg?' mimg':''}" id=mt${window.__needHold?' style="visibility:hidden"':''}>${isImg?`<img class=mpgi alt="صفحة ${AR(p)}" draggable=false src="${window.__pgImg(p)}">`:html}</div>
 <div class=mleg>${tjOn?LEG.map(l=>`<span><i style="background:var(${l[2]})"></i>${l[1]}</span>`).join(''):''}</div>${isImg?'<div class=mleg id=twkey data-slot="tajweed-key"></div>':''}<div class=mpn>${AR(p)}</div></div>
 <div class=card><select id=rc></select><audio id=au controls controlsList="nodownload" preload=none></audio><div id=aerr class=sub></div>
 <div class=opts><select id=tfs>${TFOPT()}</select></div></div>
 <div id=tfbox class="card tf" style="display:none"></div><div class=sub style="text-align:center">خط: KFGQPC Hafs V30 (مجمع الملك فهد، دون تعديل) • توزيع الكلمات على الأسطر تقريبي من التطبيق • التفاصيل في صفحة المصادر</div>`;

/* v56zV: the first page waits for the body face. Until it is ready the frame shows the loader and
   the text block stays hidden, so the page is never painted on the fallback and then refitted. */
 try{if(window.__needHold&&!(window.__fontsOk&&window.__fontsOk()))window.__gate&&window.__gate()}catch(e){}

/* v56y: kashida line justification. Presentation only: the stretch is generated content (span.kt, data-k)
   so the word text, the Quran data and the copied text never change. */
window.KDJ='بتثجحخسشصضطظعغفقكلمنهيىئ';
window.KPREF={'س':6,'ش':6,'ص':6,'ض':6,'ب':3,'ت':3,'ث':3,'ن':3,'ي':3,'ئ':3,'ك':4,'ف':3,'ق':3,'ل':2,'م':2,'ج':2,'ح':2,'خ':2,'ع':2,'غ':2,'ط':2,'ظ':2,'ه':1,'ى':1};
window.KMK=/[\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED]/;
window.kPoints=function(t){
 const cl=[];for(let i=0;i<t.length;i++){const ch=t[i];if(KMK.test(ch)&&cl.length)cl[cl.length-1].e=i+1;else if(ch!='\u06DD'&&ch!='\u06DE'&&ch!='\u06E9')cl.push({b:ch,s:i,e:i+1});else return[]}
 if(cl.length<2)return[];const bs=cl.map(c=>c.b).join('');if(bs.includes('\u0640')||/لله/.test(bs))return[];
 const pts=[];for(let j=0;j<cl.length-1;j++){const b=cl[j].b,n=cl[j+1].b;
  if(!KDJ.includes(b))continue;if(!/[\u0620-\u064A\u0671\u066E-\u06D3]/.test(n)||n=='\u0621')continue;
  if(b=='ل'&&'اأإآٱ'.includes(n))continue;
  let sc=KPREF[b]||1;if(j==cl.length-2)sc-=.5;if(j==0&&cl.length>3)sc-=.3;
  pts.push({i:cl[j].e,sc})}
 return pts.sort((x,y)=>y.sc-x.sc)};
window.kClear=function(m){m.querySelectorAll('.kx').forEach(k=>{const p=k.parentNode;k.remove();p&&p.normalize&&p.normalize()})};
 const fit=()=>{if(window.__frozen&&window.__frozen())return;const m=document.getElementById('mt');if(!m)return;m.classList.remove('tight');kClear(m);try{window.__unflush&&window.__unflush(m)}catch(e){}m.style.rowGap='';m.style.justifyContent='';const W=m.clientWidth;let s=document.documentElement.classList.contains('rd')?Math.min(46,W/9):30;const lines=[...m.querySelectorAll('.ln:not(.cn)')];const LW=l=>l._W||W;window.__arch&&window.__arch(m,lines);
  /* v56y: natural widths are measured once (one layout) and scaled linearly with font size; the old per-call
     measuring forced a full layout dozens of times per page and made page turns slow. */
  const SCF=()=>{const f=document.querySelector('.mframe.q');return f&&f.offsetWidth?f.getBoundingClientRect().width/f.offsetWidth:1};const phys=l=>{l.classList.add('natm');const c=l.children;const r=c.length?Math.abs(c[0].getBoundingClientRect().right-c[c.length-1].getBoundingClientRect().left)/SCF():0;l.classList.remove('natm');return r};
  const nat=l=>l._n*(parseFloat(l.style.fontSize)||s)/l._f;
  m.querySelectorAll('.ln').forEach(l=>l.style.fontSize=s+'px');
  m.classList.add('natm');lines.forEach(l=>{const c=l.children;l._n=c.length?Math.abs(c[0].getBoundingClientRect().right-c[c.length-1].getBoundingClientRect().left)/SCF():0;l._f=s});m.classList.remove('natm');
  /* common size: the fullest line still fits with a small word gap */
  const _orn=!!document.querySelector('.mframe.orn:not(.ornf)');const _allow=_orn?.08:.18;
 let g=0;while(s>6&&lines.some(l=>!l._nk&&nat(l)>LW(l)-(l.children.length-1)*_allow*s)){s-=.5;m.querySelectorAll('.ln').forEach(l=>l.style.fontSize=s+'px')}
  /* per line: enlarge the line so words sit close and the line fills the width */
  lines.forEach(l=>{const n=nat(l);if(n>0){const k=Math.min(_orn?1.18:1.06,Math.max(1,(LW(l)-(l.children.length-1)*(_orn?.08:.16)*s)/n));l.style.fontSize=(s*k)+'px';if(l._nk){const av=LW(l)-(l.children.length-1)*.08*s;if(n>av)l.style.fontSize=(s*av/n)+'px'}}});
  /* short lines: grow the words, keep them close, never stretch them across the line.
     justPass() runs again at the very end of fit(), after every font-size change, so the
     stretch decision always uses the final rendered size. */
  const justPass=()=>{lines.forEach(l=>{const n=nat(l);const nw=l.querySelectorAll('.w').length;const fs2=parseFloat(l.style.fontSize)||s;
   const gapIfJust=nw>1?(LW(l)-n)/(nw-1):0;
   if(n>0&&(l._nk||n<LW(l)*.90||gapIfJust>fs2*.42)){l.style.justifyContent='center';l.style.gap='.14em'}else{l.style.justifyContent='';l.style.gap=''}})};
  let kTW=0;const kashAll=()=>{const W2=m.clientWidth;const doLine=(l,maxW,maxP,rx)=>{if(!l.isConnected)return true;const nw=l.querySelectorAll('.w').length;if(nw<2)return true;
   const fs=parseFloat(l.style.fontSize)||s,oj=l.style.justifyContent,og=l.style.gap;l.style.justifyContent='';l.style.gap='';
   const ws=[...l.querySelectorAll('.w:not(.e)')].filter(w=>w.childNodes.length==1&&w.firstChild.nodeType==3).map(w=>({w,t:w.firstChild.nodeValue,pts:kPoints(w.firstChild.nodeValue),al:{},tot:0}));
   if(!kTW){const probe=document.createElement('span');probe.className='kx';probe.dataset.k='\u0640'.repeat(10);l.appendChild(probe);kTW=probe.getBoundingClientRect().width/SCF()/10/fs;probe.remove()}const tw=kTW*fs;
   const n=phys(l),g0=.2*fs,e=(l._W||W2)-n-(nw-1)*g0;if(!(tw>1)||e<=0){return true}
   /* v56zAE: a line is never stretched by more than 15% of its natural width. A shorter line stays natural. */
   /* v56zAE: one cap. 30% of the column on every page; pages 1 and 2 (Al-Fatiha, Al-Baqara opening)
      keep the tighter 15% that was approved, because their block is already the widest natural line. */
   if(e>(((+window.__rp||0)<=2)?.15:.30)*(l._W||W2)){l.dataset.sh='1';l.style.justifyContent=oj;l.style.gap=og;return true}
   let U=Math.floor(e/tw+.15);
   const cand=ws.filter(x=>x.pts.length);
   while(U>0){let best=null;for(const x of cand){if(x.tot>=maxW)continue;if(!x.pts.some(p=>(x.al[p.i]||0)<maxP))continue;if(!best||x.tot<best.tot||(x.tot==best.tot&&x.pts[0].sc>best.pts[0].sc))best=x}
    if(!best)break;let pp=null;for(const p of best.pts){const c=best.al[p.i]||0;if(c>=maxP)continue;if(!pp||c<(best.al[pp.i]||0))pp=p}
    best.al[pp.i]=(best.al[pp.i]||0)+1;best.tot++;U--}
   cand.forEach(x=>{const idx=Object.keys(x.al).map(Number).sort((p,q)=>p-q);if(!idx.length)return;const el=x.w;el.textContent='';let prev=0;idx.forEach(i=>{el.appendChild(document.createTextNode(x.t.slice(prev,i)));const k=document.createElement('span');k.className='kx';k.dataset.k='\u0640'.repeat(x.al[i]);el.appendChild(k);prev=i});el.appendChild(document.createTextNode(x.t.slice(prev)))});
   const n2=phys(l),gap=((l._W||W2)-n2)/(nw-1);
   if((!rx&&gap>.5*fs)||gap<0){kClear(l);l.style.justifyContent=oj;l.style.gap=og;return false}l.dataset.kf='';l.dataset.ku=String(Object.values(ws).reduce((q,x)=>q+x.tot,0));return true};
   /* v56zAE: page 1 (Al-Fatiha) is a compact centred block. Its width is the natural width of the widest line
      plus a small margin, never the full column. The words are enlarged a little when the column is mostly
      empty, the lines are evened with at most 15% kashida, and a line that is still shorter stays natural and
      centred. */
   /* v56zAF: the page-1 block belongs to the container that holds page 1, not to whichever page the
      reader has just moved to. On a turn the new page's rows were rendered while __rp still read 1, so
      page 2 was given page 1's 98px block width and its type collapsed to 6.24px, frozen. The frame now
      carries the page it holds, and this block only runs on the frame that says 1. */
   try{if((function(){try{return document.querySelector('.mframe').dataset.pg==='1'}catch(e){return false}})()&&document.querySelector('.mframe.fz')){const L1=lines.filter(l=>l.querySelectorAll('.w').length>1);
     if(L1.length){const key=L1.map(l=>l.style.fontSize).join('|');
      if(m._p1key!==key){const nn=l=>{const f=parseFloat(l.style.fontSize)||s;return phys(l)+(l.querySelectorAll('.w').length-1)*.2*f};
       let mx=Math.max(...L1.map(nn));const k=Math.min(1.3,Math.max(1,W2*.9/(mx*1.04)));
       if(k>1.005){L1.forEach(l=>{l.style.fontSize=((parseFloat(l.style.fontSize)||s)*k)+'px'});mx=Math.max(...L1.map(nn))}
       m._p1w=Math.min(W2,Math.round(mx*1.04+2));m._p1key=L1.map(l=>l.style.fontSize).join('|')}
      lines.forEach(l=>{l._W=m._p1w;l.style.width=m._p1w+'px';l.style.margin='0 auto';l._nk=false})}}}catch(e){}
   lines.forEach(l=>{delete l.dataset.sh;l.style.textAlign='';if(l.dataset.nl&&document.querySelector('.mframe.fz')){delete l.dataset.nl;l.style.justifyContent='';l.style.gap=''}});
   const _bigO=!!document.querySelector('.mframe.orn:not(.ornf)');lines.forEach(l=>{if(l._nk)return;if(!doLine(l,3,2)&&!doLine(l,6,3)&&!(1&&(doLine(l,12,5)||doLine(l,24,8)||doLine(l,60,20)||doLine(l,60,20,1))))l.dataset.kf='1'});if(document.querySelector('.mframe.fz'))lines.forEach(l=>{if(l.dataset.sh=='1'){l.style.textAlign='center';window.__natLine(l,true)}})};
  justPass();
  m.querySelectorAll('.cn').forEach(l=>l.style.fontSize=s+'px');
  m.querySelectorAll('.sbn').forEach(x=>x.style.fontSize=(s*.9)+'px');m.querySelectorAll('.bsm').forEach(x=>x.style.fontSize=(s*1.18)+'px');
  m.querySelectorAll('.ln,.sbn,.bsm').forEach(x=>{const v=parseFloat(x.style.fontSize);if(v>0)x.dataset.f0=String(v)});m.dataset.fs=String(s);
  if(document.documentElement.classList.contains('rd')&&window.__isP()){m.querySelectorAll('.hbl').forEach(e=>{e.style.position='absolute';e.style.left='0';e.style.right='0';e.style.top='0';e.style.height='100%'});
   const _F=k=>m.querySelectorAll('.ln,.sbn,.bsm').forEach(x=>{const bs=parseFloat(x.dataset.f0)||parseFloat(x.style.fontSize)||16;x.style.fontSize=(bs*k).toFixed(2)+'px'});
   _F(1);let g=0,kk=1;while(m.scrollHeight>m.clientHeight+4&&g++<40){if(g==2)m.classList.add('tight');kk*=.97;_F(kk)}};{/* pages 1-2: keep the lines close so the empty gaps between them close up */
  if(_orn&&lines.length){const n=lines.length;const box=parseFloat(getComputedStyle(lines[0]).lineHeight)||s*1.5;
   const avail=m.clientHeight-box*n-12;
   const gp=Math.max(0,Math.min(avail/Math.max(1,n-1),Math.max(0,2.4*s-box)));
   m.style.rowGap=Math.round(gp)+'px';m.style.justifyContent='flex-start';
   const left=Math.max(0,m.clientHeight-box*n-gp*Math.max(0,n-1)-12);m.style.paddingTop=Math.round(left*.3)+'px'}}if(document.documentElement.classList.contains('rd')&&window.__isP()){let g2=0;while(m.scrollHeight>m.clientHeight+2&&g2++<30){m.classList.add('tight');m.querySelectorAll('.ln,.sbn,.bsm').forEach(x=>x.style.fontSize=(parseFloat(x.style.fontSize)*.97)+'px')}}window.__fitLand(m);window.__bsmFit&&window.__bsmFit(m);if(!_orn&&!document.querySelector('.mframe.fz')&&lines.length>0&&lines.length<=9){const n=lines.length+(m.querySelector('.bsm')?1:0);const box=parseFloat(getComputedStyle(lines[0]).lineHeight)||s*1.6;const gp=Math.max(0,Math.min((m.clientHeight-box*n-12)/Math.max(1,n-1),box*.75));m.style.rowGap=Math.round(gp)+'px';m.style.justifyContent='flex-start';m.style.paddingTop=Math.round(Math.max(0,(m.clientHeight-box*n-gp*(n-1)-12)*.3))+'px'}justPass();kashAll();try{window.__kashDone=window.__openSeq}catch(e){}
 /* v56zL: the page's own inline fit used to be the last word on the body size, which is how page 1
    ended up at 18.96px over a 16.7px fit after the block was already shown. gridFit runs last now,
    and the kashida pass is exposed so it can justify the lines at the size the fit solved. */
 try{window.__kashAll=kashAll}catch(e){}
 try{window.gridFit&&window.gridFit()}catch(e){}
};
 try{await document.fonts.load('24px UH');await document.fonts.load('24px Amiri');await document.fonts.load('24px UHX','\u0627');await document.fonts.load('24px AQ','\u06E3\u06EB')}catch(e){};
 /* v56zr: the first fit on open ran before the frame had its final size (and before the webfonts were ready), so the
    first paint was smaller than a refit. Settle it: one refit after layout, one after the fonts are ready. No resize needed. */
 window.__settle=()=>{try{window.onresize&&window.onresize()}catch(e){}};
{const fr0=document.querySelector('.mframe');if(fr0)fr0.classList.toggle('tz',!!(window.__V&&window.__V[0]&&window.__V[0].words[0].text_uthmani_tajweed===null))};fit();window.onresize=()=>{fit();window.hlPaint&&window.hlPaint()};
 await recWire(+first.verse_key.split(':')[0],'rc');
 
 $('#tfs').onchange=e=>{tfs=e.target.value;localStorage.setItem('tfs2',tfs)};
 $('#pg').onchange=e=>mpage(e.target.value);
 {const mt=document.getElementById('mt');let tt=0;mt.addEventListener('click',e=>{const w=e.target.closest('.w');clearTimeout(tt);if(!w||e.detail>1||String(getSelection()))return;const k=w.dataset.k.split(':');tt=setTimeout(()=>{if(!String(getSelection()))tafsir(+k[0],+k[1])},380)});mt.addEventListener('dblclick',()=>clearTimeout(tt));
  const fr=document.querySelector('.mframe');const go=d=>mpage(p+d);let x0=0,y0=0,md=false,ok=false;
  /* v56y: finger-tracking page turn. The page follows the finger 1:1 (CSS translate on the frame, no re-render),
     then on release it either flies out and the next page slides in, or snaps back. */
  let dr=0,t0=0,dxl=0;const clampP=d=>{const q=p+d;return q>=1&&q<=604};
  const W0=()=>Math.max(240,fr.getBoundingClientRect().width);
  const snap=()=>{fr.style.transition='translate .18s ease-out,opacity .18s';fr.style.setProperty('--dx','0px');fr.style.opacity='';setTimeout(()=>{fr.style.transition='';fr.classList.remove('dragging')},200)};
  const st=(x,y)=>{x0=x;y0=y;dr=0;dxl=0;t0=performance.now()};
  const mv=(x,y,e)=>{if(document.documentElement.classList.contains('rdzm')&&!document.querySelector('.mframe.q.mimgp'))return;const dx=x-x0,dy=y-y0;if(!dr){if(String(getSelection()))return;if(Math.abs(dx)>10&&Math.abs(dx)>1.3*Math.abs(dy)){dr=1;fr.classList.add('dragging');fr.style.transition='none'}else return}
   dxl=dx;const W=W0();let t=dx;if(!clampP(dx>0?1:-1))t=dx*.25;fr.style.setProperty('--dx',t+'px');fr.style.opacity=String(1-Math.min(.35,Math.abs(t)/W*.5))};
  const en=(x,y)=>{if(!dr)return false;dr=0;if(Math.abs(x-x0)>6)window.__pgDrag=performance.now();const dx=x-x0,W=W0(),dt=Math.max(1,performance.now()-t0),v=Math.abs(dx)/dt,d=dx>0?1:-1;
   if(clampP(d)&&(Math.abs(dx)>W*.22||(v>.45&&Math.abs(dx)>28))){fr.style.transition='translate .14s ease-in,opacity .14s';fr.style.setProperty('--dx',(d*W)+'px');fr.style.opacity='0';window.__enterFrom=-d*W;setTimeout(()=>go(d),130)}else snap();return true};
  fr.addEventListener('touchstart',e=>{if(e.touches.length==1)st(e.touches[0].clientX,e.touches[0].clientY);else dr=0},{passive:true});
  fr.addEventListener('touchmove',e=>{if(e.touches.length==1)mv(e.touches[0].clientX,e.touches[0].clientY,e)},{passive:true});
  fr.addEventListener('touchend',e=>{en(e.changedTouches[0].clientX,e.changedTouches[0].clientY)},{passive:true});
  fr.addEventListener('touchcancel',()=>{if(dr){dr=0;snap()}},{passive:true});
  fr.addEventListener('mousedown',e=>{if(e.button||e.target.closest('.w,.pgnav'))return;md=true;st(e.clientX,e.clientY);fr.classList.add('drag')});
  window.onmousemove=e=>{if(md)mv(e.clientX,e.clientY,e)};
  window.onmouseup=e=>{if(!md)return;md=false;fr.classList.remove('drag');en(e.clientX,e.clientY)};
  fr.addEventListener('click',e=>{if(window.__pgDrag&&performance.now()-window.__pgDrag<350){e.stopPropagation();e.preventDefault()}},true);
  const nb=(c,d,t)=>{const b=document.createElement('button');b.className='pgnav '+c;b.textContent=t;b.setAttribute('aria-label',d>0?'الصفحة التالية':'الصفحة السابقة');b.onclick=()=>go(d);fr.appendChild(b)};nb('pn',1,'‹');nb('pp',-1,'›');
  window.onkeydown=e=>{if(/INPUT|SELECT|TEXTAREA/.test((e.target||{}).tagName))return;if(e.key=='ArrowLeft')go(1);else if(e.key=='ArrowRight')go(-1)}}
 if(document.documentElement.classList.contains('rd'))rdWire(p,fs,sname);
 /* v56zW: the page is shown here, once, after the render has finished fitting itself. */
 try{if(window.__needHold&&window.__paintOnce)window.__paintOnce()}catch(e){}
 window.scrollTo(0,0);
};

/* ---- Reader mode: full-screen mushaf ---- */
const RD=document.documentElement;
window.openReader=function(p){if(!RD.classList.contains('rd')){window.__from=window.__tab||'home'}RD.classList.add('rd');localStorage.setItem('rdon','1');rdSetK();return mpage(p||localStorage.getItem('lastp')||1)};
window.exitReader=function(go){RD.classList.remove('rd','rdb','rda');localStorage.setItem('rdon','0');const b=document.getElementById('rdbar');if(b)b.remove();window.onkeydown=null;window.onresize=null;document.exitFullscreen&&document.fullscreenElement&&document.exitFullscreen().catch(()=>{});if(go)show(window.__from&&window.__from!='read'?window.__from:'home')};
const rdSetK=()=>{RD.style.setProperty('--rk',localStorage.getItem('rdk')||'0.9');RD.style.setProperty('--rz',localStorage.getItem('rdz')||'1');const _z=+(localStorage.getItem('rdz')||1)>1;if(_z!==RD.classList.contains('rdzm')){RD.classList.toggle('rdzm',_z);if(_z)setTimeout(()=>{const e=document.scrollingElement||document.documentElement;e.scrollLeft=0;e.scrollTop=0},350)}window.__sv&&window.__sv()};
const _show=show;show=function(t,a){if(RD.classList.contains('rd'))exitReader(false);if(t!='read')window.__tab=t;return _show(t,a)};
function rdWire(p,fs,sname){
 let b=document.getElementById('rdbar');
 if(!b){b=document.createElement('div');b.id='rdbar';
  b.innerHTML=`<button id=rh aria-label="الرئيسية">${svgs("home",16)}<span>الرئيسية</span></button><button id=rp aria-label="الانتقال إلى صفحة"></button><button id=rl aria-label="تكبير الصفحة">A+</button><button id=rm aria-label="تصغير الصفحة">A-</button><button id=rtf aria-label="التفسير"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z"/><path d="M12 6v14"/></svg></button><button id=rt aria-label="تغيير الألوان">الألوان</button><button id=rtj aria-label="التجويد" aria-pressed="false">تجويد</button><button id=rtji aria-label="مفتاح ألوان التجويد" aria-expanded="false">؟</button><button id=ra aria-label="الصوت">الصوت</button><button id=rc2 aria-label="نسخ الصفحة">${svgs("copy",16)}</button><button id=rf aria-label="ملء الشاشة">${svgs("expand",16)}</button><button id=rmenu aria-label="أدوات أخرى" aria-expanded="false">${svgs("menu",18)}</button>`;
  document.body.appendChild(b);
  const k=d=>{let v=Math.round(((+localStorage.getItem('rdz')||1)+d*2)*100)/100;v=Math.max(.6,Math.min(2.4,v));localStorage.setItem('rdz',v);rdSetK();window.onresize&&window.onresize()};
  b.querySelector('#rh').onclick=()=>exitReader(true);
  b.querySelector('#rm').onclick=()=>k(-.05);b.querySelector('#rl').onclick=()=>k(.05);
  b.querySelector('#rt').onclick=()=>document.getElementById('pal').click();
  /* v56zAI: tajweed on/off. Pages 1 and 2 swap image; nothing else in the app changes. */
  {const tj=b.querySelector('#rtj');if(tj){tj.classList.toggle('on',window.__twOn());tj.setAttribute('aria-pressed',window.__twOn()?'true':'false');
   tj.onclick=()=>{window.__twSet(!window.__twOn());try{window.__twKeyShow&&window.__twKeyShow(window.__twOn())}catch(e){}};}}
  {const ki=b.querySelector('#rtji');if(ki){ki.onclick=()=>{const d=document.getElementById('twkey2');if(!d)return;
    const o=d.classList.toggle('open');d.style.display=o?'block':'none';ki.setAttribute('aria-expanded',o?'true':'false')};}}
  b.querySelector('#ra').onclick=()=>{RD.classList.toggle('rda');setTimeout(()=>{try{window.__tfSheetBottom&&window.__tfSheetBottom()}catch(e){}},60)};
  b.querySelector('#rc2').onclick=()=>{copyPage();const x=b.querySelector('#rc2');x.textContent='✓';setTimeout(()=>x.textContent='⧉',1500)};
  b.querySelector('#rf').onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch(e){}};
  b.querySelector('#rp').onclick=()=>{const v=prompt('رقم الصفحة (١ - ٦٠٤)',window.__rp);if(v&&+v>0)mpage(+v)};
  /* v56zo: the phone bar keeps the main tools; copy, fullscreen and the audio toggle move into this menu */
  const men=document.createElement('div');men.id='rdmenu';men.setAttribute('role','menu');
  /* v56zu: the phone menu carries every tool the compact bar cannot show */
  const MITEMS=[['rdpl','استماع','play'],['cp','نسخ الصفحة','copy'],['fs','ملء الشاشة','expand'],['au','الصوت','audio'],['pal','الألوان','palette'],['rdix','فهرس','written'],['rdkh','دعاء الختم','dua'],['rdtf','التفسير','trans'],['rdbm','علاماتي','bookmark'],['rdmem','تسميع','hifz'],['rdnote','ملاحظاتي','note'],['rpp','الصفحة السابقة','prev'],['rpn','الصفحة التالية','next']];
  men.build=()=>{men.innerHTML=MITEMS.filter(m=>m[0]=='cp'||m[0]=='fs'||m[0]=='au'||m[0]=='pal'||document.getElementById(m[0])).map(m=>`<button data-m="${m[0]}">${svgs(m[2],18)}<span>${m[1]}</span></button>`).join('')};
  men.build();
  document.body.appendChild(men);
  const mbtn=b.querySelector('#rmenu');
  const mclose=()=>{men.classList.remove('on');mbtn.setAttribute('aria-expanded','false')};
  mbtn.onclick=e=>{e.stopPropagation();try{men.build()}catch(_){}const on=men.classList.toggle('on');mbtn.setAttribute('aria-expanded',on?'true':'false')};
  men.onclick=e=>{const t=e.target.closest('button');if(!t)return;const m=t.dataset.m;mclose();
   if(m=='cp')b.querySelector('#rc2').click();
   else if(m=='fs')b.querySelector('#rf').click();
   else if(m=='au')b.querySelector('#ra').click();
   else if(m=='pal'){const p=document.getElementById('pal');p&&p.click()}
   else {const x=document.getElementById(m);x&&x.click()}};
  document.addEventListener('click',e=>{if(!e.target.closest('#rdmenu,#rmenu'))mclose()},true);
 }
 window.__rp=p;b.querySelector('#rp').textContent=sname(fs)+' · '+AR(p);
 const fr=document.querySelector('.mframe');
 const tb=document.getElementById('tfbox');if(tb){const o=new MutationObserver(()=>{if(tb.style.display!='none'&&!tb.querySelector('.rdx')){tb.insertAdjacentHTML('afterbegin',`<div class=rdx><select>${TFOPT()}</select><button class=btn>إغلاق</button></div>`);const sl=tb.querySelector('.rdx select'),cl=tb.querySelector('.rdx button');sl.onchange=()=>{tfs=sl.value;localStorage.setItem('tfs2',tfs);const w=tb.dataset.k.split(':');tafsir(+w[0],+w[1])};cl.onclick=()=>tb.style.display='none'}});o.observe(tb,{childList:true})}
 /* prefetch next page */
 {const q=p+1;if(q<=604&&!sessionStorage.getItem('qq'+(tjOn?'t':'n')+q))loadPageV(q).then(v=>{try{sessionStorage.setItem('qq'+(tjOn?'t':'n')+q,JSON.stringify(v))}catch(e){}}).catch(()=>{})}
}

{const h=location.hash.slice(1).split('/');if(h[0]=='page'){
 /* v56zAA: a restore - the app opened straight at #page/N - used to start its render here, in the middle
    of this file, before the compose and the gate had been defined. Nothing painted the page, the fit
    loop kept re-running on its own mutations, and the page ended stretched or unstretched depending on
    when that loop happened to stop. The restore now opens once the script has finished, through the
    same open, compose and single reveal as a warm tap. */
 const go=function(){try{openReader(h[1])}catch(e){}};
 if(window.__paintOnce&&window.__gate)go();else setTimeout(go,0)}}

CR.push(['روابط الكتب (المكتبة)','islamhouse.com (إسلام هاوس)، روابط إلى صفحات الكتب الرسمية','حسب شروط كل كتاب على موقعه','unv','نعرض عنوان الكتاب واسم المؤلف كما في صفحته ونحيل إليها دون نسخ أي نص أو ملف. لم نتحقق من شروط ترخيص كل كتاب، فلا نستضيفه.','https://islamhouse.com']);
CR.unshift(['إطارات صفحات المصحف (الإطار الذهبي، وإطار فواتح السور، وإطار افتتاح الفاتحة والبقرة)','صُنعت بواسطة صاحب التطبيق باستخدام أدوات ذكاء اصطناعي','لا يعلم صاحبها أنها تحمل حقوقًا لأحد، وهي من صنعه','attr','صور إطارات (frames/*.webp) أعدّها صاحب التطبيق بنفسه بالذكاء الاصطناعي؛ أزلنا الخلفية الفاتحة منها لتظهر ألوان السمة خلفها. لا تحتوي نصًّا من القرآن.','']);
CR.unshift(['خط Amiri Quran (علامات صغيرة U+06E3 وU+06EB فقط)','مشروع Amiri (aliftype/amiri) عبر Fontsource، ملف محلي','SIL Open Font License 1.1','attr','Copyright 2010-2022 The Amiri Project Authors (https://github.com/aliftype/amiri)']);

const ayText=(vk)=>{const v=(window.__V||[]).find(x=>x.verse_key==vk);if(!v)return'';return v.words.filter(w=>w.char_type_name=='word').map(w=>w.text_qpc_hafs).join(' ')+' \uFD3F'+AR(vk.split(':')[1])+'\uFD3E'};
const cpy=async(t,msg)=>{try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();document.execCommand('copy');a.remove()}const m=document.getElementById('cpm');if(m){m.textContent=msg;setTimeout(()=>m.textContent='',2500)}};
window.copyPage=()=>cpy((window.__V||[]).map(v=>ayText(v.verse_key)).join(' '),'تم نسخ الصفحة');
window.copyAyah=(s,a)=>{const nm=((((window.__N||[]).find(x=>x.number==s)||{}).name)||String(s)).replace(/^\s*سُورَةُ\s*/,'');return cpy(ayText(s+':'+a)+' [سورة '+nm+': '+AR(a)+']','تم نسخ الآية')};

getSurahs().then(x=>window.__N=x);
document.addEventListener('copy',e=>{const s=getSelection();if(!s||s.isCollapsed)return;const m=document.getElementById('mt');if(!m||!m.contains(s.anchorNode))return;const t=s.toString().replace(/\s*\n+\s*/g,' ').replace(/\s+/g,' ').trim();e.clipboardData.setData('text/plain',t);e.preventDefault()});

if('serviceWorker' in navigator){const had=!!navigator.serviceWorker.controller;const bar=()=>{if(document.getElementById('updbar'))return;const b=document.createElement('button');b.id='updbar';b.textContent='تحديث متوفر، اضغط للتحديث';b.onclick=()=>location.reload();document.body.appendChild(b)};navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)bar()});addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update();r.addEventListener('updatefound',()=>{const n=r.installing;if(n)n.addEventListener('statechange',()=>{if(n.state=='installed'&&navigator.serviceWorker.controller)bar()})})}).catch(()=>{}))}



/* ---- Adhkar (data: ModatherAli/open-azkar, CC0 1.0) ---- */
let ADK=null;const adk=async()=>ADK||(ADK=await (await fetch('adhkar.json')).json());
const _sec2=window.sec;
window.sec=async function(id,n){
 if(id!='adhkar'&&id!='dua')return _sec2(id);
 setHash('sec/adhkar'+(n!=null?'/'+n:''));apStop();const D=await adk();await adxInit();await aud();
 if(n!=null){const c=D[n];const adxSafe=x=>{try{return adx(x)}catch(e){return String(x==null?'':x).replace(/[&<>]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[ch]))}};
  app.innerHTML=`<div class=card><h3>${c.t}</h3><p class=sub>اضغط على الذكر لعدّ التكرار.</p>${apHead(n,c)}</div>`+c.i.map((e,k)=>`<div class="card ad" data-c=${e.c} onclick="adTap(this)"><div class=adx>${adxSafe(e.x)}</div><div class=adc><span class=adn>${AR(e.c)}</span><span class=sub>التكرار</span>${apBtn(n,k,e.x)}</div></div>`).join('')+`<button class=btn onclick="sec('adhkar')">رجوع إلى الأذكار</button><div class=sub style="text-align:center;margin-top:8px">البيانات: open-azkar (CC0). الصوت: تلاوة محمد جمعة لمشروع OpenDua (CC BY 4.0). التفاصيل في صفحة المصادر.</div>`;window.scrollTo(0,0);
  setTimeout(()=>{try{
    if(c.i.length&&app.querySelectorAll('.card.ad').length<c.i.length){
      app.innerHTML='<div class=card><h3>'+c.t+'</h3>'+c.i.map(e=>'<div class="card ad"><div class=adx>'+adxSafe(e.x)+'</div></div>').join('')+'<button class=btn onclick="sec(\'adhkar\')">رجوع إلى الأذكار</button>';
      window.__adkGuard=1;
    }
  }catch(e){}},1200);
  return}
 const q=[0,1,2,3];
 const apn0=apFiles(0).length;
 app.innerHTML=`<div class=card><div class=sech style="margin:0 0 6px">الأذكار</div><!-- v81: the licence/provenance sentence moved off the screen. Attribution lives on the sources page
     (CR: تسجيلات الأذكار) and next to the recordings themselves, not on the face of the adhkar card. --><div id=apm class=sub style="margin-top:6px"></div><label class=adsw><input type=checkbox id=admot ${adkStill()?'':'checked'} onchange="adkMotion(this.checked)"><span>حركة البطاقات</span></label></div>
 <div class=adcards>${q.map(i=>adkCard(i,D[i])).join('')}</div>
 <div class=card><h3>كل الأبواب</h3><input id=aq placeholder="ابحث في الأذكار والأدعية" style="margin-top:10px"></div>
 <div class=card id=al></div><div class=sub style="text-align:center">أذكار وأدعية من حصن المسلم، البيانات: open-azkar (CC0).</div>`;
 const draw=f=>$('#al').innerHTML=D.map((c,i)=>[c,i]).filter(([c])=>!f||c.t.includes(f)||c.i.some(e=>e.x.includes(f))).map(([c,i])=>`<div class=item onclick="sec('adhkar',${i})"><span>${c.t}</span><span>${AR(c.i.length)}</span></div>`).join('')||'لا توجد نتائج';
 draw('');$('#aq').oninput=e=>draw(e.target.value.trim());loadPrayer();
};

/* ---- Adhkar audio: OpenDua recordings (CC BY 4.0), shared player, cached after first play ---- */
let AUDM=null;const aud=async()=>AUDM||(AUDM=await fetch('audio.json').then(r=>r.json()).catch(()=>({items:{},bases:[]})));
const apH=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h.toString(16)};
const apInfo=(n,k,x)=>{const m=AUDM&&AUDM.items&&AUDM.items[n+'.'+k];return m&&m[2]===apH(x)?m:null};
const ICP='<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',ICS='<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>',ICL='<span class=apw></span>';
window.apBtn=(n,k,x)=>{const m=apInfo(n,k,x);return m?`<button class=adp data-f="${m[0]}" aria-label="استماع" onclick="apPlay(event,this)">${ICP}</button>`:''};
const apFiles=n=>{if(!AUDM||!ADK)return[];return ADK[n].i.map((e,k)=>apInfo(n,k,e.x)).filter(Boolean).map(m=>m[0]).filter((f,i,a)=>a.indexOf(f)==i)};
const apN=n=>n==1?'ملف واحد':n==2?'ملفان':n<=10?AR(n)+' ملفات':AR(n)+' ملفًا';
window.apHead=(n,c)=>{const f=apFiles(n);return `<div id=apm></div>`+(f.length?`<div class=aph><button class=btn id=apall onclick="apAll(${n})">▶ تشغيل الكل بالتتابع</button><span class=sub>أو اضغط زر التشغيل بجانب أي ذكر. التشغيل الكامل يقرأ كل ذكر مرة واحدة دون تكرار العدد.</span><button class=apd id=apd onclick="apDl(${n})">تحميل صوت هذه الفئة للاستماع دون إنترنت · ${apN(f.length)}</button></div>`:'')};
let APA=null,APB=null,APU=null,APT=0,APQ=null;
const apReset=()=>{if(APB){APB.innerHTML=ICP;APB.classList.remove('on')}APB=null};
window.apStop=()=>{APQ=null;APT++;try{if(APA){APA.pause();APA.removeAttribute('src');APA.load()}}catch(e){}if(APU){URL.revokeObjectURL(APU);APU=null}apReset();apAllBtn(false);const e=document.getElementById('apm');if(e)e.textContent=''};
const apMsg=t=>{const e=document.getElementById('apm');if(e)e.textContent=t};
const apIsAud=r=>r&&r.ok&&/^(audio\/|video\/|application\/octet-stream)/i.test(r.headers.get('content-type')||'');
/* v56y: a host that answers unknown paths with index.html and status 200 (Cloudflare Pages) must not count as audio. Only real audio responses are used or cached; bad cached entries are dropped. */
async function apBlob(f,save){const bases=(AUDM&&AUDM.bases)||[];let c=null;try{c=await caches.open('mq-audio@'+new URL('./',location.href).pathname)}catch(e){}
 if(c)for(const b of bases){const r=await c.match(b+f).catch(()=>0);if(r){if(apIsAud(r))return r.blob();c.delete(b+f).catch(()=>0)}}
 for(const b of bases){try{const r=await fetch(b+f);if(apIsAud(r)){if(c)c.put(b+f,r.clone()).catch(()=>0);return r.blob()}}catch(e){}}
 return null}
window.apPlay=async(ev,btn)=>{ev.stopPropagation();if(btn===APB){apStop();return}
 apStop();const my=APT;APB=btn;btn.classList.add('on');btn.innerHTML=ICL;
 const bl=await apBlob(btn.dataset.f);if(my!==APT)return;
 if(!bl){apReset();apMsg('تعذّر تحميل الصوت. تأكد من الاتصال بالإنترنت ثم أعد المحاولة.');return}
 if(!APA)APA=new Audio();APA.preload='none';APU=URL.createObjectURL(bl);APA.src=APU;btn.innerHTML=ICS;
 APA.onended=()=>{if(my===APT)apStop()};APA.onerror=()=>{if(my===APT){apStop();apMsg('تعذّر تشغيل الملف.')}};
 try{await APA.play()}catch(e){if(my===APT){apStop();apMsg('تعذّر التشغيل.')}}};

/* play-all: OpenDua recitations in order; the three short surahs (no OpenDua file) come from the user's chosen reciter in the app */
const SRK={1:112,2:113,3:114};
function apAllBtn(on){const b=document.getElementById('apall');if(b)b.textContent=on?'■ إيقاف التشغيل':(b.dataset.lbl||'▶ تشغيل الكل بالتتابع')}
const apAllEnd=done=>{APQ=null;apStop();apAllBtn(false);document.querySelectorAll('.card.ad.apcur').forEach(e=>e.classList.remove('apcur'));if(done)apMsg('انتهى التشغيل.')};
window.apAll=async n=>{if(APQ){apAllEnd(false);return}
 apStop();const R=await recs();let r=curRec(R);if(!(can(r,112)&&can(r,113)&&can(r,114)))r=R.find(x=>x.n=='مشاري العفاسي'&&x.s=='مرتّل'&&x.r.startsWith('حفص'))||R[0];
 const q=[];ADK[n].i.forEach((e,k)=>{const m=apInfo(n,k,e.x);if(m)q.push({k,f:m[0]});else if((n==0||n==1)&&SRK[k]&&can(r,SRK[k]))q.push({k,s:SRK[k]})});
 if(!q.length)return;APQ={q,i:0,r,fail:0};apAllBtn(true);
 try{if('mediaSession' in navigator){navigator.mediaSession.metadata=new MediaMetadata({title:ADK[n].t});navigator.mediaSession.setActionHandler('pause',()=>apAllEnd(false));navigator.mediaSession.setActionHandler('stop',()=>apAllEnd(false))}}catch(e){}
 apStep()};
async function apStep(){const Q=APQ;if(!Q)return;if(Q.i>=Q.q.length){apAllEnd(true);if(Q.fail)apMsg('انتهى التشغيل. تعذّر تشغيل '+AR(Q.fail)+' من الملفات.');return}
 const it=Q.q[Q.i];apMsg('الذكر '+AR(Q.i+1)+' من '+AR(Q.q.length));
 document.querySelectorAll('.card.ad.apcur').forEach(e=>e.classList.remove('apcur'));const cards=document.querySelectorAll('.card.ad'),cd=cards[it.k];if(cd){cd.classList.add('apcur');try{cd.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}}
 let src;if(it.s)src=aurl(Q.r,it.s);else{const bl=await apBlob(it.f);if(APQ!==Q)return;if(!bl){Q.fail++;
   /* v56zAM: if nothing has played yet, one failure is enough to say so instead of walking the whole set */
   if(!Q.ok){apAllEnd(false);apMsg('تعذّر تشغيل الصوت. تحقّق من اتصالك بالإنترنت ثم أعد المحاولة.');return}
   Q.i++;return apStep()}
  if(APU)URL.revokeObjectURL(APU);APU=URL.createObjectURL(bl);src=APU}
 if(!APA)APA=new Audio();APA.preload='auto';APA.src=src;APA.onended=()=>{if(APQ===Q){Q.i++;apStep()}};APA.onerror=()=>{if(APQ===Q){Q.fail++;Q.i++;apStep()}};
 try{await APA.play();Q.ok=(Q.ok||0)+1}catch(e){if(APQ===Q){apAllEnd(false);apMsg('تعذّر التشغيل.')}}}
window.apDl=async n=>{const f=apFiles(n),b=document.getElementById('apd');if(!b||b.dataset.b)return;b.dataset.b=1;let ok=0;
 for(let i=0;i<f.length;i++){b.textContent='جارٍ التحميل '+AR(i+1)+' / '+AR(f.length);const r=await apBlob(f[i]);if(r)ok++;else break}
 b.dataset.b='';b.textContent=ok==f.length?'تم التحميل. يعمل الصوت دون إنترنت':'توقف التحميل. أعد المحاولة'};
{const _show=window.show;window.show=function(){apStop();return _show.apply(this,arguments)}}
window.adTap=el=>{let c=+el.dataset.c;if(c>1){c--;el.dataset.c=c;el.querySelector('.adn').textContent=AR(c)}else{el.querySelector('.adn').textContent='✓';el.style.opacity=.55}};
{const h=H0.slice(1).split('/');if(h[0]=='sec'&&h[1]=='adhkar')sec('adhkar',h[2])}

/* ---- Scholars' lessons (Ibn Baz official site; permission statement quoted on page) ---- */
const _sec3=window.sec;
window.sec=async function(id,n){
 if(id!='lessons')return _sec3(id,n);
 setHash('sec/lessons');const L=await (await fetch('scholars.json')).json();
 app.innerHTML=`<div class=card><h3>دروس العلماء</h3><p class=sub>دروس مختارة من الموقع الرسمي للشيخ ابن باز. تُبثّ من ملفات الموقع نفسه مع ذكر المصدر ولا نحمّلها ولا نعدّلها.</p></div>
 <div class=card><b>الشيخ عبد العزيز بن باز (رحمه الله)</b><div class=sub>المصدر: binbaz.org.sa (مؤسسة الشيخ عبد العزيز بن باز الخيرية). نص الإذن في الموقع: «جميع الحقوق محفوظة والنقل متاح لكل مسلم بشرط ذكر المصدر». هذا بيان من الموقع وليس ترخيصًا مفتوحًا.</div>${L.map(x=>`<div class=item style="display:block"><b dir=rtl>${String(x.t).replace(/^\d+\s*/,'').replace(/\(\s*/g,'«').replace(/\s*\)/g,'»')}</b><div class=sub>${x.se}</div><audio controls controlsList="nodownload" preload=none src="${x.u}"></audio><div class=sub style="font-size:12px">المصدر: <a style="color:var(--ac)" href="${x.s}" target="_blank" rel="noopener noreferrer">binbaz.org.sa</a></div></div>`).join('')}</div>
 <div class=card><b>الشيخ محمود المصري (أبو عمار)</b><p class=sub>لا نبثّ تسجيلاته داخل التطبيق لأننا لم نجد إذنًا واضحًا بالنقل أو التضمين. هذا رابط لقناة على يوتيوب بعنوان «القناة الرسمية للشيخ محمود المصري»؛ لم نتحقق من أنها قناته الرسمية فعلًا، ولا من شروطه في النشر.</p><a class=btn style="display:block;text-align:center" href="https://www.youtube.com/@Mahmoud.Masry123" target="_blank" rel="noopener noreferrer">افتح القناة على يوتيوب</a></div>
 <div class=card><b>علماء مصر وبقية علماء السعودية</b><p class=sub>قريبًا إن شاء الله. لم نضف مواد لعلماء آخرين لأننا لم نجد إذنًا واضحًا بالنقل أو التضمين لموادهم الصوتية.</p></div><button class=btn onclick="show('home')">العودة للرئيسية</button>`;window.scrollTo(0,0);
};
{const h=H0.slice(1).split('/');if(h[0]=='sec'&&h[1]=='lessons')sec('lessons')}
CR.push(['الأذكار والأدعية (١٣٣ باب)','ModatherAli/open-azkar على GitHub','CC0 1.0 (حسب مؤلف المجموعة)','unv','الترخيص CC0 معلن من صاحب المستودع (https://github.com/ModatherAli/open-azkar) ولم نتحقق منه بشكل مستقل. المحتوى مأخوذ من أذكار «حصن المسلم» للشيخ سعيد بن علي القحطاني والآيات والأحاديث، ولم نتحقق من حقوق هذا الأصل. نذكر المصدر احترامًا مع أن CC0 لا يشترطه.','https://github.com/ModatherAli/open-azkar'],['دروس الشيخ ابن باز','موقع binbaz.org.sa الرسمي (ملفات الصوت من files.zadapps.info الذي يستخدمه الموقع)','حقوق محفوظة، والنقل متاح لكل مسلم بشرط ذكر المصدر','unv','بيان إذن من الموقع وليس ترخيصًا مفتوحًا. تبعية مؤسسة ابن باز الخيرية تشترط إذنًا للنشر التجاري والتسويق (لا نفعله). نبثّ بالرابط ونذكر المصدر ولا نخزّن الملفات.','https://binbaz.org.sa']);

/* ---- New home: full-width bands, Quran then audio first; adhkar and prayer times at the bottom ---- */
const ICO={"mushaf": "<path d=\"M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13C17 4 14 4.500 12 6z\"/><path d=\"M12 6v13\"/>", "audio": "<path d=\"M4 15v-3a8 8 0 0116 0v3\"/><rect x=\"3\" y=\"14\" width=\"4\" height=\"6\" rx=\"1.500\"/><rect x=\"17\" y=\"14\" width=\"4\" height=\"6\" rx=\"1.500\"/>", "library": "<rect x=\"4\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/><rect x=\"10\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/><path d=\"M16 6l4 1-3.500 13-4-1z\"/>", "adhkar": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2\"/>", "fav": "<path d=\"M12 20s-8-5-8-10.500A4.500 4.500 0 0112 7a4.500 4.500 0 018 2.500C20 15 12 20 12 20z\"/>", "written": "<path d=\"M4 20V11a8 8 0 0116 0v9z\"/><path d=\"M12 3v3M9 20v-5a3 3 0 016 0v5\"/>", "hifz": "<rect x=\"9\" y=\"3\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5 11a7 7 0 0014 0M12 18v3M9 21h6\"/>", "trans": "<path d=\"M9.5 7c-2.2 0-3.8 1.6-3.8 3.7 0 2 1.5 3.4 3.4 3.4v3.4M18 7c-2.2 0-3.8 1.6-3.8 3.7 0 2 1.5 3.4 3.4 3.4v3.4\"/>", "dua": "<path d=\"M12 7c-2-1.5-5-2-8-1.5v12c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-12C17 5 14 5.5 12 7z\"/><path d=\"M12 7v12\"/><path d=\"M12 2.2l.7 1.5 1.5.7-1.5.7-.7 1.5-.7-1.5-1.5-.7 1.5-.7z\"/>", "khatma": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M7.500 12.500l3 3 6-6.500\"/>", "wird": "<rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"2\"/><path d=\"M4 10h16M8 3v4M16 3v4\"/>", "lessons": "<rect x=\"9\" y=\"3\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5 11a7 7 0 0014 0M12 18v3M9 21h6\"/>", "ramadan": "<path d=\"M20 14.500A8.500 8.500 0 019.500 4a8.500 8.500 0 1010.500 10.500z\"/><path d=\"M17 4l.8 1.700 1.700.8-1.700.8L17 9l-.8-1.700-1.700-.8 1.700-.8z\"/>", "live": "<circle cx=\"12\" cy=\"12\" r=\"2.500\"/><path d=\"M7.500 7.500a6 6 0 000 9M16.500 7.500a6 6 0 010 9M4.500 4.500a10 10 0 000 15M19.500 4.500a10 10 0 010 15\"/>", "tracker": "<path d=\"M6 21V8l6-5 6 5v13z\"/><path d=\"M10 21v-5a2 2 0 014 0v5\"/>", "know": "<path d=\"M12 3l2.600 5.400 5.900.8-4.300 4.100 1 5.800-5.200-2.800-5.200 2.800 1-5.800L3.500 9.200l5.900-.8z\"/>", "copy": "<rect x=\"9\" y=\"9\" width=\"11\" height=\"11\" rx=\"2\"/><path d=\"M5 15V6a2 2 0 012-2h9\"/>", "expand": "<path d=\"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5\"/>", "palette": "<path d=\"M12 21a9 9 0 110-18c4.500 0 7 2.500 7 5.500 0 2-1.500 3-3 3h-2a2 2 0 00-1 3.700c.500 1-.200 2.800-1 2.800z\"/><circle cx=\"8.500\" cy=\"9\" r=\"1\"/><circle cx=\"12\" cy=\"7\" r=\"1\"/>", "note": "<path d=\"M6 3h9l4 4v14H6z\"/><path d=\"M15 3v4h4M9 12h6M9 16h4\"/>", "bookmark": "<path d=\"M7 3h10v18l-5-4-5 4z\"/>", "prev": "<path d=\"M15 5l-7 7 7 7\"/>", "next": "<path d=\"M9 5l7 7-7 7\"/>", "play": "<path d=\"M8 5l11 7-11 7z\"/>", "stop": "<rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"2\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"6\"/><path d=\"M16 16l4 4\"/>", "home": "<path d=\"M4 11l8-7 8 7v9a1 1 0 01-1 1h-5v-6h-4v6H5a1 1 0 01-1-1z\"/>", "menu": "<path d=\"M5 7h14M5 12h14M5 17h14\"/>", "kids": "<path d=\"M12 8c-1.8-1.3-4.4-1.7-7-1.2v10.5c2.6-.5 5.2-.1 7 1.2 1.8-1.3 4.4-1.7 7-1.2V6.8c-2.6-.5-5.2-.1-7 1.2z\"/><path d=\"M12 8v10.5\"/><path d=\"M17.5 3l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z\"/>"};const svgi=k=>`<svg viewBox='0 0 24 24' width=38 height=38 fill=none stroke='#e4b84d' stroke-width=1.600 stroke-linecap=round stroke-linejoin=round>${ICO[k]||ICO.know}</svg>`;
const svgs=(k,sz)=>`<svg viewBox='0 0 24 24' width=${sz||18} height=${sz||18} fill=none stroke='currentColor' stroke-width=1.7 stroke-linecap=round stroke-linejoin=round aria-hidden=true>${ICO[k]||ICO.know}</svg>`;window.svgs=svgs;
home=function(){
 const band=(s,cls)=>s[4]=='soon'?`<div class="band dis ${cls||''}" aria-disabled=true><div class=bic>${svgi(s[0])}</div><div class=btx><b>${s[1]} <span class=badge>قريبًا</span></b><small>${s[2]}</small></div></div>`:`<div class="band ${cls||''}" onclick="${act(s[4])}"><div class=bic>${svgi(s[0])}</div><div class=btx><b>${s[1]}${s[4]=='soon'?' <span class=badge>قريبًا</span>':''}</b><small>${s[2]}</small></div><span class=ch>◀</span></div>`;
 const by=Object.fromEntries(SEC.map(s=>[s[0],s]));
 const order=['mushaf','audio','library','fav','written','lessons','ramadan'];
 app.innerHTML=`<div class=hero>بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>
 <input id=gs placeholder="ابحث عن سورة" onfocus="__gsf=1;show('surahs')">
 ${(last||localStorage.getItem('lastp'))?`<div class="card item" onclick="openReader()"><span>تابع القراءة من الصفحة ${AR(+(localStorage.getItem('lastp')||1))}</span><span>◀</span></div>`:''}
 ${band(by.mushaf,'b1')}${band(by.adhkar)}${band(by.audio,'b2')}
 ${order.slice(2).map(k=>by[k]?band(by[k]):'').join('')}
 <div class=sech>مواقيت الصلاة</div>
 <div class=card id=pt></div>
 <div class="card soonnote"><b>قريبًا إن شاء الله</b><div class=sub>حفظ وتدبر القرآن · الترجمة والسيرة · ختمة قراءة واستماع · الورد اليومي · صلاتي وصيامي · المعرفة والوسائل</div></div>
 <div class="card item" onclick="credits()"><span>المصادر والتراخيص</span><span>◀</span></div>`;
 loadPrayer();
};
{const h=H0.slice(1).split('/');if(!h[0]||h[0]=='home')home()}

/* ===== adhan + qibla ===== */
const ADF={classic:'adhan/classic.mp3',makkah:'adhan/makkah.mp3',madinah:'adhan/madinah.mp3'};
const ADH=[['classic','أذان كلاسيكي','Adam-synagda','CC0 1.0 (تنازل عن الحقوق)','https://commons.wikimedia.org/wiki/File:Beautiful_adhan.ogg'],['makkah','أذان المسجد الحرام (تسجيل 2013)','Seyfula Islam','CC BY 3.0','https://commons.wikimedia.org/wiki/File:Adhan,_Great_Mosque_of_Mecca_-_Jan_21,_2013.webm'],['madinah','أذان المسجد النبوي','ejaz215 (Freesound)','CC BY 3.0','https://commons.wikimedia.org/wiki/File:33937_ejaz215_call-to-prayer-from-the-prophet-s-mo.ogg']];
CR.push(['أصوات الأذان (٣ تسجيلات)','ويكيميديا كومنز: '+ADH.map(a=>a[2]+' — '+a[1]).join('؛ '),'CC0 1.0 للأول، وCC BY 3.0 للآخرَين (الترخيص كما يعلنه رافع الملف على كومنز)','attr','الملفات الثلاثة تُخدَّم من التطبيق نفسه بعد إعادة ترميزها إلى MP3 أحادي القناة. أُجري تعديل على تسجيل المسجد الحرام: حُذفت أول ٧٫٨ ثانية (ضجيج الميكروفون قبل بدء الأذان) وأُضيف تلاشٍ قصير في البداية. هذا التعديل مذكور هنا التزامًا بشرط الترخيص CC BY 3.0، ولا يُنسب إلى رافع الملف. الترخيص معلن من الرافعين على كومنز ولم نتحقق من حقوقهم الأصلية بشكل مستقل، ولم يستمع إليها أحد من أهل العلم بعد، فيُراجع الأذان قبل الاعتماد عليه. التسجيلان الثاني والثالث يلزم ذكر المصدر (ظاهر أعلاه).','https://commons.wikimedia.org/wiki/Category:Adhan']);
CR.push(['خط واجهة التطبيق: القاهرة (Cairo)','Cairo Project Authors، عبر حزمة @fontsource/cairo على npm (https://github.com/Gue3bara/Cairo)','SIL Open Font License 1.1','attr','قرأنا الترخيص من ملف LICENSE في الحزمة نفسها: حقوق Cairo Project Authors 2009 والترخيص OFL 1.1 الذي يسمح بالاستخدام والتوزيع مع بقاء الخط تحت الترخيص نفسه. استخدمنا الوزنين المتوسط والعريض للأزرار والقوائم.','https://github.com/Gue3bara/Cairo']);
CR.push(['حساب اتجاه القبلة','حساب رياضي مباشر (دائرة عظمى) إلى إحداثيات الكعبة 21.4225، 39.8262','لا ينطبق (معادلة)','unv','الإحداثيات تقريبية وبوصلة الهاتف تتأثر بالمعادن والمغناطيس، فتُعاير ويُتحقق بوسيلة أخرى.','']);
const AD=new Audio();AD.preload='none';let adNow=null,adTok=0,adLoad=null,adObj=null;
const adSel=()=>localStorage.getItem('advoice')||'classic';
async function adBlob(k){const u=ADF[k];let c=null;try{c=await caches.open('mq-audio@'+new URL('./',location.href).pathname)}catch(e){}
 if(c){const r=await c.match(u);if(r)return URL.createObjectURL(await r.blob())}
 const f=await fetch(u);if(!f.ok)throw 0;if(c)try{await c.put(u,f.clone())}catch(e){}
 return URL.createObjectURL(await f.blob())}
function adStop(){adTok++;adLoad=null;try{AD.pause()}catch(e){}adNow=null;adUI()}
async function adStart(tag){const k=adSel(),t=++adTok;adNow=tag;adLoad=tag;adUI();
 try{const u=await adBlob(k);if(t!=adTok){URL.revokeObjectURL(u);return}
  if(adObj)URL.revokeObjectURL(adObj);adObj=u;AD.src=u;await AD.play();if(t!=adTok)return;adLoad=null;adUI()}
 catch(e){if(t!=adTok)return;adLoad=null;adNow=null;adUI();const bx=document.querySelector('#adbn');if(bx)bx.innerHTML='<div class=sub style="color:#ff8a8a">تعذّر تشغيل الأذان. تحقق من الاتصال ثم أعد المحاولة.</div>'}}
function adPlay(){adStart('x')}
AD.onended=()=>{adNow=null;adLoad=null;adUI()};
function adUI(){document.querySelectorAll('.adb').forEach(b=>{const on=b.dataset.k==adNow;b.textContent=on?(adLoad?'…':'■'):'▶'})}
function adPre(){if(localStorage.getItem('adauto')=='1'){const k=adSel();adBlob(k).then(u=>URL.revokeObjectURL(u)).catch(()=>{})}}
const _lp=loadPrayer;
loadPrayer=async function(){
 document.querySelectorAll('#pt').forEach((e,i)=>{if(i)e.remove()});
 await _lp();
 const pb=document.querySelector('#pb');if(!pb)return;
 pb.querySelectorAll('.adb,.adsp,.adcard').forEach(x=>x.remove());const _oc=document.getElementById('adv');if(_oc){const cd=_oc.closest('.card');if(cd)cd.remove()}const _on=document.getElementById('adbn');if(_on)_on.remove();
 const rows=[...pb.querySelectorAll('.pr')];
 const names=['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'];
 rows.forEach((r,i)=>{if(i==1){if(!r.querySelector('.adsp')){const sp=document.createElement('span');sp.className='adsp';sp.setAttribute('aria-hidden','true');sp.style.cssText='display:inline-block;flex:none;width:44px;height:44px;margin-inline-start:10px;visibility:hidden';r.insertBefore(sp,r.firstChild)}return}const b=document.createElement('button');b.className='adb';b.dataset.k='row'+i;b.setAttribute('aria-label','تشغيل الأذان');b.textContent='▶';b.style.cssText='border:1.5px solid var(--ac);background:#0004;color:var(--ac);border-radius:50%;width:44px;height:44px;font-size:16px;margin-inline-start:10px;cursor:pointer';b.onclick=e=>{e.stopPropagation();const k='row'+i;if(adNow==k){adStop();return}adStart(k)};r.insertBefore(b,r.firstChild)});
 const auto=localStorage.getItem('adauto')=='1';
 /* v59 A2: the closed select truncated "أذان المسجد الحرام (تسجيل ٢٠١٣)" to "(تسجيل ٢٠…". The option now
   carries the name alone and the full label, year included, sits whole on the line under it. */
 const aShort=a=>a[1].replace(/\s*\([^)]*\)\s*$/,'');
 pb.insertAdjacentHTML('beforeend',`<div class=card style="margin:10px 0 0;padding:12px"><b>الأذان</b><select id=adv>${ADH.map(a=>`<option value=${a[0]} ${a[0]==adSel()?'selected':''}>${aShort(a)}</option>`).join('')}</select><div class=sub id=advfull style="margin:4px 2px 8px"></div><label style="display:flex;gap:10px;align-items:center;margin:6px 0"><input type=checkbox id=ada style="width:24px;height:24px;margin:0" ${auto?'checked':''}> تنبيه وتشغيل الأذان عند دخول الوقت</label><div class=sub style="line-height:1.9">يعمل ما دام التطبيق مفتوحًا والشاشة تعمل. لا يمكن لتطبيق الويب تشغيل الأذان تلقائيًا وهو مغلق.</div></div><div id=adbn></div>`);
 /* v59 P2: the line under the select is the recording note alone, without its brackets, so it cannot
    break its own parenthetical across two lines: "تسجيل ٢٠١٣" on one line, or nothing at all. */
 const advFull=()=>{const s2=document.querySelector('#adv'),f=document.querySelector('#advfull');if(!s2||!f)return;
  const a=ADH.find(x=>x[0]==s2.value);
  const m=a?/\(([^)]*)\)/.exec(a[1]):null;
  f.textContent=m?m[1].trim():'';
  f.style.whiteSpace='nowrap';f.hidden=!f.textContent;};advFull();
 document.querySelector('#adv').onchange=e=>{localStorage.setItem('advoice',e.target.value);advFull();adPre()};
 document.querySelector('#ada').onchange=e=>{localStorage.setItem('adauto',e.target.checked?'1':'0');adPre()};adPre();
 const T=rows.filter((r,i)=>i!=1&&!r.classList.contains('pr2')).map(r=>r.querySelector('b').textContent);
 window._adT=[['الفجر',T[0]],['الظهر',T[1]],['العصر',T[2]],['المغرب',T[3]],['العشاء',T[4]]];
};
setInterval(()=>{if(!window._adT)return;const n=new Date(),hm=String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0'),day=n.toDateString();
 for(const [nm,t] of window._adT){if(t==hm&&localStorage.getItem('adfired')!=day+nm){localStorage.setItem('adfired',day+nm);const bx=document.querySelector('#adbn');const msg=`<div class=card style="border:2px solid var(--ac)"><b>حان الآن وقت صلاة ${nm}</b> <button class=btn style="margin-top:8px" onclick="adPlay()">▶ تشغيل الأذان</button></div>`;if(bx)bx.innerHTML=msg;if(localStorage.getItem('adauto')=='1'){adStart('x');if(navigator.vibrate)navigator.vibrate([300,150,300])}}}},15000);
/* qibla */
const KA=[21.4225,39.8262],CC=[[31.2,29.92],[30.04,31.24],[33.51,36.29],[36.2,37.16],[31.95,35.93],[21.42,39.83],[24.47,39.61],[24.71,46.68],[41.01,28.98],[33.89,35.5]];
const rad=x=>x*Math.PI/180,deg=x=>x*180/Math.PI;
function qb(la,lo){const p1=rad(la),p2=rad(KA[0]),dl=rad(KA[1]-lo);return (deg(Math.atan2(Math.sin(dl)*Math.cos(p2),Math.cos(p1)*Math.sin(p2)-Math.sin(p1)*Math.cos(p2)*Math.cos(dl)))+360)%360}
const DIRN=a=>['شمال','شمال شرق','شرق','جنوب شرق','جنوب','جنوب غرب','غرب','شمال غرب'][Math.round(a/45)%8];
let qHead=null,qBear=null,qOn=false;
function qDraw(){const d=document.querySelector('#qd');if(!d)return;const h=qHead==null?0:qHead;
 d.style.transform=`rotate(${-h}deg)`;
 const df=qHead==null||qBear==null?null:((qBear-qHead+540)%360-180);
 const st=document.querySelector('#qs');if(st)st.innerHTML=df==null?'البوصلة غير مفعّلة. اتجاه القبلة بالدرجات أدناه، وَجّه الجهاز نحو الجهة التي تقع على هذه الزاوية من الشمال.':(Math.abs(df)<6?'<b style="color:#69db7c">أنت تواجه القبلة</b>':`أدر الهاتف ${df>0?'نحو اليمين':'نحو اليسار'} حوالي ${Math.abs(Math.round(df))}°`)}
function qOri(e){let h=null;if(e.webkitCompassHeading!=null)h=e.webkitCompassHeading;else if(e.absolute&&e.alpha!=null)h=(360-e.alpha)%360;else if(e.alpha!=null&&e.type=='deviceorientationabsolute')h=(360-e.alpha)%360;if(h!=null){qHead=h;qDraw()}}
window.qibla=function(){
 setHash('qibla');
 const city=localStorage.getItem('city')||'0';
 const opts=CITIES.map((c,i)=>`<option value=${i}>${c[2]}</option>`).join('');
 app.innerHTML=`<div class=card><h2>اتجاه القبلة</h2><select id=qc>${opts}<option value=gps>موقعي الحالي</option></select>
 <div style="position:relative;width:min(264px,78%);aspect-ratio:1;margin:10px auto 6px"><div id=qd style="position:absolute;inset:0;transition:transform .15s linear"><svg viewBox="-100 -100 200 200" width="100%" height="100%"><circle r=96 fill="var(--qb-disc,#0e4a34)" stroke="#d9b45a" stroke-width=3 /><circle r=84 fill=none stroke="#d9b45a66" stroke-width=1 />${[...Array(36)].map((_,i)=>`<line x1=0 y1=-84 x2=0 y2=${i%9==0?-72:-78} stroke="#d9b45a" stroke-width=${i%9==0?2.5:1} transform="rotate(${i*10})"/>`).join('')}<text y=-58 text-anchor=middle fill="#f4ead0" font-size=18 font-family=Cairo>ش</text><text y=70 text-anchor=middle fill="#f4ead0" font-size=18 font-family=Cairo>ج</text><text x=62 y=6 text-anchor=middle fill="#f4ead0" font-size=18 font-family=Cairo>ق</text><text x=-62 y=6 text-anchor=middle fill="#f4ead0" font-size=18 font-family=Cairo>غ</text><g id=qk><path d="M0 -76 L9 -48 L0 -54 L-9 -48 Z" fill="#f3d27a" stroke="#7a5614"/><rect x=-7 y=-92 width=14 height=14 rx=2 fill="var(--card,#0d6f3c)" stroke="#d9b45a" stroke-width=2 /></g></svg></div><div style="position:absolute;left:50%;top:-6px;transform:translateX(-50%);width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-top:14px solid #fff"></div></div>
 <div style="text-align:center;font-size:22px;color:var(--ac)" id=qdeg></div><div id=qs class=sub style="text-align:center"></div>
 <button class=btn id=qbtn style="margin-top:10px">تفعيل البوصلة</button>
 <div class=sub style="line-height:1.9;margin-top:10px">بوصلة الهاتف تقريبية وتتأثر بالمعادن والمغناطيس، فاحرص على إبقاء الهاتف مسطحًا بعيدًا عن المعادن وحرّكه على شكل ٨ لمعايرته. في iPhone يطلب النظام إذنًا عند الضغط على الزر. إن لم تعمل الحساسات فاعتمد الزاوية المكتوبة أعلاه. تُحسب من موقعك إلى الكعبة (21.4225، 39.8262). تحقق باتجاه محراب مسجد قريب عند الإمكان.</div></div>`;
 const sel=document.querySelector('#qc');sel.value=city;
 const set=(la,lo)=>{qBear=qb(la,lo);const k=document.querySelector('#qk');k.setAttribute('transform',`rotate(${qBear})`);document.querySelector('#qdeg').innerHTML=`${Math.round(qBear)}° ${DIRN(qBear)}`;qDraw()};
 const pick=async v=>{if(v=='gps'){try{const p=await new Promise((ok,no)=>navigator.geolocation.getCurrentPosition(ok,no,{timeout:10000}));set(p.coords.latitude,p.coords.longitude)}catch(e){document.querySelector('#qs').textContent='تعذّر تحديد الموقع، اختر مدينة.'}}else{const c=CITIES[+v];set(c[4],c[5])}};
 sel.onchange=e=>pick(e.target.value);pick(city);
 document.querySelector('#qbtn').onclick=async()=>{try{if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission=='function'){const r=await DeviceOrientationEvent.requestPermission();if(r!='granted'){document.querySelector('#qs').textContent='لم يُمنح إذن البوصلة. اعتمد الزاوية المكتوبة.';return}}
  if(!qOn){window.addEventListener('deviceorientationabsolute',qOri,true);window.addEventListener('deviceorientation',qOri,true);qOn=true}
  document.querySelector('#qbtn').textContent='البوصلة تعمل';setTimeout(()=>{if(qHead==null)document.querySelector('#qs').textContent='لم تصل قراءات من حساسات الجهاز. اعتمد الزاوية المكتوبة.'},2500)}catch(e){document.querySelector('#qs').textContent='الحساسات غير متاحة في هذا المتصفح. اعتمد الزاوية المكتوبة.'}};
};
{const _h2=home;home=function(){_h2();const b=document.createElement('div');b.className='band';b.onclick=()=>qibla();b.innerHTML=`<div class=bic>${svgi('qibla')}</div><div class=btx><b>اتجاه القبلة</b><small>بوصلة القبلة من موقعك</small></div><span class=ch>◀</span>`;const t=[...document.querySelectorAll('.band')].find(x=>x.textContent.includes('الأذكار والمواقيت'));if(t)t.after(b);else app.appendChild(b)}}
ICO.qibla='<circle cx="12" cy="12" r="9"/><path d="M12 5l2.500 7h-5z"/><path d="M12 19v-3"/><rect x="10" y="3" width="4" height="3" rx=".5"/>';
if(H0=='#qibla')qibla();
{const h=H0.slice(1).split('/');if(!h[0]||h[0]=='home')home()}

/* back button: inner pages return to home, back from home exits */
{let skip=false,t=null;const isHome=()=>!!document.querySelector('#app .hero');
 try{history.replaceState({r:0},'')}catch(e){}
 const chk=()=>{const r=history.state&&history.state.r;if(!app.children.length)return;if(isHome()&&location.hash)try{history.replaceState(history.state,'','./')}catch(e){}
  if(!isHome()&&r!==1){history.pushState({r:1},'')}
  else if(isHome()&&r===1){skip=true;history.back()}};
 new MutationObserver(()=>{clearTimeout(t);t=setTimeout(chk,250)}).observe(app,{childList:true});
 /* push the history entry at the moment of the tap (while the user gesture is fresh); Chrome skips entries pushed later */
 const early=e=>{try{if(!isHome()||(history.state&&history.state.r===1))return;const el=e.target.closest&&e.target.closest('#app [onclick],#app input,nav button,#app .band,#app .item');if(!el)return;history.pushState({r:1},'');clearTimeout(window.__bt);window.__bt=setTimeout(()=>{if(isHome()&&history.state&&history.state.r===1){skip=true;history.back()}},9000)}catch(x){}};
 document.addEventListener('click',early,true);document.addEventListener('focusin',e=>{if(e.target.id=='gs')early(e)},true);
 addEventListener('popstate',e=>{if(document.getElementById('bmsheet')&&!skip){try{window.bmClose()}catch(x){}try{history.pushState({r:1},'')}catch(x){}return}if(skip){skip=false;if(location.hash)try{history.replaceState({r:0},'','./')}catch(x){}return}
  const r=e.state&&e.state.r;if(r===1)return;
  try{history.replaceState({r:0},'','./')}catch(x){}
  show('home')})}

window.ornDraw=function(){const fr=document.querySelector('.mframe.orn');window.ornFitName();return;if(!fr||fr.querySelector('.ornwrap'))return;const d=document.createElement('div');d.className='ornwrap';d.setAttribute('aria-hidden','true');d.innerHTML='<i class=t></i><i class=b></i><i class=l></i><i class=r></i><i class="cor c1"></i><i class="cor c2"></i><i class="cor c3"></i><i class="cor c4"></i><i class=crown></i><i class=pend></i><i class=ir></i>';fr.appendChild(d);
 window.ornFitName()};
window.fbFit=function(){document.querySelectorAll('.opname b,.tabR b,.tabL b').forEach(b=>{const c=b.parentNode;b.style.fontSize='';let f=parseFloat(getComputedStyle(b).fontSize)||12,n=0;while(b.scrollWidth>c.clientWidth-6&&f>8&&n++<40){f-=.5;b.style.fontSize=f+'px'}})};
/* the surah name must sit fully inside the cartouche: shrink, then drop the type label, never ellipsis */
window.ornFitName=function(){try{window.fbFit&&window.fbFit();const fr=document.querySelector('.mframe.fz');if(!fr)return;/* v56zM: the arch frame's name is placed and fitted inside the measured cartouche by frFit, which
   also clips it to the plaque; a second, independent shrink here is what let the two disagree. */
 window.frFit&&window.frFit();}catch(e){}};
window.addEventListener('resize',()=>{try{window.ornFitName()}catch(e){}});
window.addEventListener('orientationchange',()=>{setTimeout(()=>{try{window.ornFitName()}catch(e){}},260)});
{const _mp=window.mpage;window.mpage=async function(p,sn){if(!RD.classList.contains('rd')){RD.classList.add('rd');localStorage.setItem('rdon','1');try{rdSetK()}catch(e){}}try{return await _mp(p,sn)}catch(e){app.innerHTML='<div class=card style="text-align:center"><p>تعذّر تحميل الصفحة. تحقّق من الاتصال بالإنترنت.</p><button class=btn onclick="mpage('+(+p||1)+')">إعادة المحاولة</button> <button class=btn onclick="show(\'home\')">الرئيسية</button></div>'}}}

/* resilience: time out slow API calls and fall back to the bundled surah list */
{const _f=window.fetch.bind(window);window.fetch=function(u,o){const url=String(u&&u.url||u);if(/api\.quran\.com|api\.alquran\.cloud|jsdelivr\.net|aladhan\.com/.test(url)&&!(o&&o.signal)){const c=new AbortController();const t=setTimeout(()=>c.abort(),15000);return _f(u,Object.assign({},o,{signal:c.signal})).finally(()=>clearTimeout(t))}return _f(u,o)}}
getSurahs=async function(){if(surahs)return surahs;try{const b=await (await fetch('surahs.json')).json();if(b&&b.length==114){surahs=b;return surahs}}catch(e){}try{const r=await fetch(API+'/surah');surahs=(await r.json()).data;if(!surahs||!surahs.length)throw 0}catch(e){surahs=await (await fetch('surahs.json')).json()}return surahs};

/* v26: diagnostics + self-heal for installed app */

/* fit home-card labels: a single word never breaks; it shrinks until it fits. Only multi-word labels wrap, between words. */
{let tm=0,obs=null;const fit=()=>{if(obs)obs.disconnect();
 document.querySelectorAll('.band .btx').forEach(t=>{const b=t.querySelector('b');if(!b)return;b.style.removeProperty('font-size');const w=t.clientWidth;if(!w)return;
  const words=b.textContent.trim().split(/\s+/);const sp=document.createElement('span');sp.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;left:0;top:0';b.appendChild(sp);
  let fs=parseFloat(getComputedStyle(b).fontSize);const mx=()=>{let m=0;for(const x of words){sp.textContent=x;m=Math.max(m,sp.offsetWidth)}return m};
  let n=0;while(fs>13&&mx()>w&&n++<40){fs-=1;b.style.setProperty('font-size',fs+'px','important')}
  b.removeChild(sp)});
 {const A=document.getElementById('app');if(obs&&A)obs.observe(A,{childList:true,subtree:true})}};
 const q=()=>{clearTimeout(tm);tm=setTimeout(fit,40)};
 obs=new MutationObserver(q);const go=()=>{if(window.app||document.getElementById('app')){obs.observe(document.getElementById('app'),{childList:true,subtree:true})}q()};
 if(document.readyState!='loading')go();else document.addEventListener('DOMContentLoaded',go);
 window.addEventListener('resize',q);document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#szc'))setTimeout(fit,60)},true);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(q)}

/* v56y: viewport self-healing. Frame size comes from measured px (--vw/--vh), refreshed on every resize,
   rotation, fullscreen change, visualViewport change and shortly after (Android Chrome can keep a stale layout after rotating). */
(()=>{const R=document.documentElement;let t;const sv=()=>{const w=R.clientWidth||innerWidth||0;if(!w)return;const h=(window.visualViewport&&visualViewport.height)?Math.round(visualViewport.height):innerHeight;R.style.setProperty('--vw',w+'px');R.style.setProperty('--vh',h+'px');R.classList.toggle('lsc',w>h);const dk=matchMedia('(hover:hover) and (pointer:fine)').matches;const PW=(window.__tfpw)?window.__tfpw(w):0;const FIT=dk||PW>0;R.classList.toggle('tfp',PW>0);R.style.setProperty('--tpw',PW+'px');{/* v56zo: panel and page sit together. The page hugs the panel with a 12px gap and the pair is centred in the window. */
  const gap=12,fe=document.querySelector('.mframe.q'),FW=fe?Math.round(fe.getBoundingClientRect().width):0;
  if(PW&&FW&&w>PW+FW+gap){const free=w-(PW+gap+FW),l0=Math.max(0,Math.round(free/2)),right=(window.__tfside&&window.__tfside()=='r');
   R.style.setProperty('--tpLeft',(right?(w-l0-PW):l0)+'px');
   R.style.setProperty('--pcx',(right?(w-l0-PW-gap-FW/2):(l0+PW+gap+FW/2))+'px')}
  else{R.style.setProperty('--tpLeft','0px');R.style.setProperty('--pcx',PW?((window.__tfside&&window.__tfside()=='r'?(w-PW)/2:PW+(w-PW)/2)+'px'):'50%')}}const RH=(FIT&&R.classList.contains('rd')&&R.classList.contains('rdb'))?(parseFloat(R.style.getPropertyValue('--rdh'))||0):0;R.style.setProperty('--pcy',FIT?(RH+(h-RH)/2)+'px':'50%');R.style.setProperty('--sc',FIT?String(Math.min((w-PW-8)/560,(h-12-RH)/903)*(+localStorage.getItem('rdz')||1)):'1');window.__sc=dk?1:0};window.__sv=sv;
const burst=()=>{sv();clearTimeout(t);t=setTimeout(()=>{sv();window.onresize&&window.onresize()},250);setTimeout(()=>{sv();window.onresize&&window.onresize()},900)};
sv();['resize','orientationchange','fullscreenchange','pageshow'].forEach(e=>addEventListener(e,burst));
try{screen.orientation.addEventListener('change',burst)}catch(e){}
if(window.visualViewport)visualViewport.addEventListener('resize',sv)})();
/* v56zC: frame self-heal. If the page ever lands off-screen - a stale cached style, a zero-width measurement while the phone was still laying out, an Android quirk - recentre it instead of staying cut off. */
{const R2=document.documentElement;let ft=0;
 const fguard=()=>{const fr=document.querySelector('.mframe.q');if(!fr)return;const w=R2.clientWidth||innerWidth||0;if(!w)return;if(window.__tfpw&&window.__tfpw(w))return;if(fr.classList.contains('dragging'))return;
  const b=fr.getBoundingClientRect();if(b.width<1)return;if(b.left>=-1&&b.right<=w+1)return;
  R2.style.setProperty('--pcx','50%');const c=getComputedStyle(fr);if(c.transform=='none')fr.style.setProperty('transform','translateX(-50%)','important');
  setTimeout(()=>{const d=fr.getBoundingClientRect();if(d.left<-1||d.right>w+1){fr.style.setProperty('left','50%','important');fr.style.setProperty('transform','translateX(-50%)','important')}},70)};
 window.__fguard=fguard;
 const fgo=()=>{clearTimeout(ft);ft=setTimeout(fguard,120)};
 ['load','pageshow','resize','orientationchange','fullscreenchange','visibilitychange'].forEach(e=>addEventListener(e,()=>{setTimeout(fguard,60);setTimeout(fguard,700)}));
 try{new MutationObserver(fgo).observe(R2,{childList:true,subtree:true})}catch(e){}
 document.addEventListener('click',()=>{setTimeout(fguard,120);setTimeout(fguard,450)},true);
 if(window.visualViewport)visualViewport.addEventListener('resize',fgo);
}
window.APPV=(function(){try{var src=(document.currentScript&&document.currentScript.src)||'';var m=/[?&]v=([^&]+)/.exec(src);return m?m[1]:'dev'}catch(e){return 'dev'}})();
/* B1: a returning visitor must land on the new build. Ask the browser to check for a new service
   worker on every load, and reload once when the new one takes control. Without this an unchanged
   worker keeps serving the old index.html and app.js and the new scripts are never requested. */
try{if(navigator.serviceWorker){
  window.__hadCtrl=!!navigator.serviceWorker.controller;
  var _swu=function(){try{navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(function(r){if(r&&r.update)return r.update()}).catch(function(){})}catch(e){}};
  if(document.readyState==='complete')setTimeout(_swu,300); else window.addEventListener('load',function(){setTimeout(_swu,300)});
  setTimeout(_swu,4000);
}}catch(e){}


/* v56zC: after a new service worker takes control, reload once so the phone never keeps showing the previous build. Guarded so it cannot loop. */
{try{if(navigator.serviceWorker&&navigator.serviceWorker.addEventListener)navigator.serviceWorker.addEventListener('controllerchange',()=>{try{const k='swr_'+window.APPV;if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,'1');
 /* v56zX: never reload a page that has already painted. The reload was there to pick up the service
    worker on a first visit, and it threw away a finished page and drew it again from the top - which
    is the unframed frame and the second justify step he saw. */
 /* v62v: the old guard skipped the reload as soon as anything had painted, so a phone that already had a
    build kept the previous CSS on the first load after a publish. A first-ever install still does not
    reload (there is nothing stale to replace); an update over an existing controller repaints once. */
 if(!window.__hadCtrl)return;
 setTimeout(()=>{try{location.reload()}catch(e){}},150)}catch(e){}})}catch(e){}}
window.resetApp=async function(){const SC=new URL('./',location.href).pathname;try{const r=await navigator.serviceWorker.getRegistrations();await Promise.all(r.filter(x=>new URL(x.scope).pathname===SC).map(x=>x.unregister()))}catch(e){}try{const k=await caches.keys();await Promise.all(k.filter(x=>x.indexOf('mq@'+SC+'@')===0||x==='mq-audio@'+SC||(SC==='/quran-app/'&&/^mq-(v\d|audio$)/.test(x))).map(x=>caches.delete(x)))}catch(e){}try{sessionStorage.clear()}catch(e){}location.replace('./index.html?r='+Date.now())};
{const errbar=m=>{if(document.getElementById('errbar')||!document.body)return;const d=document.createElement('div');d.id='errbar';d.style.cssText='position:fixed;left:8px;right:8px;bottom:70px;z-index:99999;background:#3b0d0d;color:#fff;border:1px solid #e6c25a;border-radius:12px;padding:10px;font-size:13px;line-height:1.6;direction:rtl';d.innerHTML='<div>حدث خطأ في التطبيق ('+window.APPV+'): <span dir=ltr style="opacity:.8">'+String(m).replace(/[<>&]/g,'').slice(0,110)+'</span></div><button class=btn style="margin-top:6px" onclick="resetApp()">إعادة ضبط التطبيق</button> <button class=btn style="margin-top:6px" onclick="this.parentNode.remove()">إغلاق</button>';document.body.appendChild(d)};
 addEventListener('error',e=>{if(/Cannot (read|set) properties of (null|undefined)/.test(e.message||''))return;errbar(e.message||'error')});addEventListener('unhandledrejection',e=>{const m=String(e.reason&&e.reason.message||e.reason||'');if(!/abort|Failed to fetch|NetworkError|Load failed|Cannot (read|set) properties of (null|undefined)/i.test(m))errbar(m)})}
{const _h=home;home=function(){_h.apply(this,arguments);
 const mk=function(){const h=document.getElementById('h57')||document.getElementById('app');if(!h||h.querySelector('.verline'))return;
  const f=document.createElement('div');f.className='sub verline';f.style.cssText='text-align:center;margin:14px 0 90px';f.innerHTML='الإصدار <span class=ltr dir=ltr>'+window.APPV+'</span> · <a href="#" onclick="resetApp();return false" style="color:inherit;text-decoration:underline">إعادة ضبط التطبيق</a>';h.appendChild(f)};
 mk();setTimeout(mk,400);setTimeout(mk,1600)}}


/* v27: reader controls (modes, bookmark, tafsir on selected ayah) */
{
const BMK='bmk_old';
const bmGet=()=>{try{return JSON.parse(localStorage.getItem(BMK))||[]}catch(e){return[]}};
const bmSet=a=>localStorage.setItem(BMK,JSON.stringify(a.slice(0,30)));window.bmGet=bmGet;window.bmSet=bmSet;
const curP=()=>+window.__rp||+localStorage.getItem('lastp')||1;
const selK=()=>{const e=document.querySelector('.w.sel');return e?e.dataset.k:null};
const bmKey=()=>curP();
const bmStar=()=>{const b=document.getElementById('rdbm');if(!b)return;const on=bmGet().some(x=>x.p==curP());b.innerHTML=svgs('bookmark',16)+'<span>علاماتي</span>'};
const nameOf=p=>{const n=document.querySelector('.mhead span');return n?n.textContent:''};
window.bmToggle=async()=>{const L=bmGet(),p=curP(),i=L.findIndex(x=>x.p==p);
 if(i>=0){L.splice(i,1);bmSet(L);bmStar();window.bmMark&&bmMark();toast('أُزيلت العلامة من هذه الصفحة');return}
 let k=selK(),own=true;if(!k){const w=document.querySelector('.mframe .w[data-k]');k=w?w.dataset.k:null;own=false}
 let t=nameOf(p);try{if(k){const N=await getSurahs();const n=N.find(x=>x.number==+k.split(':')[0]);if(n)t=n.name.replace('سُورَةُ','سورة')}}catch(e){}
 L.unshift({p,t,a:k,d:Date.now()});bmSet(L);bmStar();window.bmMark&&bmMark();
 const ay=k?' · آية '+AR(k.split(':')[1]):'';
 toast('★ تم حفظ العلامة: '+t+ay+' · صفحة '+AR(p)+(own?'':'. لتحديد آية بعينها اضغط عليها ثم «حفظ علامة».'))};
const setMode=m=>{localStorage.setItem('pal',m);window.__ap();const b=document.getElementById('pal');if(b)b.innerHTML='<span class=plw>الألوان</span><small>'+window.PALN[m]+'</small>';markModes()};
const markModes=()=>{const c=localStorage.getItem('pal')||'g';document.querySelectorAll('#rdb2 .md').forEach(x=>x.style.background=x.dataset.m==c?'rgba(230,194,90,.35)':'transparent')};
const _rw=rdWire;
rdWire=function(p,fs,sname){_rw(p,fs,sname);const b=document.getElementById('rdbar');if(!b)return;
 const _tbk=()=>{try{document.documentElement.classList.toggle('tfb',!(window.__desk&&window.__desk()))}catch(e){}};_tbk();if(!window.__tbkR){window.__tbkR=1;addEventListener('resize',_tbk)}
 if(!b.querySelector('#rdb2')){const r=document.createElement('div');r.id='rdb2';
  r.innerHTML='<button class=md data-m=g>'+svgs('palette',16)+' أخضر</button><button class=md data-m=n>'+svgs('palette',16)+' ليلي</button><button class=md data-m=d>'+svgs('palette',16)+' سماوي</button><button class=md data-m=p>'+svgs('palette',16)+' بنفسجي</button><button id=rdbm>🔖 علاماتي</button><button id=rdtf><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px;margin-inline-end:4px"><path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z"/><path d="M12 6v14"/></svg>تفسير</button>';
  b.appendChild(r);
  r.querySelectorAll('.md').forEach(x=>x.onclick=e=>{e.stopPropagation();setMode(x.dataset.m)});
  r.querySelector('#rdbm').onclick=e=>{e.stopPropagation();bmToggle()};
  /* v81: the toolbar's تفسير is a real toggle. First press opens the sheet on the selected ayah (or the
     page's first ayah), a second press closes it and the page is left exactly as it was - the sheet is a
     fixed overlay and never touched the page's scroll, selection or zoom, so nothing has to be restored. */
  r.querySelector('#rdtf').onclick=e=>{e.stopPropagation();let k=selK();if(!k){const v=(window.__V||[])[0];k=v&&v.verse_key}
    if(!k)return;const a=k.split(':');const box=document.getElementById('tfbox');
    const open=box&&box.style.display!=='none'&&box.getBoundingClientRect().height>10;
    if(open){box.style.display='none';box.classList.remove('tfopen');return}
    if(window.__rdTfSheet){try{window.__rdTfSheet(+a[0],+a[1]);return}catch(err){}}
    tafsir(+a[0],+a[1])};
  {const tb2=document.getElementById('rtf');if(tb2)tb2.onclick=e=>{e.stopPropagation();r.querySelector('#rdtf').onclick(e)}}
 }
 markModes();bmStar()};
/* tap on a word in the reader: select its ayah and show the bar (tafsir is on the bar) */
document.addEventListener('click',e=>{if(!RD.classList.contains('rd'))return;const w=e.target.closest&&e.target.closest('.mframe .w');if(!w)return;
 e.stopImmediatePropagation();if(String(getSelection()))return;
 const k=w.dataset.k,same=w.classList.contains('sel');
 document.querySelectorAll('.w.sel').forEach(x=>x.classList.remove('sel'));
 const bar=RD.classList.contains('rdb');
 if(same&&bar){RD.classList.remove('rdb');window.hlPaint&&window.hlPaint();return}
 document.querySelectorAll('.mframe .w[data-k="'+k+'"]').forEach(x=>x.classList.add('sel'));
 window.hlPaint&&window.hlPaint();
 RD.classList.add('rdb');RD.classList.remove('rda')},true);
/* home: bookmarks card */
{const _h=home;home=function(){_h.apply(this,arguments);const L=bmGet();if(!L.length)return;const c=document.createElement('div');c.className='card';c.innerHTML='<div class=sech style="margin:0 0 6px">علاماتي</div>'+L.slice(0,5).map(x=>'<div class="item" onclick="bmOpen('+x.p+')"><span>🔖 '+(x.t||'')+' · صفحة '+AR(x.p)+'</span><span>◀</span></div>').join('');const g=document.getElementById('gs');if(g)g.after(c);else app.prepend(c)}}
}

/* v27: keep controls above the host's fixed banner */
{const R=document.documentElement;const find=()=>{let h=0;document.querySelectorAll('body *').forEach(el=>{if(el.id=='rdbar'||el.tagName=='NAV'||el.closest('nav'))return;const cs=getComputedStyle(el);if(cs.position=='fixed'&&parseInt(cs.zIndex||0)>=9000&&parseFloat(cs.bottom)<=2){const r=el.getBoundingClientRect();if(r.height>20&&r.height<120&&r.width>innerWidth*0.6)h=Math.max(h,Math.round(r.height))}});if(!h&&/tiiny\.site$/.test(location.hostname))h=60;R.style.setProperty('--tbh',h+'px')};
 let n=0;const t=setInterval(()=>{find();if(++n>20)clearInterval(t)},700);setInterval(find,5000);addEventListener('resize',find)}

{const _ls=listSurahs;listSurahs=async function(){await _ls.apply(this,arguments);if(window.__gsf){window.__gsf=0;const q=document.getElementById('q');if(q)q.focus()}}}

/* v28: whole-page tap, prev/next buttons, banner fallback */
{const R=document.documentElement;
 if(/tiiny\.site$/.test(location.hostname))R.style.setProperty('--tbh','60px');
  /* v65L: the bar used to appear on `click`, i.e. after the finger had already lifted - so the first tap
     on «تسميع» only revealed the bar and the button never received it. Reveal on pointerdown instead, and
     let the click that follows do nothing, so one tap both shows the bar and presses the button. */
  document.addEventListener('pointerdown',e=>{if(!R.classList.contains('rd'))return;const t=e.target;if(!t||!t.closest)return;
   if(t.closest('.mframe .w'))return;
   if(t.closest('#rdbar,#rdnav,#tfbox,.card,button,a,input,select,textarea,audio,#pal'))return;
   if(String(getSelection()))return;
   if(window.__pgDrag&&performance.now()-window.__pgDrag<400)return;
   window.__rdShownByPointer=performance.now();R.classList.add('rdb');R.classList.remove('rda')},true);
  document.addEventListener('click',e=>{if(!R.classList.contains('rd'))return;const t=e.target;if(!t.closest)return;
   if(window.__rdShownByPointer&&performance.now()-window.__rdShownByPointer<800)return;
  if(t.closest('.mframe .w'))return;
  if(t.closest('#rdbar,#rdnav,#tfbox,.card,button,a,input,select,textarea,audio,#pal'))return;
  if(String(getSelection()))return;
  if(window.__pgDrag&&performance.now()-window.__pgDrag<400)return;
  R.classList.toggle('rdb');R.classList.remove('rda')},true);
 const _rw2=rdWire;rdWire=function(p,fs,sname){_rw2(p,fs,sname);let n=document.getElementById('rdnav');if(!n){n=document.createElement('div');n.id='rdnav';
  n.innerHTML='<button id=rnn data-a="‹" aria-label="الصفحة التالية">‹ التالية</button><button id=rnp data-a="›" aria-label="الصفحة السابقة">السابقة ›</button>';document.body.appendChild(n);
  n.querySelector('#rnn').onclick=e=>{e.stopPropagation();mpage((+window.__rp||1)+1)};n.querySelector('#rnp').onclick=e=>{e.stopPropagation();mpage((+window.__rp||1)-1)}}};
}

/* v29: never hang on a slow API: 15s timeout on cross-origin fetches */
{const _f=window.fetch.bind(window);window.fetch=function(u,o){try{const url=String(u&&u.url||u);if(/^https?:/.test(url)&&new URL(url).origin!==location.origin&&!(o&&o.signal)){const c=new AbortController();const t=setTimeout(()=>c.abort(),15000);return _f(u,Object.assign({},o,{signal:c.signal})).finally(()=>clearTimeout(t))}}catch(e){}return _f(u,o)}}


/* v35 */
{
const setNav=t=>document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t==t));
for(const k of ['sec','credits','qibla']){const o=window[k];if(typeof o=='function')window[k]=function(){setNav('home');return o.apply(this,arguments)}}
window.bmDel=p=>{bmSet(bmGet().filter(x=>x.p!=p));favs()};
favs=function(){
 const L=bmGet();
 app.innerHTML='<div class=card><h3>المفضلة</h3><div class=sub>العلامات التي تحفظها من المصحف تظهر هنا.</div></div>'+
 (L.length?L.map(x=>'<div class="card row"><div style="flex:1;cursor:pointer" onclick="bmOpen('+x.p+')"><b>★ '+(x.t||'علامة')+'</b><small>صفحة '+AR(x.p)+(x.a&&/^\d+:\d+$/.test(x.a)?' • آية '+AR(x.a.split(':')[1]):'')+'</small></div><button class=btn style="width:auto;height:40px;padding:0 14px;margin:0" onclick="bmDel('+x.p+')" aria-label="حذف العلامة">حذف</button></div>').join(''):'<div class=card>لا توجد علامات محفوظة بعد. افتح المصحف، اضغط على الصفحة لإظهار الشريط، ثم اضغط «علامة».</div>')+
 (fav.length?'<div class=card><b>آيات محفوظة سابقًا</b>'+fav.map(f=>'<div class=item>'+f.t+'</div>').join('')+'</div>':'');
 window.scrollTo(0,0)};
}


/* v36 */
window.toast=function(m){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.style.display='block';clearTimeout(t._t);t._t=setTimeout(()=>t.style.display='none',6000)};
{const _m=window.mpage;window.mpage=async function(p){const id=window.__mseq=(window.__mseq||0)+1;
 try{const r=await _m.apply(this,arguments);if(window.__tjfail&&id==window.__mseq){toast('تعذّر تحميل ألوان التجويد (تحتاج إلى اتصال). يُعرض النص دون تلوين.');}return r}
 catch(e){if(id!=window.__mseq)return;app.innerHTML='<div class=card><h3>تعذّر فتح الصفحة</h3><p class=sub>تحقق من الاتصال ثم أعد المحاولة.</p><button class=btn onclick="mpage('+(+p||1)+')">إعادة المحاولة</button><button class=btn onclick="show(\'home\')">الرئيسية</button></div>'}}}
if(!['p','d','g','n'].includes(localStorage.getItem('pal')||'g')){localStorage.setItem('pal','g');try{window.__ap()}catch(e){}try{document.querySelector('#pal').innerHTML='<span class=plw>الوضع</span><small>ليلي</small>'}catch(e){}}
/* audio: loading indicator */
{const L='جارٍ تحميل الصوت...';const set=e=>{const t=e.target;if(!t||t.tagName!='AUDIO')return;const x=document.getElementById('aerr');if(x&&(e.type=='loadstart'||e.type=='waiting'||e.type=='stalled')&&!t.paused||(x&&e.type=='play'&&t.readyState<3))x.textContent=L};
 const clr=e=>{const x=document.getElementById('aerr');if(x&&x.textContent==L)x.textContent=''};
 ['loadstart','waiting','play'].forEach(k=>document.addEventListener(k,set,true));['playing','canplay','error','pause'].forEach(k=>document.addEventListener(k,clr,true))}
/* adhkar: every quoted ayah (between ﴿ ﴾) is matched against the bundled Tanzil text on the letters only (ignoring marks, hamza, alef, yaa and doubled letters) and replaced with the Tanzil words when the match is unique; otherwise it is left as it is */
{const NRM=t=>String(t).replace(/[\u064B-\u065F\u06D6-\u06ED\u0640\u08D3-\u08FF]/g,'').replace(/[آأإٱءؤئايىیۍې\u0670\u0649\u064A\u06CC]/g,'').replace(/[^\u0621-\u064A]/g,'');
 const COL=t=>t.replace(/(.)\1+/g,'$1');
 let C=null;window.__adxN={ok:0,keep:[]};
 const build=()=>{if(C||!TZ)return;const B=TZ.T.get('1:1').split(' ').slice(0,4).join(' ');const orig=[],wo=[],sa=[];let last='';
  [...TZ.T.keys()].forEach(k=>{let t=TZ.T.get(k).split(' ');const [s,a]=k.split(':');if(a==1&&s!=1&&s!=9&&t.slice(0,4).join(' ')==B)t=t.slice(4);t.forEach(w=>{orig.push(w);const n=NRM(w);for(const ch of n){if(last===ch)continue;last=ch;sa.push(ch);wo.push(orig.length-1)}})});C={orig,wo,st:sa.join('')}};
 window.adx=function(x){build();if(!C)return x;return x.replace(/﴿([^﴾]*)﴾/g,(m,q)=>{
   if(/تنزيل/.test(x)&&COL(NRM(q))=='لم'&&TZ.T.get('32:1')){window.__adxN.ok++;return '﴿'+TZ.T.get('32:1')+'﴾'}
   const Q=COL(NRM(q));if(Q.length<8){window.__adxN.keep.push(q.slice(0,20));return m}
   const {orig,wo,st}=C;const i=st.indexOf(Q);if(i<0||st.indexOf(Q,i+1)>=0){window.__adxN.keep.push(q.slice(0,20));return m}
   window.__adxN.ok++;return '﴿'+orig.slice(wo[i],wo[i+Q.length-1]+1).join(' ')+'﴾'})};
 {const _a2=window.adx;window.adx=function(x){return _a2(x).replace(/\u0622/g,'\u0627\u0653')}}
{const _ax=window.adx;window.adx=function(x){const s=_ax(x);return s.replace(/^(\s*أعوذ[^﴿<]{0,40}?الشيطان[^﴿<]{0,14}?)(?=\s*﴿)/,'<span class=adi>$1</span>').replace(/\[[^\[\]<]{1,60}:\s*[٠-٩0-9][٠-٩0-9\s\-–—،.٫]*\][.؟!]?/g,'<span class="adi adci">$&</span>')}}
 window.adxInit=async function(){try{await tzLoad()}catch(e){}};
}

/* v37: navigation guard. A late result of a tab the user already left must not replace the tab now on screen */
{let NAV=0,DONE=0,LAST=null,DEP=0;
 const guard=name=>{const o=window[name];if(typeof o!='function')return;window[name]=function(){if(DEP>0)return o.apply(this,arguments);const id=++NAV,args=arguments,self=this;LAST=()=>o.apply(self,args);let r;DEP++;try{r=o.apply(this,arguments)}catch(e){DONE=id;throw e}finally{DEP--}
  const fin=()=>{if(id==NAV){DONE=id}else if(DONE==NAV&&LAST){const L=LAST;DEP++;try{L()}catch(e){}finally{DEP--}}};
  Promise.resolve(r).then(fin,fin);return r}};
 ['show','sec','credits','qibla','khatm'].forEach(guard)}

/* v38: four named bookmarks (local only). Each has a colour and number, is shown on the page, and can be jumped to from the reader, Favourites or home */
{const KEY='bmk3',COLS=['#e6c25a','#ff6b5e','#4dabf7','#c792ea'];
 const load=()=>{let a;try{a=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!Array.isArray(a)){a=[null,null,null,null];try{const o=JSON.parse(localStorage.getItem('bmk2'))||[];o.slice(0,4).forEach((x,i)=>{a[i]={n:'علامة '+AR(i+1),p:x.p,a:x.a||null,t:x.t||''}})}catch(e){}localStorage.setItem(KEY,JSON.stringify(a))}while(a.length<4)a.push(null);return a.slice(0,4)};
 const save=a=>localStorage.setItem(KEY,JSON.stringify(a));
 const nm=(a,i)=>(a[i]&&a[i].n)||('علامة '+AR(i+1));
 const curPg=()=>+window.__rp||+localStorage.getItem('lastp')||1;
 const selKey=()=>{const e=document.querySelector('.w.sel');return e?e.dataset.k:null};
 const where=e=>(e.t?e.t+' · ':'')+(e.a&&/^\d+:\d+$/.test(e.a)?'آية '+AR(e.a.split(':')[1])+' · ':'')+'صفحة '+AR(e.p);
 window.bmSlots=load;window.bmGet=()=>load().filter(Boolean);
 window.bmClose=()=>{['bmsheet','bmback'].forEach(id=>{const x=document.getElementById(id);if(x)x.remove()})};
 window.bmRename=i=>{const a=load();const v=prompt('اسم العلامة',nm(a,i));if(v===null)return;const t=v.trim().slice(0,24);if(a[i]){a[i].n=t||('علامة '+AR(i+1))}else{a[i]={n:t||('علامة '+AR(i+1)),p:0,a:null,t:''};a[i].empty=1}save(a);window.bmRefresh()};
 window.bmSetHere=async i=>{const a=load();let k=selKey(),own=true;if(!k){const w=document.querySelector('.mframe .w[data-k]');k=w?w.dataset.k:null;own=false}
  let t='';try{if(k){const N=await getSurahs();const n=N.find(x=>x.number==+k.split(':')[0]);if(n)t=n.name.replace('سُورَةُ','سورة')}}catch(e){}
  const old=a[i];a[i]={n:(old&&old.n)||('علامة '+AR(i+1)),p:curPg(),a:k,t,d:Date.now()};save(a);bmClose();bmMark();
  toast('تم حفظ «'+a[i].n+'»: '+where(a[i])+(own?'':'. لتحديد آية بعينها اضغط عليها ثم اختر «حفظ هنا».'))};
 window.bmDelete=i=>{const a=load();a[i]=null;save(a);const was=!!document.getElementById('bmsheet');bmMark();if(was)bmSheet();window.bmRefresh();toast('تم مسح العلامة')};
 window.bmClearAll=()=>{if(!load().some(Boolean)){toast('لا توجد علامات محفوظة');return}if(!confirm('مسح كل العلامات المحفوظة؟'))return;save([null,null,null,null]);const was=!!document.getElementById('bmsheet');bmMark();if(was)bmSheet();window.bmRefresh();toast('تم مسح كل العلامات')};
 window.bmGoto=i=>{const e=load()[i];if(!e||!e.p){toast('هذه العلامة فارغة. افتح المصحف واضغط «حفظ هنا».');return}bmClose();window.__bmgo={i,a:e.a};
  if(RD.classList.contains('rd')&&curPg()==e.p){bmMark()}else if(RD.classList.contains('rd')){mpage(e.p)}else{openReader(e.p)}};
 window.bmOpen=i=>bmGoto(i);
 window.bmRefresh=()=>{const s=document.getElementById('bmsheet');if(s)bmSheet();if(document.querySelector('nav button.on')&&document.querySelector('nav button.on').dataset.t=='fav'&&!RD.classList.contains('rd'))favs()};
 const rows=(a,full)=>a.map((e,i)=>{const f=e&&e.p;return `<div class=bmr><i class=bmc style="background:${COLS[i]}">${AR(i+1)}</i><div class=bmt onclick="bmRename(${i})"><b>${nm(a,i)} ✎</b><small>${f?where(e):'فارغة'}</small></div>${full?`<button class="bmb pri" onclick="bmSetHere(${i})">حفظ هنا</button>`:''}<button class="bmb" ${f?'':'disabled'} onclick="bmGoto(${i})">اذهب</button>${f?`<button class="bmb bmd" onclick="bmDelete(${i})" aria-label="مسح العلامة">مسح</button>`:''}</div>`}).join('');
 window.bmSheet=()=>{bmClose();const a=load();const b=document.createElement('div');b.id='bmback';b.onclick=bmClose;const s=document.createElement('div');s.id='bmsheet';s.innerHTML=`<div class=bmh><b>علاماتي</b><button class=bmx onclick="bmClose()" aria-label="إغلاق">إغلاق</button></div><div class=sub style="margin:2px 0 6px">اضغط على آية في الصفحة ثم «حفظ هنا» لتضع العلامة عندها. يمكنك تغيير الاسم بالضغط عليه.</div><div class=bmrows>${rows(a,true)}</div><div style="margin-top:8px"><button class="bmb bmd" style="width:100%" onclick="bmClearAll()" ${a.some(Boolean)?'':'disabled'}>مسح كل العلامات</button></div>`;document.body.appendChild(b);document.body.appendChild(s)};
 window.bmToggle=()=>bmSheet();
 window.bmMark=()=>{document.querySelectorAll('.bmw').forEach(x=>{x.className=x.className.replace(/\s*(bmw|bw\d)/g,'')});document.querySelectorAll('.bmrib').forEach(x=>x.remove());
  const fr=document.querySelector('.mframe');if(!fr)return;const p=curPg(),a=load();let jump=null;
  a.forEach((e,i)=>{if(!e||e.p!=p)return;const r=document.createElement('div');r.className='bmrib';r.style.background=COLS[i];r.style.left='calc(50% + '+((i-1.5)*34)+'px)';r.setAttribute('role','img');r.setAttribute('aria-label',nm(a,i));r.innerHTML='<b>'+AR(i+1)+'</b>';fr.appendChild(r);
   if(e.a){const ws=fr.querySelectorAll('.w[data-k="'+e.a+'"]');ws.forEach(x=>{x.className=x.className.replace(/\s*bw\d/g,'');x.classList.add('bmw','bw'+i)});if(window.__bmgo&&window.__bmgo.i==i&&ws[0])jump=ws[0]}});
  if(jump){window.__bmgo=null;setTimeout(()=>{try{jump.scrollIntoView({block:'center',behavior:'smooth'})}catch(_){}},150)}};
 {const _mp=window.mpage;window.mpage=async function(){const r=await _mp.apply(this,arguments);try{bmMark()}catch(e){}return r}}
 favs=function(){const a=load();app.innerHTML='<div class=card><h3>المفضلة</h3><div class=sub>لديك أربع علامات بأسماء تختارها (مثل: وردي اليومي، ختمة رمضان). افتح المصحف، اضغط على آية، ثم «علاماتي» واختر «حفظ هنا».</div></div><div class="card bmlist">'+rows(a,false)+'</div>'+(fav.length?'<div class=card><b>آيات محفوظة سابقًا</b>'+fav.map(f=>'<div class=item>'+f.t+'</div>').join('')+'</div>':'');window.scrollTo(0,0)};
 {const _h=home;home=function(){_h.apply(this,arguments);const L=load();if(!L.some(e=>e&&e.p))return;const c=document.createElement('div');c.className='card';c.innerHTML='<div class=sech style="margin:0 0 6px">علاماتي</div>'+L.map((e,i)=>e&&e.p?`<div class=item onclick="bmGoto(${i})"><span><i class=bmc style="background:${COLS[i]};width:24px;height:24px;line-height:24px;font-size:13px">${AR(i+1)}</i> ${nm(L,i)} · ${where(e)}</span><span>◀</span></div>`:'').join('');const g=document.getElementById('gs');if(g)g.after(c);else app.prepend(c)}}
}

/* v38: follow-along (ayah by ayah audio, current ayah highlighted, page turns by itself) */
{const REC=[['Abdul_Basit_Murattal_192kbps','عبد الباسط عبد الصمد (مرتّل)'],['Abdul_Basit_Mujawwad_128kbps','عبد الباسط عبد الصمد (مجوّد)'],['Alafasy_128kbps','مشاري العفاسي'],['Husary_128kbps','محمود خليل الحصري'],['Hudhaify_128kbps','علي الحذيفي'],['Abdurrahmaan_As-Sudais_192kbps','عبد الرحمن السديس'],['Abu_Bakr_Ash-Shaatree_128kbps','أبو بكر الشاطري'],['MaherAlMuaiqly128kbps','ماهر المعيقلي'],['Hani_Rifai_192kbps','هاني الرفاعي'],['Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net','أحمد بن علي العجمي']];
 const pad=n=>String(n).padStart(3,'0');const url=(r,s,a)=>'https://everyayah.com/data/'+r+'/'+pad(s)+pad(a)+'.mp3';
 let au=null,cur=null,run=0,CNT=null,pre=null;
 const curPg=()=>+window.__rp||+localStorage.getItem('lastp')||1;
 const pageOf=(s,a,P)=>{let p=1;for(let i=0;i<P.length;i++){if(P[i][0]<s||(P[i][0]==s&&P[i][1]<=a))p=i+1;else break}return p};
 const btn=()=>document.getElementById('rdpl');
 const lbl=()=>{const b=btn();if(b)b.textContent=cur?'⏹ إيقاف':'▶ استماع'};
/* v56zi/zj: ayah highlight is one light band behind the whole ayah, drawn in a layer that is a sibling of the lines so the text layout is never touched */
window.hlPaint=()=>{const mt=document.querySelector('.mframe .mtext2');if(!mt)return;
 let L=mt.querySelector(':scope > .hbl');if(!L){L=document.createElement('div');L.className='hbl';L.setAttribute('aria-hidden','true');mt.appendChild(L)}
 /* v56zG: the layer is only rewritten when the bands actually move. Rewriting it every call put a
    childList mutation in front of the page's MutationObserver, which refit the page, which repainted
    the layer - a refit loop that kept the body size moving (596: 15.09 -> 14.45 -> 15.10 ...). */
 const frag=document.createDocumentFragment();
 const mr=mt.getBoundingClientRect();const sc=(mt.offsetWidth&&mr.width)?mr.width/mt.offsetWidth:1;
 const groups=new Map();
 mt.querySelectorAll('.ml.ln .w').forEach(w=>{if(!w.classList.contains('ply'))return;const ln=w.closest('.ml.ln');if(!ln)return;if(!groups.has(ln))groups.set(ln,[]);groups.get(ln).push(w)});
 groups.forEach((ws,ln)=>{let l=Infinity,r=-Infinity;ws.forEach(w=>{const b=w.getBoundingClientRect();const a=(b.left-mr.left)/sc;const e=(b.right-mr.left)/sc;if(a<l)l=a;if(e>r)r=e});
  let ty=Infinity,by=-Infinity;ws.forEach(w=>{const b=w.getBoundingClientRect();if(b.top<ty)ty=b.top;if(b.bottom>by)by=b.bottom});
  /* v56zAD: the band hugs the words. A word box is as tall as the whole row, so the band took the full
     line and ran into the next line's band; it is now 1.3 times the font size, centred on the row. */
  const fsB=parseFloat(getComputedStyle(ln).fontSize)||((by-ty)/sc/1.6);const hFull=(by-ty)/sc;const h=Math.min(hFull+6,fsB*1.3);const t=(ty-mr.top)/sc+(hFull-h)/2;
  const d=document.createElement('span');d.className='hband';
  d.style.left=(l-3)+'px';d.style.width=(r-l+6)+'px';d.style.top=t+'px';d.style.height=h+'px';frag.appendChild(d)});
 const sig=[...frag.childNodes].map(n=>n.getAttribute('style')).join('|');
 if(L.dataset.sig!==sig){L.dataset.sig=sig;L.replaceChildren(frag)}};
 window.faMark=()=>{document.querySelectorAll('.w.ply').forEach(x=>x.classList.remove('ply'));if(!cur){window.hlPaint();return}const ws=document.querySelectorAll('.mframe .w[data-k="'+cur+'"]');ws.forEach(x=>x.classList.add('ply'));window.hlPaint();requestAnimationFrame(()=>{try{window.hlPaint()}catch(e){}});setTimeout(()=>{try{window.hlPaint()}catch(e){}},140);
  if(ws[0]&&matchMedia('(orientation:landscape)').matches)try{ws[0].scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}};
 const stop=(msg)=>{run++;cur=null;if(au){au.onended=au.onerror=null;au.pause()}faMark();lbl();if(msg)toast(msg)};
 window.faStop=()=>stop();
 const nextOf=(s,a)=>a<CNT[s]?[s,a+1]:(s<114?[s+1,1]:null);
 const playAyah=async(s,a,id,rec,rep,primed)=>{rep=rep||0;if(id!=run)return;const T=await tzLoad();if(id!=run)return;
  if(!CNT){CNT={};T.T.forEach((v,k)=>{const q=k.split(':');CNT[+q[0]]=Math.max(CNT[+q[0]]||0,+q[1])})}
  cur=s+':'+a;lbl();const pg=pageOf(s,a,T.pages);if(curPg()!=pg){try{await mpage(pg)}catch(e){}if(id!=run)return}faMark();
  au.onended=()=>{if(id!=run)return;const RP=Math.max(1,Math.min(10,+localStorage.getItem('fa_rep')||1));if(rep+1<RP){playAyah(s,a,id,rec,rep+1);return}const n=nextOf(s,a);if(!n){stop('تمّت التلاوة. جزاك الله خيرًا. يمكنك فتح «دعاء ختم القرآن» من الصفحة الأخيرة أو من الرئيسية.');return}playAyah(n[0],n[1],id,rec,0)};
  au.onerror=()=>{if(id!=run)return;
   /* v56zD: a reciter with no per-ayah folder is not a network fault - say so, plainly. */
   const code=au.error&&au.error.code;
   if(code===4)stop('تعذّر تشغيل التلاوة. تحقّق من اتصالك بالإنترنت، أو اختر قارئًا آخر من قائمة الاستماع.');
   else stop('تعذّر تشغيل التلاوة. تحتاج إلى اتصال بالإنترنت.')};
  au.onwaiting=()=>{};
  const _pri=(primed&&primed.s===s&&primed.a===a);
  if(!_pri)au.src=url(rec,s,a);
  const tm=setTimeout(()=>{if(id==run)stop('تعذّر تحميل التلاوة لهذا القارئ. إن تكرّر، فالقارئ غير متوفر للتلاوة آية بآية - اختر قارئًا آخر.')},8000);
  try{await (_pri?primed.p:au.play());clearTimeout(tm)}catch(e){clearTimeout(tm);if(id==run&&e&&e.name!='AbortError')stop('تعذّر تشغيل التلاوة. تحقق من الاتصال ثم أعد المحاولة.');return}
  const n=nextOf(s,a);if(n){pre=new Audio();pre.preload='auto';pre.src=url(rec,n[0],n[1])}};
 window.faStart=async()=>{const rec=document.getElementById('farc').value;localStorage.setItem('fa_rc',rec);const rq=document.getElementById('farq');if(rq)localStorage.setItem('fa_rep',rq.value);
  if(!au)au=new Audio();au.pause();const id=++run;let k=(document.querySelector('.w.sel')||{dataset:{}}).dataset.k;if(!k){const w=document.querySelector('.mframe .w[data-k]');k=w&&w.dataset.k}if(!k)return;const q=k.split(':');const s0=+q[0],a0=+q[1];
  /* v56zAL: the tap's user activation is gone after any await, so src and play() are set here, synchronously,
     before playAyah does its async work. playAyah adopts this promise instead of calling play() again. */
  au.onerror=()=>{if(id==run)stop('تعذّر تشغيل التلاوة. تحقق من الاتصال أو اختر قارئًا آخر.')};
  au.src=url(rec,s0,a0);let _p;try{_p=au.play()}catch(e){_p=Promise.reject(e)}
  faClose();
  toast('جارٍ تحميل التلاوة...');playAyah(s0,a0,id,rec,0,{s:s0,a:a0,p:_p})};
 window.faClose=()=>{['bmsheet','bmback'].forEach(i=>{const x=document.getElementById(i);if(x)x.remove()})};
 window.faSheet=()=>{faClose();const b=document.createElement('div');b.id='bmback';b.onclick=faClose;const s=document.createElement('div');s.id='bmsheet';s.className='fa';s.innerHTML=`<div class=bmh><b>استماع مع تمييز الآية</b><button class=bmx onclick="faClose()" aria-label="إغلاق">إغلاق</button></div><div class=sub style="margin:4px 0 8px">اختر القارئ. تبدأ التلاوة من الآية المحددة، أو من أول الصفحة إن لم تحدد آية. تُميَّز الآية الجارية وتنتقل الصفحة تلقائيًا. وإن اخترت التكرار يُعاد كل آية بعدد المرات المحدد قبل الانتقال إلى التي بعدها. تحتاج إلى اتصال بالإنترنت.</div><select id=farc style="width:100%;height:46px;font-size:16px;margin-bottom:8px">${REC.map(r=>`<option value="${r[0]}" ${r[0]==(localStorage.getItem('fa_rc')||REC[0][0])?'selected':''}>${r[1]}</option>`).join('')}</select><label class=sub for=farq style="display:block;margin-bottom:4px">عدد التكرار لكل آية (للاستماع والحفظ)</label><select id=farq style="width:100%;height:46px;font-size:16px;margin-bottom:8px">${[[1,'مرة واحدة'],[2,'مرتان'],[3,'ثلاث مرات'],[5,'خمس مرات'],[10,'عشر مرات']].map(r=>`<option value="${r[0]}" ${String(r[0])==(localStorage.getItem('fa_rep')||'1')?'selected':''}>${r[1]}</option>`).join('')}</select><button class="bmb pri" style="width:100%;min-height:50px;font-size:17px" onclick="faStart()">▶ ابدأ</button><div class=sub style="margin-top:8px">التسجيلات من موقع EveryAyah.com وتُبثّ مباشرة.</div>`;document.body.appendChild(b);document.body.appendChild(s)};
 {const _rw=rdWire;rdWire=function(){_rw.apply(this,arguments);const r=document.getElementById('rdb2');if(r&&!r.querySelector('#rdpl')){const b=document.createElement('button');b.id='rdpl';b.textContent=cur?'⏹ إيقاف':'▶ استماع';b.onclick=e=>{e.stopPropagation();if(cur)stop();else faSheet()};r.insertBefore(b,r.firstChild)}}}
 {const _mp=window.mpage;window.mpage=async function(){const r=await _mp.apply(this,arguments);try{faMark()}catch(e){}return r}}
 {const _ex=window.exitReader;window.exitReader=function(){stop();return _ex.apply(this,arguments)}}
}
/* v56y: khatm dua. Quranic duas are cut from the Tanzil text without changing a letter; Prophetic duas are copied from sunnah.com (Sahih al-Bukhari, Sahih Muslim, Jami at-Tirmidhi, Sunan Abi Dawud, Sunan Ibn Majah). Data: khatm.json */
let KHD=null;const khData=async()=>KHD||(KHD=await fetch('khatm.json').then(r=>r.json()).catch(()=>null));
const khA=(u,t)=>`<a href="${u}" target=_blank rel=noopener style="color:var(--ac);word-break:break-all">${t}</a>`;
const khEsc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const khBody=D=>{
 const dua=(t,src,note)=>`<div class=kdua><div class=kt>${khEsc(t).replace(/[^\s]*[\u06DF\u060C][^\s]*/g,w=>'<span style="font-family:Amiri,serif">'+w+'</span>')}</div><div class=ks>${khEsc(src)}${note?' · '+khEsc(note):''}</div></div>`;
 return `<div class=knote role=note><b>تنبيه مهم</b><ul><li>لا يوجد دعاء مخصوص لختم القرآن ثبت عن النبي ﷺ.</li><li>يجوز للمسلم أن يدعو بما شاء من خيري الدنيا والآخرة. والدعاء بعد الختم أمر حسن وليس واجبًا.</li></ul><div class=ks>المصدر: فتاوى ابن باز ${khA('https://binbaz.org.sa/fatwas/4369/%D8%AD%D9%83%D9%85-%D8%AA%D8%AE%D8%B5%D9%8A%D8%B5-%D8%AF%D8%B9%D8%A7%D8%A1-%D9%85%D8%B9%D9%8A%D9%86-%D9%84%D8%AE%D8%AA%D9%85-%D8%A7%D9%84%D9%82%D8%B1%D8%A7%D9%86','binbaz.org.sa/fatwas/4369')} وإسلام ويب ${khA('https://www.islamweb.net/ar/fatwa/111148/','islamweb.net/ar/fatwa/111148')}</div></div>`
 +`<h3 class=kh>دعاء ختم القرآن</h3><div class=ks style="text-align:center;margin:-4px 0 8px">أدعية من القرآن الكريم ومن السنة الصحيحة، كل دعاء مع مصدره</div>`
 +(D?`<h4 class=kh2>من القرآن الكريم</h4>`+D.q.map(x=>dua(x.t,x.r,'')).join('')+`<h4 class=kh2>من السنة النبوية</h4>`+D.h.map(x=>dua(x.t,x.src,x.note)).join('')
 +`<div class=ks style="margin-top:10px">آيات الأدعية مأخوذة من مصحف Tanzil دون تغيير حرف. نصوص الأحاديث من موقع ${khA('https://sunnah.com','sunnah.com')}. ما ورد عن الصحابة: كان أنس بن مالك رضي الله عنه إذا ختم القرآن جمع أهله وولده ودعا لهم (المصدر: إسلام ويب ${khA('https://www.islamweb.net/ar/fatwa/113418/','islamweb.net/ar/fatwa/113418')}).</div>`
 :`<div class=knote>تعذّر تحميل النص. تحقق من الاتصال ثم أعد المحاولة.</div>`)};
window.khatmSheet=async function(){const old=document.getElementById('khs');if(old){old.remove();return}
 const s=document.createElement('div');s.id='khs';s.setAttribute('role','dialog');s.setAttribute('aria-label','دعاء ختم القرآن');
 s.innerHTML='<div class=khh><button class=khx aria-label="إغلاق" id=khclose>إغلاق</button><b>دعاء ختم القرآن</b></div><div class=khb><div class=sub style="text-align:center">جارٍ التحميل...</div></div>';
 document.body.appendChild(s);document.documentElement.classList.add('khopen');
 const close=()=>{s.remove();document.documentElement.classList.remove('khopen');window.removeEventListener('keydown',kd)};
 const kd=e=>{if(e.key=='Escape')close()};window.addEventListener('keydown',kd);s.querySelector('#khclose').onclick=close;
 const D=await khData();s.querySelector('.khb').innerHTML=khBody(D)+'<button class=btn id=khdone style="margin:14px auto 6px;display:block">رجوع إلى المصحف</button>';s.querySelector('#khdone').onclick=close;s.querySelector('.khb').scrollTop=0};
window.khatm=async function(){setHash('khatm');if(RD.classList.contains('rd'))exitReader(false);
 app.innerHTML='<div class=card><div class=sub style="text-align:center">جارٍ التحميل...</div></div>';const D=await khData();
 app.innerHTML=`<div class="card khp">${khBody(D)}</div><button class=btn onclick="show('home')">الرئيسية</button>`;window.scrollTo(0,0)};
{const _h=home;home=function(){_h.apply(this,arguments);const b=document.createElement('div');b.className='band';b.onclick=()=>khatm();b.innerHTML='<div class=bic>'+svgi('kids')+'</div><div class=btx><b>دعاء ختم القرآن</b><small>نصوص مأثورة مع المصدر</small></div><span class=ch>◀</span>';const t=[...document.querySelectorAll('.band')].find(x=>x.textContent.includes('اتجاه القبلة'));if(t)t.after(b);else app.appendChild(b)}}
{const _mp=window.mpage;window.mpage=async function(p){const r=await _mp.apply(this,arguments);try{window.ornDraw&&window.ornDraw();const fr=document.querySelector('.mframe');const old=document.getElementById('khx');if(old)old.remove();if(fr&&(+window.__rp||0)==604){const d=document.createElement('div');d.id='khx';d.innerHTML='<button class=btn onclick="khatmSheet()">دعاء ختم القرآن</button>';fr.appendChild(d)}}catch(e){}return r}}
{const _rwk=rdWire;rdWire=function(){_rwk.apply(this,arguments);const r=document.getElementById('rdb2');if(!r||document.getElementById('rdkh'))return;const b=document.createElement('button');b.id='rdkh';b.textContent='دعاء الختم';b.onclick=()=>khatmSheet();r.appendChild(b)}}
{const h=location.hash.slice(1).split('/');if(h[0]=='khatm')khatm()}
{const h=H0.slice(1).split('/');if((!h[0]||h[0]=='home')&&!document.getElementById('khs')&&![...document.querySelectorAll('.band')].some(x=>x.textContent.includes('دعاء ختم')))home()}
{const g=window.show;}
/* v51: the bookmarks sheet never stays on screen after the reader or the page closes */
{const w=n=>{const o=window[n];if(typeof o!=='function')return;window[n]=function(){try{window.bmClose&&window.bmClose()}catch(e){}return o.apply(this,arguments)}};['exitReader','show'].forEach(w)}

/* v56: memorization mode (تسميع): words hidden, tap a word to reveal it, tap the ayah number to reveal the whole ayah */
{const ICO='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px;margin-inline-end:4px"><path d="M12 3a5 5 0 0 0-5 5c0 1.6.6 2.4 1.3 3.4.6.9.7 1.6.7 2.6h6c0-1 .1-1.7.7-2.6C16.4 10.4 17 9.6 17 8a5 5 0 0 0-5-5z"/><path d="M9.5 17.5h5M10.5 20.5h3"/></svg>';
 const HTML=document.documentElement;
 const sync=()=>{const x=document.getElementById('rdmem');if(x){x.classList.toggle('on',HTML.classList.contains('mem'));x.setAttribute('aria-pressed',HTML.classList.contains('mem')?'true':'false')}};
 window.memToggle=()=>{HTML.classList.toggle('mem');document.querySelectorAll('#mt .w.rv').forEach(w=>w.classList.remove('rv'));sync();if(typeof toast=='function')toast(HTML.classList.contains('mem')?'وضع التسميع: اضغط كلمة لإظهارها، أو رقم الآية لإظهار الآية كاملة':'تم إيقاف وضع التسميع')};
 const _rw9=rdWire;rdWire=function(p,fs,sname){_rw9(p,fs,sname);const b=document.getElementById('rdbar');if(!b)return;const r=b.querySelector('#rdb2');if(r&&!r.querySelector('#rdmem')){const x=document.createElement('button');x.id='rdmem';x.innerHTML=ICO+'تسميع';x.onclick=window.memToggle;r.appendChild(x)}sync()};
 window.addEventListener('click',e=>{if(!HTML.classList.contains('mem')||!HTML.classList.contains('rd'))return;const w=e.target.closest&&e.target.closest('#mt .w');if(!w)return;e.stopImmediatePropagation();e.preventDefault();const k=w.dataset.k;if(w.classList.contains('e')){const all=[...document.querySelectorAll('#mt .w')].filter(x=>x.dataset.k==k);const hid=all.some(x=>!x.classList.contains('e')&&!x.classList.contains('rv'));all.forEach(x=>x.classList.toggle('rv',hid))}else w.classList.toggle('rv')},true);
 const _ex=exitReader;exitReader=window.exitReader=function(){HTML.classList.remove('mem');return _ex.apply(this,arguments)};
}

/* v56: last-resort height fit so the last line is never clipped and the page number never overlaps text */
{const fitH=()=>{const m=document.getElementById('mt');if(!m||!document.documentElement.classList.contains('rd')||!window.__isP())return;m.querySelectorAll('.hbl').forEach(e=>{e.style.position='absolute';e.style.left='0';e.style.right='0';e.style.top='0';e.style.height='100%'});
  const _F2=k=>m.querySelectorAll('.ln,.sbn,.bsm').forEach(x=>{const bs=parseFloat(x.dataset.f0)||parseFloat(x.style.fontSize||getComputedStyle(x).fontSize)||16;x.style.fontSize=(bs*k).toFixed(2)+'px'});
  _F2(1);let g=0,kk=1;while(m.scrollHeight>m.clientHeight+2&&g++<30){m.classList.add('tight');kk*=.97;_F2(kk)}};
 const _mp=window.mpage;window.mpage=async function(){const r=await _mp.apply(this,arguments);[0,150,600].forEach(t=>setTimeout(fitH,t));return r};
 window.addEventListener('resize',()=>setTimeout(fitH,200));}

/* v56: the top bar must never cover the page: reserve its height while it is open */
{const R=document.documentElement;let tm=0;
 const sync=()=>{const b=document.getElementById('rdbar');const open=R.classList.contains('rd')&&R.classList.contains('rdb')&&b;const h=open?Math.ceil(b.getBoundingClientRect().height)+(R.classList.contains('rda')?0:0):0;const cur=R.style.getPropertyValue('--rdh');const nv=h?h+'px':'0px';if(cur!==nv){R.style.setProperty('--rdh',nv);window.__sv&&window.__sv();clearTimeout(tm);tm=setTimeout(()=>{window.onresize&&window.onresize()},260)}};
 new MutationObserver(()=>setTimeout(sync,30)).observe(R,{attributes:true,attributeFilter:['class']});
 addEventListener('resize',()=>setTimeout(sync,80));setInterval(sync,1500)}

/* v56: compact reader bar: one row (home, page, A-, A+, tools); everything else behind «أدوات» */
{const R=document.documentElement;
 const _rw8=rdWire;rdWire=function(p,fs,sname){_rw8(p,fs,sname);const b=document.getElementById('rdbar');if(!b)return;
  const rp=b.querySelector('#rp');if(rp){rp.textContent='ص '+AR(p);rp.setAttribute('aria-label','الانتقال إلى صفحة. الصفحة الحالية '+AR(p))}
  if(!b.querySelector('#rtools')){const t=document.createElement('button');t.id='rtools';t.textContent='أدوات ▾';t.setAttribute('aria-label','أدوات القارئ');t.onclick=e=>{e.stopPropagation();R.classList.toggle('rdt');t.textContent=R.classList.contains('rdt')?'أدوات ▴':'أدوات ▾'};b.insertBefore(t,b.querySelector('#rt'));
   const nv=document.createElement('div');nv.id='rdpg';nv.innerHTML='<button id=rpn>‹ الصفحة التالية</button><button id=rpp>الصفحة السابقة ›</button>';b.appendChild(nv);
   nv.querySelector('#rpn').onclick=e=>{e.stopPropagation();mpage((+window.__rp||1)+1)};nv.querySelector('#rpp').onclick=e=>{e.stopPropagation();mpage((+window.__rp||1)-1)}}};
 const _ex2=exitReader;exitReader=window.exitReader=function(){R.classList.remove('rdt');return _ex2.apply(this,arguments)};
}

/* v56: فهرس المصحف (سور، أجزاء، أحزاب، صفحات) + ملاحظاتي + تكرار الاستماع */
{
 const NK='mq_notes@'+new URL('./',location.href).pathname;
 const loadN=()=>{try{const o=JSON.parse(localStorage.getItem(NK)||'{}');return o&&typeof o==='object'?o:{}}catch(e){return{}}};
 const saveN=o=>{try{localStorage.setItem(NK,JSON.stringify(o))}catch(e){}};
 const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 let IX=null;
 const ixData=async()=>{if(IX)return IX;try{IX=await (await fetch('indexes.json')).json()}catch(e){IX={hizb:[],juz:[]}}return IX};
 const SN=n=>{const s=window.__SR&&window.__SR[n-1];return s?s.name:''};
 const TABS=[['s','السور'],['j','الأجزاء'],['h','الأحزاب'],['p','الصفحات'],['n','ملاحظاتي']];
 const curTab=()=>localStorage.getItem('ix_tab')||'s';

 /* --- page notes (kept on this device only) --- */
 window.noteClose=()=>{['ntback','ntsheet'].forEach(i=>{const x=document.getElementById(i);if(x)x.remove()})};
 window.noteOpen=function(p){
  noteClose();const n=loadN(),b=document.createElement('div');b.id='ntback';b.className='ntov';b.onclick=noteClose;
  const s=document.createElement('div');s.id='ntsheet';s.className='ntsh';
  s.innerHTML='<div class=bmh><b>ملاحظة على صفحة '+AR(p)+'</b><button class=bmx aria-label="إغلاق">إغلاق</button></div><div class=sub>تُحفظ على هذا الجهاز وحده، ولا تُرسل إلى أي مكان.</div><textarea id=ntta rows=5 placeholder="اكتب ملاحظتك هنا..."></textarea><div class=ntrow><button class="bmb pri" id=nts>حفظ</button><button class=bmb id=ntd>حذف</button></div>';
  document.body.appendChild(b);document.body.appendChild(s);
  const ta=s.querySelector('#ntta');ta.value=n[p]||'';
  s.querySelector('.bmx').onclick=noteClose;
  s.querySelector('#nts').onclick=()=>{const o=loadN(),v=ta.value.trim();if(v)o[p]=v;else delete o[p];saveN(o);noteClose();if(typeof toast=='function')toast(v?'حُفظت ملاحظة صفحة '+AR(p):'حُذفت ملاحظة صفحة '+AR(p))};
  s.querySelector('#ntd').onclick=()=>{const o=loadN();delete o[p];saveN(o);noteClose();if(typeof toast=='function')toast('حُذفت ملاحظة صفحة '+AR(p))};
  setTimeout(()=>{try{ta.focus()}catch(e){}},80);
 };
 window.ixNoteDel=function(p){const o=loadN();delete o[p];saveN(o);ixBody('n')};

 /* --- list body per tab --- */
 function ixSurahs(f){
  const box=document.getElementById('ixb');if(!box)return;const s=window.__SR||[];const q=NZ(f||'');
  /* v59 S1: he types the numerals he sees on the screen, so ١١٤ must find an-Nas exactly as 114 does. */
  const fd=String(f==null?'':f).trim().replace(/[\u0660-\u0669]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  box.innerHTML=s.filter(x=>!q||NZ(x.name).includes(q)||String(x.number)==fd||(x.englishName||'').toLowerCase().includes(String(f||'').toLowerCase())).map(x=>'<div class=item onclick="mpage('+(window.__SPm&&window.__SPm[x.number]||1)+')"><span>'+AR(x.number)+'. '+x.name+' <small class=sty>· '+TY(x.number)+'</small></span><span class=sti>'+(window.__SPm&&window.__SPm[x.number]?'<small class=nb>صفحة '+AR(window.__SPm[x.number])+'</small>':'')+'<small class=nb>'+AR(x.numberOfAyahs)+' آية</small></span></div>').join('')||'<div class=sub>لا نتائج.</div>';
 }
 async function ixBody(t){
  const box=document.getElementById('ixb');if(!box)return;
  const q=document.getElementById('q');if(q)q.style.display=t=='s'?'':'none';
  if(t=='s'){ixSurahs(q?q.value:'');return}
  if(t=='p'){box.innerHTML='<div class=pgrid>'+Array.from({length:604},(_,i)=>'<button onclick="mpage('+(i+1)+')">'+AR(i+1)+'</button>').join('')+'</div>';return}
  if(t=='n'){const n=loadN(),ks=Object.keys(n).map(Number).filter(x=>x>0).sort((a,b)=>a-b);
   box.innerHTML=ks.length?ks.map(p=>'<div class=item><span onclick="mpage('+p+')" style="flex:1;min-width:0"><b>صفحة '+AR(p)+'</b><br><small class=sub>'+esc(n[p]).slice(0,90)+'</small></span><button class=ntdel onclick="event.stopPropagation();ixNoteDel('+p+')" aria-label="حذف الملاحظة">حذف</button></div>').join(''):'<div class=sub>لا ملاحظات بعد. افتح صفحة في المصحف، ثم «أدوات» ← «ملاحظة» لتكتب ملاحظتك عليها.</div>';return}
  box.innerHTML='<div class=sub>جارٍ التحميل...</div>';
  const D=await ixData();const rows=t=='j'?D.juz:D.hizb;
  box.innerHTML=rows.map((r,i)=>{const s=r[0],a=r[1],p=r[2];const jz=t=='h'?r[3]:i+1;const ttl=t=='j'?'الجزء '+AR(i+1):'الحزب '+AR(i+1);
   return '<div class=item onclick="mpage('+p+')"><span><b>'+ttl+'</b><br><small class=sub>'+(SN(s)?SN(s)+'<span class=nb> · الآية '+AR(a)+'</span>':'')+(t=='h'?'<span class=nb> · الجزء '+AR(jz)+'</span>':'')+'</small></span><span class=sti><small class=nb>صفحة '+AR(p)+'</small></span></div>'}).join('')||'<div class=sub>تعذّر تحميل البيانات. تحقق من الاتصال.</div>';
 }
 window.ixTab=function(t){localStorage.setItem('ix_tab',t);const w=document.getElementById('ix');if(w)w.querySelectorAll('.ixt button').forEach(b=>b.classList.toggle('on',b.dataset.t==t));ixBody(t)};

 /* --- the index screen itself --- */
 const _ls2=listSurahs;
 listSurahs=async function(){
  const t=curTab();
  app.innerHTML='<div class=card id=ix><input id=q placeholder="ابحث عن سورة"><div class=ixt>'+TABS.map(x=>'<button data-t="'+x[0]+'" class="'+(x[0]==t?'on':'')+'" onclick="ixTab(\''+x[0]+'\')">'+x[1]+'</button>').join('')+'</div><div id=ixb><div class=sub>جارٍ التحميل...</div></div></div><div class=sub style="text-align:center;margin-top:6px;padding:0 8px">الأجزاء والأحزاب مأخوذة من بيانات موقع Tanzil.net (رخصة CC BY 3.0).</div>';
  await getSurahs();window.__SR=surahs;
  if(window.__SPm&&Object.keys(window.__SPm).length>1){/* already known */}
  try{const P=(await tzLoad()).pages;window.__SPm=window.__SPm||{};for(let n=1;n<=114;n++){let p=1;for(let i=0;i<P.length;i++){if(P[i][0]<n||(P[i][0]==n&&P[i][1]<=1))p=i+1;else break}window.__SPm[n]=p}}catch(e){}
  const qi=document.getElementById('q');if(qi){qi.oninput=e=>{if(curTab()=='s')ixSurahs(e.target.value)};if(window.__gsf){window.__gsf=0;try{qi.focus()}catch(e){}}}
  ixTab(t);window.scrollTo(0,0);
 };

 /* --- reader buttons: فهرس + ملاحظة --- */
 {const _rw=rdWire;rdWire=function(){_rw.apply(this,arguments);const r=document.getElementById('rdb2');if(!r)return;
  const pal=document.getElementById('rt');if(pal&&pal.parentNode!==r){r.insertBefore(pal,r.querySelector('#rdpl')||r.firstChild)}
  const c2=document.getElementById('rc2');if(c2&&c2.parentNode!==r){c2.textContent='⧉ نسخ';c2.onclick=()=>{window.copyPage();c2.textContent='✓';setTimeout(()=>c2.textContent='⧉ نسخ',1500)};r.appendChild(c2)}
  const rf=document.getElementById('rf');if(rf&&rf.parentNode!==r){rf.textContent='⛶ ملء';r.appendChild(rf)}
  const ra=document.getElementById('ra');if(ra&&ra.parentNode!==r){ra.textContent='♪';r.appendChild(ra)}
  if(!r.querySelector('#rdix')){const b=document.createElement('button');b.id='rdix';b.innerHTML='☰ فهرس';b.onclick=e=>{e.stopPropagation();show('surahs')};r.insertBefore(b,r.firstChild)}
  if(!r.querySelector('#rdnote')){const b=document.createElement('button');b.id='rdnote';b.innerHTML='✎ ملاحظة';b.onclick=e=>{e.stopPropagation();noteOpen(+window.__rp||1)};const m=document.getElementById('rdmem');if(m&&m.nextSibling)r.insertBefore(b,m.nextSibling);else r.appendChild(b)}}}
 {const _s=window.show;window.show=function(){try{noteClose()}catch(e){}return _s.apply(this,arguments)}}
}

/* v56y: slide the new page in after a finger-driven turn */
{const _mp=window.mpage;window.mpage=async function(){const f=window.__enterFrom;window.__enterFrom=0;const r=await _mp.apply(this,arguments);
 if(f){const fr=document.querySelector('.mframe.q');if(fr){fr.classList.add('dragging');fr.style.transition='none';fr.style.setProperty('--dx',f+'px');fr.style.opacity='.0';void fr.offsetWidth;
  fr.style.transition='translate .18s ease-out,opacity .18s';fr.style.setProperty('--dx','0px');fr.style.opacity='1';setTimeout(()=>{fr.style.transition='';fr.style.opacity='';fr.classList.remove('dragging')},220)}}
 return r}}

/* v56y: pressed-item frame on the home list (also helps iOS, where :active needs a touch listener) */
document.addEventListener('touchstart',()=>{},{passive:true});
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.band');if(b&&!b.classList.contains('dis')){b.classList.add('tap');setTimeout(()=>b.classList.remove('tap'),700)}},true);

/* v56y: live channels and radio ("قنوات البث المباشر") */
(()=>{
const LV_VIDEO={id:'UCos52azQNBgW63_9uDJoPDA',yt:'https://www.youtube.com/channel/UCos52azQNBgW63_9uDJoPDA/live'};
const RADIO=[
 ['إذاعة القرآن الكريم من الشارقة','https://l3.itworkscdn.net/smcquranlive/quranradiolive/icecast.audio','رابط بث من دليل خارجي، لم نتحقق أنه رابط الجهة نفسها'],
 ['محمود خليل الحصري - مرتل','https://qurango.net/radio/mahmoud_khalil_alhussary','إذاعة mp3quran'],
 ['مشاري العفاسي','https://qurango.net/radio/mishary_alafasi','إذاعة mp3quran'],
 ['محمد صديق المنشاوي','https://qurango.net/radio/mohammed_siddiq_alminshawi','إذاعة mp3quran'],
 ['عبد الرحمن السديس','https://qurango.net/radio/abdulrahman_alsudaes','إذاعة mp3quran'],
 ['سعود الشريم','https://qurango.net/radio/saud_alshuraim','إذاعة mp3quran'],
 ['ماهر المعيقلي','https://qurango.net/radio/maher','إذاعة mp3quran'],
 ['سورة البقرة بأصوات عدة قراء','https://qurango.net/radio/albaqarah','إذاعة mp3quran']
];
const LINKS=[
 ['المدينة المنورة مباشر - قناة السنة النبوية','https://www.youtube.com/@SaudiSunnahTv','الصفحة الرسمية على يوتيوب'],
 ['المدينة المنورة مباشر - مشغّل الهيئة','https://aloula.sba.sa/live/sunna','مشغّل الهيئة السعودية للإعلام'],
 ['إذاعة القرآن الكريم من القاهرة','https://misrquran.gov.eg/home','الموقع الرسمي للهيئة الوطنية للإعلام'],
 ['قناة وإذاعة القرآن الكريم من الشارقة','https://www.sba.net.ae/ar/live/3ee26dcf8940e876aa9cbea9ccbe1fe8','الصفحة الرسمية لهيئة الشارقة للإذاعة والتلفزيون']
];
let LA=null;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const stopR=()=>{try{if(LA){LA.pause();LA.removeAttribute('src');LA.load();LA=null}}catch(e){}document.querySelectorAll('.lvr').forEach(b=>{b.classList.remove('on');const s=b.querySelector('.lvs');if(s)s.textContent='◀'})};
window.liveCh=function(){setHash('live');if(RD.classList.contains('rd'))exitReader(false);try{apStop()}catch(e){}
 app.innerHTML=`<div class="card khp"><h3 class=kh>إذاعة</h3><div class=ks style="text-align:center;margin:-4px 0 10px">قنوات وإذاعات القرآن الكريم، مجانية</div>
 <div class=lvh><b>مكة المكرمة مباشر</b><small>قناة القرآن الكريم السعودية من الحرم المكي</small></div>
 <a class="btn lvl" href="${LV_VIDEO.yt}" target=_blank rel="noopener noreferrer">فتح البث في يوتيوب - الصفحة الرسمية</a>
 <div class=lvh><b>إذاعات تعمل داخل التطبيق</b><small>اضغط للتشغيل، واضغط مرة أخرى للإيقاف</small></div>
 <div id=lvrad></div>
 <div class=lvh><b>روابط رسمية تُفتح في صفحة جديدة</b></div>
 <div id=lvlk></div></div><button class=btn onclick="show('home')">الرئيسية</button>`;
 const R=document.getElementById('lvrad');RADIO.forEach(([n,u,s])=>{const b=document.createElement('div');b.className='band lvr';b.innerHTML='<div class=bic>'+svgi('audio')+'</div><div class=btx><b>'+esc(n)+'</b><small>'+esc(s)+'</small></div><span class="ch lvs">◀</span>';
  b.onclick=()=>{const was=b.classList.contains('on');stopR();if(was)return;b.classList.add('on');b.querySelector('.lvs').textContent='❚❚';const a=new Audio();LA=a;a.preload='none';a.src=u;a.play().catch(()=>{b.querySelector('small').textContent='تعذّر التشغيل الآن، جرّب لاحقًا أو افتح الموقع الرسمي'});a.onerror=()=>{if(LA===a){b.querySelector('small').textContent='تعذّر التشغيل الآن، جرّب لاحقًا'}}};R.appendChild(b)});
 const K=document.getElementById('lvlk');LINKS.forEach(([n,u,s])=>{const a=document.createElement('a');a.className='band lvk';a.href=u;a.target='_blank';a.rel='noopener noreferrer';a.innerHTML='<div class=bic>'+svgi('mushaf')+'</div><div class=btx><b>'+esc(n)+'</b><small>'+esc(s)+'</small></div><span class=ch>↗</span>';K.appendChild(a)});
 window.scrollTo(0,0)};
const _s2=window.show;window.show=function(){stopR();return _s2.apply(this,arguments)};
const _h2=home;home=function(){_h2.apply(this,arguments);if([...document.querySelectorAll('.band')].some(x=>x.textContent.includes('قنوات البث')))return;const b=document.createElement('div');b.className='band';b.onclick=()=>liveCh();b.innerHTML='<div class=bic>'+svgi('audio')+'</div><div class=btx><b>قنوات البث المباشر</b><small>مكة والمدينة وإذاعات القرآن</small></div><span class=ch>◀</span>';const t=[...document.querySelectorAll('.band')].find(x=>x.textContent.includes('دعاء ختم'));if(t)t.after(b);else app.appendChild(b)};
{const h=location.hash.slice(1).split('/');if(h[0]=='live')liveCh();else if((!h[0]||h[0]=='home')&&document.getElementById('app'))home()}
})();
/* v56zc: kids stories ("قصص الأطفال"): links out; the official YouTube player is embedded only after a tap, with a plain link always shown */
(()=>{
const YT='https://www.youtube.com/';
const G=[
 {h:'من قصص الأنبياء',s:'ماسبيرو أطفال',pl:'PL678DQfcGwUxhzY9DeIB9Kp3MHOZU-Uyj',pt:'القائمة الكاملة: من قصص الأنبياء',v:[
  ['rtKDEfZJ7nI','قصة سيدنا هود عليه السلام',0,'rev'], /* owner-reviewed 4:33 PM: the clay figures are his people; no image or voice of the prophet. The other eight are still unreviewed and stay in the list as instructed. */['JQ2ZjLiUzfo','قصة سيدنا صالح عليه السلام'],['7_BRyFN85Ro','قصة سيدنا يونس عليه السلام'],['JuIFCef9ICY','قصة سيدنا داود عليه السلام'],['CFv_-0ytNzQ','قصة سيدنا عُزَير عليه السلام']]},
 {h:'الفاروق عمر بن الخطاب',s:'ماسبيرو أطفال',pl:'PL678DQfcGwUy3XNHYPJX1QrxWWU6uTOww',pt:'القائمة الكاملة: الفاروق عمر (15 حلقة)',v:[['XA5YQ9ur4eQ','الحلقة 1 من 15',1]]},
 {h:'من الصحابة المبشَّرين بالجنة',s:'ماسبيرو أطفال',v:[
  ['l6T-wg9zz6c','سيدنا أبو عبيدة بن الجراح رضي الله عنه'],['JhU5Cwpkx2E','سيدنا عبد الرحمن بن عوف رضي الله عنه']]},
 {h:'أسباب نزول الآيات',s:'ماسبيرو أطفال',pl:'PL678DQfcGwUwgL5zvB4l8oTDaPoP2aF_-',pt:'القائمة الكاملة: أسباب نزول الآيات (20 حلقة)',v:[['PMglK4FfGsQ','قصة سلمان الفارسي']]}
];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const embed=(id,list,box)=>{const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+id+'?rel=0'+(list?'&list='+list:'');
 f.allow='accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen';f.setAttribute('allowfullscreen','');f.referrerPolicy='strict-origin-when-cross-origin';f.loading='lazy';f.title='مشغّل يوتيوب';f.className='kyf';box.innerHTML='';box.appendChild(f)};
window.kidsStories=function(){setHash('kids');if(RD.classList.contains('rd'))exitReader(false);try{apStop()}catch(e){}
 let h='<div class="card khp"><h3 class=kh>قصص الأطفال</h3><div class=ks style="text-align:center;margin:-4px 0 6px">روابط إلى يوتيوب، والتشغيل داخل التطبيق</div>';
 G.forEach((g,gi)=>{h+='<div class=lvh><b>'+esc(g.h)+'</b><small>'+esc(g.s)+'</small></div>';
  g.v.forEach((v,vi)=>{h+='<div class="card kyc" data-g='+gi+' data-v='+vi+'><b>'+esc(v[1])+'</b><div class=kyp></div><div class=kyb><button class="btn kyplay">تشغيل هنا</button><a class="btn kyl" href="'+YT+'watch?v='+v[0]+(v[2]&&g.pl?'&list='+g.pl:'')+'" target=_blank rel="noopener noreferrer">فتح في يوتيوب</a></div></div>'});
  if(g.pl)h+='<a class="btn kyl kpl" style="display:block;margin:6px 0 10px;text-align:center" href="'+YT+'playlist?list='+g.pl+'" target=_blank rel="noopener noreferrer">'+esc(g.pt)+'</a>'});
 h+='<div class=sub style="margin:10px 0">إن لم يعمل المقطع هنا، افتحه في يوتيوب بالزر المجاور. المصدر: <a style="color:var(--ac)" href="https://www.youtube.com/@MasperoKids" target=_blank rel="noopener noreferrer">قناة ماسبيرو أطفال</a>.</div></div><button class=btn onclick="show(\'home\')">الرئيسية</button>';
 app.innerHTML=h;
 app.querySelectorAll('.kyc').forEach(c=>{const g=G[+c.dataset.g],v=g.v[+c.dataset.v];c.querySelector('.kyplay').onclick=e=>{const box=c.querySelector('.kyp');if(box.firstChild){box.innerHTML='';e.target.textContent='تشغيل هنا';return}embed(v[0],v[2]&&g.pl?g.pl:'',box);e.target.textContent='إخفاء المشغّل'}});
 window.scrollTo(0,0)};
const _h3=home;home=function(){_h3.apply(this,arguments);if([...document.querySelectorAll('.band')].some(x=>x.textContent.includes('قصص الأطفال')))return;const b=document.createElement('div');b.className='band';b.onclick=()=>kidsStories();b.innerHTML='<div class=bic>'+svgi('mushaf')+'</div><div class=btx><b>قصص الأطفال</b><small>قصص الأنبياء والصحابة (روابط يوتيوب)</small></div><span class=ch>◀</span>';const t=[...document.querySelectorAll('.band')].find(x=>x.textContent.includes('المصحف'));if(t)t.after(b);else app.insertBefore(b,app.firstChild)};
{const h=location.hash.slice(1).split('/');if(h[0]=='kids')kidsStories();else if((!h[0]||h[0]=='home')&&document.getElementById('app'))home()}
{const _s3=window.show;window.show=function(t){if(t=='kids'){try{window.kidsStories()}catch(e){}return}return _s3.apply(this,arguments)}}
addEventListener('hashchange',()=>{const q=location.hash.slice(1).split('/')[0];if(q=='kids'&&!document.querySelector('.card.khp'))try{window.kidsStories()}catch(e){}});
})();
window.__PR={340:169,360:298,380:295,400:316,420:334,440:362,460:370,480:396,500:422,520:438,540:438,560:438,580:438,600:438,620:438,640:438,660:438,680:438,700:438,720:438,740:438,760:438,780:438,800:438,820:424,840:398,860:386,880:356,900:357,920:316,940:310,960:288,980:202,1000:113};
window.__bsmFit=function(m){const b=m.querySelector('.bsm');if(!b||!m._bsmW)return;let f=parseFloat(b.style.fontSize)||20,n=0;const w=()=>{const r=document.createRange();r.selectNodeContents(b);const f=document.querySelector('.mframe.q');return r.getBoundingClientRect().width/((f&&f.offsetWidth)?f.getBoundingClientRect().width/f.offsetWidth:1)};while(w()>m._bsmW&&f>6&&n++<60){f-=.5;b.style.fontSize=f+'px'}};
window.__arch=function(m,lines){if(!document.querySelector('.mframe.fz'))return;const fr=document.querySelector('.mframe');const MW=fr.offsetWidth;const sc=MW/687;
 const ys=Object.keys(window.__PR).map(Number).sort((a,b)=>a-b);const pf=y=>{if(y<=ys[0])return window.__PR[ys[0]];for(let i=1;i<ys.length;i++)if(y<=ys[i]){const a=ys[i-1],b=ys[i],t=(y-a)/(b-a);return window.__PR[a]+(window.__PR[b]-window.__PR[a])*t}return window.__PR[ys[ys.length-1]]};
 const hb=m.querySelector('.bsm')?1:0;const n=lines.length+hb;const Y0=window.__Y0||348,Y1=window.__Y1||992,sl=(Y1-Y0)/n,MG=window.__MG||30;let mx=0;const W=[];
 lines.forEach((l,i)=>{const k=i+hb;const y0=Y0+k*sl,y1=y0+sl;const w=Math.min(pf(y0+sl*.28),pf(y1-sl*.28),pf((y0+y1)/2))-MG;W.push(Math.max(40,w));mx=Math.max(mx,W[W.length-1])});
 m._bsmW=hb?Math.max(40,Math.min(pf(Y0+sl*.28),pf(Y0+sl*.5),pf(Y0+sl*.72))-MG)*sc:0;const TH=window.__TH||.9;lines.forEach((l,i)=>{l._W=W[i]*sc;if(fr.classList.contains('fz'))l._W=Math.min(l._W,MW*.72);l.style.width=l._W+'px';l.style.margin='0 auto';l._nk=W[i]<mx*TH})};

/* v56y: bottom bar with every main section on every page (the Quran reading page keeps its full-screen frame without the bar) */
{const GO={home:()=>show('home'),mushaf:()=>openReader(),surahs:()=>show('surahs'),audio:()=>show('audio'),books:()=>show('books'),fav:()=>show('fav'),adhkar:()=>sec('adhkar'),lessons:()=>sec('lessons'),ramadan:()=>sec('ramadan'),qibla:()=>qibla(),khatm:()=>khatm(),live:()=>liveCh(),kids:()=>kidsStories()};
 const on=k=>{document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t==k));const b=document.querySelector('nav button.on');if(b&&b.scrollIntoView){try{b.scrollIntoView({inline:'center',block:'nearest'})}catch(e){}}};window.__navOn=on;
 document.querySelectorAll('nav button').forEach(b=>{b.onclick=()=>{try{GO[b.dataset.t]()}catch(e){}}});
 const wrap=(name,key)=>{const o=window[name];if(typeof o!='function')return;window[name]=function(){const r=o.apply(this,arguments);try{on(typeof key=='function'?key.apply(null,arguments):key)}catch(e){}return r}};
 wrap('sec',id=>({adhkar:'adhkar',lessons:'lessons',ramadan:'ramadan'})[id]||'home');wrap('qibla','qibla');wrap('khatm','khatm');wrap('liveCh','live');wrap('kidsStories','kids');wrap('credits','home');
 {const o=window.openReader;window.openReader=function(){try{on('mushaf')}catch(e){}return o.apply(this,arguments)}}
}

/* v56y: the screen stays on while the app is open and in front (Screen Wake Lock; hidden looping video where the API is missing). No switch: always on. */
{let L=null,V=null,want=true;
 const get=async()=>{if(!want||document.visibilityState!=='visible')return;
  if('wakeLock' in navigator){if(L&&!L.released)return;try{L=await navigator.wakeLock.request('screen');window.__wl='lock';L.addEventListener('release',()=>{window.__wl='released';if(document.visibilityState==='visible')setTimeout(get,300)})}catch(e){window.__wl='err:'+(e&&e.name)}return}
  if(!V){V=document.createElement('video');V.setAttribute('playsinline','');V.setAttribute('muted','');V.muted=true;V.loop=true;V.setAttribute('aria-hidden','true');V.tabIndex=-1;V.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;opacity:.01;pointer-events:none;z-index:-1';
   const a=document.createElement('source');a.src='nosleep.webm';a.type='video/webm';const b=document.createElement('source');b.src='nosleep.mp4';b.type='video/mp4';V.append(a,b);document.body.appendChild(V)}
  try{await V.play();window.__wl='video'}catch(e){window.__wl='video-wait'}};
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')get();else if(V)try{V.pause()}catch(e){}});
 ['pointerdown','touchend','click','keydown'].forEach(t=>document.addEventListener(t,()=>{if(!('wakeLock' in navigator)||!L||L.released)get()},{passive:true}));
 window.addEventListener('pageshow',get);window.addEventListener('focus',get);get();}

/* v56y: surahs you play are saved in the app automatically (4 MB pieces in the Cache API, resumable) and played back by the service worker, also without internet */
{const AC='mq-surah@'+new URL('./',location.href).pathname,CH=4194304;let SAVED=new Map(),PROG={},Q=[],RUN=null,WARN='';
 const MB=n=>{const m=n/1048576;return (m>=10?Math.round(m):Math.round(m*10)/10)+' ميغابايت'};
 const arNum=x=>String(x).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
 const metaOf=async(c,u)=>{const m=await c.match(u);if(!m)return null;try{return await m.json()}catch(e){return null}};
 const load=async()=>{SAVED=new Map();try{const c=await caches.open(AC);for(const k of await c.keys()){if(k.url.indexOf('?p=')>-1)continue;const m=await metaOf(c,k.url);if(m&&m.done)SAVED.set(k.url,m.size)}}catch(e){}};
 const nmOf=async url=>{const S=await getSurahs();const m=/\/(\d{1,3})\.mp3$/.exec(url);const n=m?+m[1]:0;const s=S.find(x=>x.number==n);const R=await recs();const r=R.find(x=>url.startsWith(x.u));return (s?s.name:'سورة '+n)+(r?' — '+r.n+(r.s?' ('+r.s+')':''):'')};
 const delOne=async u=>{const c=await caches.open(AC);for(const k of await c.keys())if(k.url===u||k.url.startsWith(u+'?p='))await c.delete(k)};
 window.svMark=async()=>{await load();const R=await recs(),cur=curRec(R);document.querySelectorAll('.svb').forEach(b=>{const u=aurl(cur,+b.dataset.n);const on=SAVED.has(u),pr=PROG[u];b.hidden=!(on||pr!=null);b.textContent=on?'✓ محفوظة':pr!=null?'… '+arNum(pr)+'٪':'';b.classList.toggle('on',on);b.title=on?'محفوظة على الجهاز، اضغط للحذف':'جارٍ الحفظ تلقائيًا'})};
 window.svBox=async()=>{const box=document.getElementById('svbox');if(!box)return;await load();let tot=0;SAVED.forEach(v=>tot+=v);let q='';try{const e=await navigator.storage.estimate();q=' المساحة المتاحة على الجهاز: نحو '+MB(Math.max(0,e.quota-e.usage))+'.'}catch(e){}
  const rows=[];for(const [u,sz] of SAVED)rows.push(`<div class=item style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span>${await nmOf(u)} <span class=sub>(${MB(sz)})</span></span><button class="btn svd" data-u="${u}">حذف</button></div>`);
  box.innerHTML=`<h3>المحفوظ للاستماع دون إنترنت</h3><div class=sub>كل سورة تسمعها هنا تُحفظ تلقائيًا في التطبيق. ${SAVED.size?('المحفوظ الآن: '+arNum(SAVED.size)+' (الحجم الكلي '+MB(tot)+').'):'لا يوجد شيء محفوظ بعد.'}${q} السور الطويلة كبيرة (البقرة عند بعض القرّاء أكثر من ٢٠٠ ميغابايت). احذف ما لا تحتاجه لتوفير المساحة.</div>${WARN?'<div class=sub style="color:#f3a">'+WARN+'</div>':''}${rows.join('')}${SAVED.size?'<button class=btn id=svall style="margin-top:8px">حذف كل المحفوظ</button>':''}`;
  box.querySelectorAll('.svd').forEach(b=>b.onclick=async()=>{await delOne(b.dataset.u);window.svBox();window.svMark()});
  const ba=box.querySelector('#svall');if(ba)ba.onclick=async()=>{if(confirm('حذف كل السور المحفوظة؟')){Q=[];await caches.delete(AC);window.svBox();window.svMark()}}};
 window.svTap=async n=>{const R=await recs(),u=aurl(curRec(R),n);if(SAVED.has(u)&&confirm('حذف هذه السورة من الجهاز؟')){await delOne(u);await window.svMark();window.svBox()}};
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 async function job(u){const c=await caches.open(AC);let meta=await metaOf(c,u);if(meta&&meta.done)return true;
  let size=0;{const h=await fetch(u,{method:'HEAD'});size=+h.headers.get('content-length')||0}if(!size)throw 'nosize';
  try{const e=await navigator.storage.estimate();let have=0;const ks=await c.keys();ks.forEach(k=>{if(k.url.startsWith(u+'?p='))have+=CH});if(e.quota-e.usage<(size-have)*1.05+30*1048576){WARN='لم تُحفظ «'+await nmOf(u)+'» لأن المساحة المتاحة على الجهاز لا تكفي ('+MB(size)+'). احذف سورًا محفوظة أو ملفات من الهاتف ثم أعد تشغيلها.';return 'low'}}catch(e){}
  try{navigator.storage.persist&&navigator.storage.persist()}catch(e){}
  const N=Math.ceil(size/CH);
  for(let i=0;i<N;i++){const key=u+'?p='+i;if(await c.match(key)){PROG[u]=Math.floor((i+1)/N*100);continue}
   const a=i*CH,b=Math.min(size-1,a+CH-1);const r=await fetch(u,{headers:{Range:'bytes='+a+'-'+b}});if(r.status!==206&&!(r.status===200&&N===1))throw 'status'+r.status;const buf=await r.blob();if(buf.size!==b-a+1)throw 'short';
   await c.put(key,new Response(buf,{headers:{'content-type':'application/octet-stream'}}));PROG[u]=Math.floor((i+1)/N*100);if(i%4==0)window.svMark&&window.svMark()}
  await c.put(u,new Response(JSON.stringify({done:true,size,ch:CH,n:N,type:'audio/mpeg'}),{headers:{'content-type':'application/json'}}));return true}
 async function pump(){if(RUN)return;RUN=1;while(Q.length){const u=Q[0];let ok=false,tries=0;
   while(tries<6&&!ok){try{const r=await job(u);ok=true;if(r==='low'){break}}catch(e){tries++;await sleep(Math.min(30000,3000*tries));if(!navigator.onLine)await new Promise(r=>addEventListener('online',r,{once:true}))}}
   delete PROG[u];Q.shift();if(!ok)WARN=WARN||'تعذّر إكمال حفظ إحدى السور (انقطع الاتصال). ستُستأنف عند تشغيلها مرة أخرى.';else if(!WARN)WARN='';
   await window.svMark();await window.svBox()}RUN=null}
 const _ps=window.playSurah;window.playSurah=async function(n){const r=await _ps.apply(this,arguments);try{const R=await recs(),cur=curRec(R);if(can(cur,n)&&'caches' in window){const u=aurl(cur,n);await load();if(!SAVED.has(u)&&!Q.includes(u)&&/^https:\/\/(cdn|server\d+)\.mp3quran\.net|^https:\/\/cdn\.islamic\.network/.test(u)){WARN='';PROG[u]=0;Q.push(u);window.svMark();pump()}}}catch(e){}return r};
}

/* v56y: "listen" reader. Free: the browser's own speech engine (speechSynthesis) with an Arabic voice installed on the device. No server, no cost.
   Play / pause / stop / speed. Attached to text the app already holds (adhkar category pages and the tafsir box). Books are link-only and carry no text. */
{const S=window.speechSynthesis;
 const clean=t=>String(t||'').replace(/\[[^\]]*\]/g,' ').replace(/\u0640/g,'').replace(/[\u06D6-\u06DC\u06DE\u06E9\u06DD]/g,'').replace(/\u0671/g,'\u0627').replace(/[﴿﴾*]/g,' ').replace(/\s+/g,' ').trim();
 const chunks=t=>{const out=[];clean(t).split(/(?<=[.،؛:!؟?۔])\s+/).forEach(s=>{while(s.length>170){let i=s.lastIndexOf(' ',170);if(i<60)i=170;out.push(s.slice(0,i));s=s.slice(i).trim()}if(s)out.push(s)});return out};
 const T={q:[],i:0,on:false,paused:false,title:''};let bar=null;
 const voice=()=>{if(!S)return null;const v=S.getVoices();return v.find(x=>/^ar[-_]/i.test(x.lang)&&x.localService)||v.find(x=>/^ar/i.test(x.lang))||null};
 const rate=()=>+(localStorage.getItem('ttsr')||1);
 const ui=()=>{if(!bar){bar=document.createElement('div');bar.id='ttsbar';bar.setAttribute('dir','rtl');bar.innerHTML='<b id=tts_t></b><button id=tts_p aria-label="تشغيل أو إيقاف مؤقت"></button><button id=tts_s aria-label="إيقاف">■</button><select id=tts_r aria-label="سرعة القراءة"><option value=.7>بطيئة</option><option value=1>عادية</option><option value=1.25>أسرع</option><option value=1.5>سريعة</option></select><span id=tts_m></span>';document.body.appendChild(bar);
   bar.querySelector('#tts_p').onclick=()=>T.on&&!T.paused?pause():resume();bar.querySelector('#tts_s').onclick=stop;
   bar.querySelector('#tts_r').onchange=e=>{localStorage.setItem('ttsr',e.target.value);if(T.on&&!T.paused){S.cancel();setTimeout(next,60)}}}
  bar.querySelector('#tts_r').value=String(rate());bar.querySelector('#tts_t').textContent=T.title;bar.querySelector('#tts_p').textContent=(T.on&&!T.paused)?'⏸':'▶';bar.style.display=T.on||T.paused?'flex':'none'};
 const msg=m=>{ui();bar.style.display='flex';bar.querySelector('#tts_m').textContent=m||''};
 const next=()=>{if(!T.on||T.paused)return;if(T.i>=T.q.length){stop();return}
  if(T.g&&T.onGroup&&(T.i===0||T.g[T.i]!==T.g[T.i-1])){try{T.onGroup(T.g[T.i])}catch(e){}}
  const u=new SpeechSynthesisUtterance(T.q[T.i]);const v=voice();if(v){u.voice=v;u.lang=v.lang}else u.lang='ar-SA';u.rate=rate();window.__ttsU=u;
  u.onend=()=>{if(T.on&&!T.paused&&window.__ttsU===u){T.i++;next()}};u.onerror=e=>{if(e&&(e.error=='canceled'||e.error=='interrupted'))return;msg('تعذّرت القراءة: '+(e&&e.error||''));T.on=false;ui()};S.speak(u)};
 const pause=()=>{T.paused=true;try{S.cancel()}catch(e){}ui()};const resume=()=>{if(!T.q.length)return;T.paused=false;T.on=true;ui();next()};
 const stop=()=>{T.on=false;T.paused=false;T.q=[];T.i=0;T.g=null;T.onGroup=null;window.__ttsU=null;try{S&&S.cancel()}catch(e){}if(bar){bar.style.display='none';bar.querySelector('#tts_m').textContent=''}
  try{if(window.__tfPrevSel){const keep=window.__tfPrevSel;window.__tfPrevSel=null;document.querySelectorAll('#mt .w.ply').forEach(w=>w.classList.remove('ply'));keep.forEach(k=>document.querySelectorAll('#mt .w[data-k="'+k+'"]').forEach(w=>w.classList.add('ply')));window.hlPaint&&window.hlPaint()}}catch(e){}};
 window.__tfSay=(root)=>{try{const c=root.cloneNode(true);c.querySelectorAll('.rdx,.ttsb,button,select').forEach(x=>x.remove());
  let t=c.innerText||c.textContent||'';t=t.replace(/(\d+)\s*:\s*(\d+)\s*[\u00b7\u2022\-]?\s*/g,'').replace(/[\u00b7\u2022]/g,' . ');t=t.replace(/[ \t]+/g,' ').replace(/\s*\n\s*/g,' . ').replace(/(\s*\.\s*)+/g,' . ').trim();return t}catch(e){return (root.innerText||'')}};
 /* v56zm: tafsir read-aloud follows the page. Each panel block highlights the ayah it explains with the
   same band as a tap selection, scrolls the page to it and scrolls the panel to the block. The spoken
   text for a block starts with "آية N" only; the "18:102" form is never spoken. */
 window.__tfFollow=k=>{try{if(!k)return;
  document.querySelectorAll('#mt .w.ply').forEach(w=>w.classList.remove('ply'));
  document.querySelectorAll('#mt .w[data-k="'+k+'"]').forEach(w=>w.classList.add('ply'));
  window.hlPaint&&window.hlPaint();
  const w=document.querySelector('#mt .w[data-k="'+k+'"]');
  if(w){const r=w.getBoundingClientRect(),vh=innerHeight;
   if(r.top<70||r.bottom>vh-150){const d=r.top-vh*0.32;try{window.scrollBy({top:d,behavior:'smooth'})}catch(e){window.scrollBy(0,d)}}}
  const pb=document.getElementById('tfpb'),bl=pb&&pb.querySelector('.tfpi[data-k="'+k+'"]');
  if(pb&&bl)pb.scrollTop=Math.max(0,bl.offsetTop-36);
 }catch(e){}};
 window.__tfPlay=(root,title)=>{try{
  const blocks=root&&root.querySelectorAll?[].slice.call(root.querySelectorAll('.tfpi')):[];
  if(!blocks.length){window.ttsSpeak(window.__tfSay(root),title||'التفسير');return}
  window.__tfPrevSel=[].slice.call(document.querySelectorAll('#mt .w.ply')).map(w=>w.dataset.k).filter((v,i,a)=>a.indexOf(v)===i);
  const cln=t=>String(t||'').replace(/(\d+)\s*:\s*(\d+)\s*[\u00b7\u2022\-]?\s*/g,'').replace(/[\u00b7\u2022]/g,' . ').replace(/[ \t]+/g,' ').replace(/\s*\n\s*/g,' . ').replace(/(\s*\.\s*)+/g,' . ').trim();
  const parts=blocks.map(b=>{const a=+String(b.dataset.k||'').split(':')[1]||0;
   const t=cln([].slice.call(b.querySelectorAll('p')).map(p=>p.innerText||p.textContent||'').join(' . '));
   return (a?'آية '+a+' . ':'')+t});
  const groups=blocks.map(b=>()=>window.__tfFollow(b.dataset.k));
  window.ttsSpeak(parts,title||'التفسير',groups);
 }catch(e){window.ttsSpeak(window.__tfSay(root),title||'التفسير')}};
 window.ttsSpeak=(text,title,groups)=>{if(!S||typeof SpeechSynthesisUtterance=='undefined'){msg('المتصفح لا يدعم القراءة الصوتية');return}
  try{S.cancel()}catch(e){}const go=()=>{const parts=Array.isArray(text)?text:[text];const q=[],g=[];
   parts.forEach((p,gi)=>{chunks(p).forEach(c=>{q.push(c);g.push(gi)})});
   if(!q.length){msg('لا يوجد نص للقراءة');return}
   T.q=q;T.g=(groups&&groups.length)?g:null;T.onGroup=(groups&&groups.length)?gi=>groups[gi]():null;T.i=0;T.on=true;T.paused=false;T.title=title||'';ui();bar.querySelector('#tts_m').textContent=voice()?'':'لا يوجد صوت عربي على الجهاز: ثبّت صوتًا عربيًا من إعدادات النطق في الجهاز';next()};
  if(S.getVoices().length)go();else{let d=0;const w=()=>{d=1;S.removeEventListener&&S.removeEventListener('voiceschanged',w);go()};S.addEventListener&&S.addEventListener('voiceschanged',w);setTimeout(()=>{if(!d)w()},1200)}};
 window.ttsStop=stop;
 const st=document.createElement('style');st.textContent='#ttsbar{position:fixed;left:8px;right:8px;bottom:calc(var(--tbh,0px) + 72px);z-index:85;display:none;align-items:center;gap:8px;background:rgba(20,16,31,.96);color:#f3ecd2;border:1px solid #b8902f;border-radius:14px;padding:6px 10px;font:14px Cairo,sans-serif;box-shadow:0 2px 10px #0009}#ttsbar b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px}#ttsbar button{flex:none;min-width:44px;height:40px;border-radius:12px;border:1px solid #b8902f;background:transparent;color:#f3d77a;font-size:18px}#ttsbar select{flex:none;width:auto;min-width:0;height:40px;border-radius:10px;background:#2a1650;color:#f3ecd2;border:1px solid #b8902f;font:inherit}#tts_m{flex:0 0 100%;font-size:12px;color:#ffb3a0}#tts_m:empty{display:none}#ttsbar{flex-wrap:wrap}html.rd #ttsbar{bottom:calc(var(--tbh,0px) + 8px)}.ttsb{min-height:40px;margin:6px 4px 0;border:1px solid #b8902f;background:transparent;color:inherit;border-radius:12px;padding:4px 14px;font:inherit;cursor:pointer}';document.head.appendChild(st);
 const mk=(label,fn)=>{const b=document.createElement('button');b.className='ttsb';b.type='button';b.textContent='🔊 '+label;b.onclick=e=>{e.stopPropagation();fn()};return b};
 let busy=0;const scan=()=>{if(busy)return;busy=1;try{
   const tb=document.getElementById('tfbox');if(tb&&tb.style.display!='none'&&tb.children.length&&!tb.querySelector('.ttsb')&&!/جارٍ تحميل/.test(tb.textContent)){tb.appendChild(mk('استماع للتفسير',()=>{const c=tb.cloneNode(true);c.querySelectorAll('.rdx,.ttsb,button,select').forEach(x=>x.remove());window.__tfPlay(tb,'التفسير')}))}
   const a=document.getElementById('app');if(a){const cs=a.querySelector(':scope>.card:first-child');if(cs&&a.querySelector('.card.ad .adx')&&!cs.querySelector('.ttsb')){const h=cs.querySelector('h3');cs.appendChild(mk('استماع: قراءة النص بصوت الجهاز',()=>ttsSpeak([...a.querySelectorAll('.card.ad .adx')].map(x=>x.textContent).join('. '),h?h.textContent:'الأذكار')))}}
  }finally{busy=0}};
 let tm=0;new MutationObserver(()=>{clearTimeout(tm);tm=setTimeout(scan,150)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style']});
 const _s=window.show;window.show=function(){stop();return _s.apply(this,arguments)};document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('nav button'))stop()},true);
 if(S&&S.getVoices)S.getVoices()}


/* v56y: tafsir side panel (wide desktop only). Shows the tafsir of every ayah on the open page, scrollable, and changes with the page.
   Default book: Al-Muyassar from QuranEnc.com (terms allow republishing unmodified with credit). The other books keep their unverified-licence flag. */
{const R=document.documentElement;const mqD=matchMedia('(hover:hover) and (pointer:fine)');const PW0=380;
 const on=()=>localStorage.getItem('tfp')!=='0',side=()=>localStorage.getItem('tfside')||'l';
 const BK={qe:['التفسير الميسر','qe'],'ar.jalalayn':['تفسير الجلالين','jl']};
 const book=()=>{const b=localStorage.getItem('tfpb')||'qe';return BK[b]?b:'qe'};
 window.__tfside=side;
 /* v56zAD: the side panel is a desktop layout. A phone reports a wide viewport as soon as it turns
   landscape, and he does not want the tafsir beside the mushaf on a phone at all - one button, tap
   it, the sheet opens. So the panel needs a real pointer as well as the width. */
window.__desk=function(){try{return navigator.maxTouchPoints===0||matchMedia('(hover:hover) and (pointer:fine)').matches}catch(e){return false}};
window.__tfpw=w=>{
  if(!(R.classList.contains('rd')&&on()&&w>=1000&&window.__desk()))return 0;
  try{var b=document.getElementById('tfpb');if(b&&!String(b.textContent||'').trim())return 0}catch(e){}
  return PW0};
 const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 let P=null,T=null,tok=0;
 const build=()=>{if(P)return;P=document.createElement('div');P.id='tfp';P.setAttribute('dir','rtl');
  P.innerHTML='<div class=tfph><b id=tfpt2>التفسير</b><select id=tfpsel aria-label="اختيار كتاب التفسير">'+Object.keys(BK).map(k=>`<option value="${k}">${BK[k][0]}</option>`).join('')+'</select><button id=tfpl aria-label="استماع" title="استماع">🔊</button><button id=tfps aria-label="تبديل الجهة" title="تبديل الجهة">الجهة</button><button id=tfpx aria-label="إغلاق" title="إغلاق">إغلاق</button></div><div id=tfpb></div><div id=tfpf></div>';
  document.body.appendChild(P);T=document.createElement('button');T.id='tfpt';T.type='button';T.innerHTML=svgs('trans',16)+'<span>تفسير</span>';document.body.appendChild(T);
  const re=()=>{window.__sv&&window.__sv();draw()};
  P.querySelector('#tfpsel').onchange=e=>{localStorage.setItem('tfpb',e.target.value);draw()};
  P.querySelector('#tfpx').onclick=()=>{localStorage.setItem('tfp','0');re()};
  P.querySelector('#tfps').onclick=()=>{localStorage.setItem('tfside',side()=='l'?'r':'l');re()};
  P.querySelector('#tfpl').onclick=()=>{const c=P.querySelector('#tfpb');window.__tfPlay&&window.__tfPlay(c,'تفسير الصفحة')};
  T.onclick=()=>{localStorage.setItem('tfp','1');re()}};
 const keys=()=>{const s=new Set(),o=[];document.querySelectorAll('#mt .w[data-k]').forEach(w=>{const k=w.dataset.k;if(!s.has(k)){s.add(k);o.push(k)}});return o};
 window.__qeC=window.__qeC||{};
 const qe=async n=>{if(!window.__qeC[n]){window.__qeC[n]=fetch('https://quranenc.com/api/v1/translation/sura/arabic_moyassar/'+n).then(r=>{if(!r.ok)throw new Error('http '+r.status);return r.json()}).then(j=>{const m={};(j.result||[]).forEach(x=>{m[+x.aya]=x});return m}).catch(e=>{delete window.__qeC[n];throw e})}return window.__qeC[n]};
 window.__qeText=async(n,a)=>{const m=await qe(n);const x=m[a];if(!x)return '';return String(x.translation||'')+(x.footnotes?'\n'+String(x.footnotes):'')};
 const getTxt=async(b,n,a)=>{const B=BK[b];
  if(B[1]=='qe'){const m=await qe(n);const x=m[a];if(!x)return '';return String(x.translation||'')+(x.footnotes?'\n'+String(x.footnotes):'')}
  if(B[1]=='jl'){const k='jl'+n;let j=window[k];if(!j){j=(await (await fetch(`${API}/surah/${n}/ar.jalalayn`)).json()).data.ayahs;window[k]=j}return (j[a-1]||{}).text||''}
  return await tfGet(B[2],n,a)};
 const clean=t=>String(t||'').replace(/\s*\[\[[\s\S]*?\]\]/g,'').replace(/<[^>]+>/g,'').trim();
 const draw=async()=>{if(!P)return;const act=R.classList.contains('rd');const w=R.clientWidth||innerWidth;const show=act&&w>=1000&&window.__desk();
  const pOn=show&&on();P.style.display=pOn?'flex':'none';T.style.display=(show&&!on())?'block':'none';
  const sd=side();P.style.left=sd=='l'?'var(--tpLeft,0px)':'auto';P.style.right=sd=='r'?'0':'auto';P.style.borderLeftWidth=sd=='l'?'0':'1px';P.style.borderRightWidth=sd=='l'?'1px':'0';T.style.left=sd=='l'?'var(--tpLeft,0px)':'auto';T.style.right=sd=='r'?'0':'auto';
  if(!pOn)return;const b=book();P.querySelector('#tfpsel').value=b;const ks=keys();const my=++tok;const body=P.querySelector('#tfpb');
  const pg=window.__rp||'';P.querySelector('#tfpt2').textContent='تفسير الصفحة'+(pg?' '+AR(pg):'');
  const src=b=='qe'?'المصدر: موسوعة القرآن الكريم QuranEnc.com (arabic_moyassar). نص مجمع الملك فهد للتفسير الميسر، النسخة 1.0.1 (آخر تحديث 2026-11-09)، دون تعديل.':b=='ar.jalalayn'?'المصدر: Tanzil (تفسير الجلالين). للاستخدام غير التجاري.':'';
  P.querySelector('#tfpf').textContent=src;
  if(!ks.length){body.innerHTML='';return}
  body.innerHTML='<p class=tfpn>جارٍ تحميل التفسير...</p>';
  try{const out=await Promise.all(ks.map(async k=>{const [n,a]=k.split(':').map(Number);let t='';try{t=clean(await getTxt(b,n,a))}catch(e){t=null}return {n,a,t}}));
   if(my!==tok)return;let miss=0,h='';let prevN=0;out.forEach(x=>{if(x.t===null)miss++;
    h+=`<div class=tfpi data-k="${x.n}:${x.a}"><div class=tfpk>${esc(x.n+':'+x.a)} · آية ${AR(x.a)}</div>${x.t===null?'<p class=tfpn>تعذّر تحميل هذه الآية.</p>':x.t?x.t.split(/\n+/).map(p=>'<p>'+esc(p.trim())+'</p>').join(''):'<p class=tfpn>لا يوجد شرح مستقل لهذه الآية في هذا الكتاب.</p>'}</div>`});
   body.innerHTML=h+(miss?'<p class=tfpn>تحتاج إلى اتصال بالإنترنت لتحميل بعض النصوص.</p>':'');body.scrollTop=0}catch(e){if(my===tok)body.innerHTML='<p class=tfpn>تعذّر تحميل التفسير. تحتاج إلى اتصال بالإنترنت.</p>'}};
 /* v56zu: phone tafsir sheet: every ayah of the page as its own block, scrollable, with previous/next */
 let sheetTok=0;
 window.__rdTfSheet=async function(n0,a0){
  const box=document.getElementById('tfbox');if(!box)return;
  /* v80: a press opens, a press on the same ayah closes. */
  if(box.style.display!=='none'&&box.dataset.k===n0+':'+a0){box.style.display='none';box.classList.remove('tfopen');return}
  box.style.display='block';box.dataset.k=n0+':'+a0;box.classList.add('tfopen');
  /* v80: the ayah list was built from #mt .w, the word spans of the reflow layout. On the printed page
     there are no .w spans at all, so the list was one item and both arrows were disabled — that is why
     he could not move between ayat. The page's own ayah bands are the right source in image mode. */
  const ks=(function(){const s=new Set(),o=[];
   document.querySelectorAll('#aylayer .ayband[data-k]').forEach(function(b){const k=b.dataset.k;if(k&&!s.has(k)){s.add(k);o.push(k)}});
   if(!o.length)document.querySelectorAll('#mt .w[data-k]').forEach(function(w){const k=w.dataset.k;if(k&&!s.has(k)){s.add(k);o.push(k)}});
   return o.length?o:[n0+':'+a0]})();
  const bkn=book(),nm=BK[bkn][0];
  box.innerHTML='<div class=tfstick><div class="rdx rdx2"><select id=tfsl aria-label="اختيار التفسير">'+Object.keys(BK).map(k=>'<option value="'+k+'"'+(k==bkn?' selected':'')+'>'+BK[k][0]+'</option>').join('')+'</select><button id=tfprev type=button>السابقة</button><button id=tfnext type=button>التالية</button><button id=tfcl type=button>إغلاق</button></div><b class=tfhd>'+nm+' · الصفحة '+AR(window.__rp||'')+'</b></div><div id=tfbody><p class=tfpn>جارٍ تحميل التفسير...</p></div>';
  window.__tfSheetBottom=()=>{try{const au=document.getElementById('au');const card=au&&au.closest('.card');
   const vis=card&&document.documentElement.classList.contains('rda')&&card.getBoundingClientRect().height>20;
   document.documentElement.style.setProperty('--tfpab',vis?Math.round(card.getBoundingClientRect().height)+'px':'0px')}catch(e){}};
  window.__tfSheetBottom();
  const body=box.querySelector('#tfbody');const my=++sheetTok;
  const i=ks.indexOf(n0+':'+a0);
  const go=d=>{const j=i+d;if(j<0||j>=ks.length)return;const q=ks[j].split(':').map(Number);window.tafsir(q[0],q[1])};
  const sl=box.querySelector('#tfsl');if(sl)sl.onchange=()=>{localStorage.setItem('tfpb',sl.value);window.__rdTfSheet(n0,a0)};
  const cl=box.querySelector('#tfcl');if(cl)cl.onclick=()=>{box.style.display='none'};
  const pv=box.querySelector('#tfprev'),nx=box.querySelector('#tfnext');
  if(pv){pv.onclick=()=>go(-1);pv.disabled=i<=0}
  if(nx){nx.onclick=()=>go(1);nx.disabled=i<0||i>=ks.length-1}
  try{const out=await Promise.all(ks.map(async k=>{const q=k.split(':').map(Number);let t=null;try{t=clean(await getTxt(bkn,q[0],q[1]))}catch(e){}return {n:q[0],a:q[1],t}}));
   if(my!==sheetTok)return;
   body.innerHTML=out.map(x=>'<div class="tfpi'+(x.n+':'+x.a==n0+':'+a0?' cur':'')+'" data-k="'+x.n+':'+x.a+'"><div class=tfpk>آية '+AR(x.a)+'</div>'+(x.t?x.t.split(/\n+/).filter(Boolean).map(p=>'<p>'+esc(p)+'</p>').join(''):'<p class=tfpn>لا يوجد شرح مستقل لهذه الآية في هذا الكتاب.</p>')+'</div>').join('');
   const st=box.querySelector('.tfstick');const sh=st?Math.round(st.getBoundingClientRect().height):0;
   const cur=body.querySelector('.tfpi.cur');
   window.__tfSheetBottom();
   /* v56zw: rect-based scroll (works at any width/wrap), then keep the tapped ayah's end above the player */
   try{if(cur){const b0=box.getBoundingClientRect(),c0=cur.getBoundingClientRect();
     box.scrollTop+=Math.round(c0.top-(b0.top+sh+6));
     const b1=box.getBoundingClientRect(),c1=cur.getBoundingClientRect(),lim=b1.bottom-8;
     if(c1.height<=lim-(b1.top+sh+6)&&c1.bottom>lim){box.scrollTop+=Math.round(c1.bottom-lim)}}}catch(e){}
  }catch(e){body.innerHTML='<p class=tfpn>تعذّر تحميل التفسير. تحتاج إلى اتصال بالإنترنت.</p>'}
 };
 window.tfpDraw=()=>{build();window.__sv&&window.__sv();draw()};
 const st=document.createElement('style');st.textContent=`#tfp{position:fixed;top:0;bottom:0;width:var(--tpw,380px);z-index:60;display:none;flex-direction:column;background:#0d4a34;color:#f6efd8;border:0 solid #b8902f;font-family:Cairo,sans-serif}.tfph{display:flex;align-items:center;gap:6px;padding:8px 10px;border-bottom:1px solid #b8902f;flex:none}.tfph b{flex:1;min-width:0;font-size:15px;color:#f3d77a}.tfph select{max-width:130px;height:36px;border-radius:8px;background:rgba(0,0,0,.25);color:inherit;border:1px solid #b8902f;font:inherit;font-size:13px}.tfph button{width:36px;height:36px;border-radius:8px;border:1px solid #b8902f;background:transparent;color:#f3d77a;font-size:16px;cursor:pointer}#tfpb{flex:1;overflow-y:auto;padding:8px 14px 20px;font-family:Cairo,Amiri,'Noto Naskh Arabic',sans-serif;font-size:19px;line-height:2}.tfpi{padding:6px 0 10px;border-bottom:1px solid rgba(184,144,47,.35)}.tfpk{font:700 13px Cairo,sans-serif;color:#f3d77a;margin-bottom:2px}#tfpb p{margin:0 0 6px}#tfpb .tfpn{font:13px Cairo,sans-serif;opacity:.85}#tfpf{flex:none;padding:6px 12px;border-top:1px solid #b8902f;font:12px/1.6 Cairo,sans-serif;opacity:.9}#tfpt{position:fixed;top:8px;z-index:60;display:none;border:1px solid #b8902f;background:rgba(13,74,52,.96);color:#f3d77a;border-radius:10px;padding:6px 12px;font:700 14px Cairo,sans-serif;cursor:pointer}body.pn #tfp{background:#14181e;color:#eeeae0}body.pn #tfpt{background:#14181e}body.pd #tfp{background:#fffdf3;color:#0d2230;border-color:#1f8a5b}body.pd .tfph b,body.pd .tfpk,body.pd .tfph button,body.pd #tfpt{color:#14532d}body.pd #tfpt{background:#fffdf3}body.pp #tfp{background:#140b26;color:#f3ecd2}body.pp #tfpt{background:#140b26}html.tfp.rd body .mframe.q{left:var(--pcx,50%)!important}`;document.head.appendChild(st);
 const _mp=window.mpage;window.mpage=async function(){const r=await _mp.apply(this,arguments);try{window.tfpDraw()}catch(e){}return r};
 addEventListener('resize',()=>setTimeout(()=>{try{window.tfpDraw()}catch(e){}},300));
}

/* v56zy: the owner's own frames. Full-page ornament with a transparent window. The page box is sized in
   JS (page keeps the art aspect on wide screens, fills the width on phones), the frame covers it, and the
   text box is placed on the measured window. CSS is injected last so it wins over the frames block. */
{const AW=1792,AH=2560;
 const FRM={fz:{img:'frames/fA.webp',win:[246,755,1546,1894],cap:[307,154,1485,384],cart:[460,274,1342,433],plL:[208,13,580,113],plR:[1214,13,1586,113],dark:1},
            fb:{img:'frames/fB.webp',win:[156,393,1641,2440],cap:[745,121,1057,307],topt:383},
            fg:{img:'frames/fC.webp',win:[156,142,1641,2440]}};
 if(!document.getElementById('zycss')){const st=document.createElement('style');st.id='zycss';
  const ZY=`
html.rd body .mframe.q{position:fixed!important;left:var(--pcx,50%)!important;inset:auto!important;margin:0!important;
 background-origin:border-box!important;background-clip:border-box!important;padding:0!important;
 transform:translateX(-50%)!important;min-height:0!important;padding:0!important;box-sizing:border-box!important;
 border:0!important;border-image:none!important;background-color:transparent!important;
 background-repeat:no-repeat!important;box-shadow:none!important;overflow:visible!important}
html.rd body .mframe.q .mtext2{position:absolute!important;margin:0!important;padding:0!important;
 display:flex!important;flex-direction:column!important;justify-content:space-between!important;overflow:hidden!important}
html.rd body .mframe.q .mhead,html.rd body .mframe.q .mleg,html.rd body .mframe.q .mtext2>.sbn:first-of-type,
html.rd body .mframe.q .tabR,html.rd body .mframe.q .tabL{display:none!important}
html.rd body .mframe.q .opname{position:absolute!important;display:none!important;align-items:center!important;
 justify-content:center!important;overflow:hidden!important;pointer-events:none!important;left:0;top:0}
html.rd body .mframe.q.fb .opname{display:flex!important}
html.rd body .mframe.q .opname b{font-family:'Amiri',serif!important;font-weight:700!important;line-height:1!important;
 white-space:nowrap!important;color:#f3d77a!important}
/* v56zU: in day mode the band is cream, so a pale-gold oval label is unreadable. The label takes the
   same ink as the verse text in every light palette. */
html.rd body.pd .mframe.q .opname b,html.rd body.pe .mframe.q .opname b{color:#0d2230!important}
html.rd body .mframe.q .ptab{position:absolute!important;display:flex!important;align-items:center!important;
 justify-content:center!important;box-sizing:border-box!important;overflow:hidden!important;pointer-events:none!important;
 background:linear-gradient(#f3dd9a,#d9b563 55%,#b98f38)!important;border:1px solid #8a6a1f!important;border-radius:3px!important;
 color:#3a2a08!important;font-family:'Amiri',serif!important;font-weight:700!important;line-height:1!important;
 white-space:nowrap!important;padding:0 2px!important;text-shadow:0 1px 0 rgba(255,255,255,.35)!important}
html.rd body .mframe.q .mpn{position:absolute!important;margin:0!important;text-align:center!important;
 font-size:12px!important;opacity:.85}
`;
  st.textContent=ZY.replace(/html\.rd/g,'html.zyf.rd');
  document.body.appendChild(st);}
  window.__arch=null;   /* his arch window is a plain rectangle: no per-line profile */
 /* v56zy: the frames are for portrait. In landscape a height-fitted page leaves ~6px text, so there the
    frame is switched off and the reader falls back to the app's own reflow layout (as in v56zx). */
 window.zyMode=function(){const R=document.documentElement;const land=innerHeight<=620&&innerWidth>innerHeight+24;const fr=frame();
  if(land){R.classList.remove('zyf');
   if(fr){fr.classList.remove('fz','fb','fg');
    ['width','height','top','left','transform','margin','background-image','background-size','background-position'].forEach(k=>fr.style.removeProperty(k));}
   document.querySelectorAll('.mframe.q .opname,.mframe.q .mpn').forEach(e=>{e.style.display='none'});/* v56zM: leave nothing of the arch frame's inline label geometry behind for the reflow layout */document.querySelectorAll('.mframe.q .mhead').forEach(e=>{['left','top','width','height','overflow','display','box-sizing','margin','padding','max-width','border','background'].forEach(k=>e.style.removeProperty(k));const sp=e.querySelector('span');if(sp)['font-size','overflow','text-overflow','white-space','padding','border','background','line-height','max-width'].forEach(k=>sp.style.removeProperty(k));});
   try{window.onresize&&window.onresize()}catch(e){}
   return 'land';}
  R.classList.add('zyf');
  document.querySelectorAll('.mframe.q .opname,.mframe.q .mpn').forEach(e=>{e.style.removeProperty('display')});
  if(fr&&!fr.classList.contains('fz')&&!fr.classList.contains('fb')&&!fr.classList.contains('fg')){
   const p=+window.__rp||0;fr.classList.add((p==1||p==2)?'fz':((window.__isOpen&&window.__isOpen(p))?'fb':'fg'));}
  return 'port';};
 const frame=()=>document.querySelector('.mframe.q');
 window.frSize=function(){const fr=frame();if(!fr)return null;
  const rd=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--rdh'))||0;
  const vh=(window.visualViewport&&window.visualViewport.height)||innerHeight;const Hav=Math.max(240,Math.round(vh-rd-4)),Wav=innerWidth-4;
  const k=fr.classList.contains('fz')?'fz':(fr.classList.contains('fb')?'fb':'fg');
  /* v56zz: plain and banded frames are shown whole (fitted by width on a narrow screen), so the ornament
     border is never cropped and the text sits inside the inner opening. The arch fills the height,
     because its opening is only 39% of the art width and a width fit leaves it unreadably narrow. */
  /* v56zN: one page box for every frame class: the printed mushaf's own aspect, fitted inside the
     viewport both ways. Turning a page can no longer change the size or shape of the page. */
  let W,H;
  /* v56zAD: beside the tafsir panel the page keeps its fixed design width, and the panel's own stylesheet
     sized the frame to it while the fit still measured the free space. The two disagreed, the art window
     was placed for a wider box, and the text ran onto the gold band. One width now, used by both. */
  {const TF=document.documentElement.classList.contains('tfp');
   W=TF?Math.min(560,Wav,Math.round(Hav*AW/AH)):Math.min(Wav,Math.round(Hav*AW/AH));H=Math.round(W*AH/AW);
   try{document.documentElement.style.setProperty('--zw',W+'px')}catch(e){}
   window.__zyBox={W:W,H:H,bord:0,k:k};}
  /* v56zU: the day-mode mushaf page is sky blue (#dcf0fb), set inline so no stylesheet rule can win.
     Green, night and purple keep the transparent page they have today. */
  try{if(document.body.classList.contains('pd')||document.body.classList.contains('pe'))
      fr.style.setProperty('background-color','#dcf0fb','important');
     else fr.style.removeProperty('background-color');}catch(e){}
  fr.style.setProperty('width',W+'px','important');
  fr.style.setProperty('height',H+'px','important');
  fr.style.setProperty('top',Math.round(rd+2+Math.max(0,(Hav-H)/2))+'px','important');
  fr.style.setProperty('left','var(--pcx,50%)','important');
  fr.style.setProperty('transform','translateX(-50%)','important');
  fr.style.setProperty('margin','0','important');
  return {W:W,H:H};};
 window.frFit=function(){const fr=frame();if(!fr)return null;
  const B=window.__zyBox||{};const k=B.k||(fr.classList.contains('fz')?'fz':(fr.classList.contains('fb')?'fb':'fg'));
  const F=FRM[k];let W=B.W||fr.clientWidth,H=B.H||fr.clientHeight;if(!W||!H)return null;
  const rdv=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--rdh'))||0;
  const vhv=(window.visualViewport&&window.visualViewport.height)||innerHeight;
  const Hav=Math.max(240,Math.round(vhv-rdv-4)),Wav=innerWidth-4;
  let sc,ox=0,oy=0,bord=B.bord||0;
  if(k=='fz'){/* v56zN: the arch frame uses the same fixed page box as every other frame: the art is
     fitted inside it at its own proportions, never stretched to the screen height. */
   W=(document.documentElement.classList.contains('tfp')?Math.min(560,Wav,Math.round(Hav*AW/AH)):Math.min(Wav,Math.round(Hav*AW/AH)));H=Math.round(W*AH/AW);sc=W/AW;
   fr.style.setProperty('width',W+'px','important');fr.style.setProperty('height',H+'px','important');
   fr.style.setProperty('top',Math.round(rdv+2+Math.max(0,(Hav-H)/2))+'px','important');
   try{document.documentElement.style.setProperty('--zw',W+'px')}catch(e){}
   window.__zyBox={W:W,H:H,bord:0,k:k};}
  else{/* v56zD: plain and banded frames are always shown whole: the box is rebuilt from the live
     viewport at the art's own aspect, so the ornament, the tabs and the corners can never be cropped. */
   W=(document.documentElement.classList.contains('tfp')?Math.min(560,Wav,Math.round(Hav*AW/AH)):Math.min(Wav,Math.round(Hav*AW/AH)));H=Math.round(W*AH/AW);sc=W/AW;
   fr.style.setProperty('width',W+'px','important');fr.style.setProperty('height',H+'px','important');
   fr.style.setProperty('top',Math.round(rdv+2+Math.max(0,(Hav-H)/2))+'px','important');
   try{document.documentElement.style.setProperty('--zw',W+'px')}catch(e){}
   window.__zyBox={W:W,H:H,bord:0,k:k};}
  fr.style.setProperty('background-image','url('+F.img+')','important');
  fr.style.setProperty('background-size',(AW*sc)+'px '+(AH*sc)+'px','important');
  fr.style.setProperty('background-position',(ox-bord)+'px '+(oy-bord)+'px','important');
  fr.style.setProperty('background-repeat','no-repeat','important');
  fr.style.setProperty('background-origin','border-box','important');
  fr.style.setProperty('background-clip','border-box','important');
  fr.style.setProperty('padding','0','important');
  const IN=8,EW=W-2*bord,EH=H-2*bord;
  /* v56zAD: on a wide page the last line's descenders reached the dotted border of the frame. The text
     box now keeps a margin above and below that grows with the page, so the bottom line always has a
     clear gap under it. Narrow pages already have their gap and are left exactly as they were. */
  const VD=W>480?Math.round(W*0.032):0;
  const x0=Math.max(0,Math.min(EW,ox+F.win[0]*sc+IN-bord)),y0=Math.max(0,Math.min(EH,oy+F.win[1]*sc+IN-bord+VD));
  const x1=Math.max(x0+40,Math.min(EW,ox+F.win[2]*sc-IN-bord)),y1=Math.max(y0+40,Math.min(EH,oy+F.win[3]*sc-IN-bord-VD));
  const mt=fr.querySelector('.mtext2');
  if(mt){mt.style.position='absolute';mt.style.left=Math.round(x0)+'px';mt.style.top=Math.round(y0)+'px';
   mt.style.boxSizing='border-box';mt.style.minHeight='0';mt.style.maxHeight='none';mt.style.paddingBottom='0';
   const bw=Math.max(40,Math.round(x1-x0)),bh=Math.max(40,Math.round(y1-y0));
  mt.style.width=bw+'px';mt.style.height=bh+'px';window.__boxW=bw;window.__boxH=bh;}
  const op=fr.querySelector('.opname');
  if(op&&F.cap){op.style.setProperty('left',Math.max(0,ox+F.cap[0]*sc)+'px','important');
   op.style.setProperty('top',Math.max(0,oy+F.cap[1]*sc)+'px','important');
   op.style.setProperty('width',Math.round((F.cap[2]-F.cap[0])*sc)+'px','important');
   op.style.setProperty('height',Math.round((F.cap[3]-F.cap[1])*sc)+'px','important');
   const b=op.querySelector('b');if(b){
    /* v56zz: the cartouche is small on a phone, so it carries the surah name alone (no "سُورَةُ") and
       keeps at least 14px; the art is scaled up behind it only if the name still does not fit. */
    if(b.dataset.full==null)b.dataset.full=b.textContent;
    const short=b.dataset.full.replace(/^\s*سُورَةُ\s*/,'').replace(/^\s*سورة\s*/,'').trim();
    b.textContent=short;
    /* v56zF: the name is auto-fitted to the cartouche: its ink must clear the oval on all four
       sides, and it is centred on its ink, not on the em box. */
    b.style.lineHeight='1';b.style.paddingTop='0';b.style.transform='';
    const inkm=()=>{const r=document.createRange();r.selectNodeContents(b);return r.getBoundingClientRect()};
    const opR=op.getBoundingClientRect();
    const maxW=opR.width*0.86,maxH=opR.height*0.92;
    let f=Math.max(9,Math.round(opR.height*0.48));b.style.fontSize=f+'px';
    let g=inkm();
    if(g.width>1&&g.height>1){const kk=Math.min(maxW/g.width,maxH/g.height);if(kk<1){f=Math.max(8,Math.floor(f*kk*100)/100);b.style.fontSize=f+'px';}}
    g=inkm();const dy=(opR.top+opR.height/2)-(g.top+g.height/2);
    if(Math.abs(dy)>0.4)b.style.transform='translateY('+dy.toFixed(2)+'px)';
    if(F.dark)b.style.color='#14532d';}}
  /* v56zM: the arch frame's name is placed on the art's own cartouche, measured in the art's pixel
     grid, never on percentages of the frame box. The art is cover-fitted, so a percentage of the frame
     is not a point on the art, and at some sizes the label landed off its plaque. The name is fitted
     inside the plaque with padding and clipped by it; if it cannot fit it is hidden - an empty plaque
     is acceptable, a stray letter is not. */
  if(k=='fz'){
   fr.querySelectorAll('#ptabR,#ptabL,.ptab,.opname').forEach(e=>e.remove());
   const mh=fr.querySelector('.mhead');
   if(mh){
    if(!F.cart){mh.style.setProperty('display','none','important');}
    else{
     const C=F.cart;
     const Wd=Math.max(24,Math.round((C[2]-C[0])*sc)),Ht=Math.max(12,Math.round((C[3]-C[1])*sc));
     const st=mh.style;
     st.setProperty('left',Math.round(ox+C[0]*sc)+'px','important');
     st.setProperty('top',Math.round(oy+C[1]*sc)+'px','important');
     st.setProperty('width',Wd+'px','important');st.setProperty('height',Ht+'px','important');
     st.setProperty('margin','0','important');st.setProperty('padding','0','important');
     st.setProperty('max-width','none','important');st.setProperty('display','flex','important');
     st.setProperty('align-items','center','important');st.setProperty('justify-content','center','important');
     st.setProperty('overflow','hidden','important');st.setProperty('border','0','important');
     st.setProperty('background','none','important');st.setProperty('box-sizing','border-box','important');
     const sps=mh.querySelectorAll('span');
     for(let i=1;i<sps.length;i++)sps[i].style.setProperty('display','none','important');
     const sp=sps[0];
     if(sp){
      if(sp.dataset.full==null)sp.dataset.full=sp.textContent;
      sp.style.setProperty('white-space','nowrap','important');
      sp.style.setProperty('overflow','hidden','important');
      sp.style.setProperty('text-overflow','clip','important');
      sp.style.setProperty('padding','0','important');sp.style.setProperty('border','0','important');
      sp.style.setProperty('background','none','important');sp.style.setProperty('line-height','1','important');
      sp.style.setProperty('max-width','none','important');
      const inkm=()=>{const r=document.createRange();r.selectNodeContents(sp);return r.getBoundingClientRect()};
      const availW=Math.max(12,Wd*0.86),availH=Math.max(8,Ht*0.72);
      /* v56zN: shrink in a loop until the ink clears the plaque on all four sides. One scale step
         was not enough at small plaque sizes and left the name hidden on a phone. */
      const fitTo=(txt,minF)=>{sp.textContent=txt;sp.style.setProperty('font-size','','important');
       /* the plaque's own CSS sets the span size with !important, so every write here must carry it
          too or the size never changes and the name is hidden at every plaque size. */
       let f=Math.max(minF,availH);sp.style.setProperty('font-size',f+'px','important');
       for(let i=0;i<12;i++){
        const g=inkm();
        if(!(g.width>1)||!(g.height>1))return false;
        if(g.width<=availW+0.6&&g.height<=availH+0.6)return true;
        const kk=Math.min(availW/g.width,availH/g.height);
        if(!(kk>0)||f<=minF+0.05)break;
        f=Math.max(minF,f*kk*0.97);sp.style.setProperty('font-size',f.toFixed(2)+'px','important');
       }
       return false};
      let ok=fitTo(sp.dataset.full,9);
      if(!ok){const nm=sp.dataset.full.split('\u00b7')[0].trim();if(nm&&nm!==sp.dataset.full)ok=fitTo(nm,9);}
      if(!ok){mh.style.setProperty('display','none','important');sp.dataset.hidden='1';}
      else{delete sp.dataset.hidden;}
     }
     /* v56zN: the two corner plaques carry the running heads, name left and juz right, as he asked.
        The label sits inside the plaque's measured rect, is fitted to it and clipped by it; a label
        that cannot fit is not drawn, so a plaque is never left with a stray letter on it. */
     const sp0=mh.querySelector('span');
     const sp1=mh.querySelectorAll('span')[1];
     const nm0=sp0?String(sp0.dataset.full||sp0.textContent).split('\u00b7')[0].replace(/^\s*\u0633\u064f\u0648\u0631\u064e\u0629\u064f\s*/,'').replace(/^\s*\u0633\u0648\u0631\u0629\s*/,'').trim():'';
     const jz0=sp1?sp1.textContent.replace(/^\s*\u0627\u0644\u062c\u0632\u0621\s*/,'').trim():'';
     const mkp=id=>{let e=fr.querySelector('#'+id);if(!e){e=document.createElement('div');e.id=id;e.className='ptab';fr.appendChild(e);}return e;};
     const putP=(e,txt,rect)=>{
      if(!rect||!txt){if(e)e.style.setProperty('display','none','important');return;}
      /* v56zU: the arch plaque gets the same label as every other plaque - the name without harakat,
         one line, centred, its size a fixed share of the plaque so the clearance above and below matches
         the reader's pill, and shrunk by its own laid-out width so a long name never clips. The old fit
         measured a line box taller than the glyphs, so it shrank the label to the floor and still sat it
         tight against the top edge. */
      const lab=String(txt).replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'')
        .replace(/\u0671/g,'\u0627').replace(/\s+/g,' ').trim();
      const pw=(rect[2]-rect[0])*sc,ph=(rect[3]-rect[1])*sc,st=e.style;
      st.setProperty('left',Math.round(ox+rect[0]*sc)+'px','important');
      st.setProperty('top',Math.round(oy+rect[1]*sc)+'px','important');
      st.setProperty('width',Math.max(10,Math.round(pw))+'px','important');
      st.setProperty('height',Math.max(8,Math.round(ph))+'px','important');
      st.setProperty('display','flex','important');st.setProperty('align-items','center','important');
      st.setProperty('justify-content','center','important');st.setProperty('overflow','hidden','important');
      st.setProperty('padding','0','important');st.setProperty('box-sizing','border-box','important');
      st.setProperty('background','none','important');st.setProperty('border','0','important');
      st.setProperty('font-family',"'Amiri',serif",'important');st.setProperty('font-weight','700','important');
      st.setProperty('line-height','1','important');st.setProperty('white-space','nowrap','important');
      let sp=e.firstElementChild;
      if(!sp||sp.tagName!=='SPAN'){e.textContent='';sp=document.createElement('span');e.appendChild(sp);}
      sp.textContent=lab;sp.style.display='block';sp.style.lineHeight='1';sp.style.whiteSpace='nowrap';
      const avW=Math.max(8,pw*0.86);
      let f=Math.max(6,Math.round(ph*0.52*100)/100);
      st.setProperty('font-size',f+'px','important');
      for(let i=0;i<10;i++){if(sp.scrollWidth<=avW||f<=6)break;
       f=Math.max(6,Math.floor(f*(avW/Math.max(1,sp.scrollWidth))*100)/100);st.setProperty('font-size',f+'px','important');}
     };
     putP(mkp('ptabL'),nm0,F.plL);putP(mkp('ptabR'),'\u0627\u0644\u062c\u0632\u0621 '+jz0,F.plR);
     try{if(document.querySelector('.mframe.q.mimgp')){document.querySelectorAll('#ptabL,#ptabR').forEach(function(e){e.remove()})}}catch(e){}
    }
   }
  }
  /* v56zD: on the plain frame the two gold tabs carry the surah name (right) and the juz (left),
     as on every Madinah page, not only on surah openings. */
  if(k=='fg'||k=='fb'){
   const mh=fr.querySelector('.mhead');let nm='',jz='',ty='';
   if(mh){const sp=mh.querySelectorAll('span');
    nm=(sp[0]?sp[0].textContent:'').split('·')[0].replace(/^\s*سُورَةُ\s*/,'').replace(/^\s*سورة\s*/,'').trim();
    ty=(sp[0]&&sp[0].textContent.split('·')[1])?sp[0].textContent.split('·')[1].trim():'';
    jz=(sp[1]?sp[1].textContent:'').split('·')[0].replace(/^\s*الجزء\s*/,'').trim();}
   const mk=id=>{let e=fr.querySelector('#'+id);if(!e){e=document.createElement('div');e.id=id;e.className='ptab';fr.appendChild(e);}return e;};
   const R=mk('ptabR'),L=mk('ptabL');
   /* v56zE: one node carries the label; the markup's .tabR/.tabL are removed so nothing else can
      report a second, different size for the same visible pill. */
   fr.querySelectorAll('.tabR,.tabL').forEach(e=>e.remove());
   /* the tab rects are in the art's own pixel grid (1080x1543); the fit uses the 1792x2560 design grid */
   const K=1792/1080;
   /* v56zU: the pill carries one label and nothing else. Two faults were visible on the reader:
      the name still carried its harakat - the wasla over the alef read as a small superscript and was cut by
      the pill's top edge - and the label was centred on its line box instead of on its ink, so the word sat
      low with the marks against the border. The label is now set without harakat, as the printed plaque is,
      and both the fit and the centring use the ink box measured on a canvas, so nothing is ever clipped. */
   const CLEAN=t=>String(t||'').replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'')
     .replace(/\u0671/g,'\u0627').replace(/\s+/g,' ').trim();
   const geo=(x0,x1)=>{const pw=Math.max((x1-x0)*K*sc*1.06,46*K*sc), ph=Math.max(22*(sc/0.2277),46*K*sc*1.30);
     const cxm=((x0+x1)/2)*K*sc, cym=(31.5*K)*sc;
     return {pw:pw,ph:ph,left:cxm-pw/2,top:cym-ph/2};};
   const draw=(e,lab,x0,x1,f0)=>{const g=geo(x0,x1);
     e.style.left=g.left.toFixed(1)+'px';e.style.top=g.top.toFixed(1)+'px';
     e.style.width=g.pw.toFixed(1)+'px';e.style.height=g.ph.toFixed(1)+'px';
     e.style.background='linear-gradient(#f8ecc4,#e4c87e)';e.style.border='1px solid #a67c1f';
     e.style.borderRadius='5px';e.style.boxShadow='0 1px 2px rgba(0,0,0,.35)';
     e.style.display='flex';e.style.alignItems='center';e.style.justifyContent='center';
     e.style.fontFamily="'Amiri',serif";e.style.fontWeight='700';e.style.lineHeight='1';e.style.padding='0';
     let s=e.firstElementChild;if(!s||s.tagName!=='SPAN'){e.textContent='';s=document.createElement('span');e.appendChild(s);}
     s.textContent=lab;s.style.display='block';s.style.lineHeight='1';s.style.whiteSpace='nowrap';
     /* the label is fitted to the pill by its own laid-out width, then centred on the pill's height;
        it shrinks rather than clipping, and nothing is left touching the border */
     let f=f0;e.style.fontSize=f+'px';
     for(let n=0;n<10;n++){if(s.scrollWidth<=g.pw*0.86||f<=6)break;
       f=Math.max(6,Math.floor(f*(g.pw*0.86/Math.max(1,s.scrollWidth))*100)/100);e.style.fontSize=f+'px';}
     return f;};
   /* v56zN: his Dec 3 rule - surah name in the top-LEFT box, juz in the top-RIGHT box.
      v56zO: on the banded frame the name also lives in the band's own oval, so the left pill carries the
      revelation type there instead of repeating the name. */
   /* his 3:24 rule: the name goes in the top-left plaque on every page, so the plaque means the same
      thing when he flips through; on the banded frame it repeats the oval's name rather than the type. */
   const labL=CLEAN(nm), labR=CLEAN('الجزء '+jz);
   const f0=Math.max(7,Math.round(sc<0.20?10:52*sc));
   const fL=draw(L,labL,130,341,f0);
   const fR=draw(R,labR,738,948,f0);
   /* one size for both pills, so the name and the juz always match */
   const fP=Math.min(fL,fR);
   if(fP<fL||fP<fR){L.style.fontSize=fP+'px';R.style.fontSize=fP+'px';}
  }
  /* v56zD: page 1 and 2 carry few lines in the arch window; spread them to fill it, as the printed page does */
  if(k=='fz'){const lns=[...fr.querySelectorAll('.mtext2 .ln')];
   if(lns.length>1){const fs0=parseFloat(getComputedStyle(lns[0]).fontSize)||16;
    const lh=Math.max(1.5,Math.min(3.4,((y1-y0)/lns.length)/fs0));
    lns.forEach(l=>l.style.lineHeight=lh.toFixed(3));}}
  /* v56zO: the basmala is one unbroken line. It never wraps; if it does not fit the column its own
     size is reduced until it does. */
  {const bs=fr.querySelector('.mtext2 .ml.bsm');
   if(bs){bs.style.setProperty('white-space','nowrap','important');
    const col=(fr.querySelector('.mtext2')||fr).clientWidth;
    let f=parseFloat(getComputedStyle(bs).fontSize)||16;
    for(let i=0;i<14;i++){bs.style.setProperty('font-size',f+'px','important');
     if(bs.scrollWidth<=col+1||f<=7)break;f=Math.max(7,f*(col/Math.max(1,bs.scrollWidth))*0.99);}
    bs.style.setProperty('font-size',f.toFixed(2)+'px','important');}}
  const pn=fr.querySelector('.mpn');
  if(pn){const room=H-y1;if(room>10){pn.style.display='';pn.style.left=Math.round(x0)+'px';
    pn.style.width=Math.round(x1-x0)+'px';pn.style.top=Math.round(y1+8)+'px';pn.style.bottom='auto';
    pn.style.fontSize='12px';pn.style.fontWeight='700';pn.style.color='#4a3208';pn.style.opacity='1';}
   else pn.style.display='none';}
  window.__zyGeo={sc:sc,ox:ox,oy:oy,bord:bord,y0:y0,h:y1-y0,IN:IN,fz:(k=='fz'),kind:k};
  return {k:k,sc:sc,box:[Math.round(x0),Math.round(y0),Math.round(x1-x0),Math.round(y1-y0)]};};
 window.guardOverflow=function(){try{const fr=document.querySelector('.mframe.q');if(!fr)return 0;
  const mt=fr.querySelector('.mtext2');if(!mt)return 0;const M=mt.getBoundingClientRect();const cw=M.width;if(!cw)return 0;
  const lns=[].slice.call(mt.querySelectorAll(':scope > .ln'));let worst=0;
  lns.forEach(l=>{const ws=l.querySelectorAll('.w');if(!ws.length)return;
   const f=ws[0].getBoundingClientRect(),z=ws[ws.length-1].getBoundingClientRect();
   const over=Math.max(M.left-f.left,z.right-M.right,0);if(over>worst)worst=over});
  if(worst<=0.5)return 0;
  /* v56zU: only the font size is touched. No flex, gap or letter-spacing write: those re-flow the line
     and can stack the words, which is exactly what broke page 1. */
  const k=Math.max(0.6,1-worst/cw);
  lns.forEach(l=>{const f=parseFloat(getComputedStyle(l).fontSize)||12;
   l.style.setProperty('font-size',(f*k).toFixed(2)+'px','important')});
  return Math.round(worst)}catch(e){return 0}};
 window.frScale=function(){if(window.__fontsReady===false)return 1;const fr=frame();if(!fr)return 1;const mt=fr.querySelector('.mtext2');if(!mt)return 1;
  /* v56zE: never divide by the scrollWidth of the transformed element. Reset the transform first,
     measure layout boxes only, clamp the scale at 1, and skip the write when nothing changed. */
  if(mt.style.transform&&mt.style.transform!=='none')mt.style.transform='';
  mt.style.transformOrigin='right top';
  const cw=mt.clientWidth,ch=mt.clientHeight;
  let sw=0,sh=0;
  mt.querySelectorAll(':scope > .ln,:scope > .sbn,:scope > .bsm').forEach(r=>{const w=r.scrollWidth;if(w>sw)sw=w;sh+=r.offsetHeight});
  if(!cw||!ch)return 1;
  let k=1;if(sw>cw+1)k=Math.min(k,cw/sw);if(sh>ch+1)k=Math.min(k,ch/sh);
  k=Math.max(0.62,Math.min(1,k));k=Math.round(k*10000)/10000;
  const cur=parseFloat(mt.dataset.k||'1');
  if(k<0.9995&&Math.abs(k-cur)>0.002){mt.style.transform='scale('+k.toFixed(4)+')';mt.dataset.k=k.toFixed(4);}
  else if(k>=0.9995){mt.dataset.k='1';mt.style.transform='';}
  return k;};
/* v56zG: the block's box on the art is computed here and only here, and gridFit calls it before it
   measures. Before this the box was set by __vbal after a first gridFit had already measured the old
   height, so a page could be fitted twice at two different heights - that was the second size the
   reviewer caught. One box, then one fit, in that order, every time. */
window.__unflushRow=function(r){if(r.dataset.nl){delete r.dataset.nl;r.style.display='';r.style.justifyContent='';r.style.gap=''}if(r.dataset.fl){r.style.display='block';r.style.justifyContent='';r.style.gap='';delete r.dataset.fl}};
window.__unflush=function(m){if(m)m.querySelectorAll('.ln[data-fl]').forEach(window.__unflushRow)};
/* v56zAE: a short line keeps its natural word gaps (no space-between), right-aligned, or centred on the arch pages */
window.__natLine=function(r,center){r.style.display='flex';r.style.justifyContent=center?'center':'flex-start';r.style.gap='.22em';r.dataset.nl='1'};
window.__flushLines=function(mt){if(window.__vbaling)return;const fr=document.querySelector('.mframe.q');if(!fr||!mt)return;if(fr.classList.contains('fz'))return;
 const rows=[...mt.querySelectorAll(':scope > .ln')];const Wc=mt.clientWidth;if(!Wc)return;
 /* v56zAD: the lines are justified here, last, once the fit has settled. Kashida is added at the same
    preferred points as the page's own pass until the words nearly reach the column, and the small
    remainder is spread over the word gaps. A line that is much shorter than the column (end of a surah,
    a basmala) is left exactly as it was. No letter is stretched.
    v56zAF: the decisions are the same, but the widths are read in batches. The old body read a rect per
    word after every write, which forced a full layout for each word - about 430 reads and 30 layouts per
    call, eight calls per page turn. Now: every write, then one read of all rows, then the same decisions. */
 const sc=(fr.offsetWidth?fr.getBoundingClientRect().width/fr.offsetWidth:1)||1;
 const sumOf=function(r){let t=0;r.querySelectorAll('.w').forEach(function(w){t+=w.getBoundingClientRect().width/sc});return t};
 const J=[];
 rows.forEach(function(r){window.__unflushRow(r);const nw=r.querySelectorAll('.w').length;if(nw<2)return;
  const fs=parseFloat(r.style.fontSize)||parseFloat(getComputedStyle(r).fontSize)||16;
  const had=r.querySelectorAll('.kx').length;const keep=had?r.innerHTML:null;if(had)window.kClear(r);
  J.push({r:r,nw:nw,fs:fs,keep:keep});});
 if(!J.length)return;
 /* first batch: the natural width of every row, one layout for the whole page */
 J.forEach(function(j){j.sum=sumOf(j.r)});
 /* plan and write, no reads in this loop */
 J.forEach(function(j){const r=j.r;const slack=Wc-j.sum;
  if(slack>Wc*.30||slack<0){if(j.keep!==null)r.innerHTML=j.keep;j.late=1;return}
  /* the bar width is probed on the first row that needs it, exactly as before, because it is taken
     at that row's font size and then cached for the page */
  if(!window.__ktw){const pr=document.createElement('span');pr.className='kx';pr.dataset.k='\u0640'.repeat(10);r.appendChild(pr);window.__ktw=pr.getBoundingClientRect().width/sc/10/j.fs;pr.remove()}
  const tw=window.__ktw*j.fs;
  if(tw>0.5){
   const ws=[...r.querySelectorAll('.w:not(.e)')].filter(w=>w.childNodes.length==1&&w.firstChild.nodeType===3).map(w=>({w:w,t:w.firstChild.nodeValue,pts:window.kPoints(w.firstChild.nodeValue),al:{},tot:0}));
   const cand=ws.filter(x=>x.pts.length);
   let U=Math.floor((slack-(j.nw-1)*.12*j.fs)/tw);
   [[3,2],[6,3],[12,5],[24,8]].forEach(function(lim){const maxW=lim[0],maxP=lim[1];
     while(U>0){let best=null;for(const x of cand){if(x.tot>=maxW)continue;if(!x.pts.some(p=>(x.al[p.i]||0)<maxP))continue;if(!best||x.tot<best.tot||(x.tot==best.tot&&x.pts[0].sc>best.pts[0].sc))best=x}
      if(!best)break;let pp=null;for(const p of best.pts){const c=best.al[p.i]||0;if(c>=maxP)continue;if(!pp||c<(best.al[pp.i]||0))pp=p}
      best.al[pp.i]=(best.al[pp.i]||0)+1;best.tot++;U--}});
   cand.forEach(x=>{const idx=Object.keys(x.al).map(Number).sort((p,q)=>p-q);if(!idx.length)return;const el=x.w;el.textContent='';let prev=0;idx.forEach(i=>{el.appendChild(document.createTextNode(x.t.slice(prev,i)));const k=document.createElement('span');k.className='kx';k.dataset.k='\u0640'.repeat(x.al[i]);el.appendChild(k);prev=i});el.appendChild(document.createTextNode(x.t.slice(prev)))});
  }
  j.plan=1;});
 /* second batch: what the rows actually measure now, one layout */
 J.forEach(function(j){j.w=sumOf(j.r)});
 /* a row the page pass overfilled gives kashida back, a bar at a time, exactly as before */
 const trimRow=function(j){let g3=0;while(j.w>Wc&&g3++<12){let bx=null,bl=0;j.r.querySelectorAll('.kx').forEach(k=>{const l=(k.dataset.k||'').length;if(l>bl){bl=l;bx=k}});if(!bx||bl<1)break;bx.dataset.k=bx.dataset.k.slice(1);j.w=sumOf(j.r)}return j.w};
 const over=J.filter(function(j){return j.w>Wc});
 if(over.length){over.forEach(function(j){j.w=trimRow(j)})}
 /* final decisions from the measured numbers */
 J.forEach(function(j){const slack=Wc-j.w;
  if(j.late){if(slack>=0&&slack<=Wc*.30){j.r.style.display='flex';j.r.style.justifyContent='space-between';j.r.style.gap='0';j.r.dataset.fl='1'}else if(slack>Wc*.30){window.__natLine(j.r,false)}return}
  if(slack>=0){j.r.style.display='flex';j.r.style.justifyContent='space-between';j.r.style.gap='0';j.r.dataset.fl='1'}});
};
window.__vbox=function(){const fr=frame();if(!fr)return null;const mt=fr.querySelector('.mtext2');if(!mt)return null;
 /* v56zAD: in the short-landscape layout the art frame is switched off and the text reflows in the plain
    frame. The art-window placement below does not apply there, and its leftover top offset pushed the
    last line out of the plain frame onto the dotted border. Clear it and leave the reflow alone. */
 if(innerHeight<=620&&innerWidth>innerHeight+24){['top','paddingBottom','height'].forEach(function(q){if(mt.style[q])mt.style[q]=''});return null}
 const B=window.__zyBox||{};const k=B.k||(fr.classList.contains('fz')?'fz':(fr.classList.contains('fb')?'fb':'fg'));
 const F=FRM[k];if(!F||!F.win)return null;if(k=='fz')return null;
 const g0=window.__zyGeo||{};const sc=g0.sc||(mt.getBoundingClientRect().width/Math.max(1,(F.win[2]-F.win[0])));
 if(!sc||sc<0.05)return null;
 /* v56zF: the text block is placed on its ink, not on its box. The block starts just under the
    fillet and ends the same distance above the inner bottom rule, so the two margins read equal. */
 const topArt=(F.topt!=null?F.topt:F.win[1]);
 const i1=topArt*sc, i2=F.win[3]*sc, winH=i2-i1;
 const top=Math.round(i1+(winH-winH*0.913)/2);
 const pad=Math.round(winH*0.026);
 const h=Math.round(winH*0.913);
 mt.style.top=top+'px';mt.style.paddingBottom=pad+'px';mt.style.height=h+'px';
 return {top:top,pad:pad,h:h,w:(window.__boxW||0)};};
window.__vbal=function(){const b=window.__vbox?window.__vbox():null;
 if(!window.__vbaling){window.__vbaling=1;try{window.gridFit()}catch(e){}window.__vbaling=0;}
 return b;};
/* v56zF: the text block is hidden until its fit has held still. The reveal is a gate, not another
   fit: it polls the size the grid reports and only shows the block once that size has been unchanged
   for 750ms with the fonts loaded, so nothing ever paints at a size it is about to leave. */
/* v56zH: the exact faces the page paints with, loaded before the first fit. document.fonts.ready
   alone is not enough: it resolves before a face has even been requested, which is how the offline
   page turn got fitted on the fallback font. */
window.__fontsLoad=function(){const f=document.fonts;if(!f||!f.load)return Promise.resolve();
 const jobs=[];const add=(spec,txt)=>{try{jobs.push(f.load(spec,txt).catch(()=>0))}catch(e){}};
 add('16px UHX','بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ ۝ ۞ ۩ ۖ ۗ ۘ ۙ ۚ ۛ ۜ ۟ ۠ ۡ ۢ ۣ ۤ ۧ ۨ ۪ ۫ ۬ ۭ');
 /* v56zY: the ayah-number marks U+06E3/U+06EB come from the AQ face, and it was being requested only
    when the page rendered - a second and a half after the first fit, which reshaped every line under
    the reader's eyes. Both faces the page paints with are loaded before the first fit now. */
 add('16px AQ','\u06E3\u06EB');
 /* only the body face gates the first fit: it is the one every ayah line is set in. The ayah-number
    face is small and may arrive later without changing a line's width. */
 return Promise.all(jobs).catch(()=>0)};
window.__fontsOk=function(){try{const f=document.fonts;if(!f||!f.check)return true;
 if(f.status==='loading')return false;
 return !!f.check('16px UHX','بِسْمِ اللَّهِ')&&!!f.check('16px AQ','\u06E3')}catch(e){return true}};
window.__armReveal=function(){try{clearTimeout(window.__revealT)}catch(e){}try{clearTimeout(window.__revealHard)}catch(e){}
 /* v56zG: a new fit starts from hidden, so a refit can never be watched as a size change on screen.
    v56zI: only when that fit would differ from what is already shown - otherwise every late refit
    (prayer times, adhkar, a stray mutation) hid a page that was already correct. */
 /* v56zN: the body is never hidden again. A page may not paint its frame without its text, so the
    first paint is the fallback face at the fitted size and a later refit only improves it. */
 /* v56zY: the hard fallback is the same single pass, forced - never a bare unhide, which is what put a
    page on screen before its kashida pass and let it move afterwards. */
 window.__revealHard=setTimeout(function(){try{window.__paintForce=1;window.__paintOnce()}catch(e){}},3200);
 window.__revealT=setTimeout(function(){window.__revealTry(0)},60)};
/* v56zG: the gate fits the settled layout twice and shows the block only when the two fits agree.
   It never paints a size it is going to leave, and it cannot stay blank: after twelve tries it shows
   the block anyway, and a hard 2.5s fallback above covers a thrown error. */
/* v56zI: a short guard after the block is shown. Legacy fit passes and re-renders can put a different
   size back on the rows a moment later (the Fatiha page did: 18.96px over a 16.7px fit). If the size on
   screen is not the size the fit solved, the fit is run again - it is idempotent, and the block is
   already showing the right frame, so this only ever restores the solved size. */
window.__keepFit=function(){try{clearInterval(window.__keepT)}catch(e){}
 let n=0;
 window.__keepT=setInterval(function(){try{
  const fr=frame();const mt=fr&&fr.querySelector('.mtext2');
  if(mt){const ln=mt.querySelector('.ln');const g=mt.dataset.grid||'';const want=parseFloat((g.split('@')[1])||'0');
   const cur=ln?parseFloat(getComputedStyle(ln).fontSize):0;
   if(want&&cur&&Math.abs(cur-want)>0.06){window.gridFit();window.__shownGrid=mt.dataset.grid||window.__shownGrid}}
 }catch(e){}
 if(++n>10)clearInterval(window.__keepT)},300)};
/* v56zV: a small inline loader while the first page waits for the body face. It is only ever created
   on a cold cache; a warm open finds the face ready and never shows it. */
/* v56zY: the loader lives on the body, not inside the frame - the frame is hidden until the page is
   final, so a loader inside it would be hidden with it and leave a blank screen. */
window.__boot=function(on){try{
 let d=document.getElementById('boot');
 if(on){if(!d){d=document.createElement('div');d.id='boot';
  d.style.cssText='position:fixed;inset:0;z-index:9;display:flex;align-items:center;justify-content:center;background:inherit;color:inherit;direction:rtl;font:500 13px Cairo,system-ui,sans-serif;opacity:.85;pointer-events:none';
  d.textContent='\u062c\u0627\u0631\u064d \u062a\u062c\u0647\u064a\u0632 \u0627\u0644\u0635\u0641\u062d\u0629\u2026';
  document.body.appendChild(d)}}
 else if(d&&d.parentNode)d.parentNode.removeChild(d);
}catch(e){}};
window.__fwait=function(on){try{const fr=frame();if(!fr)return;let d=fr.querySelector('#fwait');
 if(on){if(!d){d=document.createElement('div');d.id='fwait';
  d.style.cssText='position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;direction:rtl;pointer-events:none;font:500 13px Cairo,system-ui,sans-serif;opacity:.85;color:inherit';
  d.textContent='\u062c\u0627\u0631\u064d \u062a\u062c\u0647\u064a\u0632 \u0627\u0644\u0635\u0641\u062d\u0629\u2026';fr.appendChild(d)}}
 else if(d&&d.parentNode){d.parentNode.removeChild(d)}}catch(e){}};
window.__painted=0;
/* v56zV: after the first page is painted the automatic refits stop. The observer below used to re-fit
   the page every 1.2s for as long as it was open, and any one of those passes could move a line. A
   page turn, a resize and a size change each still run their own fit. */
/* v56zY: the freeze belongs to the open, not to a clock. A three-second grace after a tap let every
   automatic refit run while the page was already on screen - that is the pass that put the kashida on
   a second after the page had settled. A render raises __needHold, which lifts the freeze for exactly
   that open; the reveal lowers it. Only a real resize lifts it afterwards. */
window.__frozen=function(){return !!window.__painted&&!window.__needHold&&!(window.__rz&&(performance.now()-window.__rz)<1500)};
/* v56zX: a real resize is a user action and lifts the freeze for a moment; a stray call to the resize
   handler after the paint is not. */
try{addEventListener('resize',function(){window.__nav=performance.now();window.__rz=performance.now()},{passive:true});addEventListener('orientationchange',function(){window.__nav=performance.now();window.__rz=performance.now()},{passive:true})}catch(e){}
window.__freeze=function(){window.__painted=1;
 try{clearInterval(window.__keepT)}catch(e){}
 try{clearTimeout(window.__pollT)}catch(e){}
 try{clearTimeout(window.__revealT)}catch(e){}
 try{clearTimeout(window.__revealHard)}catch(e){}
 try{window.__fwait&&window.__fwait(0)}catch(e){}};
window.__revealTry=function(n){n=n||0;
 if(!window.__needHold)return;
 const fr=frame();const mt=fr&&fr.querySelector('.mtext2');if(!mt)return;
 /* the body font must be really loaded, not merely "no loads pending": the first use of a face starts
    a load, and a fit measured on the fallback is the 8.61px page the offline check turned up. */
 const fontsOk=window.__fontsOk?window.__fontsOk():true;
 const sig=function(){let r=null;try{r=window.gridFit&&window.gridFit()}catch(e){}
  return JSON.stringify([r&&r.rows,r&&r.rowH,r&&r.size,r&&r.W,r&&r.H,mt.dataset.grid||''])};
 if(!fontsOk){window.__fwait(1);
  if(n<30){window.__revealT=setTimeout(function(){window.__revealTry(n+1)},100);return}
  /* three seconds is the whole wait: a slow or failed font request may not leave him on a loader */
  window.__paintForce=1;window.__paintOnce();return}
 window.__fwait(0);
 window.__busy=1;const s1=sig();window.__busy=0;
 /* the block is shown only when a second fit a beat later agrees with the first. Nothing is painted
    in between, so a size the page is about to leave is never on screen. */
 window.__revealT=setTimeout(function(){
  window.__busy=1;const s2=sig();window.__busy=0;
  if(s1&&s2===s1&&mt.dataset.grid){window.__shownGrid=mt.dataset.grid;window.__keepFit();return}
  if(n<12){window.__revealTry(n+1);return}
  },120)};
/* v56zV: one interval owns the first paint. It waits for the body face, then for the page's own
   layout to hold still for 300ms, and then shows the page once and stops every automatic refit.
   Three seconds is the whole wait: a slow or failed font may never leave him on a loader. */
/* v56zW: one clean start for the single fit. Tatweel out of the word text, justify and gap off the
   lines, the generated kashida spans removed, so the pass that decides the page starts from the same
   DOM on every load and can only give the same answer. */
window.__normalise=function(){try{
 const mt=document.querySelector('.mtext2');if(!mt)return;
 try{window.kClear&&window.kClear(mt)}catch(e){}
 mt.querySelectorAll('.ln').forEach(function(l){l.style.justifyContent='';l.style.gap='';l.style.fontSize=''});
 mt.querySelectorAll('.sbn,.bsm').forEach(function(x){x.style.fontSize=''});
 mt.querySelectorAll('.w').forEach(function(w){try{const tw=document.createTreeWalker(w,NodeFilter.SHOW_TEXT,null,false);let nd;while((nd=tw.nextNode())){if(nd.nodeValue&&nd.nodeValue.indexOf('\u0640')>=0)nd.nodeValue=nd.nodeValue.replace(/\u0640/g,'')}}catch(e){}});
}catch(e){}};
/* v56zW: the single paint. Freeze first, so the fit below cannot schedule a settle pass behind it,
   then normalise, run the whole chain exactly once, and show the page. */
/* v56zAB: one compose, used by the first paint and by every later refit, so the page has a single
   pipeline and a fixed point. It runs the whole chain from natural geometry, over and over, until a
   whole pass leaves the page exactly as it was. Running it again at the same viewport therefore
   changes nothing, and a resize away and back lands on the same page it started from. */
window.__compose=function(){
 const sig=function(){try{const f=document.querySelector('.mframe');const m=document.querySelector('.mtext2');const l=m.querySelector('.ln');
  return [f.style.width,f.style.height,f.className,m.dataset.grid||'',l?l.style.fontSize:'',m.querySelectorAll('.kx').length,m.scrollHeight].join('|')}catch(e){return 'x'}};
 const pass=function(){
  try{window.__normalise()}catch(e){}
  try{if(window.refit)window.refit();else if(typeof window.onresize=='function')window.onresize()}catch(e){}
  try{window.gridFit&&window.gridFit()}catch(e){}
  try{window.__kashAll&&window.__kashAll()}catch(e){}
 };
 let prev=null;
 for(let i=0;i<8;i++){pass();const cur=sig();if(cur===prev&&cur!=='x')break;prev=cur}
 return prev;
};
window.__paintOnce=function(){try{
 /* v56zZ: compose offscreen, reveal once. The frame is in the document and laid out but hidden, so
    every pass measures real geometry. The passes run here, back to back in one task, until a whole
    pass leaves the page unchanged; only then is the frame shown, in the same task, in one step.
    No timer, no stability window: the loop ends when the page stops moving, and nothing runs after
    the reveal because the compose is over. */
 if(!window.__needHold)return;
 const okF=function(){try{return window.__fontsOk?window.__fontsOk():true}catch(e){return true}};
 /* v56zAA: this check can fail once between the gate's own check and this one - the face is still
    arriving - and the page then stayed held for good, which is the empty shell that never opened.
    Wait for the faces and run the compose again, a bounded number of times, then compose anyway. */
 if(!okF()&&!window.__paintForce){try{window.__boot(1)}catch(e){}
  window.__pfc=(window.__pfc||0)+1;
  if(window.__pfc<=3){const again=function(){try{window.__paintOnce()}catch(e){}};
   try{if(window.__fontsLoad)window.__fontsLoad().then(again,again);else again()}catch(e){again()}}
  else{window.__paintForce=1;window.__paintOnce()}
  return}
 window.__compose();
 window.__needHold=false;window.__painted=1;window.__paintForce=0;
 const mt=document.querySelector('.mtext2');if(mt)mt.style.visibility='visible';
 const fr2=document.querySelector('.mframe');if(fr2)fr2.style.visibility='visible';
 try{window.__boot&&window.__boot(0)}catch(e){}
 try{window.__fwait&&window.__fwait(0)}catch(e){}
 try{clearInterval(window.__keepT)}catch(e){}
 try{clearTimeout(window.__revealT)}catch(e){}
 try{clearTimeout(window.__revealHard)}catch(e){}
 try{clearInterval(window.__gateT)}catch(e){}
 try{if(window.gridFit&&!window.__gw){const g0=window.gridFit;window.__gw=1;
  window.gridFit=function(){if(window.__frozen&&window.__frozen())return null;return g0.apply(this,arguments)}}}catch(e){}
 try{if(window.__kashAll&&!window.__kw){const k0=window.__kashAll;window.__kw=1;
  window.__kashAll=function(){if(window.__frozen&&window.__frozen())return;const r0=k0.apply(this,arguments);try{window.__flushLines(document.querySelector('.mframe.q .mtext2'))}catch(e){}return r0}}}catch(e){}
 try{if(window.onresize&&!window.__ow){const o0=window.onresize;window.__ow=1;
  window.onresize=function(){if(window.__frozen&&window.__frozen())return;return o0.apply(this,arguments)}}}catch(e){}
}catch(e){}};
window.__gate=function(){try{clearInterval(window.__gateT)}catch(e){}
 /* v56zZ: the font signal is awaited, not polled, and the compose runs in one task once it lands. */
 const go=function(){try{window.__paintOnce()}catch(e){}};
 const okF=function(){try{return window.__fontsOk?window.__fontsOk():true}catch(e){return true}};
 if(okF()){go();return}
 try{window.__boot(1)}catch(e){}
 try{if(window.__fontsLoad)window.__fontsLoad().then(go,go);else go()}catch(e){go()}
};
window.gridFit=function(){const fr=frame();if(!fr)return null;const mt=fr.querySelector('.mtext2');if(!mt)return null;
 /* v56zG: the box is set before the measurement, so the rows are solved against the height the page
    will actually keep. This is what makes the size single-valued from the first fit on. */
 window.__boxW=0;window.__boxH=0;
 let _bx=null;try{if(window.__vbox&&!window.__vbaling)_bx=window.__vbox()}catch(e){}
 /* v56zG: no fit at all until the frame's geometry is known - a fit against a placeholder box writes
    a size the page will never use, and that is exactly the value the reviewer kept catching. */
 if(!(window.__zyGeo&&window.__zyGeo.sc))return null;
 /* and not against another frame's geometry: after a page turn the fit could run while __zyGeo still
    described the previous frame (page 1's arch geometry on a banded page gave a 249px column and an
    8.61px body). The kind must match the frame that is on screen now. */
 {const _k=fr.classList.contains('fz')?'fz':(fr.classList.contains('fb')?'fb':'fg');
  if(window.__zyGeo.kind&&window.__zyGeo.kind!==_k)return null;
  /* and not before this frame has been sized: on a turn the box can still be the previous page's,
     and a first fit seeded on it is the one the sticky ratio then keeps (page 50 at 8.61px). */
  const _B=window.__zyBox||{};
  if(!_B.W||!_B.k||_B.k!==_k)return null;
  if(Math.abs((fr.clientWidth||0)-_B.W)>1)return null;}
 /* v56zL: the kashida justification pass fills lines with stretch spans to reach the column. Those
    spans are added by the page render, and a fit measured on them sees about twice the ink and shrinks
    the page to half size (page 50 at 8.59px after a turn, 15.13 on a direct open). The fit measures
    the text, so the stretch is cleared first and the render puts it back at the fitted size. */
 try{window.kClear&&window.kClear(mt)}catch(e){}
 try{window.__unflush&&window.__unflush(mt)}catch(e){}
 const rows=[...mt.querySelectorAll(':scope > .sbn,:scope > .bsm,:scope > .ln')];
 if(!rows.length)return null;
 const pb=parseFloat(getComputedStyle(mt).paddingBottom)||0;
 /* the column width comes from the art geometry, never from a layout that may still be the previous
    page's: a fit measured on the old width is what left page 50 at 8.61px after a turn from page 1. */
 const W=(_bx&&_bx.w)||window.__boxW||mt.clientWidth,H=Math.max(60,((_bx&&_bx.h)||window.__boxH||mt.clientHeight)-pb);
 if(!W||!H||W<120||H<120)return null;
 /* v56zAF: the arch pages carry a hidden surah-name row (display:none, height 0) and the grid was
    still dividing the window by it, so a 7-line page was fitted as 8 rows and one row of height was
    left empty at the bottom. On the arch frame the row count is the number of rows that actually
    render. No other frame is touched. */
 const _vis=rows.filter(function(r){try{return getComputedStyle(r).display!=='none'}catch(e){return true}});
 const N=Math.max(6,(fr.classList.contains('fz')&&_vis.length)?_vis.length:rows.length);const rowH=H/N;
 mt.style.transform='';mt.style.rowGap='0';mt.style.gap='0';mt.style.justifyContent='flex-start';mt.style.overflow='visible';
 /* v56zK: the fit is stateless. The line ratio is a frozen constant taken from the stylesheet, the
    column comes from the art, and overflow is judged on ink - a Range over each row's contents - so
    nothing the fit wrote is ever read back as its own input. A turn and a direct open cannot differ,
    and a bad seed cannot reproduce itself. */
 const RATIO=1.6,SMIN=6;
 const ink=()=>{let mx=0;rows.forEach(r=>{let w=0;
   try{const rg=document.createRange();rg.selectNodeContents(r);w=rg.getBoundingClientRect().width}catch(e){w=r.scrollWidth||0}
   if(w>mx)mx=w});return mx};
 const lay=()=>{rows.forEach(r=>{r.style.margin='0';r.style.boxSizing='border-box';
   r.style.setProperty('height',rowH.toFixed(2)+'px','important');r.style.setProperty('line-height',rowH.toFixed(2)+'px','important');
   r.style.setProperty('font-size',s.toFixed(2)+'px','important');r.style.transform='';
   if(r.classList.contains('ln')){r.style.display='block';r.style.padding='0';}
   else{r.style.display='flex';r.style.alignItems='center';r.style.justifyContent='center';r.style.padding='0 34px';}})};
 let s=Math.min(28,rowH/RATIO);
 lay();
 let n=0;
 while(n++<24){const mi=ink();if(mi<=W-2)break;s=Math.max(SMIN,s*Math.max(0.88,(W-2)/Math.max(1,mi)));lay()}
 mt.dataset.grid=rows.length+'x'+Math.round(rowH)+'@'+s.toFixed(1);
 /* the lines are justified at the size the fit solved, never before it */
 try{if(window.__kashAll&&!window.__vbaling)window.__kashAll()}catch(e){}
 /* v56zAD: the lines are laid out as blocks here, so whatever the kashida pass could not fill was left as
    a ragged left edge (up to a quarter of the line on a phone). Every line that is nearly full is now
    given the flush left edge by spreading the small remainder over its word gaps, the way the app's own
    line style does it. No letter is stretched and no kashida is added or removed; a short line (end of a
    surah, a basmala) is left exactly as it was. */
 try{window.__flushLines&&window.__flushLines(mt)}catch(e){}
 return {rows:rows.length,rowH:Math.round(rowH),size:+s.toFixed(2),W:W,H:H};
};
window.frShrink=function(){/* v56zE: retired. The 0.94^n shrink loop fought gridFit on pages with several
  surah bands and cycled the body size between the design size and the floor. gridFit owns every row. */return 0;};
window.__frShrinkOld=function(){const fr=frame();if(!fr)return 0;const mt=fr.querySelector('.mtext2');if(!mt)return 0;
  {const hb=mt.querySelector(':scope > .hbl');if(hb){hb.style.position='absolute';hb.style.left='0';hb.style.right='0';hb.style.top='0';hb.style.height='100%';hb.style.pointerEvents='none';}}
  /* v56zz: on a page where several surahs start, the name lines and basmalas take as much height as the
     text; keep them small so the ayah lines stay legible */
  /* where several surahs start on one page the basmala sits on the surah-name line, as in the printed
     mushaf, so six header rows become three and the ayah lines keep their size */
  /* v56zE: every surah keeps its own name band and its own basmala line, at proper size,
     even when several surahs start on one page. The fit takes the height honestly. */
  {const l0=mt.querySelector('.ln');const base=l0?(parseFloat(l0.style.fontSize)||16):16;
   mt.querySelectorAll('.sbn').forEach(x=>{x.style.display='';x.style.fontSize=(base*0.92).toFixed(2)+'px'});
   mt.querySelectorAll('.bsm').forEach(x=>x.style.fontSize=(base*1.0).toFixed(2)+'px');}
  /* v56zD: measure the real last-line edge, not scrollHeight - an overlay child (the highlight layer)
     otherwise pins scrollHeight and the loop shrinks the type to the floor in one theme only. */
  const over=()=>{const mr=mt.getBoundingClientRect();const pb=parseFloat(getComputedStyle(mt).paddingBottom)||0;
   const lim=mr.bottom-pb;let mx=0;
   mt.querySelectorAll('.ln,.sbn,.bsm').forEach(l=>{const r=l.getBoundingClientRect();if(r.bottom>mx)mx=r.bottom});
   return mx-lim;};
  /* start every fit from the design size: the shrink only ever applies to the current fit */
  mt.querySelectorAll('.ln,.sbn,.bsm').forEach(l=>{const v=parseFloat(l.dataset.f0);if(v>0)l.style.fontSize=v.toFixed(2)+'px'});
  let n=0;
  while(over()>1&&n<14){
   mt.querySelectorAll('.ln,.sbn,.bsm').forEach(l=>{const v=parseFloat(l.dataset.f0)||parseFloat(l.style.fontSize)||16;l.style.fontSize=(v*Math.pow(0.94,n+1)).toFixed(2)+'px'});
   n++;}
  return n;};
 const refit=()=>{try{if(window.zyMode&&window.zyMode()=='land')return;
   /* v56zG: our own painting must not look like a page change to the observer below. */
   window.__busy=1;clearTimeout(window.__busyT);window.__busyT=setTimeout(function(){window.__busy=0},1200);
   /* v56zI: the reveal gate is armed once per render, not by every settle pass - re-arming from each
      settle hid the block again after it had been checked, which kept a cold page blank too long. */
   try{window.__armReveal&&window.__armReveal()}catch(e){}
   window.frSize();window.frFit();
   if(typeof window.onresize=='function')window.onresize();
   window.frShrink();window.frFit();window.frScale();try{window.gridFit()}catch(e){}try{window.guardOverflow()}catch(e){}try{window.__vbal&&window.__vbal()}catch(e){}
   const settle=()=>{if(window.__frozen&&window.__frozen())return;try{window.frSize();window.frFit();window.frShrink();window.frFit();window.frScale()}catch(e){}try{window.guardOverflow()}catch(e){}try{window.gridFit()}catch(e){}try{window.__vbal()}catch(e){}try{window.hlPaint&&window.hlPaint()}catch(e){}};
   if(!window.__frozen()){setTimeout(settle,150);setTimeout(settle,420);}
  }catch(e){}};
 if(window.__fontsReady===undefined){window.__fontsReady=false;
   try{window.refit=refit}catch(e){}
   const go=()=>{if(window.__fontsReady)return;window.__fontsReady=true;try{refit()}catch(e){}};
   /* v56zH: load the faces the page paints with, then fit. document.fonts.ready alone can resolve
      before a face is even requested, and a fit on the fallback is what left offline page 50 at 8.61px. */
   try{window.__fontsLoad().then(go)}catch(e){go()}
   setTimeout(go,2500);}
 let tm=0;const kick=()=>{clearTimeout(tm);tm=setTimeout(function(){if(!(window.__frozen&&window.__frozen()))refit()},90)};
 const ob=new MutationObserver(()=>{if(window.__busy||window.__frozen())return;if(frame())kick()});
 ob.observe(document.body,{childList:true,subtree:true});
 {const _mp=window.mpage;if(_mp)window.mpage=async function(){window.__nav=performance.now();const r=await _mp.apply(this,arguments);kick();return r};}
 /* v56zAB: a viewport change - the address bar on his phone - is a recompose through the same single
    pipeline, not a second fit path. It runs once, 180ms after the viewport stops moving, and then the
    page is frozen again so no late pass can move it afterwards. */
 let __rzT=0;
 window.addEventListener('resize',function(){clearTimeout(__rzT);__rzT=setTimeout(function(){
  try{const fr=document.querySelector('.mframe');if(!fr)return;
   window.__needHold=true;window.__busy=1;
   window.__compose();
   window.__needHold=false;window.__painted=1;window.__paintForce=0;window.__rz=0;
   const mt=document.querySelector('.mtext2');if(mt)mt.style.visibility='visible';
   fr.style.visibility='visible';
   try{window.__boot&&window.__boot(0)}catch(e){}
   try{window.hlPaint&&window.hlPaint()}catch(e){}
  }catch(e){try{window.__needHold=false;window.__painted=1}catch(e){}}
  window.__busy=0;
 },180)});
 /* v56zG: a font that finishes loading after the fit (offline it comes from the cache) refits the page. */
 try{document.fonts&&document.fonts.addEventListener&&document.fonts.addEventListener('loadingdone',function(){try{if(!window.__frozen())kick()}catch(e){}})}catch(e){}
 document.addEventListener('DOMContentLoaded',function(){if(!window.__frozen())kick()});
 if(!window.__frozen())setTimeout(kick,300);
}

/* v56zAI: switching palette on page 1 or 2 swaps the light page for the dark one from the same source.
   The palette button calls its own local function, not window.__ap, so this watches the body class the
   palette sets and swaps the src in place - no re-render, no flash, no layout change. */
;(function(){try{if(window.__pgw)return;window.__pgw=1;
 new MutationObserver(function(){
  try{const im=document.querySelector('.mpgi');if(!im)return;if((+window.__rp||0)>2)return;
   const s=window.__pgImg(window.__rp);if(im.getAttribute('src')!==s)im.setAttribute('src',s);window.__killTabs&&window.__killTabs()}catch(e){}
 }).observe(document.body,{attributes:true,attributeFilter:['class']});
}catch(e){}})();

/* v56zAJ: the tajweed colour key is an on-demand panel opened by the tajweed button. The printed page
   carries its own small legend, so the app explains it at full size instead of floating a strip over the page. */
;(function(){try{
 window.__killTabs=function(){try{if((+window.__rp||0)<=2||document.querySelector('.mframe.q.mimgp')){document.querySelectorAll('#ptabL,#ptabR,.ptab').forEach(function(e){e.remove()})}}catch(e){}};
 window.__twKeyShow=function(on){const d=document.getElementById('twkey2');if(!d)return;
  d.style.display=on?'flex':'none';
  const k=document.querySelector('#rtji');if(k)k.setAttribute('aria-expanded',on?'true':'false');
  const b=document.querySelector('#rtj');if(b){b.classList.toggle('on',!!on);b.setAttribute('aria-pressed',on?'true':'false')}};
 window.__twKeyClose=function(){window.__twSet(false);window.__twKeyShow(false)};
 const KEY=[['مد ٦ حركات لزوماً','k1'],['مد واجب ٤ أو ٥ حركات','k2'],['مد ٢ أو ٤ أو ٦ جوازاً','k3'],['مد حركتان','k4'],
            ['إخفاء ومواقع الغنة','k5'],['تفخيم','k6'],['قلقلة','k7'],['إدغام وما لا يلفظ','k8']];
 const d=document.createElement('div');d.id='twkey2';
 d.innerHTML='<div class=twkp><div class=twkh>مفتاح ألوان التجويد</div><div class=twkn>الصفحتان ١ و٢ بألوان المصحف المطبوع، والمفتاح يشرح ألوان صفحات التطبيق.</div><div class=twkg>'+KEY.map(function(x){
  return '<span><i style="background:var(--'+x[1]+')"></i>'+x[0]+'</span>'}).join('')+'</div><button class=twkc aria-label="إغلاق">إغلاق</button></div>';
 document.body.appendChild(d);
 d.addEventListener('click',function(e){if(e.target===d)window.__twKeyClose()});
 const c=d.querySelector('.twkc');if(c)c.addEventListener('click',function(e){e.stopPropagation();window.__twKeyClose()});
 d.style.display=window.__twOn()?'flex':'none';
}catch(e){}})();
/* v56zAJ: the frame draws its own page tabs (ptabL/ptabR) above image pages; they are removed here. */
try{new MutationObserver(function(){if(window.__killTabs)window.__killTabs()}).observe(document.body,{childList:true,subtree:true})}catch(e){}


/* ================= v66R: adhkar group cards + audio file screen =================
   UI only. Nothing here reads, rewrites or recounts a dhikr: the texts and the repeat
   counters stay exactly as they are in adhkar.json (decision pending with Moamen).
   The counter is optional: a card with no count renders without one and does not break. */

const ADK_IC = {
  play: '<svg class=adi viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 5.2l9.5 6.8-9.5 6.8z"/></svg>',
  dl:   '<svg class=adi viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v10.4"/><path d="M7.6 10.6L12 15l4.4-4.4"/><path d="M4.6 19.4h14.8"/></svg>',
  stop: '<svg class=adi viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="1.6"/></svg>',
  on:   '<svg class=adi viewBox="0 0 24 24" aria-hidden="true"><path d="M4.6 15.4v-3a7.4 7.4 0 0 1 14.8 0v3"/><rect x="2.7" y="14.1" width="4.5" height="6.2" rx="2.1"/><rect x="16.8" y="14.1" width="4.5" height="6.2" rx="2.1"/></svg>'
};

/* v66W: four cards, four different drawings — no repeat on one screen. */
const ADK_ART = {
  /* the Kaaba: a near-square cube, the gold kiswa band high on the wall, the door on the right. */
  k: '<svg class=adart viewBox="0 0 320 160" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
     '<g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">' +
     '<rect x="112" y="34" width="96" height="96"/>' +
     '<path d="M112 50h96" stroke-width="10" opacity=".95"/>' +
     '<path d="M112 68h96" opacity=".45"/>' +
     '<rect x="182" y="80" width="17" height="50"/>' +
     '<path d="M182 80h17" stroke-width="2.6"/>' +
     '<path d="M128 34v96M196 34v96" opacity=".18"/>' +
     '<path d="M54 130h212" opacity=".4"/>' +
     '<path d="M74 130v-10h20v10" opacity=".35"/>' +
     '<path d="M228 130v-10h18v10" opacity=".35"/>' +
     '</g>' +
     '<ellipse cx="160" cy="131" rx="58" ry="4.5" fill="currentColor" opacity=".16"/>' +
     '</svg>',
  /* the Prophet's Mosque: the dome between two slender minarets */
  m: '<svg class=adart viewBox="0 0 320 160" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
     '<g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">' +
     '<path d="M104 130V88h112v42"/>' +
     '<path d="M112 88c0-27 21-44 48-44s48 17 48 44"/>' +
     '<path d="M160 44V33"/>' +
     '<path d="M104 96h112" opacity=".35"/>' +
     '<rect x="151" y="106" width="18" height="24"/>' +
     '<path d="M126 110a9 9 0 0 1 18 0v10h-18z" opacity=".3"/>' +
     '<path d="M176 110a9 9 0 0 1 18 0v10h-18z" opacity=".3"/>' +
     '<path d="M64 130V52M64 52l6-9 6 9" opacity=".65"/>' +
     '<path d="M58 62h12" opacity=".65"/>' +
     '<path d="M244 130V52M244 52l6-9 6 9" opacity=".65"/>' +
     '<path d="M238 62h12" opacity=".65"/>' +
     '<path d="M44 130h232" opacity=".4"/>' +
     '</g></svg>',
  /* a misbaha: the bead ring with its tassel. The ring sits high in the box so the tassel
     never reaches the strip edge, and the tassel is two straight threads plus a small knot. */
  b: '<svg class=adart viewBox="0 0 320 160" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
     '<g fill="none" stroke="currentColor" stroke-width="1.7">' +
     '<circle cx="226" cy="72" r="6"/><circle cx="217" cy="97" r="6"/><circle cx="193" cy="115" r="6"/>' +
     '<circle cx="160" cy="122" r="6"/><circle cx="127" cy="115" r="6"/><circle cx="103" cy="97" r="6"/>' +
     '<circle cx="94" cy="72" r="6"/><circle cx="103" cy="47" r="6"/><circle cx="127" cy="29" r="6"/>' +
     '<circle cx="160" cy="22" r="6"/><circle cx="193" cy="29" r="6"/><circle cx="217" cy="47" r="6"/>' +
     '<path d="M155 128v17M160 128v20M165 128v17" stroke-width="1.6" opacity=".9"/>' +
     '</g></svg>',
  /* a hanging lantern */
  l: '<svg class=adart viewBox="0 0 320 160" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
     '<g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">' +
     '<path d="M160 24v14"/>' +
     '<path d="M149 38h22"/>' +
     '<path d="M141 52c0-6 8-9 19-9s19 3 19 9"/>' +
     '<path d="M141 52v32c0 13 8 22 19 22s19-9 19-22V52"/>' +
     '<path d="M147 92h26" opacity=".4"/>' +
     '<path d="M160 106v10"/>' +
     '<circle cx="160" cy="72" r="7" opacity=".45"/>' +
     '<path d="M141 66h38" opacity=".25"/>' +
     '</g></svg>'
};

const adkStill = () => { try { return localStorage.getItem('adm') === '0'; } catch (e) { return false; } };
window.adkStill = adkStill;
window.adkMotion = function (on) {
  try { localStorage.setItem('adm', on ? '1' : '0'); } catch (e) {}
  document.querySelectorAll('.adcard').forEach(c => c.classList.toggle('still', !on));
};

/* v86-4: ضغطة على الإطار نفسه بتشغّل المجموعة كلها؛ الأزرار جواه شغالة زي ما هي. */
window.adkCardPlay = function (i, card, e) {
  if (e && e.target && e.target.closest && e.target.closest('.adb')) return;
  var b = card && card.querySelector ? card.querySelector('.adb.pri') : null;
  if (b) adkPlay(i, b);
};
window.adkCard = function (i, c) {
  const n = apFiles(i).length;
  const ORDER = ['k', 'm', 'b', 'l'], key = ORDER[i % ORDER.length] || 'k', art = ADK_ART[key];
  return `<div class="card adcard${adkStill() ? ' still' : ''}" data-g="${i}" data-art="${key}" onclick="adkCardPlay(${i},this,event)">` +
    /* v81: the four drawn arts (Kaaba, book, beads, lantern) do not express each door, and Moamen asked
       for a generated image per door. Until those exist the card carries no hero image rather than a
       placeholder that misrepresents the section. */
    `` +
    `<div class=adinfo><b>${c.t}</b><span>${AR(c.i.length)} ذكر${n ? ' · ' + apN(n) : ' · بلا صوت'}</span></div>` +
    `<div class=adrow>` +
      `<button class="btn adb pri" data-i="${i}" onclick="adkPlay(${i},this)">${ADK_IC.play}<span>تشغيل</span></button>` +
      `<button class="btn adb" onclick="adkDl(${i},this)">${ADK_IC.dl}<span>تنزيل</span></button>` +
      `<button class="btn adb" onclick="adkFiles(${i})">${ADK_IC.on}<span>أونلاين</span></button>` +
    `</div></div>`;
};

let ADKG = null;
window.adkPlay = async function (i, btn) {
  const lbl = t => { btn.innerHTML = (t === 'stop' ? ADK_IC.stop : ADK_IC.play) + '<span>' + (t === 'stop' ? 'إيقاف' : 'تشغيل') + '</span>'; };
  if (ADKG === i && APQ) { apAllEnd(false); ADKG = null; lbl('play'); return; }
  ADKG = i; lbl('stop');
  try { await apAll(i); } catch (e) { apMsg('تعذّر التشغيل. تحقّق من الاتصال.'); }
  const tick = setInterval(() => {
    if (!APQ) { clearInterval(tick); if (ADKG === i) { ADKG = null; lbl('play'); } }
  }, 700);
};

window.adkDl = async function (i, btn) {
  const f = apFiles(i); if (!f.length) { apMsg('لا يتوفر صوت لهذا الباب.'); return; }
  const old = btn.innerHTML; btn.disabled = true; let ok = 0;
  for (let k = 0; k < f.length; k++) {
    btn.innerHTML = 'جارٍ ' + AR(k + 1) + ' / ' + AR(f.length);
    const r = await apBlob(f[k]); if (!r) break; ok++;
  }
  btn.disabled = false;
  btn.innerHTML = ok === f.length ? '✓ تم التنزيل' : 'أعد المحاولة';
  setTimeout(() => { btn.innerHTML = old; }, 2600);
};

/* sizes are measured from the host's Content-Length, baked once into audio-sizes.json */
let ADSZ = null;
const adkSizes = async () => ADSZ || (ADSZ = await fetch('audio-sizes.json').then(r => r.json()).catch(() => ({})));
const adkRemote = () => { const b = (AUDM && AUDM.bases) || []; return b[b.length - 1] || ''; };
const adkHuman = b => !b ? '—' : b < 1048576 ? AR(Math.round(b / 1024)) + ' كيلوبايت' : (Math.round(b / 104857.6) / 10) + ' ميغابايت';
window.adkHuman = adkHuman;

window.adkFiles = async function (i) {
  const S = await adkSizes();
  const groups = (i == null) ? ADK.map((c, k) => [c, k]) : [[ADK[i], i]];
  const base = adkRemote();
  let rows = '', total = 0, count = 0;
  groups.forEach(([c, k]) => {
    const f = apFiles(k); if (!f.length) return;
    rows += `<div class=adgh>${c.t}</div>`;
    f.forEach(fn => {
      const key = fn.replace('.mp3', ''), b = S[key] || 0; total += b; count++;
      rows += `<div class=adfr><div class=adfl><span class="adfn ltr" dir=ltr>${fn}</span><span class=adfs>${adkHuman(b)}</span></div>` +
        `<div class=adfa><a class="adfb" href="${base}${fn}" download="${fn}" rel="noopener">${ADK_IC.dl}<span>تنزيل</span></a>` +
        `<button class="adfb" onclick="adkOne('${base}${fn}',this)">${ADK_IC.on}<span>أونلاين</span></button></div></div>`;
    });
  });
  app.innerHTML = `<div class=card><div class=sech style="margin:0 0 6px">${i == null ? 'كل ملفات الصوت' : 'ملفات هذا الباب'}</div>` +
    `<p class=sub>${AR(count)} ملف · ${adkHuman(total)} بالمجموع. الحجم مقيس من المصدر. التنزيل بيحفظ الملف على جهازك؛ «أونلاين» بيشغّله من المصدر بلا تنزيل.</p></div>` +
    `<div class=card adlist>${rows || '<div class=sub>لا ملفات صوت.</div>'}</div>` +
    `<button class=btn onclick="sec('adhkar')">رجوع إلى الأذكار</button>`;
  window.scrollTo(0, 0);
  loadPrayer();
};

window.adkOne = function (url, btn) {
  apStop();
  try {
    APA = new Audio(url);
    APA.play().then(() => { btn.innerHTML = ADK_IC.stop + '<span>إيقاف</span>'; btn.onclick = () => { apStop(); btn.innerHTML = ADK_IC.on + '<span>أونلاين</span>'; }; })
      .catch(() => { apMsg('تعذّر التشغيل من المصدر.'); });
  } catch (e) { apMsg('تعذّر التشغيل من المصدر.'); }
};

/* v80: the tafsir panel must stay on screen while the page scrolls under it. */
(function(){var st=document.createElement('style');st.textContent='#tfbox.tfopen{position:sticky!important;bottom:10px!important;z-index:70!important;max-height:62vh;overflow:auto}#tfbox .rdx{display:flex;flex-wrap:wrap;gap:6px;align-items:center}';document.head.appendChild(st);})();

/* ===== v81: ONE home. =====
   There were two: this file's legacy home (the Basmala hero, and the only place a #pt prayer card is
   rendered) and the #h57 home in home58.js. Anything that navigated with show('home') — the nav tab,
   history back, the adhkar and prayer screens' own back — rendered the legacy one into #app and turned
   h57off, so he came back to the old interface. Every entry point now lands on #h57; the legacy renderer
   stays in the file but is unreachable, so no cached or bfcache-restored copy can bring it back. */
(function(){
  var legacy = (typeof home === 'function') ? home : window.home;
  function oneHome(){
    if (window.__h58home) {
      try {
        /* a screen opened from the home (prayer times, adhkar) leaves its own hash behind. view() reads the
           hash and refuses to show the home while it is not a home hash, which left a blank page after
           history.back(). Clearing it first makes the home the only thing the route can resolve to. */
        var h=(location.hash||'').replace('#','');
        if(h && h!=='home' && h.indexOf('home')!==0 && history.replaceState){
          history.replaceState(null,'',location.pathname+location.search);
        }
        window.__h58home();
        document.body.classList.remove('h57off');
        document.body.classList.add('h57on');
        if(window.__h58&&window.__h58.view)window.__h58.view();
        return;
      } catch(e){}
    }
    return legacy && legacy.apply(this, arguments);
  }
  try { home = oneHome; } catch(e) {}
  window.home = oneHome;
  /* show() builds its {home, ...} map at call time from this same binding, so the reassignment above is
     enough; show itself is left alone so the later wrappers (audio stop, notes, recitation) still run. */
})();

/* ===== v81: a visible index control inside the reader =====
   The index used to live only in the toolbar row, which auto-hides, so it had to be discovered. This control
   is always on screen while the reader is open and jumps straight to the sura index. ===== */
(function(){
  function ensure(){
    var on=document.documentElement.classList.contains('rd');
    var b=document.getElementById('v81ix');
    if(!on){ if(b) b.remove(); return; }
    if(b) return;
    b=document.createElement('button');
    b.id='v81ix'; b.type='button'; b.setAttribute('aria-label','فهرس السور');
    b.innerHTML='<span aria-hidden="true">☰</span>';
    b.onclick=function(e){ e.stopPropagation(); try{ window.show('surahs'); }catch(err){} };
    document.body.appendChild(b);
  }
  setInterval(ensure,700);
  document.addEventListener('DOMContentLoaded',ensure);
})();

/* ===== v81: KHATMA (ختمة) =====
   Several named khatmas, each with its own start and its own independent position mark, all reachable from
   inside the mushaf (not from a home tile). The schedule half (end date / daily portion) is deliberately not
   built: that decision has not been given yet. Storage: localStorage 'khatma.v1' = [{id,name,start,mark}]. */
(function(){
  var KEY='khatma.v1';
  function read(){try{var a=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(a)?a:[]}catch(e){return []}}
  function write(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
  function curPage(){try{return +window.__rp||+localStorage.getItem('lastp')||1}catch(e){return 1}}
  function activeId(){try{return localStorage.getItem('khatma.active')||''}catch(e){return ''}}
  function setActive(id){try{localStorage.setItem('khatma.active',id||'')}catch(e){}}

  function sheet(force){
    var old=document.getElementById('v81khs'); if(old){old.remove();if(!force)return}
    var a=read(), act=activeId();
    var box=document.createElement('div');
    box.id='v81khs';
    box.innerHTML='<div class=k81h><b>الختمات</b><button id=v81khx aria-label="إغلاق">✕</button></div>'+
      '<div class=k81l>'+(a.length?a.map(function(k){
        return '<div class="k81r'+(k.id===act?' on':'')+'" data-id="'+k.id+'">'+
          '<span class=k81n>'+k.name+'</span>'+
          '<span class=k81p>العلامة: صفحة '+k.mark+'</span>'+
          '<button class=k81go data-id="'+k.id+'">افتح</button>'+
          '<button class=k81mk data-id="'+k.id+'">ضع العلامة هنا</button>'+
          '<button class=k81del data-id="'+k.id+'" aria-label="حذف">✕</button></div>';
      }).join(''):'<div class=k81e>لا ختمة بعد. أضف واحدة وسمّها بنفسك.</div>')+'</div>'+
      '<div class=k81add><input id=v81khn placeholder="اسم الختمة (مثلًا: ختمة رمضان)"><button id=v81kha>إضافة</button></div>';
    document.body.appendChild(box);
    box.querySelector('#v81khx').onclick=function(){box.remove()};
    box.querySelector('#v81kha').onclick=function(){
      var v=(box.querySelector('#v81khn').value||'').trim(); if(!v)return;
      var arr=read(); var id='k'+Date.now();
      arr.push({id:id,name:v,start:curPage(),mark:curPage()}); write(arr); setActive(id);
      box.remove(); sheet();
    };
    box.querySelectorAll('.k81go').forEach(function(b){b.onclick=function(){
      var arr=read(),k=arr.filter(function(x){return x.id===b.dataset.id})[0]; if(!k)return;
      setActive(k.id); box.remove(); try{window.mpage(k.mark)}catch(e){}
    }});
    box.querySelectorAll('.k81mk').forEach(function(b){b.onclick=function(){
      var arr=read(); arr.forEach(function(x){if(x.id===b.dataset.id){x.mark=curPage();}}); write(arr);
      setActive(b.dataset.id); box.remove(); sheet();
    }});
    box.querySelectorAll('.k81del').forEach(function(b){b.onclick=function(){
      write(read().filter(function(x){return x.id!==b.dataset.id})); box.remove(); sheet();
    }});
  }
  window.__khatmaSheet=sheet;

  function ensure(){
    var on=document.documentElement.classList.contains('rd');
    var b=document.getElementById('v81kh');
    if(!on){ if(b)b.remove(); return; }
    if(b)return;
    b=document.createElement('button');
    b.id='v81kh'; b.type='button'; b.setAttribute('aria-label','الختمات');
    b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.6C10 5.1 7.2 4.5 4.5 5v13c2.7-.5 5.5.1 7.5 1.6 2-1.5 4.8-2.1 7.5-1.6V5c-2.7-.5-5.5.1-7.5 1.6z"/><path d="M12 6.6v13"/></svg>';
    b.onclick=function(e){e.stopPropagation();sheet(true)};
    document.body.appendChild(b);
  }
  setInterval(ensure,700);
  document.addEventListener('DOMContentLoaded',ensure);
})();
