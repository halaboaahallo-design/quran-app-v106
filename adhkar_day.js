/* v63 (مسودة) — أذكار اليوم
   الأذكار موزّعة على مدار اليوم بساعات الساعة، مستقلة عن مواقيت الصلاة وعن الأذان.
   كل نص هنا منقول حرفيًا من adhkar.json الموجود في التطبيق (مصدره مجموعة open-azkar، رخصة CC0)،
   ولا نص مؤلَّف ولا معاد صياغته ولا مشروح. لكل بند بطاقة مصدره. */
(function(){
  /* v66BL: the text in adhkar.json comes from the open-azkar dataset (CC0), not from the printed
     «حصن المسلم» book, so the cards say the chapter only. No book is named unless the file itself says so. */
  var CITE={
    0:'أذكار الصباح',
    1:'أذكار المساء',
    2:'الأذكار بعد السلام من الصلاة',
    3:'أذكار النوم',
    4:'أذكار الاستيقاظ من النوم'
  };
  /* ست فترات تغطي ٢٤ ساعة بلا فراغ ولا تداخل (بالدقائق من منتصف الليل):
     ٢٧٠–٣٩٠ بعد الفجر · ٣٩٠–٧٢٠ الصباح · ٧٢٠–٩٣٠ وسط النهار · ٩٣٠–١٢٠٠ المساء ·
     ١٢٠٠–١٣٥٠ الليل · ١٣٥٠–٢٧٠ قبل النوم (يلتف على منتصف الليل). */
  /* أذكار عامة محايدة الوقت: نصوصها موجودة في أبواب الصباح والمساء معًا (أو في باب الصباح)،
     ولا تحتوي صيغة «أصبحنا» ولا «أمسينا». */
  /* أذكار عامة محايدة الوقت (نصوصها بلا «أصبحنا» ولا «أمسينا»). سطر المصدر لها «أذكار» وحدها،
     بلا اسم باب: ذكر باب الصباح في وسط النهار ادّعاء ما لازم تعرضه الشاشة. */
  var G1=[0,18,'أذكار'];   /* سبحان الله وبحمده            ×١٠٠ */
  var G2=[0,19,'أذكار'];   /* لا إله إلا الله وحده لا شريك له ×١٠ */
  var G3=[0,24,'أذكار'];   /* اللهم صل وسلم على نبينا محمد   ×١٠ */
  var G4=[0,23,'أذكار'];   /* أستغفر الله وأتوب إليه        ×١٠٠ */
  var G5=[0,21,'أذكار'];   /* سبحان الله وبحمده عدد خلقه     ×٣  */
  var SLOTS=[
    {id:'fajr',   from:270, to:390,  label:'بعد الفجر',   win:'٠٤:٣٠ – ٠٦:٣٠',
      lv:{simple:[[4,0]], mid:[[4,0],[4,1],[4,2]],
          full:[[4,0],[4,1],[4,2],[4,3],[0,4],[0,5],[0,6]]}},
    {id:'morning',from:390, to:720,  label:'الصباح',      win:'٠٦:٣٠ – ١٢:٠٠',
      lv:{simple:[[0,14]], mid:[[0,4],[0,5],[0,13]],
          full:[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,13],[0,18]]}},
    {id:'midday', from:720, to:930,  label:'وسط النهار',  win:'١٢:٠٠ – ١٥:٣٠', neutral:1,
      lv:{simple:[G5], mid:[G3,G2], full:[G1,G4,G2,G3,G5]}},
    {id:'evening',from:930, to:1200, label:'المساء',      win:'١٥:٣٠ – ٢٠:٠٠',
      lv:{simple:[[1,13]], mid:[[1,4],[1,5],[1,14]],
          full:[[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,13],[1,20],[1,21]]}},
    {id:'night',  from:1200,to:1350, label:'الليل',       win:'٢٠:٠٠ – ٢٢:٣٠', neutral:1,
      lv:{simple:[G2], mid:[G3,G5], full:[G1,G4,G3,G5]}},
    {id:'sleep',  from:1350,to:270,  label:'قبل النوم',   win:'٢٢:٣٠ – ٠٤:٣٠',
      lv:{simple:[[3,6]], mid:[[3,3],[3,5],[3,6]],
          full:[[3,0],[3,1],[3,3],[3,4],[3,5],[3,6],[3,9],[3,12]]}}
  ];
  /* v68: النوافذ من الشمس، محسوبة محلياً بمعادلات الشمس (لا API ولا أرقام ثابتة).
     الكاش (pt2-…) يُستعمل بس إذا كان لتاريخ اليوم؛ وإلا نحسب. ما في حالة ترجع لتقدير.
     الطريقة: زاوية الفجر ١٩٫٥° والعشاء ١٧٫٥° (الطريقة المصرية)، والعصر ظل = ١ (الجمهور). */
  var SUN=null;
  function hhmm(m){m=((Math.round(m)%1440)+1440)%1440;var h=Math.floor(m/60),mm=m%60;
    return ar((h<10?'0':'')+h)+':'+ar((mm<10?'0':'')+mm);}
  function sunTimes(y,mo,dy,lat,lon,tz){
    var rad=Math.PI/180;
    var jd=(Date.UTC(y,mo-1,dy,12)-Date.UTC(2000,0,1,12))/86400000;
    var g=(357.529+0.98560028*jd)*rad;
    var q=280.459+0.98564736*jd;
    var L=(q+1.915*Math.sin(g)+0.020*Math.sin(2*g))*rad;
    var e=(23.439-0.00000036*jd)*rad;
    var RA=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L))/rad/15;
    var dec=Math.asin(Math.sin(e)*Math.sin(L))/rad;
    var EqT=q/15-RA; EqT=((EqT+12)%24+24)%24-12;
    var noon=12+tz-lon/15-EqT;
    var ha=function(h){var c=(Math.sin(h*rad)-Math.sin(lat*rad)*Math.sin(dec*rad))/(Math.cos(lat*rad)*Math.cos(dec*rad));
      if(c>1||c<-1)return null;return Math.acos(c)/rad/15;};
    var asrH=Math.atan(1/(1+Math.tan(Math.abs(lat-dec)*rad)))/rad;
    var o={};var put=function(k,v){o[k]=v==null?null:((v%24)+24)%24;};
    put('fajr',noon-ha(-19.5));put('sunrise',noon-ha(-0.833));put('dhuhr',noon);
    put('asr',noon+ha(asrH));put('maghrib',noon+ha(-0.833));put('isha',noon+ha(-17.5));
    return o;
  }
  function cachedToday(){
    try{
      var d=new Date(),tag=('0'+d.getDate()).slice(-2)+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+d.getFullYear();
      for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);
        if(k.indexOf('pt2-')!==0||k.indexOf(tag)<0)continue;
        var j=JSON.parse(localStorage.getItem(k));
        if(j&&j.timings)return j.timings;}
    }catch(e){}
    return null;
  }
  function coords(){
    try{
      for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);
        if(k.indexOf('pt2-')!==0)continue;
        var m=/pt2-[^-]*-[^-]*-(-?[0-9.]+)-(-?[0-9.]+)-/.exec(k);
        if(m)return {lat:+m[1],lon:+m[2]};}
    }catch(e){}
    return {lat:31.20,lon:29.92};   /* الإسكندرية — نفس المدينة الافتراضية بالتطبيق */
  }
  function applySun(){
    if(SUN)return true;
    try{
      var mn=function(x){var p=String(x).split(':');return (+p[0])*60+(+p[1])};
      var F,S2,Z,A,M,I,c=cachedToday();
      if(c&&c.Fajr&&c.Sunrise&&c.Dhuhr&&c.Asr&&c.Maghrib&&c.Isha){
        F=mn(c.Fajr);S2=mn(c.Sunrise);Z=mn(c.Dhuhr);A=mn(c.Asr);M=mn(c.Maghrib);I=mn(c.Isha);
      }else{
        var co=coords(),d=new Date(),tz=-d.getTimezoneOffset()/60;
        var t=sunTimes(d.getFullYear(),d.getMonth()+1,d.getDate(),co.lat,co.lon,tz);
        if(t.fajr==null||t.maghrib==null)return false;
        F=Math.round(t.fajr*60);S2=Math.round(t.sunrise*60);Z=Math.round(t.dhuhr*60);
        A=Math.round(t.asr*60);M=Math.round(t.maghrib*60);I=Math.round(t.isha*60);
      }
      if(!(F<S2&&S2<Z&&Z<A&&A<M&&M<I))return false;
      SUN={fajr:F,sunrise:S2,zawal:Z,asr:A,maghrib:M,isha:I,
           midnight:Math.round(M+(((F+1440)-M)/2))};   /* منتصف ما بين المغرب والفجر */
      var set=function(id,f,t2){for(var i2=0;i2<SLOTS.length;i2++)if(SLOTS[i2].id===id){
        SLOTS[i2].from=f;SLOTS[i2].to=t2;SLOTS[i2].win=hhmm(f)+' – '+hhmm(t2);}};
      var md=SUN.midnight%1440;
      set('fajr',F,S2);set('morning',S2,Z);set('midday',Z,A);set('evening',A,M);
      set('night',I,md);set('sleep',md,F);
      return true;
    }catch(e){return false}
  }
  window.__adSun=function(){return SUN};
  var LV=[['simple','بسيط'],['mid','متوسط'],['full','عالي']];
  var D=null,cur=null;
  function ar(x){return String(x).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d];});}
  function load(cb){if(D){cb();return;}fetch('adhkar.json').then(function(r){return r.json()}).then(function(j){D=j;cb()}).catch(function(){cb()});}
  function nowMin(){
    if(typeof window.__ADH_MIN==='number')return window.__ADH_MIN;   /* معاينة فقط */
    var p=/[?&]adh=(\d{1,2})(?::|%3A)(\d{2})/.exec(location.search);
    if(p)return (+p[1])*60+(+p[2]);           /* معاينة فقط: ?adh=HH:MM */
    var n=new Date();return n.getHours()*60+n.getMinutes();
  }
  function slotAt(m){applySun();
    for(var i=0;i<SLOTS.length;i++){var s=SLOTS[i];
      if(s.from<s.to){if(m>=s.from&&m<s.to)return s;}
      else{if(m>=s.from||m<s.to)return s;}}
    return SLOTS[0];
  }
  function items(s,level){
    applySun();
    return (s.lv[level]||s.lv.simple).map(function(ref){
      var c=D&&D[ref[0]]?D[ref[0]]:null,e=c&&c.i?c.i[ref[1]]:null;
      return e?{x:e.x,c:e.c||1,cite:ref[2]||CITE[ref[0]]||'',chapter:c.t}:null;
    }).filter(Boolean);
  }
  /* البطاقة على الرئيسية: ذكر الفترة الحالية، ثابت، ملتف، كامل */
  function paintHomeCard(){
    return; /* الشريط التاني بياخد الذكر: شريط الدعاء ما بينلمس */
    var box=document.getElementById('dua');if(!box||!D)return;
    var s=slotAt(nowMin()),it=items(s,'simple')[0];if(!it)return;
    var dt=box.querySelector('.dt');if(!dt)return;
    dt.textContent=it.x;
    var dr=box.querySelector('.dr');
    if(dr)dr.textContent=s.label+' · '+it.cite+(s.neutral?' · ذكر مطلق':'');
    var dl=box.querySelector('.dl');
    if(dl)dl.textContent='ذكر هذه الفترة';
    /* ارتفاع البطاقة ثابت، فلو النص أطول من المساحة ينزل حجم خطه درجة درجة بدل ما ينقص */
    try{
      dt.style.fontSize='';
      var avail=box.clientHeight-(box.querySelector('.dl')?22:10)-(box.querySelector('.dr')?18:0);
      var fs=20;
      while(dt.scrollHeight>avail&&fs>15){fs-=1;dt.style.fontSize=fs+'px';}
    }catch(e){}
  }
  /* v90cal: تنبيهات الأذكار على تقويم الهاتف — ملف ICS بأحداث مؤرَّخة لثلاثين يومًا،
     كل حدث في بداية فترته، والأوقات من حساب الشمس نفسه اللي بتستعمله الشاشة.
     الملف عائم التوقيت (بلا Z وبلا TZID) عشان الساعة المحلية تفضل هي المرجع لو الجهاز غيّر التوقيت. */
  var CAL_DAYS=30;
  function p2(n){return (n<10?'0':'')+n;}
  function icsEsc(s){return String(s).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n');}
  function icsFold(line){
    var out=[],cur='',n=0;
    for(var i=0;i<line.length;i++){
      var ch=line.charAt(i),b=encodeURIComponent(ch).replace(/%[0-9A-F]{2}/g,'x').length;
      if(n+b>74){out.push(cur);cur=' ';n=1;}
      cur+=ch;n+=b;
    }
    out.push(cur);
    return out.join('\r\n');
  }
  function localStamp(dt){
    return dt.getFullYear()+p2(dt.getMonth()+1)+p2(dt.getDate())+'T'+p2(dt.getHours())+p2(dt.getMinutes())+'00';
  }
  function calEvents(days){
    var co=coords(),out=[],base=new Date(),Y=base.getFullYear(),M=base.getMonth(),D0=base.getDate();
    for(var k=0;k<days;k++){
      var d=new Date(Y,M,D0+k);
      var t=sunTimes(d.getFullYear(),d.getMonth()+1,d.getDate(),co.lat,co.lon,-d.getTimezoneOffset()/60);
      if(!t||t.fajr==null||t.isha==null)continue;
      var d2=new Date(Y,M,D0+k+1);
      var t2=sunTimes(d2.getFullYear(),d2.getMonth()+1,d2.getDate(),co.lat,co.lon,-d2.getTimezoneOffset()/60);
      var F=Math.round(t.fajr*60),SR=Math.round(t.sunrise*60),Z=Math.round(t.dhuhr*60),
          A=Math.round(t.asr*60),IS=Math.round(t.isha*60);
      var F2=(t2&&t2.fajr!=null)?Math.round(t2.fajr*60):F;
      var MID=Math.round(IS+(((F2+1440)-IS)/2));
      var plan=[[F,'fajr','أذكار بعد الفجر'],[SR,'morning','أذكار الصباح'],[Z,'midday','أذكار وسط النهار'],
                [A,'evening','أذكار المساء'],[IS,'night','أذكار الليل'],[MID,'sleep','أذكار قبل النوم']];
      for(var i=0;i<plan.length;i++){
        var st=new Date(d.getFullYear(),d.getMonth(),d.getDate(),0,plan[i][0]);
        out.push({id:plan[i][1],title:plan[i][2],start:st});
      }
    }
    return out;
  }
  function buildIcs(days){
    days=days||CAL_DAYS;
    var ev=calEvents(days),n=new Date();
    var stamp=n.getUTCFullYear()+p2(n.getUTCMonth()+1)+p2(n.getUTCDate())+'T'+
              p2(n.getUTCHours())+p2(n.getUTCMinutes())+p2(n.getUTCSeconds())+'Z';
    var L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Quran App//Adhkar//AR','CALSCALE:GREGORIAN',
           'METHOD:PUBLISH','X-WR-CALNAME:أذكار اليوم'];
    for(var i=0;i<ev.length;i++){
      var e=ev[i];
      if(e.start.getTime()<n.getTime())continue;   /* الأحداث اللي فاتت مش بتنزل في الملف */
      var en=new Date(e.start.getTime()+30*60000);
      L.push('BEGIN:VEVENT');
      L.push('UID:adk-'+e.start.getFullYear()+p2(e.start.getMonth()+1)+p2(e.start.getDate())+'-'+e.id+'@quran-app');
      L.push('DTSTAMP:'+stamp);
      L.push('DTSTART:'+localStamp(e.start));
      L.push('DTEND:'+localStamp(en));
      L.push('SUMMARY:'+icsEsc(e.title));
      L.push('DESCRIPTION:'+icsEsc('من تطبيق القرآن — أذكار اليوم'));
      L.push('TRANSP:TRANSPARENT');
      L.push('BEGIN:VALARM');
      L.push('ACTION:DISPLAY');
      L.push('TRIGGER:PT0M');
      L.push('DESCRIPTION:'+icsEsc(e.title));
      L.push('END:VALARM');
      L.push('END:VEVENT');
    }
    L.push('END:VCALENDAR');
    return L.map(icsFold).join('\r\n')+'\r\n';
  }
  function calCard(){
    var st=['اضغط الزر أعلاه.',
            'افتح الملف الذي نزل على هاتفك، أو التقويم لو فتح من نفسه.',
            'اضغط «إضافة الكل» لتوافق على التنبيهات.',
            'بعدها تصلك التنبيهات من تقويم هاتفك، بلا إنترنت وبلا فتح التطبيق.',
            'الملف يغطي '+ar(CAL_DAYS)+' يومًا. بعد انتهائها اضغط الزر مرة أخرى.'];
    var num=['١','٢','٣','٤','٥'];
    return '<div class="card adkcal" id="adkCal">'+
      '<div class="calh">تنبيهات الأذكار على تقويم هاتفك</div>'+
      '<div class="calsub">الأوقات محسوبة من مواقيت الصلاة في التطبيق لموقعك، وتتغير كل يوم، فالملف أحداث مؤرَّخة لا مواعيد ثابتة.</div>'+
      '<button class="calbtn" id="adkCalBtn" type="button">أضف التنبيهات للتقويم</button>'+
      '<ul class="calsteps">'+st.map(function(t,i){return '<li><b>'+num[i]+'.</b> '+t+'</li>';}).join('')+'</ul>'+
      '</div>';
  }
  function downloadIcs(){
    var ics=buildIcs(CAL_DAYS);
    try{
      var blob=new Blob([ics],{type:'text/calendar;charset=utf-8'});
      var url=URL.createObjectURL(blob);
      var a=document.createElement('a');
      a.href=url;a.download='adhkar-reminders.ics';a.rel='noopener';
      document.body.appendChild(a);a.click();
      setTimeout(function(){try{document.body.removeChild(a);URL.revokeObjectURL(url)}catch(e){}},4000);
      return {ok:1,bytes:blob.size,days:CAL_DAYS,events:calEvents(CAL_DAYS).length};
    }catch(e){return {ok:0,err:String((e&&e.message)||e)};}
  }
  /* شاشة أذكار اليوم */
  function screen(level){
    level=level||'simple';
    var s=slotAt(nowMin()),list=items(s,level);
    var app=document.getElementById('app');if(!app||!D)return;
    document.body.classList.add('h57off');document.body.classList.remove('h57on');
    document.body.classList.add('adkopen');
    if(window.__h58setTab)try{window.__h58setTab('')}catch(e){}
    app.innerHTML='<div class="card adk"><h3>أذكار اليوم</h3>'+
      '<p class="sub">الأذكار موزّعة على مدار اليوم بالساعة، ولها ثلاث درجات تختار منها ما تشاء. كل نص منقول من مصدره ومكتوب تحته.</p>'+
      '<div class="adkslots">'+SLOTS.map(function(x){
        return '<span class="adkslot'+(x.id===s.id?' on':'')+'">'+x.label+'<b>'+x.win+'</b></span>';}).join('')+'</div>'+
      '<div class="adklv">'+LV.map(function(l){
        return '<button data-lv="'+l[0]+'" class="'+(l[0]===level?'on':'')+'">'+l[1]+'</button>';}).join('')+'</div>'+
      '<p class="sub">الفترة الحالية: <b>'+s.label+'</b> · '+s.win+' · الدرجة: <b>'+(LV.filter(function(l){return l[0]===level})[0]||['',''])[1]+'</b>'+(s.neutral?' · <b>ذكر مطلق</b> (نصه بلا وقت، مش منسوب لباب)':'')+'</p>'+
      '</div>'+
      list.map(function(it,i){
        return '<div class="card adkitem"><div class="adkx">'+it.x+'</div>'+
          '<div class="adkf"><span>'+(it.c>1?'× '+ar(it.c):'مرة واحدة')+'</span><span>'+it.cite+'</span></div></div>';}).join('')+
      calCard();
    app.querySelectorAll('[data-lv]').forEach(function(b){b.onclick=function(){screen(b.dataset.lv);};});
    var cb=app.querySelector('#adkCalBtn');
    if(cb)cb.onclick=function(e){e.preventDefault();downloadIcs();};
    window.scrollTo(0,0);
    setTimeout(function(){try{if(window.__h58sync)window.__h58sync()}catch(e){}},220);
  }
  window.__adDay={screen:screen,slot:function(){return slotAt(nowMin())},paint:paintStrip,dbg:function(){return {search:location.search,min:nowMin()}},
    ics:buildIcs,cal:downloadIcs,calEvents:calEvents,calDays:function(){return CAL_DAYS}};
  function watchDua(){
    var box=document.getElementById('dua');if(!box||box.__adkW)return;box.__adkW=1;
    var mo=new MutationObserver(function(){
      if(box.__adkBusy)return;box.__adkBusy=1;paintHomeCard();
      setTimeout(function(){box.__adkBusy=0;},60);
    });
    mo.observe(box,{childList:true,subtree:true,characterData:true});
  }
  function schedulePaint(){
    [150,600,1400,2800,5000].forEach(function(t){setTimeout(paintHomeCard,t);});
  }
  /* الشريط الثاني: نفس شكل شريط الدعاء، يعرض ذكر الفترة الحالية، ويفتح شاشة الفترة بالدرجات. */
  function ensureStrip(){
    var dua=document.getElementById('dua');if(!dua)return null;
    var st=document.getElementById('dhikr');
    if(!st){
      st=document.createElement('div');st.id='dhikr';st.className='dua adkd';st.setAttribute('role','button');st.tabIndex=0;
      st.innerHTML='<span class="dl">ذكر هذه الفترة</span><div class="tick"><span class="dt"></span></div><span class="dr"></span>';
    }
    /* the skeleton now ships in the first paint, so the handlers must be wired outside the create branch */
    if(!st.__adkWired){
      st.__adkWired=1;
      st.addEventListener('click',function(){openScreen('simple');});
      st.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' ')openScreen('simple');});
    }
    if(dua.nextSibling!==st)dua.parentNode.insertBefore(st,dua.nextSibling);
    return st;
  }
  function paintStrip(){
    var st=ensureStrip();if(!st||!D)return;
    var s=slotAt(nowMin()),it=items(s,'simple')[0];if(!it)return;
    var dt=st.querySelector('.dt'),dr=st.querySelector('.dr'),dl=st.querySelector('.dl');
    if(dt)dt.textContent=it.x;
    if(dr)dr.textContent=s.label+' · '+it.cite+(s.neutral?' · ذكر مطلق':'');
    if(dl)dl.textContent='ذكر هذه الفترة';
    /* ما في قص: حجم الخط بينزل لحد ما النص كامل يدخل ارتفاع الشريط */
    try{
      var tick=st.querySelector('.tick');
      if(dt&&dl&&tick){var dlh=dl.offsetHeight||0;var f=18;var room=st.clientHeight-8;
        dt.style.setProperty('font-size',f+'px','important');
        while((dlh+tick.offsetHeight)>room&&f>11){f-=0.5;dt.style.setProperty('font-size',f+'px','important');}
        window.__adkF=f;window.__adkNeed=dlh+tick.offsetHeight;window.__adkRoom=room;}
    }catch(e){}
    try{ if(window.__h58sizeGrid)window.__h58sizeGrid(); }catch(e){}
  }
  function openScreen(level){
    document.body.classList.add('h57off');document.body.classList.remove('h57on');
    document.body.classList.add('adkopen');
    try{if(window.__h58setTab)window.__h58setTab('')}catch(e){}
    screen(level||'simple');
  }
  function schedulePaint(){
    [150,600,1400,2800,5000].forEach(function(t){setTimeout(paintStrip,t);});
  }
  function clearScr(){try{document.body.classList.remove('adkopen')}catch(e){}}
  function wrapHome(){try{var h=window.__h58home;if(h&&!h.__adkWrap){var w=function(){clearScr();return h.apply(null,arguments)};w.__adkWrap=1;window.__h58home=w;}}catch(e){}}
  function boot(){
    load(function(){
      schedulePaint();wrapHome();setTimeout(wrapHome,1500);addEventListener('hashchange',clearScr);
      addEventListener('hashchange',schedulePaint);
      setInterval(paintStrip,60000);
      [800,2000,4000].forEach(function(t){setTimeout(function(){
        var d=document.getElementById('dua');if(!d||d.__adkW)return;d.__adkW=1;
        new MutationObserver(function(){if(d.__adkBusy)return;d.__adkBusy=1;paintStrip();setTimeout(function(){d.__adkBusy=0;},60);})
          .observe(d,{childList:true,subtree:true,characterData:true});
      },t);});
    });
  }
  if(document.readyState==='complete'||document.readyState==='interactive')setTimeout(boot,1200);else window.addEventListener('load',function(){setTimeout(boot,1200)});
})();


/* v89w: باب «أذكار اليوم» جوّا شاشة الأذكار — الشاشة كانت بتعرض الأبواب بس، والملف
   بيشتغل من كارت الرئيسية، فالباب من جوّه الشاشة ما كانش موجود. */
(function(){
  function entry(){
    try{
      var app=document.getElementById('app'); if(!app||app.querySelector('#adkDayEntry'))return;
      var sech=app.querySelector('.sech'); if(!sech||String(sech.textContent).trim()!=='الأذكار')return;
      var card=document.createElement('div'); card.className='card'; card.id='adkDayEntry';
      card.innerHTML='<div style="display:flex;align-items:center;justify-content:space-between;gap:10px">'+
        '<div><b style="font:700 15px Cairo,system-ui,sans-serif">أذكار اليوم</b>'+
        '<div class="sub" style="margin-top:2px">الصباح والمساء والذكر المطلق — بالوقت الحالي</div></div>'+
        '<button class="btn" type="button" style="width:auto;height:40px;padding:0 16px;margin:0">افتح</button></div>';
      var b=card.querySelector('button');
      b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();try{window.adkDay()}catch(_){}},true);
      var first=app.querySelector('.card');
      if(first&&first.parentNode===app)app.insertBefore(card,first); else app.insertBefore(card,app.firstChild);
    }catch(e){}
  }
  setInterval(entry,900);
  var app=document.getElementById('app');
  if(app) new MutationObserver(entry).observe(app,{childList:true,subtree:false});
})();
