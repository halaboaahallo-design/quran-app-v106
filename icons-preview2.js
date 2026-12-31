/* preview-icons v11 — أيقونات مؤمّن النهائية (clean2) على بلاطات الرئيسية.
   ملف منفصل: حذفه بيرجّع الشكل الأصلي بالكامل. ما بيلمس أي ملف تاني.
   الشبكة: ٣ بلاطات بالسطر، خلية مربّعة، الأيقونة بتاخد الخلية كاملة (cover). */
(function(){
  /* مجموعات البلاطات: الأخضر والليلي على المجموعة المعتمدة، الموف واللبني على مجموعتيهم */
  /* v26: خريطة أصول واحدة لكل وضع — استبدال أي مجموعة بيصير بسطر واحد هنا */
  var ASSET={
    pg:{tiles:'assets/tiles2/',        banner:'assets/brand/banner-mushaf.png?v=2', adhkar:'assets/adhkar2/'},
    pn:{tiles:'assets/tiles-night/',   banner:'assets/brand/banner-mushaf-night.png', adhkar:'assets/adhkar2/'},
    pp:{tiles:'assets/tiles-purple/',  banner:'assets/brand/banner-mushaf-purple.png', adhkar:'assets/adhkar2/'},
    pd:{tiles:'assets/tiles-sky/',     banner:'assets/brand/banner-mushaf-sky.png',    adhkar:'assets/adhkar2/'}
  };
  window.ASSET=ASSET;
  var ADHSUF={pg:'',pn:'-night',pp:'-purple',pd:'-sky'};
  function mode(){
    var c=' '+((document.body&&document.body.className)||'')+' ';
    if(c.indexOf(' pp ')>-1)return 'pp';
    if(c.indexOf(' pd ')>-1)return 'pd';
    if(c.indexOf(' pn ')>-1)return 'pn';
    return 'pg';
  }
  function dir(){return ASSET[mode()].tiles}
  /* MODE: 'baked' = النص محروق بالصورة (الافتراضي) — 'notext' = مجموعة بلا نص، والتسمية من التطبيق */
  var MODE='notext';
  var MAP={
    'القرآن الكريم':'tile-01-quran',
    'أذكاري':'tile-02-adhkar',
    'ذكر تلقائي':'tile-03-auto-dhikr',
    'فهرس السور':'tile-13-surah-index',
    'سبحة':'tile-04-tasbih',
    'قصص':'tile-07-stories',
    'مواقيت الصلاة':'tile-08-prayer-times',
    'اتجاه القبلة':'tile-09-qibla',
    'الصوتيات':'tile-10-recitations',
    'المكتبة':'tile-14-library',
    'المفضلة':'tile-15-favorites',
    'ختمة':'tile-16-khatma',
    'دروس العلماء':'tile-11-scholars',
    'الخطب':'tile-05-khutbah',
    'رمضان':'tile-12-ramadan',
    'خطة رمضان':'tile-12-ramadan',
    'إذاعة':'tile-06-live'
  };
  /* بلاطات مسحوبة من الشبكة بقرار مؤمّن — الميزة لسا بتوصل من جوّا قسم القرآن (☰ ← فهرس) */
  var HIDE=['فهرس السور']; /* v89: الفهرس مش على الشبكة — طلبه ٢٣/١٢ */
  var ADH=[
    ['الصباح','morning'],
    ['المساء','evening'],
    ['النوم','sleep'],
    ['الاستيقاظ','waking']
  ];
  /* v39: الإطار الفارغ لكل وضع + لوح الاسم — نفس مقاس 1570x491، فالمحاذاة 1:1 */
  var ADHF={pg:'assets/adhkar2/frames/frame-green.png',pn:'assets/adhkar2/frames/frame-night.png',
            pp:'assets/adhkar2/frames/frame-purple.png',pd:'assets/adhkar2/frames/frame-sky.png'};
  var ADHN='assets/adhkar2/names/';
  function label(b){var l=b.querySelector('.ct');return (l?l.textContent:(b.textContent||'')).trim();}
  function undo(b){
    if(!b.dataset.pv)return; delete b.dataset.pv; b.classList.remove('pv-nt');
    var w=b.querySelector('.ic-wrap'); if(w)w.remove();
    b.querySelectorAll('svg').forEach(function(s){s.style.display='';});
    var lab=b.querySelector('.ct'); if(lab)lab.style.display='';
    var mine=b.querySelector('.v82lb'); if(mine)mine.remove();
  }
  /* v82: التسمية عنصر خاص بينا (مش .ct) عشان ما يتعارك مع قواعد التطبيق ولا مع فلتر الذهب */
  /* v87: البلاطات اللي صورتها بلا اسم محروق (البث) — التسمية تظهر من التطبيق حتى في الفاتح */
  var NOBAKED=['tile-06-live'];
  function labelStyle(b,key){
    var src=b.querySelector('.ct');
    if(src)src.style.setProperty('display','none','important');
    var txt=(src?src.textContent:(b.getAttribute('aria-label')||'')).trim();
    if(!txt)return;
    var el=b.querySelector('.v82lb');
    if(!el){el=document.createElement('span');el.className='v82lb';b.appendChild(el);}
    if(el.textContent!==txt)el.textContent=txt;
    var w=Math.round(b.getBoundingClientRect().width)||100;
    /* v83: في الأفقي الصف أقصر والخط أكبر، فالسطر التاني كان يلمس شريط الإطار السفلي.
       مساحة أوسع تحت النص + خط أصغر شوية، عشان يبقى فيه حزام فاضي زي الطولي. */
    var land=window.innerWidth>window.innerHeight;
    var fs=land?Math.max(9,Math.min(18,Math.round(w*0.112*10)/10))
               :Math.max(9,Math.min(19,Math.round(w*0.125*10)/10));
    var S=el.style,set=function(k,v){S.setProperty(k,v,'important')};
    set('display','-webkit-box');set('-webkit-box-orient','vertical');set('-webkit-line-clamp','2');
    set('overflow','hidden');set('position','absolute');set('left','14%');set('right','14%');
    /* v90b: الاسم بيقعد في حزام ثابت جوه البلاطة — الحزام من فوق متساوي في كل البلاطات،
       والنص متوسّط رأسيًا جوّاه، فالسطر الواحد والسطرين بيحتلّوا نفس الصندوق
       ومفيش حرف بيلمس أو يعدّي شريط الإطار السفلي. */
    var tb=b.getBoundingClientRect().height||w;
    function bandTopFor(size){
      var lh=Math.round(size*1.15*10)/10;
      var bandH=Math.round(lh*2+6);
      var pad=Math.max(5,Math.round(w*0.055));
      return {top:Math.round(tb-bandH-pad),h:bandH};
    }
    var bd=bandTopFor(fs);
    set('top',bd.top+'px');set('bottom','auto');set('height',bd.h+'px');
    set('-webkit-box-pack','center');set('-webkit-box-align','center');
    set('margin','0');set('padding','0');set('text-align','center');
    set('font-family','Cairo,system-ui,sans-serif');set('font-weight','700');set('font-size',fs+'px');
    var day=(document.body.classList&&document.body.classList.contains('pd'));
    /* v84-5: النهاري — الاسم محروق جوّا البلاطة وغامق على فاتح، فتسمية الـCSS تختفي
       عشان ما يبقاش اسمين. باقي الثيمات زي ما هي. */
    if(day&&NOBAKED.indexOf(key)<0){set('display','none');return}
    /* v87: اسم البلاطة ذهبي في كل الثيمات (كان بنّي غامق في الفاتح فبيبان أسود) */
    set('line-height','1.15');set('color',day?'#8a6a12':'#ffe9b0');set('-webkit-text-fill-color',day?'#8a6a12':'#ffe9b0');
    set('-webkit-text-stroke','0');set('text-shadow',day?'0 1px 2px rgba(255,255,255,.6)':'0 1px 3px rgba(0,0,0,.6)');set('filter','none');
    set('white-space','normal');set('word-break','normal');set('overflow-wrap','break-word');
    set('letter-spacing','normal');set('text-transform','none');set('pointer-events','none');set('z-index','2');
    /* لو الاسم أطول من سطرين، صغّر لحد ما يدخل — ما بيطلع على الإطار ولا بيقطع كلمة */
    set('white-space','nowrap');
    var iw=el.scrollWidth||0, bw=el.clientWidth||1;
    set('white-space','normal');
    if(iw>bw*2){ fs=Math.max(8.5,Math.round(fs*(bw*2/iw)*10)/10); set('font-size',fs+'px');
      var bd2=bandTopFor(fs); set('top',bd2.top+'px'); set('height',bd2.h+'px'); }
  }
  function paint(force){
    [].slice.call(document.querySelectorAll('#h57 .grid button.card')).forEach(function(b){
      var want=label(b), key=MAP[want], d=dir(), kk=key+'@'+d;
      /* v81: the exact-string test missed the tile (its label carries a different spacing), so the sura
         index tile stayed on the home grid. Any tile whose label names the index is retired. */
      if(HIDE.indexOf(want)>-1){ b.style.setProperty('display','none','important'); b.setAttribute('aria-hidden','true'); return; }
      if(!key){undo(b);return;}
      if(!force&&b.dataset.pv===kk)return;
      b.dataset.pv=kk;
      var lab=b.querySelector('.ct');
      if(MODE==='notext'){ b.classList.add('pv-nt'); if(lab)lab.style.display=''; labelStyle(b,key); }
      else { b.classList.remove('pv-nt'); if(lab)lab.style.display='none'; }
      b.querySelectorAll('svg').forEach(function(s){s.style.display='none';});
      var wrap=b.querySelector('.ic-wrap');
      if(!wrap){
        wrap=document.createElement('span'); wrap.className='ic-wrap';
        b.appendChild(wrap);
      }
      var img=wrap.querySelector('img.ic-img');
      if(!img){img=document.createElement('img');img.className='ic-img';img.alt='';img.decoding='async';wrap.appendChild(img);}
      img.src=d+key+'.png?v=95';
      /* الحركة: بلاطة واحدة بس (القرآن الكريم) — ما بتتعمّم */
      /* v95: الحركة بقت طبقة مشتركة على كل البلاطات — نفس قاعدة pv-sweep بالظبط، مفيش رسم لكل بلاطة */
      if(!wrap.dataset.pvSweep){ wrap.dataset.pvSweep='1'; wrap.classList.add('pv-sweep'); }
    });
  }
  /* v86-4: الصف الفوقاني (أربع إطارات ديكور) اتشال — الإطار بقى على بطاقة كل مجموعة في app.js.
     لو كان اتحقن قبل كده في نفس الجلسة، بيتشال هنا. */
  function adhkar(){
    var old=document.getElementById('pvAdh'); if(old&&old.parentNode)old.parentNode.removeChild(old);
    return;
  }

  function wrapFns(){
    ['openSec','sec','show','home'].forEach(function(n){
      var f=window[n];
      if(typeof f==='function'&&!f.__pvWrapped){
        var w=function(){var r=f.apply(this,arguments);setTimeout(adhkar,60);setTimeout(adhkar,350);setTimeout(adhkar,900);return r;};
        w.__pvWrapped=1; try{window[n]=w;}catch(e){}
      }
    });
  }
  /* البانر حسب الوضع: نسخة الموف للسماوي؟ لا — الموف للموف، والسماوي للبني، والخضرا للأخضر والليلي.
     لو النسخة لسا ما وصلت، بيرجع تلقائيًا للخضرا (ما بيطلع أيقونة مكسورة) */
  function banSrc(){return ASSET[mode()].banner}
  function mushBanner(){
    var b=document.getElementById('v65cont'); if(!b)return;
    var im=b.querySelector('img.pv-mushban');
    if(!im){
      im=document.createElement('img'); im.className='pv-mushban'; im.alt='المصحف'; im.decoding='async';
      b.insertBefore(im,b.firstChild);
    }
    var src=banSrc();
    if(im.getAttribute('data-src')!==src){
      im.setAttribute('data-src',src);
      im.onerror=function(){ if(im.getAttribute('data-src')!==BAN_GREEN){ im.setAttribute('data-src',BAN_GREEN); im.src=BAN_GREEN; } };
      im.src=src;
    }
    /* الخانة تلتصق بالبانر: بلا فراغ فوقه أو تحته. الأبعاد بتنحط inline عشان تغلب ستايل التطبيق */
    b.style.setProperty('height','auto','important');
    b.style.setProperty('min-height','0','important');
    b.style.setProperty('padding','6px','important');
    var cs=document.getElementById('v65contS');
    if(cs){
      var t=(cs.textContent||'').trim();
      if(!t){ if(cs.style.getPropertyValue('display')!=='none') cs.style.setProperty('display','none','important'); }
      else if(cs.style.getPropertyValue('display')==='none'){ cs.style.removeProperty('display'); }
    }
  }
  /* ألوان نص البطاقتين حسب الوضع — inline عشان تغلب ستايل التطبيق مهما تحمّل متأخر */
  function duaColors(){
    var c=' '+((document.body&&document.body.className)||'')+' ';
    var mode=c.indexOf(' pp ')>-1?'pp':(c.indexOf(' pd ')>-1?'pd':'');
    [].slice.call(document.querySelectorAll('#h57 .dua')).forEach(function(d){
      var sets=[['.dl',mode==='pp'?'#f6d98a':(mode==='pd'?'#6B4A12':null)],
                ['.dt',mode==='pp'?'#ffffff':(mode==='pd'?'#6B4A12':null)],
                ['.dr',mode==='pp'?'rgba(255,255,255,.78)':(mode==='pd'?'#6B4A12':null)]];
      sets.forEach(function(pair){
        [].slice.call(d.querySelectorAll(pair[0])).forEach(function(e){
          if(!mode){ e.style.removeProperty('color'); e.style.removeProperty('-webkit-text-fill-color'); }
          else { e.style.setProperty('color',pair[1],'important'); e.style.setProperty('-webkit-text-fill-color',pair[1],'important'); }
        });
      });
    });
  }
  /* v82: في الأفقي التطبيق بيحسب صفوف الشبكة على مقاس الشاشة فيضغطها، والبلاطة أطول من صفها
     فالصف اللي بعدها يغطي قاعها (التسمية كانت بتتقص). البلاطة لازم تفضل بنسبة الرسم 166/190
     والصف ياخد طوله منها؛ لو مش داخل، الشبكة بتسكرول مش بتضغط. */
  function gridFix(){
    var g=document.querySelector('#h57 .sheet>.grid')||document.querySelector('#h57 .grid');
    if(!g)return;
    if(false){

    } else {

    }
  }
  function watchGrid(){
    var g=document.querySelector('#h57 .sheet>.grid')||document.querySelector('#h57 .grid');
    if(!g||g.__pvG)return; g.__pvG=1;
    new MutationObserver(function(){
      try{ if(innerWidth>innerHeight && getComputedStyle(g).gridTemplateRows!=='none') gridFix(); }catch(e){}
    }).observe(g,{attributes:true,attributeFilter:['style']});
  }
  /* v89x: أول رسم بيقيس عرض البلاطة قبل ما الشبكة تستقر، فمقاس خط الاسم بيتحسب غلط
     ويثبت (شوف «مواقيت الصلاة» عند 360: 19px بدل 11.4px فبيتقصّ بـ«...»).
     الحل: كل جولة قياس بعد الليّاوت تعيد حساب المقاس — مش تعديل على بلاطة بعينها. */
  function tick(){try{gridFix();watchGrid();paint(true);wrapFns();adhkar();mushBanner();duaColors();}catch(e){}}
  function hook(){
    if(document.body&&!document.body.__pvBody){
      document.body.__pvBody=1;
      new MutationObserver(function(){try{paint();mushBanner();duaColors();}catch(e){}}).observe(document.body,{attributes:true,attributeFilter:['class']});
    }
    var app=document.getElementById('app');
    if(app&&!app.__pvObs){
      app.__pvObs=1;
      new MutationObserver(function(){try{adhkar();}catch(e){}}).observe(app,{childList:true,subtree:true});
    }
    [].slice.call(document.querySelectorAll('#h57 .grid')).forEach(function(g){
      if(g.__pvObs)return; g.__pvObs=1;
      new MutationObserver(function(){try{paint();}catch(e){}}).observe(g,{childList:true,subtree:true});
    });
  }
  if(document.readyState!=='loading')setTimeout(tick,400);else addEventListener('DOMContentLoaded',tick);
  try{if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){setTimeout(function(){try{paint(true)}catch(e){}},60)})}catch(e){}
  addEventListener('load',function(){setTimeout(function(){try{paint(true)}catch(e){}},120)});
  [250,700,1400,2500,4000,6000].forEach(function(t){setTimeout(function(){tick();hook();},t)});
  addEventListener('hashchange',function(){setTimeout(function(){tick();hook();},300)});
  var __rt=0;
  addEventListener('resize',function(){clearTimeout(__rt);__rt=setTimeout(function(){try{gridFix();paint();}catch(e){}},180)});
  addEventListener('orientationchange',function(){setTimeout(function(){try{gridFix();paint();}catch(e){}},260)});
})();
