/* v65t: الهيرو والورقة مبنيين في الماركب، والـJS بيشغّل الانطواء والضغط بس */
(function(){
  function drive(){
    var h=document.getElementById('h57');if(!h)return;
    /* v66F: the sheet is the scroller (v65U moved the scroll off the grid), so read the sheet */
    var g=h.querySelector('.sheet')||h.querySelector('.grid');if(!g)return;
    var t=parseFloat(h.style.getPropertyValue('--col'))||0;
    var y=g.scrollTop;
    if(y>70)t=1;else if(y<25)t=0;
    if(h.style.getPropertyValue('--col')!==String(t))h.style.setProperty('--col',t);
  }
  function bind(){
    var h=document.getElementById('h57');if(!h)return;
    var g=h.querySelector('.sheet')||h.querySelector('.grid');
    if(g&&!g.__v65){g.__v65=1;g.addEventListener('scroll',drive,{passive:true});}
    /* v66F: the home starts at the top; a restored scroll position opened it half way down */
    if(!h.__v66top){h.__v66top=1;var s0=h.querySelector('.sheet');if(s0)s0.scrollTop=0;}
    var m=h.querySelector('.v65mush');
    if(m&&!m.__v65){m.__v65=1;m.addEventListener('click',function(){var c=h.querySelector('.card[data-go="mushaf"]');if(c)c.click();});
      m.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();m.click();}});}
    var nav=h.querySelector('nav.tabs');
    if(nav){var nh=Math.round(nav.getBoundingClientRect().height);if(nh>0)h.style.setProperty('--navh',nh+'px');}
    drive();
  }
  if(document.readyState!=='loading')bind();else document.addEventListener('DOMContentLoaded',bind);
  setInterval(bind,1200);
})();

/* ===== v65u: شريط تابع القراءة · قائمة واحدة · ملء الشاشة · أزرار القارئ الحيّة · الختمة ===== */
(function(){
  var R=document.documentElement;
  function AR2(n){try{return (typeof AR==='function')?AR(n):String(n)}catch(e){return String(n)}}

  /* (١) شريط «تابع القراءة»: آخر صفحة محفوظة، أو «افتح المصحف» بلا رقم */
  function cont(){
    var t=document.getElementById('v65contT'),s=document.getElementById('v65contS'),b=document.getElementById('v65cont');
    if(!t||!s)return;
    var p=+localStorage.getItem('lastp')||0;
    /* v65L: lastp can be 0 after storage is cleared; «صفحة ٠» is not a page */
    /* v89: طلبه ٢٣/١٢ — العنوان «المصحف» وتحته «تابع القراءة» */
    t.textContent='المصحف';
    s.textContent=(p>=1&&p<=604)?('تابع القراءة · صفحة '+AR2(p)):'تابع القراءة';
    if(b&&!b.__wired){b.__wired=1;b.onclick=function(){
      try{ var _p=+localStorage.getItem('lastp')||0; if(window.openReader)openReader((_p>=1&&_p<=604)?_p:1); }catch(e){}
    };}
  }
  /* v65w: every door into the reader clears the home shell first, so the frame is sized against the
     screen and not against a home container that is still on top of it. */
  var _or0=window.openReader;
  /* v65z: the page image is fetched and decoded BEFORE the reader opens, so the home is still on screen
     until the first page can paint. No blank theme-coloured frame, no jump. */
  var _opening=0;
  if(_or0)window.openReader=function(pg){
    if(_opening)return;
    var pr=+pg||+localStorage.getItem('lastp')||1;
    var url=window.__pgUrl?window.__pgUrl(pr):'';
    _opening=1;
    var done=function(){ _opening=0; return _or0.call(window,pr); };
    var im=new Image();
    var t=setTimeout(done,1400);
    im.onload=function(){ clearTimeout(t); done(); };
    im.onerror=function(){ clearTimeout(t); done(); };
    im.src=url;
    if(im.complete&&im.naturalWidth){ clearTimeout(t); done(); }
  };
  var _unused_guard=function(){
    /* v65y: the home stays on screen until the page is measured and ready - the swap happens in the
       reader's reveal, so there is never a blank green frame between the two screens. */
    var r=_or0.apply(this,arguments);
    /* v65y: whatever cleared the home, put it back until the reader has painted its first correct page */
    if(!window.__rdReady){ try{document.body.classList.add('h57on');document.body.classList.remove('h57off');}catch(e){} }
    setTimeout(function(){try{R.classList.remove('rdb');R.classList.add('rdbh');}catch(e){}},90);
    try{if(window.__v65settle)window.__v65settle();}catch(e){}
    return r;
  };
  /* v65y: the ready flag belongs to one reader session - a fresh open gets the gate again */
  var _ex0=window.exitReader;
  if(_ex0)window.exitReader=function(){ window.__rdReady=0; return _ex0.apply(this,arguments); };
  window.__v65uCont=cont;
  [200,700,1600,3000].forEach(function(x){setTimeout(cont,x)});
  var _hm=window.__h58home;
  if(_hm)window.__h58home=function(){var r=_hm.apply(this,arguments);setTimeout(cont,80);return r;};
  document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(cont,120)});

  /* (٥) شريط واحد للحالة: لمسة تُظهر العلوي (الرئيسية/ص/A+/تجويد/☰) والسفلي معاً، و٣ ثوانٍ سكون
     تخفيهما معاً. القارئ يفتح بلا أي شريط. */
  var T=null;
  function frameFill(){ try{R.style.setProperty('--tbh','0px');}catch(e){} }
  function refit(){ try{window.dispatchEvent(new Event('resize'));}catch(e){} }
  function arm(){ clearTimeout(T); T=setTimeout(function(){ R.classList.remove('rdb'); },3000); }
  function poke(){ if(!R.classList.contains('rd'))return;
    /* v66AA: clear the hidden class here instead of waiting for the 250ms reconciler below - the bar has
       to be on screen the moment the pointer moves, not up to a quarter second later. */
    if(R.classList.contains('rdbh'))R.classList.remove('rdbh');
    if(!R.classList.contains('rdb'))R.classList.add('rdb'); arm(); }
  window.__v65barShow=poke;
  document.addEventListener('touchstart',poke,{capture:true,passive:true});
  document.addEventListener('mousedown',poke,true);
  document.addEventListener('scroll',poke,{capture:true,passive:true});
  document.addEventListener('wheel',poke,{capture:true,passive:true});
  /* v66AA: with a real mouse the bars only came out on a click and slid away after 3s even with the
     pointer resting on them, so a slow reach lost the button and the click fell through to the page;
     and Tab walked into controls that were off-screen (measured: #pbar at y=781 on a 768 screen,
     opacity 0, focused ids rh/rp/rl/rm/rtj with nothing visible). Now: moving the mouse brings the bars
     out, resting on either bar keeps them, and keyboard focus brings them out too, so no control is ever
     focusable while it is invisible. No media query gates this: (hover:hover) and (pointer:fine) both
     read false in a headless browser and on some touchscreen laptops, so the rule is unconditional and a
     touch device is unaffected (a tap already shows the bars). */
  try{
    var inBar=function(e){var t=e&&e.target;return !!(t&&t.closest&&t.closest('#rdbar,#pbar'));};
    var hold=function(){clearTimeout(T);if(!R.classList.contains('rd'))return;
      if(R.classList.contains('rdbh'))R.classList.remove('rdbh');
      R.classList.add('rdb');};
    document.addEventListener('mousemove',function(e){if(!inBar(e))poke();},{capture:true,passive:true});
    document.addEventListener('mouseover',function(e){if(inBar(e))hold();},true);
    document.addEventListener('mouseout',function(e){if(inBar(e))arm();},true);
    document.addEventListener('focusin',function(e){if(inBar(e))poke();},true);
  }catch(e){}
  /* لا مراقب على كلاس <html>: التطبيق بيغيّر كلاسات عليه بنفسه، ومراقبين متقابلين بيعلّقوا الصفحة.
     بدلها فحص خفيف كل ٢٥٠ms بيوحّد الشريطين على حالة `rdb`. */
  /* v65A: زر «تسميع» في شريط القارئ — يفتح القارئ النصي على نفس الصفحة */
  setInterval(function(){
    if(!R.classList.contains('rd'))return;
    var bar=document.getElementById('rdbar'); if(!bar||document.getElementById('v65AmemBtn'))return;
    var b=document.createElement('button'); b.id='v65AmemBtn'; b.textContent='تسميع';
    b.style.cssText='color:#f6d98a;border-color:#b8902f;font-weight:700';
    /* v65L: fire on pointerup as well as click. A real touch can lose its click (the bar is rebuilt on
       page turns, and a synthetic click needs the same node under down and up), which is why the auditor's
       real tap did nothing while element.click() worked. */
    b.style.touchAction='manipulation';b.style.cursor='pointer';
    var go=function(e){if(e&&e.stopPropagation)e.stopPropagation();
      var now=Date.now();if(b.__t&&now-b.__t<600)return;b.__t=now;
      var pg=+window.__rp||+localStorage.getItem('lastp')||1;
      try{if(window.__v65Atext)window.__v65Atext(pg);}catch(err){}
      /* v65Q: the button opens the text reader AND turns memorisation on - before this it only opened the
         reader, so the word blur never appeared and the toast read «تم إيقاف وضع التسميع». */
      setTimeout(function(){
        try{
          if(window.memToggle&&!document.documentElement.classList.contains('mem'))window.memToggle();
        }catch(err){}
      },700);};
    b.onclick=go;b.addEventListener('pointerup',go);
    var m=bar.querySelector('#rmenu'); if(m)bar.insertBefore(b,m); else bar.appendChild(b);
  },250);
  setInterval(function(){
    if(!R.classList.contains('rd')){ if(R.classList.contains('rdbh'))R.classList.remove('rdbh'); window.__rdReady=0; return; }
    var wantHidden=!R.classList.contains('rdb');
    if(R.classList.contains('rdbh')!==wantHidden){
      R.classList.toggle('rdbh',wantHidden);
      frameFill();
      setTimeout(refit,40);
    }
  },250);

  /* (٤) قائمة ☰ في القارئ: نخلي بس الأزرار اللي إلها هدف موجود فعلاً */
  function palSheet(){
    var old=document.getElementById('v65pal');if(old){old.remove();return;}
    var d=document.createElement('div');d.id='v65pal';
    var items=[['g','أخضر'],['p','بنفسجي'],['n','ليلي'],['d','نهاري']];
    d.innerHTML='<div class="p"><b>الألوان</b><div class="row">'+items.map(function(x){
      return '<button type="button" data-p="'+x[0]+'">'+x[1]+'</button>';}).join('')+
      '</div><button type="button" class="x">إغلاق</button></div>';
    document.body.appendChild(d);
    d.querySelectorAll('button[data-p]').forEach(function(b){
      b.onclick=function(){ try{localStorage.setItem('pal',b.dataset.p);}catch(e){}
        try{if(window.__ap)window.__ap();}catch(e){} d.remove(); };
    });
    d.querySelector('.x').onclick=function(){d.remove()};
  }
  window.__v65palSheet=palSheet;
  function fixMenu(){
    var m=document.getElementById('rdmenu');if(!m||!m.classList.contains('on'))return;
    m.querySelectorAll('button[data-m]').forEach(function(b){
      var k=b.dataset.m;
      if(k==='pal'){ b.onclick=function(e){e.preventDefault();e.stopPropagation();
        m.classList.remove('on');palSheet();}; return; }
      if(k==='cp'){ b.remove(); return; }          /* نسخ صفحة صورة: ما في نص يننسخ */
      if(!document.getElementById(k)) b.remove();  /* زر ما إله هدف في قارئ الصور */
    });
  }
  function watchMenu(){
    var mo=new MutationObserver(function(){fixMenu()});
    mo.observe(document.body,{childList:true,subtree:true});
  }
  watchMenu();

  /* (٣) شاشة الختمة: عدد الختمات + تقدّم الختمة الحالية، بلا دعاء الختم */
  window.__v65uKhatma=function(){
    try{document.documentElement.classList.remove('rd')}catch(e){}
    try{document.body.classList.remove('h57on')}catch(e){}
    document.body.classList.add('h57off');
    var done=+localStorage.getItem('kh_done')||0;
    var p=+localStorage.getItem('lastp')||0;
    var pct=p?Math.min(100,Math.round(p/604*100)):0;
    var a=document.getElementById('app');if(!a)return;
    a.innerHTML='<div class="card"><h3>ختمة قراءة واستماع</h3>'+
      (done?'<div class="khbig"><b>'+AR2(done)+'</b><span>ختمة مكتملة</span></div>':'<div class="khbig khzero"><b>لم تبدأ ختمة بعد</b></div>')+
      '<div class="khbar"><i style="width:'+pct+'%"></i></div>'+
      '<div class="khsub">الختمة الحالية: صفحة <bdi>'+AR2(p||1)+'</bdi> من <bdi>'+AR2(604)+'</bdi> · <bdi>'+AR2(pct)+'٪</bdi></div>'+
      '<button class="khbtn" id="khgo">افتح المصحف من حيث وقفت</button>'+
      '<button class="khbtn" id="khfin">أنهيت الختمة، احسبها</button>'+
      '<button class="khbtn" id="khnew">ابدأ ختمة جديدة من الفاتحة</button></div>';
    var g=document.getElementById('khgo');if(g)g.onclick=function(){try{if(window.openReader)openReader(+localStorage.getItem('lastp')||1)}catch(e){}};
    var f=document.getElementById('khfin');if(f)f.onclick=function(){
      var n=(+localStorage.getItem('kh_done')||0)+1;localStorage.setItem('kh_done',n);
      localStorage.setItem('lastp','1');window.__v65uKhatma();};
    var w=document.getElementById('khnew');if(w)w.onclick=function(){
      localStorage.setItem('lastp','1');window.__v65uKhatma();};
    window.scrollTo(0,0);
  };
})();

/* ===== v65A: قارئ نصي محلي (بلا شبكة) + تسميع + رجوع للصور على نفس الصفحة ===== */
(function(){
  var TXT=null,SEQ=null,IDX=null,PGS=null,SNM=null,LOADING=null;
  function ar(n){try{return (typeof AR==='function')?AR(n):String(n)}catch(e){return String(n)}}
  function load(){
    if(LOADING)return LOADING;
    LOADING=Promise.all([
      fetch('tanzil/quran-uthmani.txt').then(function(r){return r.text()}).then(function(t){
        var m={},lines=t.split('\n'),i,l,p,s,a;
        for(i=0;i<lines.length;i++){l=lines[i];
          if(!l||l.charAt(0)==='#')continue;
          p=l.split('|'); if(p.length<3||!/^\d+$/.test(p[0]))continue;
          s=+p[0];a=+p[1];(m[s]||(m[s]={}))[a]=p.slice(2).join('|');}
        TXT=m;
        SEQ=[];IDX={};
        for(s=1;s<=114;s++){var o=m[s];if(!o)continue;var ks=Object.keys(o).map(Number).sort(function(x,y){return x-y});
          for(i=0;i<ks.length;i++){IDX[s+':'+ks[i]]=SEQ.length;SEQ.push([s,ks[i]]);}}
      }),
      fetch('tanzil/quran-data.json').then(function(r){return r.json()}).then(function(d){PGS=d.pages}),
      fetch('surahs.json').then(function(r){return r.json()}).then(function(d){SNM={};d.forEach(function(x){SNM[x.number]=x.name})}).catch(function(){SNM={}})
    ]);
    return LOADING;
  }
  function bism(){try{return TXT[1][1]}catch(e){return ''}}
  function words(t){
    return t.split(' ').map(function(w){return w?'<span class="w">'+w+'</span>':' '}).join(' ');
  }
  window.__v65Atext=function(pg){
    pg=Math.max(1,Math.min(604,+pg||+localStorage.getItem('lastp')||1));
    var t0=(window.performance&&performance.now)?performance.now():Date.now();
    var ap=document.getElementById('app');
    if(ap)ap.innerHTML='<div class=card>جارٍ فتح الصفحة…</div>';
    try{document.documentElement.classList.remove('rd');document.documentElement.classList.add('rtxt');document.body.classList.remove('h57on');document.body.classList.add('h57off');}catch(e){}
    return load().then(function(){
      var st=PGS[pg-1], en=PGS[pg]||null;
      var i0=IDX[st[0]+':'+st[1]], i1=en?(IDX[en[0]+':'+en[1]]):SEQ.length;
      if(i0==null)return;
      var html='',cur=0,i,s,a,t;
      for(i=i0;i<i1;i++){
        s=SEQ[i][0];a=SEQ[i][1];t=TXT[s][a];
        if(s!==cur){cur=s;
          html+='<div class=sbn>'+((SNM&&SNM[s])||('سورة '+s))+'</div>';
          if(a===1&&s!==1&&s!==9){html+='<div class=bsm>'+bism()+'</div>';
            /* v65C: the local Tanzil text prefixes ayah 1 of every surah with the bismillah, so the
               div above already shows it - the four words are dropped from the ayah itself, exactly
               as the old online reader did. One bismillah, never two. */
            t=t.split(' ').slice(4).join(' ');}
        }
        html+='<span class=av>'+words(t)+'</span> <span class=an>'+ar(a)+'</span> ';
      }
      var bar='<div class="v65Abar">'+
        '<button class="b" id="v65Aimg">صور التجويد</button>'+
        '<button class="b" id="v65Amem">تسميع</button>'+
        '<button class="b sm" id="v65Azin">A+</button>'+
        '<button class="b sm" id="v65Aout">A−</button>'+
        '<span class="pg">صفحة '+ar(pg)+'</span></div>';
      /* v65D: the small surah name in the page header is only for a page that continues a surah.
         A page that starts one already carries the big band, so the name is not repeated. */
      var sn=(st[1]===1)?'':((SNM&&SNM[st[0]])||'');
      if(ap)ap.innerHTML=bar+'<div class=mframe><div class=mhead><span>'+sn.replace('سُورَةُ','سورة')+'</span><span>صفحة '+ar(pg)+'</span></div>'+
        '<div class=mtext id=mt>'+html+'</div><div class=mpn>'+ar(pg)+'</div></div>';
      try{localStorage.setItem('lastp',pg);}catch(e){}
      var im=document.getElementById('v65Aimg');
      if(im)im.onclick=function(){ if(window.openReader)openReader(pg); };
      var mm=document.getElementById('v65Amem');
      if(mm)mm.onclick=function(){
        var on=!document.documentElement.classList.contains('mem');
        document.documentElement.classList.toggle('mem',on);
        document.querySelectorAll('#mt .w.rv').forEach(function(w){w.classList.remove('rv')});
        mm.textContent=on?'إنهاء':'تسميع';
        mm.classList.toggle('on',on);
        if(!on&&window.__v65RvReset)window.__v65RvReset();
      };
      var zi=document.getElementById('v65Azin'), zo=document.getElementById('v65Aout');
      function zoomBy(d){
        var mt=document.getElementById('mt');if(!mt)return;
        var cur=+(mt.dataset.z||1);
        cur=Math.min(2.4,Math.max(0.8,+(cur+d).toFixed(2)));
        mt.dataset.z=cur; mt.style.fontSize=(cur*100)+'%';
      }
      if(zi)zi.onclick=function(){zoomBy(0.1)};
      if(zo)zo.onclick=function(){zoomBy(-0.1)};
      window.scrollTo(0,0);
      window.__v65Ams=Math.round(((window.performance&&performance.now)?performance.now():Date.now())-t0);
    });
  };
  /* v65X: الكشف يُشتغل باللمس الحقيقي (pointerup + click) وبينحفظ لو أعاد التطبيق بناء النص */
  var RV={};                      /* ayah index -> 'all' | {wordIndex:1} */
  function avs(){return [].slice.call(document.querySelectorAll('#mt .av'));}
  function paint(){
    var a=avs();
    for(var i=0;i<a.length;i++){
      var st=RV[i];if(!st)continue;
      var ws=a[i].querySelectorAll('.w');
      for(var j=0;j<ws.length;j++){
        if(st==='all'||st[j])ws[j].classList.add('rv');
      }
    }
  }
  window.__v65RvPaint=paint;
  function ayahIdx(el){
    var a=avs(),host=el;
    if(el.classList&&el.classList.contains('an'))host=el.previousElementSibling;
    if(!host||!host.classList||!host.classList.contains('av'))return -1;
    return a.indexOf(host);
  }
  function hit(target){
    if(!document.documentElement.classList.contains('mem'))return false;
    var t=target;if(!t||!t.closest)return false;
    var an=t.closest('#mt .an');
    if(an){
      var i=ayahIdx(an);if(i<0)return false;
      var a=avs()[i],ws=a.querySelectorAll('.w'),all=true;
      for(var k=0;k<ws.length;k++)if(!ws[k].classList.contains('rv'))all=false;
      if(all){delete RV[i];for(var k2=0;k2<ws.length;k2++)ws[k2].classList.remove('rv')}
      else{RV[i]='all';for(var k3=0;k3<ws.length;k3++)ws[k3].classList.add('rv')}
      return true;
    }
    var w=t.closest('#mt .w');
    if(w){
      var host=w.parentElement,i2=ayahIdx(host);if(i2<0)return false;
      var st=RV[i2];if(st==='all')st={};
      if(!st||typeof st!=='object')st={};
      var ws2=avs()[i2].querySelectorAll('.w'),wi=[].indexOf.call(ws2,w);
      if(wi<0)return false;
      if(w.classList.contains('rv')){w.classList.remove('rv');delete st[wi]}
      else{w.classList.add('rv');st[wi]=1}
      RV[i2]=st;
      return true;
    }
    return false;
  }
  window.__v65RvHit=hit;
  var lastT=0,lastEl=null;
  function handle(e){
    var now=Date.now();
    if(e.type==='click'&&now-lastT<600&&lastEl===e.target)return;
    if(hit(e.target)){lastT=now;lastEl=e.target;e.preventDefault();e.stopPropagation();}
  }
  document.addEventListener('pointerup',handle,true);
  document.addEventListener('click',handle,true);
  /* لو أعاد التطبيق بناء النص، الكشف يرجع */
  try{
    var mo=new MutationObserver(function(){if(document.documentElement.classList.contains('mem'))paint()});
    var mt=document.getElementById('mt');
    if(mt)mo.observe(mt,{childList:true});
    setInterval(function(){var m=document.getElementById('mt');if(m&&!m.__v65obs){m.__v65obs=1;mo.observe(m,{childList:true})}},900);
  }catch(e){}
  window.__v65RvReset=function(){RV={};var ws=document.querySelectorAll('#mt .w.rv');for(var i=0;i<ws.length;i++)ws[i].classList.remove('rv')};
})();

/* ================= v65O: home identity layers (double frame B, gold light, two rosettes) ================= */
(function(){
  var FRAME='M20,180 L20,120 C20,74.2 48.2,37 83,37 C117.8,37 146,74.2 146,120 L146,180';
  function add(cls,parent){
    var s=document.createElementNS('http://www.w3.org/2000/svg','svg');
    s.setAttribute('class',cls);s.setAttribute('viewBox','0 0 166 190');s.setAttribute('preserveAspectRatio','none');
    s.innerHTML='<path d="'+FRAME+'" fill="none" stroke="#e8ba4b" stroke-opacity=".80" stroke-width="3.3"/>';
    parent.appendChild(s);
  }
  function ring(el){
    if(!el||el.querySelector(':scope > .ring'))return;
    var r=document.createElement('div');r.className='ring';r.innerHTML='<i></i>';el.appendChild(r);
  }
  function install(){
    var h=document.getElementById('h57');if(!h)return;
    var cards=h.querySelectorAll('.card');if(!cards.length)return;
    if(!document.getElementById('ornL')){
      var d=document.createElement('div');d.id='ornL';
      d.innerHTML='<span class="o a"><i></i></span><span class="o b"><i></i></span>';
      h.insertBefore(d,h.firstChild);
    }
    for(var i=0;i<cards.length;i++){
      if(cards[i].querySelector('.pvfr'))continue;
      add('pvfr',cards[i]);
      try{
        var sv=cards[i].querySelector('.pvfr');
        var p3=document.createElementNS('http://www.w3.org/2000/svg','path');
        p3.setAttribute('d',FRAME);p3.setAttribute('fill','none');
        p3.setAttribute('stroke','#d4af37');p3.setAttribute('stroke-opacity','.18');p3.setAttribute('stroke-width','11');
        p3.setAttribute('stroke-linecap','round');p3.setAttribute('class','v65dash');
        sv.appendChild(p3);
        var p2=document.createElementNS('http://www.w3.org/2000/svg','path');
        p2.setAttribute('d',FRAME);p2.setAttribute('fill','none');
        p2.setAttribute('stroke','#d4af37');p2.setAttribute('stroke-opacity','.62');p2.setAttribute('stroke-width','5');
        p2.setAttribute('stroke-linecap','round');p2.setAttribute('class','v65dash');
        sv.appendChild(p2);
        var L=p2.getTotalLength()||260;
        p2.setAttribute('stroke-dasharray',(L*0.30)+' '+(L*0.70));
        p3.setAttribute('stroke-dasharray',(L*0.40)+' '+(L*0.60));
        if(!window.matchMedia||!window.matchMedia('(prefers-reduced-motion:reduce)').matches){
          p2.animate([{strokeDashoffset:0},{strokeDashoffset:-L}],{duration:7000,iterations:Infinity,easing:'linear'});
          p3.animate([{strokeDashoffset:0},{strokeDashoffset:-L}],{duration:7000,iterations:Infinity,easing:'linear'});
        }
      }catch(e){}
    }
    var lights=h.querySelectorAll('.dua, .v65hero button, .v65hero a');
    for(var j=0;j<lights.length;j++)ring(lights[j]);
    var fr=document.querySelector('i.frame');if(fr)ring(fr);
  }
  window.__v65HomeIdentity=install;
  var tries=0,t=setInterval(function(){install();if(++tries>40)clearInterval(t)},250);
  try{new MutationObserver(install).observe(document.body,{childList:true,subtree:true})}catch(e){}
})();

/* ================= v65O: one shared double frame on every icon tile across the app ================= */
(function(){
  function ok(e){
    if(!e||e.closest('#h57 .card'))return false;
    /* the reading screen keeps its own plain controls: no double frames there */
    if(document.documentElement.classList.contains('rd'))return false;
    if(e.closest('.mframe, .mimgp, #tfbox, .rdx, #au, .toast, .sheet .tfstick'))return false;
    var r=e.getBoundingClientRect();
    if(r.width<28||r.width>240||r.height<28||r.height>240)return false;
    if(r.top+r.height<0||r.top>4000)return false;
    var cs=getComputedStyle(e);
    if(cs.display=='inline')return false;
    if(parseFloat(cs.borderRadius)<6)return false;
    return true;
  }
  function paint(){
    var list=document.querySelectorAll('button, a.card, .bmc, .bic, .card.item');
    var r=null;
    var n=0;
    for(var i=0;i<list.length;i++){
      var e=list[i];
      if(e.classList.contains('v65dbl')||e.classList.contains('v65dbl1')){n++;continue}
      if(!ok(e))continue;
      var br=parseFloat(getComputedStyle(e).borderRadius);
      var r=e.getBoundingClientRect();
      e.style.setProperty('--v65r',(isNaN(br)?10:br)+'px');
      /* small controls: one clean line; the double line is for the big tiles */
      e.classList.add((r.width<64||r.height<64)?'v65dbl1':'v65dbl');n++;
    }
    window.__v65dblCount=n;
    return n;
  }
  window.__v65AllFrames=paint;
  setInterval(paint,400);
  try{new MutationObserver(paint).observe(document.body,{childList:true,subtree:true})}catch(e){}
})();

/* ================= v65O: tafsir opens from the mushaf page image (item 1) ================= */
(function(){
  function ensure(){
    var b=document.getElementById('tfbox');
    if(!b){b=document.createElement('div');b.id='tfbox';b.className='card tf';b.style.display='none';document.body.appendChild(b);}
    return b;
  }
  window.__v65EnsureTfbox=ensure;
  window.__v65PinTafsir=function(){
    ensure();
    var tries=0;
    var iv=setInterval(function(){
      var b=document.getElementById('tfbox');
      if(b&&b.textContent.trim().length>40){
        b.style.cssText='display:block!important;position:fixed;left:6px;right:6px;bottom:78px;top:auto;'+
          'max-height:var(--v65tfh,44vh);overflow:auto;z-index:9999;background:#f7f1e3!important;color:#1b1b1b!important;border-radius:14px;'+
          'padding:10px 12px;box-shadow:0 10px 34px rgba(0,0,0,.45);direction:rtl';
        clearInterval(iv);
      }
      if(++tries>20)clearInterval(iv);
    },300);
  };
  if(typeof window.tafsir==='function'){
    var _t=window.tafsir;
    window.tafsir=function(){ensure();try{var a=arguments;if(a.length>=2)window.__v65TfKey=a[0]+':'+a[1];}catch(e){}var r=_t.apply(this,arguments);window.__v65PinTafsir();return r;};
  }
})();

/* ================= v65O: tap layer over the page image: tap an ayah -> its tafsir ================= */
(function(){
  var PMAP=null,BANDS=null,lastPg=0;
  function loadData(){
    if(!PMAP)fetch('data/pagemap.json').then(function(r){return r.json()}).then(function(d){PMAP=d}).catch(function(){});
    if(!BANDS)fetch('data/bands.json').then(function(r){return r.json()}).then(function(d){BANDS=d}).catch(function(){});
  }
  function curPage(){
    try{var m=location.hash.match(/read\/(\d+)/);if(m)return +m[1];}catch(e){}
    return +(window.__rp||window.curPage||localStorage.getItem('lastp')||1);
  }
  function rosetteHit(k,ev){
    try{
      var rec=window.__v65Rects?window.__v65Rects(pg0,k):null;
      if(!rec||!rec.length)return false;
      var img=document.querySelector('.mimgp img')||document.querySelector('.mimgp .pgbox img');
      if(!img)return false;
      var rc=img.getBoundingClientRect();
      var sx=img.clientWidth/1080, sy=img.clientHeight/2160;
      var last=rec[rec.length-1];
      var x0=rc.left+last[0]*sx, y0=rc.top+last[1]*sy, y1=rc.top+last[3]*sy;
      var cx=ev.clientX!==undefined?ev.clientX:0, cy=ev.clientY!==undefined?ev.clientY:0;
      return cx>=x0-10 && cx<=x0+30 && cy>=y0 && cy<=y1;
    }catch(e){return false}
  }
  var pg0=0;
  function keyAt(ev,fallback){
    try{
      var img=document.querySelector('.mimgp img');var rc=img.getBoundingClientRect();
      var sx=img.clientWidth/1080,sy=img.clientHeight/2160;
      var x=(ev.clientX-rc.left)/sx,y=(ev.clientY-rc.top)/sy;
      var ks=Object.keys((window.__v65Rects&&window.__v65Rects.all&&window.__v65Rects.all(pg0))||{});
      for(var i=0;i<ks.length;i++){
        var rr=window.__v65Rects(pg0,ks[i]);
        for(var j=0;j<rr.length;j++){var r=rr[j];if(x>=r[0]&&x<=r[2]&&y>=r[1]&&y<=r[3])return ks[i];}
      }
    }catch(e){}
    return fallback;
  }
  function tap(k,b,ev){
    if(ev){var k2=keyAt(ev,k);if(k2!==k){var nb=document.querySelector('#aylayer .ayband[data-k="'+k2+'"]');if(nb){k=k2;b=nb;}}}
    var all=document.querySelectorAll('#aylayer .ayband.on');for(var i=0;i<all.length;i++)all[i].classList.remove('on');
    var byNumber=rosetteHit(k,ev||{});
    if(byNumber)b.classList.add('on');
    else{
      var old=document.getElementById('ayhl');if(old)old.remove();
      var lay=document.getElementById('aylayer');if(lay)lay.classList.remove('exact');
    }
    var p=String(k).split(':');
    try{window.tafsir(+p[0],+p[1])}catch(e){}
    if(window.__v65PinTafsir)window.__v65PinTafsir();
  }
  function build(pg){
    loadData();
    if(!PMAP||!BANDS)return 'loading';
    var img=document.querySelector('.mimgp .pgbox img')||document.querySelector('.mimgp img');
    if(!img||!img.complete||!img.naturalWidth)return 'no img';
    var host=img.parentElement;if(!host)return 'no host';
    if(getComputedStyle(host).position=='static')host.style.position='relative';
    var old=document.getElementById('aylayer');if(old)old.remove();
    var map=PMAP[pg]||{},keys=Object.keys(map);if(!keys.length)return 'no page';
    var rows=BANDS[pg]||[];
    if(!rows.length)return 'no bands';
    var sy=img.clientHeight/img.naturalHeight;
    var lay=document.createElement('div');lay.id='aylayer';
    keys.forEach(function(k){
      var a=map[k],l1=a[0],l2=a[1];
      var b1=rows[l1-1],b2=rows[l2-1];
      if(!b1||!b2)return;
      var top=b1[0]*sy,bot=b2[1]*sy;
      var b=document.createElement('div');b.className='ayband';b.dataset.k=k;
      b.style.cssText='position:absolute;left:2%;width:96%;top:'+top+'px;height:'+Math.max(6,bot-top)+'px';
      b.onclick=function(ev){ev.stopPropagation();pg0=pg;tap(k,b,ev)};
      lay.appendChild(b);
    });
    host.appendChild(lay);
    /* v77: a new page means the old box no longer belongs here. Clear it, then re-mark the ayah that is
       playing once the new layer exists, so no stale box sits at the previous page's coordinates. */
    var _old=document.getElementById('ayhl');if(_old)_old.remove();
    try{var _k=window.v65curVK&&window.v65curVK();if(_k)setTimeout(function(){try{window.__v65MarkAyah(_k)}catch(e){}},0);}catch(e){}
    window.__ayDebug={pg:pg,rows:rows.length,keys:keys.length,bands:lay.children.length};
    return 'bands '+lay.children.length+'/'+keys.length;
  }
  window.__v65AyahLayer=build;
  setInterval(function(){
    if(!document.querySelector('.mframe.q.mimgp')){lastPg=0;return}
    var pg=curPage();
    if(pg!==lastPg||!document.getElementById('aylayer')){var r=build(pg);if(r&&r.indexOf('bands')===0)lastPg=pg;}
  },700);
})();

/* ================= v65R: play starts from the ayah the reader selected (item 16) ================= */
(function(){
  function sel(){
    var b=document.querySelector('#aylayer .ayband.on');
    if(b&&b.dataset.k)return b.dataset.k;
    var w=document.querySelector('#mt .w.sel')||document.querySelector('.mframe .w.sel');
    return w&&w.dataset.k?w.dataset.k:null;
  }
  document.addEventListener('click',function(e){
    var t=e.target;
    var b=t&&t.closest&&t.closest('#pbPlay,#rdpl');
    if(!b)return;
    var k=sel();
    if(!k)return;
    if(typeof window.playVK!=='function')return;
    /* v80: while the recitation is playing this button means «إيقاف», and the player's own toggle owns
       that. This listener runs in the capture phase and stops propagation, so intercepting here made the
       stop button restart the ayah instead of stopping it. Play only when nothing is playing. */
    var a=window.__au;
    if(a&&!a.paused)return;
    e.stopPropagation();e.preventDefault();
    try{if(window.v65setVK)window.v65setVK(k);}catch(err){}
    try{window.playVK(k);}catch(err){}
  },true);
})();

/* ================= v65S: mark the ayah that is playing (item 9) ================= */
(function(){
  function hl(k){
    var i,e,old=document.querySelectorAll('.w.on');
    for(i=0;i<old.length;i++)old[i].classList.remove('on');
    /* v77: clear the band as well. Only the word spans were cleared, so on the printed page every ayah
       that had played kept its .on and the painted box stayed on the first one it found. */
    var ab=document.querySelectorAll('#aylayer .ayband.on');
    for(i=0;i<ab.length;i++)ab[i].classList.remove('on');
    if(!k)return 0;
    var list=document.querySelectorAll('.mframe .w[data-k="'+k+'"]');
    for(i=0;i<list.length;i++)list[i].classList.add('on');
    var b=document.querySelector('#aylayer .ayband[data-k="'+k+'"]');
    if(b){b.classList.add('on');}
    return list.length;
  }
  window.__v65MarkAyah=hl;
  var wired=null;
  setInterval(function(){
    var a=window.__au;
    if(!a||a===wired)return;
    wired=a;
    /* v77: the band moves only when the new file has actually started. 'ended' no longer moves it and
       'pause' no longer clears it, so during the gap between two files the previous ayah keeps its band
       instead of the highlight running ahead of the sound. */
    var mark=function(){try{var k=window.v65curVK?window.v65curVK():null;if(k)hl(k)}catch(e){}};
    a.addEventListener('playing',mark);
    a.addEventListener('timeupdate',function(){try{if(a.currentTime>0)mark()}catch(e){}});
  },700);
})();

/* ================= v65U: tafsir navigation (prev/next), sheet size, page turns (items from Moamen's phone) ================= */
(function(){
  function curPage(){
    try{var m=location.hash.match(/read\/(\d+)/);if(m)return +m[1];}catch(e){}
    return +(window.__rp||localStorage.getItem('lastp')||1);
  }
  function pageKeys(){
    var out=[],b=document.querySelectorAll('#aylayer .ayband');
    for(var i=0;i<b.length;i++){if(b[i].dataset.k)out.push(b[i].dataset.k)}
    return out;
  }
  function openKey(k,mark){
    if(!k)return;
    window.__v65TfKey=k;
    var a=k.split(':');
    try{window.tafsir(+a[0],+a[1])}catch(e){}
    if(mark!==false){
      var all=document.querySelectorAll('#aylayer .ayband.on');
      for(var i=0;i<all.length;i++)all[i].classList.remove('on');
      var b=document.querySelector('#aylayer .ayband[data-k="'+k+'"]');
      if(b)b.classList.add('on');
    }
  }
  function goPage(pg,take){
    if(pg<1||pg>604)return;
    try{
      if(typeof window.mpage==='function')window.mpage(pg);
      else location.hash='read/'+pg;
    }catch(e){}
    var tries=0;
    var iv=setInterval(function(){
      var ks=pageKeys();
      if(ks.length){
        clearInterval(iv);
        openKey(take==='last'?ks[ks.length-1]:ks[0]);
      }
      if(++tries>40)clearInterval(iv);
    },150);
  }
  function step(d){
    var ks=pageKeys(),k=window.__v65TfKey;
    var i=ks.indexOf(k);
    if(i>=0&&ks[i+d]){openKey(ks[i+d]);return}
    goPage(curPage()+d,d>0?'first':'last');
  }
  window.__v65TfStep=step;
  /* the sheet's own buttons ship disabled in the image reader (there are no .w spans to count).
     Re-enable them and point them at our stepper. */
  function wire(){
    var box=document.getElementById('tfbox');
    if(!box||box.style.display==='none')return;
    var pv=box.querySelector('#tfprev'),nx=box.querySelector('#tfnext');
    if(pv){pv.disabled=false;pv.removeAttribute('disabled');pv.style.opacity='1';pv.onclick=function(e){e.preventDefault();e.stopPropagation();step(-1)}}
    if(nx){nx.disabled=false;nx.removeAttribute('disabled');nx.style.opacity='1';nx.onclick=function(e){e.preventDefault();e.stopPropagation();step(1)}}
  }
  setInterval(wire,400);
  try{new MutationObserver(wire).observe(document.body,{childList:true,subtree:true})}catch(e){}
})();

/* ================= v65U: exact ayah highlight (data/ayahx.json) — covers the ayah's own text, not the whole line ================= */
(function(){
  var AX=null,loading=false,last='';
  function curPage(){
    try{var m=location.hash.match(/read\/(\d+)/);if(m)return +m[1];}catch(e){}
    return +(window.__rp||localStorage.getItem('lastp')||1);
  }
  function load(cb){
    if(AX)return cb();
    if(loading)return;
    loading=true;
    fetch('data/ayahx.json?v=91').then(function(r){return r.json()}).then(function(d){AX=d;loading=false;cb()}).catch(function(){loading=false});
  }
  function paint(){
    var img=document.querySelector('.mimgp img')||document.querySelector('.mimgp .pgbox img');
    var band=document.querySelector('#aylayer .ayband.on');
    if(!img||!band||!band.dataset.k){var o=document.getElementById('ayhl');if(o)o.remove();return}
    var k=band.dataset.k,pg=curPage(),sig=pg+'|'+k+'|'+img.clientWidth+'x'+img.clientHeight;
    if(sig===last)return;
    load(function(){
      var rec=AX&&AX[pg]&&AX[pg][k];
      var old=document.getElementById('ayhl');if(old)old.remove();
      var lay=document.getElementById('aylayer');
      if(!rec){if(lay)lay.classList.remove('exact');last=sig;return}
      if(lay)lay.classList.add('exact');
      var host=img.parentElement;if(!host)return;
      var sx=img.clientWidth/1080,sy=img.clientHeight/2160;
      /* v66J item 9: the overlay used to sit at inset:0 of .pgbox, but the page image is inset
         inside it (measured 7px on a 360px screen, ~30px at 1080px), so every highlight was shifted
         left and up by that inset — the first word of the line fell outside the box. Anchor the
         overlay to the image's own box instead. */
      var _ir=img.getBoundingClientRect(),_hr=host.getBoundingClientRect();
      /* v66K: the image is object-fit:contain, so on a wide screen the drawn page is letterboxed
         inside the <img> box (at 1920 the box is 1906x1066 but the page is 533x1066). The overlay
         must cover the drawn page, not the box, or the highlight lands far from the text. */
      var _nw=img.naturalWidth||1080,_nh=img.naturalHeight||2160;
      var _s=Math.min(_ir.width/_nw,_ir.height/_nh)||1;
      var _rw=_nw*_s,_rh=_nh*_s,_ox=(_ir.width-_rw)/2,_oy=(_ir.height-_rh)/2;
      var d=document.createElement('div');d.id='ayhl';
      d.style.cssText='inset:auto;left:'+(_ir.left-_hr.left+_ox)+'px;top:'+(_ir.top-_hr.top+_oy)+'px;width:'+_rw+'px;height:'+_rh+'px';
      sx=_rw/1080;sy=_rh/2160;
      for(var i=0;i<rec.length;i++){
        var r=rec[i],e=document.createElement('div');e.className='r';
        e.style.cssText='left:'+(r[0]*sx)+'px;top:'+(r[1]*sy)+'px;width:'+((r[2]-r[0])*sx)+'px;height:'+((r[3]-r[1])*sy)+'px';
        d.appendChild(e);
      }
      host.appendChild(d);last=sig;
    });
  }
  window.__v65PaintAyah=paint;
  /* v66O (item 7): ayahx.json is 322 KB and only the reader needs it. It used to be fetched on
     every first load of the home screen. It is now fetched the first time the ayah layer is built. */
  // try{load(function(){})}catch(e){}
  window.__v65Rects=function(pg,k){return (AX&&AX[pg]&&AX[pg][k])||null};
  window.__v65Rects.all=function(pg){return (AX&&AX[pg])||null};
  setInterval(paint,350);
  window.addEventListener('resize',function(){last=''});
})();

/* ================= v65U: the tafsir sheet must not lock the page — shorter sheet, one-tap shrink, page arrows ================= */
(function(){
  function curPage(){
    try{var m=location.hash.match(/read\/(\d+)/);if(m)return +m[1];}catch(e){}
    return +(window.__rp||localStorage.getItem('lastp')||1);
  }
  function turn(d){
    var pg=curPage()+d;if(pg<1||pg>604)return;
    try{window.mpage(pg)}catch(e){}
    var t=0,iv=setInterval(function(){
      var ks=[],b=document.querySelectorAll('#aylayer .ayband');
      for(var i=0;i<b.length;i++)if(b[i].dataset.k)ks.push(b[i].dataset.k);
      if(ks.length){
        clearInterval(iv);
        var cur=window.__v65TfKey||'',num=cur.split(':')[1];
        var want=null;
        for(var j=0;j<ks.length;j++){if(ks[j].split(':')[1]===num){want=ks[j];break}}
        if(!want)want=d>0?ks[0]:ks[ks.length-1];
        try{window.tafsir(+want.split(':')[0],+want.split(':')[1])}catch(e){}
        window.__v65TfKey=want;
      }
      if(++t>40)clearInterval(iv);
    },150);
  }
  function build(box){
    if(box.querySelector('#v65pgrow'))return;
    var hd=box.querySelector('.tfhd');
    if(!hd)return;
    var row=document.createElement('span');row.id='v65pgrow';
    row.style.cssText='display:inline-flex;align-items:center;gap:6px;margin-inline-start:10px;vertical-align:middle';
    var mkb=function(id,txt,fn){
      var b=document.createElement('button');b.type='button';b.id=id;b.textContent=txt;
      b.style.cssText='min-width:30px;height:26px;border-radius:8px;border:1px solid rgba(27,27,27,.32);background:transparent;color:#1b1b1b;font:600 14px Cairo,sans-serif;cursor:pointer;line-height:1';
      b.onclick=function(e){e.preventDefault();e.stopPropagation();fn()};
      return b;
    };
    row.appendChild(mkb('v65pgp','\u2039',function(){turn(-1)}));
    row.appendChild(mkb('v65pgn','\u203a',function(){turn(1)}));
    hd.appendChild(row);
  }
  function shrink(box){
    var mini=box.dataset.v65mini==='1';
    try{document.documentElement.style.setProperty('--v65tfh',mini?'20vh':'44vh')}catch(e){}
    box.style.maxHeight=mini?'20vh':'44vh';
    var h=box.querySelector('#v65hnd');
    if(h)h.textContent=mini?'اسحب لأسفل للتوسيع':'اضغط لتصغير الصندوق';
  }
  function ensure(box){
    if(!box.querySelector('#v65hnd')){
      var h=document.createElement('div');h.id='v65hnd';h.textContent='اضغط لتصغير الصندوق';
      h.style.cssText='position:sticky;top:-10px;margin:-10px -12px 4px;padding:2px 0 3px;text-align:center;font:600 10px Cairo,sans-serif;color:#7a6a4a;background:#f7f1e3;border-radius:14px 14px 0 0;cursor:pointer';
      h.onclick=function(e){e.stopPropagation();box.dataset.v65mini=box.dataset.v65mini==='1'?'0':'1';shrink(box)};
      box.insertBefore(h,box.firstChild);
    }
    if(!box.style.maxHeight)box.style.maxHeight='44vh';
    build(box);
    var t=box.querySelector('.ttsb');
    if(t&&t.textContent.indexOf('صوت الجهاز')<0)t.textContent='🔊 استماع للتفسير (صوت الجهاز)';
  }
  setInterval(function(){
    var box=document.getElementById('tfbox');
    if(!box||box.style.display==='none')return;
    /* v66F: the new half sheet owns the height and the drag; this loop must not clamp it back to 44vh */
    if(box.dataset.v66f==='1'){ensure(box);return;}
    box.style.setProperty('--v65tfh',box.dataset.v65mini==='1'?'20vh':'44vh');
    box.style.setProperty('max-height','var(--v65tfh,44vh)','important');
    ensure(box);
  },400);
})();

/* ================= v65U: one menu — every section lives in the home grid, and the home scrolls to the end ================= */
(function(){
  var SECS=[
    ['الصوتيات','go:audio',['M4 14v-2a8 8 0 0116 0v2','M3 14h3v6H4a1 1 0 01-1-1z','M18 14h3v6h-2a1 1 0 01-1-1z']],
    ['المكتبة','go:books',['M5 4h4v16H5z','M11 4h4v16h-4z','M17.5 6.2l3.2.9-3.4 12.6-3.2-.9z']],
    ['المفضلة','go:fav',['M7 3h10v18l-5-4-5 4z']],
    ['ختمة','khatma',['M4 6h16v15H4z','M4 10h16','M9 3v4','M15 3v4']],
    ['دروس العلماء','lessons',['M9 3h6v10a3 3 0 01-6 0z','M6 11a6 6 0 0012 0','M12 17v4']],
    ['الخطب','khutab',['M4 20h16','M6 20V9l6-4 6 4v11','M10 20v-5h4v5']],
    ['رمضان','ramadan',['M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z']],
    ['إذاعة','liveCh',['M12 12m-2.6 0a2.6 2.6 0 105.2 0 2.6 2.6 0 10-5.2 0','M6.5 6.5a8 8 0 000 11','M17.5 6.5a8 8 0 010 11']]
  ];
  function build(){
    var g=document.querySelector('#h57 .grid');
    if(!g)return 'no grid';
    if(g.dataset.v65full==='1')return 'done';
    var proto=g.querySelector('.card');
    if(!proto)return 'no proto';
    g.dataset.v65full='1';
    SECS.forEach(function(s,i){
      var box=document.createElement('div');
      box.innerHTML=proto.outerHTML;
      var c=box.firstElementChild,suf='q'+i;
      c.innerHTML=c.innerHTML
        .replace(/id="f1"/g,'id="f'+suf+'"').replace(/url\(#f1\)/g,'url(#f'+suf+')')
        .replace(/id="m1"/g,'id="m'+suf+'"').replace(/url\(#m1\)/g,'url(#m'+suf+')')
        .replace(/id="c1"/g,'id="c'+suf+'"').replace(/url\(#c1\)/g,'url(#c'+suf+')');
      c.removeAttribute('data-go');
      c.setAttribute('data-sec',s[1]);
      var t=c.querySelector('.ct');if(t)t.textContent=s[0];
      var dot=c.querySelector('.dot');if(dot)dot.remove();
      var art=c.querySelector('.art > g');
      if(art)art.innerHTML='<g transform="translate(36,26) scale(1.45) translate(-12,-12)">'+s[2].map(function(p){return '<path d="'+p+'"/>'}).join('')+'</g>';
      g.appendChild(c);
    });
    return 'added '+SECS.length;
  }
  window.__v65HomeAll=build;
  setInterval(build,1200);
  document.addEventListener('click',function(e){
    var c=e.target&&e.target.closest&&e.target.closest('#h57 .grid .card[data-sec]');
    if(!c)return;
    e.preventDefault();e.stopPropagation();
    try{if(window.openSec)window.openSec(c.getAttribute('data-sec'));}catch(err){}
  },true);
  /* the ☰ is not a second menu any more: it jumps the home down to the sections. */
  document.addEventListener('click',function(e){
    var b=e.target&&e.target.closest&&e.target.closest('#h58menu');
    if(!b)return;
    e.preventDefault();e.stopPropagation();
    try{var o=document.getElementById('h58sec');if(o)o.remove();}catch(err){}
    var sc=document.querySelector('#h57 .sheet')||document.querySelector('#h57');
    var g=document.querySelector('#h57 .grid');
    if(sc&&g){
      var top=g.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-8;
      try{sc.scrollTo({top:top,behavior:'smooth'})}catch(err){sc.scrollTop=top}
    }
  },true);
})();

/* ================= v65U: the mushaf card looks like the mushaf, and the hero can be folded by hand ================= */
(function(){
  function sub(c,txt){
    if(!c||c.querySelector('.v65sub'))return;
    var s=document.createElement('span');s.className='v65sub';s.textContent=txt;
    s.style.cssText='display:block;font:600 9.5px/1.2 Cairo,sans-serif;opacity:.72;margin-top:1px';
    var ct=c.querySelector('.ct');
    if(ct&&ct.parentNode)ct.parentNode.insertBefore(s,ct.nextSibling);else c.appendChild(s);
  }
  function run(){
    var cards=document.querySelectorAll('#h57 .grid .card');
    var q=cards[0];
    var oldimg=document.querySelector('#h57 .grid .card .v65pgimg');
    if(oldimg){var qq=oldimg.parentNode;oldimg.remove();var a0=qq.querySelector('.art');if(a0)a0.style.display='';var s0=qq.querySelector('.slot');if(s0)s0.style.display='';}
    var mb=document.getElementById('v65cont');
    if(mb&&!mb.querySelector('.v65mp')){
    }
    var qa=document.querySelector('#h57 .grid .card[data-go="mushaf"] .art > g');
    if(qa&&!qa.dataset.v66){
      qa.dataset.v66='1';
      qa.innerHTML='<path d="M36,17 C30,13 22,12 14,14 L14,37 C22,35 30,36 36,40 Z"/><path d="M36,17 C42,13 50,12 58,14 L58,37 C50,35 42,36 36,40 Z"/><path d="M10,18 L10,41 C19,39 29,40 36,44 C43,40 53,39 62,41 L62,18"/><path d="M19,20 C23,19 28,20 31,22 M19,26 C23,25 28,26 31,28 M53,20 C49,19 44,20 41,22 M53,26 C49,25 44,26 41,28"/>';
    }
    var r=document.querySelector('#h57 .grid .card[data-go="read"] .ct');
    if(r&&r.textContent!=='فهرس السور')r.textContent='فهرس السور';
    var hd=document.querySelector('#h57 .hd');
    if(hd&&!document.getElementById('v65fold')){
      var b=document.createElement('button');b.id='v65fold';b.className='menu';b.type='button';
      b.setAttribute('aria-label','طيّ الأعلى وإظهار الأقسام');
      b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>';
      b.style.cssText='margin-inline-start:6px;transition:transform .18s ease';
      b.onclick=function(e){
        e.preventDefault();e.stopPropagation();
        var h=document.getElementById('h57');var f=h.classList.toggle('fold');
        b.style.transform=f?'rotate(180deg)':'';
        if(f){
          var s=document.querySelector('#h57 .sheet'),g=document.querySelector('#h57 .grid');
          if(s&&g){var top=g.getBoundingClientRect().top-s.getBoundingClientRect().top+s.scrollTop-8;
            try{s.scrollTo({top:top,behavior:'smooth'})}catch(err){s.scrollTop=top}}
        }
      };
      hd.appendChild(b);
    }
  }
  setInterval(run,1200);
})();

/* ================= v65V: the old sections menu is gone for good, and the listen button only shows where it can work ================= */
(function(){
  /* item 15: #h58sec is not hidden, it is removed. Nothing can rebuild it. */
  window.showSections=function(){
    var o=document.getElementById('h58sec');
    if(o&&o.parentNode)o.parentNode.removeChild(o);
    return null;
  };
  /* the device voice check: getVoices() is empty until the engine reports, so wait once, then remember. */
  window.__v65ArVoice='unknown';
  function check(){
    try{
      var S=window.speechSynthesis;
      if(!S||typeof S.getVoices!=='function'){window.__v65ArVoice=null;return}
      var v=S.getVoices()||[];
      if(!v.length)return;
      var ar=null;
      for(var i=0;i<v.length;i++){if(/^ar/i.test(v[i].lang||'')){ar=v[i];break}}
      window.__v65ArVoice=ar||null;
    }catch(e){window.__v65ArVoice=null}
  }
  try{
    check();
    if(window.speechSynthesis)window.speechSynthesis.addEventListener('voiceschanged',check);
    setTimeout(check,1200);setTimeout(check,2600);
  }catch(e){}
  function gate(){
    var box=document.getElementById('tfbox');
    if(!box||box.style.display==='none')return;
    var t=box.querySelector('.ttsb');
    if(!t)return;
    if(window.__v65ArVoice===null){
      if(!box.querySelector('.v65novoice')){
        var d=document.createElement('div');d.className='v65novoice';
        d.textContent='جهازك ما فيه صوت عربي — ثبّت صوتًا عربيًا من إعدادات النطق في الجهاز، وبعدها الزر بيشتغل.';
        d.style.cssText='margin:8px 0 2px;padding:8px 10px;border-radius:10px;background:rgba(27,27,27,.06);color:#5b4a22;font:600 12px/1.6 Cairo,sans-serif';
        var stick=box.querySelector('.tfstick');
        if(stick&&stick.parentNode)stick.parentNode.insertBefore(d,stick.nextSibling);
        else t.parentNode.insertBefore(d,t.nextSibling);
        t.style.display='none';
      }
    }else if(window.__v65ArVoice!=='unknown'){
      t.style.display='';
      t.textContent='🔊 استماع للتفسير (صوت الجهاز)';
    }
  }
  setInterval(gate,500);
})();

/* ================= v65W: the tajweed colours key leaves the reader bar and lives in the tools menu (his decision) ================= */
(function(){
  setInterval(function(){
    var b=document.getElementById('rtji');
    if(b&&b.style.display!=='none')b.style.display='none';
    var men=document.getElementById('rdmenu');
    if(!men)return;
    if(men.querySelector('[data-m="twkey"]'))return;
    var btn=document.createElement('button');
    btn.setAttribute('data-m','twkey');
    btn.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="7" cy="8" r="2"/><circle cx="17" cy="8" r="2"/><circle cx="7" cy="16" r="2"/><circle cx="17" cy="16" r="2"/></svg><span>مفتاح ألوان التجويد</span>';
    btn.addEventListener('click',function(e){
      e.preventDefault();e.stopPropagation();
      var d=document.getElementById('twkey2');
      if(d){d.style.display='flex';try{men.classList.remove('on')}catch(err){}}
    },true);
    men.appendChild(btn);
  },400);
})();

/* ================= v65Y: the text reader bar carries only what is used every minute; the rest moves to its own menu ================= */
(function(){
  function pop(){
    var p=document.getElementById('v65Apop');
    if(p)return p;
    p=document.createElement('div');p.id='v65Apop';
    p.style.cssText='position:fixed;left:10px;right:10px;top:150px;z-index:80;display:none;flex-direction:column;gap:8px;'+
      'background:#0b3d2a;border:1px solid #b8902f;border-radius:16px;padding:10px;box-shadow:0 12px 34px rgba(0,0,0,.5)';
    document.body.appendChild(p);
    return p;
  }
  function install(){
    var b=document.querySelector('.v65Abar');
    if(!b)return;
    var P=pop();
    /* move the three occasional tools out of the bar, keeping their own handlers */
    ['v65Aimg','v65Azin','v65Aout'].forEach(function(id){
      var e=document.getElementById(id);
      if(e&&e.parentNode!==P){
        e.style.setProperty('display','flex','important');
        e.style.setProperty('width','100%','important');
        e.style.setProperty('max-width','none','important');
        e.style.setProperty('height','44px','important');
        e.style.setProperty('line-height','44px','important');
        e.style.setProperty('font-size','14px','important');
        e.style.setProperty('justify-content','center','important');
        e.style.setProperty('border-radius','12px','important');
        e.style.setProperty('background','transparent','important');
        e.style.setProperty('border','1px solid rgba(230,194,90,.55)','important');
        e.style.setProperty('color','#f6d98a','important');
        P.appendChild(e);
      }
    });
    /* the page arrows, once */
    if(!document.getElementById('v65Aprev')){
      function mk(id,txt,d){
        var x=document.createElement('button');x.className='b sm';x.id=id;x.textContent=txt;
        x.setAttribute('aria-label',d<0?'الصفحة السابقة':'الصفحة التالية');
        x.style.touchAction='manipulation';
        var go=function(e){
          if(e&&e.stopPropagation)e.stopPropagation();
          var now=Date.now();if(x.__t&&now-x.__t<500)return;x.__t=now;
          var p2=(+localStorage.getItem('lastp')||1)+d;
          if(p2<1||p2>604)return;
          try{if(window.__v65Atext)window.__v65Atext(p2);}catch(err){}
        };
        x.onclick=go;x.addEventListener('pointerup',go);
        return x;
      }
      var prev=mk('v65Aprev','\u203a',-1),next=mk('v65Anext','\u2039',1);
      var img=document.getElementById('v65Aimg');
      if(img&&img.parentNode===b){b.insertBefore(prev,img);b.insertBefore(next,img);}
      else{b.insertBefore(prev,b.firstChild);b.appendChild(next);}
    }
    /* the tools button, once */
    if(!document.getElementById('v65Atools')){
      var t=document.createElement('button');t.id='v65Atools';t.className='b sm';
      t.setAttribute('aria-label','أدوات القارئ');
      t.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
      t.onclick=function(e){
        e.preventDefault();e.stopPropagation();
        var q=pop();
        var open=q.style.display==='flex';
        if(!open){
          var rb=b.getBoundingClientRect();
          q.style.top=Math.round(rb.bottom+8)+'px';
        }
        q.style.display=open?'none':'flex';
        t.setAttribute('aria-expanded',open?'false':'true');
      };
      b.insertBefore(t,b.firstChild);
    }
    /* airy sizing: four or five items, no crowding */
    b.style.setProperty('gap','6px','important');
    b.style.setProperty('padding','6px 8px','important');
    b.style.setProperty('justify-content','space-between','important');
    [].forEach.call(b.children,function(c){
      c.style.setProperty('font-size','12px','important');
      c.style.setProperty('padding','0 6px','important');
      c.style.setProperty('height','44px','important');
      c.style.setProperty('line-height','44px','important');
      c.style.setProperty('min-width','0','important');
      c.style.setProperty('max-width','none','important');
      c.style.setProperty('flex','0 0 auto','important');
      c.style.setProperty('border-radius','12px','important');
      if(c.id==='v65Aprev'||c.id==='v65Anext'||c.id==='v65Atools'){
        c.style.setProperty('width','40px','important');c.style.setProperty('padding','0','important');
        c.style.setProperty('font-size','18px','important');
        c.style.setProperty('display','flex','important');c.style.setProperty('align-items','center','important');
        c.style.setProperty('justify-content','center','important');
      }
      if(c.className==='pg'){c.style.setProperty('font-size','12px','important');c.style.setProperty('opacity','.9','important')}
      /* RTL order: ☰ · › السابقة · صفحة · ‹ التالية · تسميع */
      var ord={'v65Atools':1,'v65Aprev':2,'pg':3,'v65Anext':4,'v65Amem':5};
      var key=c.id||(c.className==='pg'?'pg':'');
      if(ord[key])c.style.setProperty('order',String(ord[key]),'important');
    });
  }
  setInterval(install,700);
  document.addEventListener('pointerup',function(e){
    var q=document.getElementById('v65Apop');
    if(!q||q.style.display!=='flex')return;
    var t=e.target;
    if(t&&t.closest&&(t.closest('#v65Apop')||t.closest('#v65Atools')))return;
    q.style.display='none';
  },true);
  /* swipe on the text page turns it too */
  var x0=null;
  document.addEventListener('touchstart',function(e){
    if(!document.documentElement.classList.contains('rtxt'))return;
    if(!e.touches||e.touches.length!==1)return;
    var t=e.target;if(!t||!t.closest||!t.closest('#app .mframe'))return;
    x0=e.touches[0].clientX;
  },{passive:true,capture:true});
  document.addEventListener('touchend',function(e){
    if(x0==null)return;
    var t=e.changedTouches&&e.changedTouches[0];var x1=t?t.clientX:x0;
    var dx=x1-x0;x0=null;
    if(Math.abs(dx)<70)return;
    var p=(+localStorage.getItem('lastp')||1)+(dx>0?1:-1);
    if(p<1||p>604)return;
    try{if(window.__v65Atext)window.__v65Atext(p);}catch(err){}
  },{passive:true,capture:true});
})();

/* ================= v66A: a word tap marks that word only — and the page stops offering native text selection ================= */
(function(){
  function clear(){var p=document.querySelectorAll('#mt .w.pick');for(var i=0;i<p.length;i++)p[i].classList.remove('pick');}
  function pick(w){clear();if(w)w.classList.add('pick');}
  window.__v66PickClear=clear;
  /* the mark belongs to plain reading only: memorisation hides the words, so no mark stays behind */
  setInterval(function(){if(document.documentElement.classList.contains('mem'))clear();},500);
  document.addEventListener('pointerup',function(e){
    if(!document.documentElement.classList.contains('rtxt'))return;
    if(document.documentElement.classList.contains('mem'))return;
    var t=e.target;if(!t||!t.closest)return;
    var w=t.closest('#mt .w');
    if(w){pick(w);return}
    /* a tap on the ayah number keeps the memorisation reveal; anywhere else clears the mark */
    if(t.closest('#mt .an'))return;
    if(t.closest('#mt'))clear();
  },true);
  document.addEventListener('click',function(e){
    if(!document.documentElement.classList.contains('rtxt'))return;
    if(document.documentElement.classList.contains('mem'))return;
    var t=e.target;if(!t||!t.closest)return;
    var w=t.closest('#mt .w');
    if(w){pick(w);return}
    if(t.closest('#mt .an'))return;
    if(t.closest('#mt'))clear();
  },true);
})();

/* ================= v66F: a tap on a word opens a small bar (تشغيل · تفسير · مشاركة · نسخ · حفظ),
   and the tafsir opens as a half sheet over the page instead of covering it (Moamen, 11:59 PM) ================= */
(function(){
  var KEY=null,SR=null;
  function AR2(n){try{return (typeof AR==='function')?AR(n):String(n)}catch(e){return String(n)}}
  function ar2n(s){var d='٠١٢٣٤٥٦٧٨٩',o='';for(var i=0;i<s.length;i++){var j=d.indexOf(s.charAt(i));o+=j<0?s.charAt(i):String(j)}return +o||0}
  function norm(s){return (s||'').replace(/\s+/g,' ').trim()}
  function suras(cb){
    if(SR)return cb(SR);
    try{if(window.__N&&window.__N.length){SR=window.__N;return cb(SR)}}catch(e){}
    fetch('surahs.json').then(function(r){return r.json()}).then(function(d){SR=d;cb(SR)}).catch(function(){cb([])});
  }
  function surahName(s,cb){
    suras(function(N){
      var x=(N||[]).filter(function(y){return +y.number===+s})[0];
      cb(x?norm(x.name).replace('سُورَةُ','سورة'):('سورة '+s));
    });
  }
  function globalAyah(s,a,cb){
    suras(function(N){
      if(!N||!N.length)return cb(null);
      var g=0;for(var i=0;i<N.length;i++){if(+N[i].number<+s)g+=+N[i].numberOfAyahs||0}
      cb(g+ +a);
    });
  }
  function favHas(id){
    try{var f=JSON.parse(localStorage.getItem('fav')||'[]');for(var i=0;i<f.length;i++){if(+f[i].id===+id)return true}}catch(e){}
    return false;
  }
  function txt(k){
    try{var t=ayText(k);if(t)return t}catch(e){}
    var ws=document.querySelectorAll('#mt .w[data-k="'+k+'"]'),o=[];
    for(var i=0;i<ws.length;i++)o.push(ws[i].textContent);
    return o.join(' ');
  }
  function ref(k,cb){var p=String(k).split(':');surahName(p[0],function(nm){cb(nm+' — الآية '+AR2(p[1]))})}
  function toast(msg){
    var d=document.getElementById('v66toast');
    if(!d){d=document.createElement('div');d.id='v66toast';
      d.style.cssText='position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom) + 92px);transform:translateX(-50%);'+
      'z-index:10060;background:#0b3d2a;color:#f6d98a;border:1px solid rgba(232,186,75,.75);border-radius:12px;'+
      'padding:9px 16px;font:600 13px/1 Cairo,system-ui,sans-serif;box-shadow:0 8px 22px rgba(0,0,0,.5);opacity:0;transition:opacity .15s';
      document.body.appendChild(d);}
    d.textContent=msg;d.style.opacity='1';
    clearTimeout(d.__t);d.__t=setTimeout(function(){d.style.opacity='0';setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d)},220)},1800);
  }
  function copy(t,msg){
    var done=function(){toast(msg)};
    var fb=function(){
      try{var a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;left:-9999px;top:0';
        document.body.appendChild(a);a.select();document.execCommand('copy');a.remove();done();}catch(e){}
    };
    try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,fb);else fb()}catch(e){fb()}
  }
  var IC={
    play:'<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    tf:'<svg viewBox="0 0 24 24"><path d="M4 5.5h6.5v13H4z"/><path d="M13.5 5.5H20v13h-6.5z"/><path d="M6.5 9h2M6.5 12h2M15.5 9h2M15.5 12h2"/></svg>',
    share:'<svg viewBox="0 0 24 24"><path d="M12 15V4"/><path d="M8.5 7.5L12 4l3.5 3.5"/><path d="M5 13v6h14v-6"/></svg>',
    copy:'<svg viewBox="0 0 24 24"><rect x="8.5" y="8.5" width="10.5" height="11.5" rx="2"/><path d="M5.5 16V6.5A1.5 1.5 0 017 5h9"/></svg>',
    fav:'<svg viewBox="0 0 24 24"><path d="M12 4.2l2.5 5.1 5.6.8-4.1 4 1 5.6-5-2.7-5 2.7 1-5.6-4.1-4 5.6-.8z"/></svg>'
  };
  function pop(){
    var p=document.getElementById('v66pop');
    if(p)return p;
    p=document.createElement('div');p.id='v66pop';
    [['play','تشغيل'],['tf','تفسير'],['share','مشاركة'],['copy','نسخ'],['fav','حفظ']].forEach(function(b){
      var x=document.createElement('button');x.type='button';x.setAttribute('data-a',b[0]);
      x.setAttribute('aria-label',b[1]);
      x.innerHTML=IC[b[0]]+'<span>'+b[1]+'</span>';
      p.appendChild(x);
    });
    document.body.appendChild(p);
    p.addEventListener('click',function(e){
      var b=e.target&&e.target.closest&&e.target.closest('button[data-a]');
      if(!b)return;e.preventDefault();e.stopPropagation();
      act(b.getAttribute('data-a'));
    },true);
    return p;
  }
  function hide(){
    var p=document.getElementById('v66pop');
    if(p)p.classList.remove('on');
  }
  window.__v66HidePop=hide;
  function show(k,x,y){
    if(!k)return;
    KEY=k;
    var p=pop();
    var fb=p.querySelector('button[data-a="fav"]');
    if(fb){fb.classList.remove('on');globalAyah(String(k).split(':')[0],String(k).split(':')[1],function(g){if(g&&favHas(g))fb.classList.add('on')})}
    p.classList.add('on');
    p.style.visibility='hidden';p.style.left='0px';p.style.top='0px';
    var w=p.offsetWidth,h=p.offsetHeight;
    var left=Math.min(Math.max(8,x-w/2),innerWidth-w-8);
    var top=y-h-14;
    if(top<8)top=y+20;
    if(top+h>innerHeight-8)top=innerHeight-h-8;
    p.style.left=Math.round(left)+'px';p.style.top=Math.round(top)+'px';p.style.visibility='';
  }
  function act(a){
    var k=KEY;hide();
    if(!k)return;
    var p=String(k).split(':');
    if(a==='play'){
      try{if(window.v65setVK)window.v65setVK(k);if(window.playVK)window.playVK(k)}catch(e){}
      return;
    }
    if(a==='tf'){
      try{window.tafsir(+p[0],+p[1])}catch(e){}
      if(window.__v65PinTafsir)window.__v65PinTafsir();
      sheet();return;
    }
    if(a==='copy'||a==='share'){
      var t=txt(k);
      ref(k,function(r){
        var full=t+' — '+r;
        if(a==='share'&&navigator.share){try{navigator.share({text:full}).catch(function(){})}catch(e){copy(full,'تم نسخ الآية')}}
        else copy(full,'تم نسخ الآية');
      });
      return;
    }
    if(a==='fav'){
      globalAyah(p[0],p[1],function(g){
        if(!g)return;
        suras(function(N){
          var x=(N||[]).filter(function(y){return +y.number===+p[0]})[0];
          var nm=x?norm(x.name).replace('سُورَةُ','سورة'):('سورة '+p[0]);
          try{window.toggleFav(g,nm+' - آية '+AR2(p[1]))}catch(e){}
          toast(favHas(g)?'أُضيفت إلى المفضلة':'أُزيلت من المفضلة');
        });
      });
      return;
    }
  }
  function sheet(){
    if(!document.documentElement.classList.contains('rd')&&!document.documentElement.classList.contains('rtxt'))return;
    var b=document.getElementById('tfbox');
    if(!b)return;
    b.dataset.v66f='1';
    if(!b.querySelector('.v66grab')){
      var g=document.createElement('div');g.className='v66grab';g.innerHTML='<i></i>';
      b.insertBefore(g,b.firstChild);
      drag(g,b);
    }
    var st=b.querySelector('.tfstick');
    if(st)st.style.top='22px';
  }
  function drag(g,b){
    var y0=0,h0=0,on=false;
    g.addEventListener('touchstart',function(e){
      if(!e.touches||e.touches.length!==1)return;
      on=true;y0=e.touches[0].clientY;h0=b.getBoundingClientRect().height;b.style.transition='none';
    },{passive:true});
    g.addEventListener('touchmove',function(e){
      if(!on)return;
      var dy=y0-e.touches[0].clientY;
      var h=Math.max(110,Math.min(innerHeight*0.9,h0+dy));
      /* the sheet height is a !important stylesheet rule, so the drag must set it with priority too */
      b.style.setProperty('height',h+'px','important');b.style.setProperty('max-height',h+'px','important');
      b.style.setProperty('--v65tfh',h+'px');
      e.preventDefault();e.stopPropagation();
    },{passive:false});
    function end(){
      if(!on)return;on=false;b.style.transition='';
      var h=b.getBoundingClientRect().height;
      b.style.removeProperty('height');b.style.removeProperty('max-height');
      if(h<innerHeight*0.26){b.classList.remove('v66big');b.style.display='none';return}
      var big=h>innerHeight*0.55;
      b.style.setProperty('--v65tfh',big?'86vh':'42vh');
      b.classList.toggle('v66big',big);
    }
    g.addEventListener('touchend',end,{passive:true});
    g.addEventListener('touchcancel',end,{passive:true});
  }
  /* image reader: a tap on an ayah shows the bar; the tafsir waits for the تفسير button */
  document.addEventListener('click',function(e){
    if(document.documentElement.classList.contains('mem'))return;   /* v66F: memorisation keeps its own taps */
    var b=e.target&&e.target.closest&&e.target.closest('#aylayer .ayband');
    if(!b)return;
    var k=b.getAttribute('data-k');if(!k)return;
    e.preventDefault();e.stopPropagation();
    var all=document.querySelectorAll('#aylayer .ayband.on');
    for(var i=0;i<all.length;i++)all[i].classList.remove('on');
    b.classList.add('on');
    show(k,e.clientX,e.clientY);
  },true);
  /* text reader: a tap on a word shows the bar, and does not open the tafsir */
  document.addEventListener('click',function(e){
    var t=e.target;
    if(!t||!t.closest)return;
    /* the ayah-bar handler above already opened the bar for this tap; a sibling document listener
       still runs for the same event, so it must not treat the tap as an outside tap */
    if(t.closest('#aylayer .ayband')||t.closest('#v66pop'))return;
    if(document.documentElement.classList.contains('mem'))return;
    var w=t.closest('#mt .w[data-k],.mframe .w[data-k]');
    if(w){
      var k=w.getAttribute('data-k');if(!k)return;
      e.preventDefault();e.stopPropagation();
      var pick=document.querySelectorAll('.mframe .w.pick');
      for(var i=0;i<pick.length;i++)pick[i].classList.remove('pick');
      w.classList.add('pick');
      show(k,e.clientX,e.clientY);
      return;
    }
    var av=t.closest('.mframe .av');
    if(av){
      var an=av.nextElementSibling;
      while(an&&!(an.className&&String(an.className).indexOf('an')>-1))an=an.nextElementSibling;
      if(!an)return;
      var a=ar2n(an.textContent),s=0,el=av;
      while(el&&!s){
        el=el.previousElementSibling;
        if(el&&el.className&&String(el.className).indexOf('sbn')>-1){
          var nm=norm(el.textContent);
          try{(window.__N||[]).forEach(function(x){if(norm(x.name).replace('سُورَةُ','سورة')===nm)s=x.number})}catch(err){}
        }
      }
      if(!s||!a)return;
      e.preventDefault();e.stopPropagation();
      show(s+':'+a,e.clientX,e.clientY);
      return;
    }
    var pp=document.getElementById('v66pop');
    if(pp&&pp.classList.contains('on')&&!t.closest('#v66pop'))hide();
  },true);
  document.addEventListener('scroll',hide,true);
  setInterval(sheet,700);
})();

/* v66F: the fold arrow in the header folds the hero; unfolding puts the home back at the top */
(function(){
  setInterval(function(){
    var h=document.getElementById('h57'),b=document.getElementById('v65fold');
    if(!h||!b||b.__v66f)return;b.__v66f=1;
    b.addEventListener('click',function(){
      var s=h.querySelector('.sheet');
      if(!h.classList.contains('fold')){h.style.setProperty('--col','0');if(s)s.scrollTop=0}
    });
  },1000);
})();

/* ================= v66G: the page-turn sound — a soft paper flip on every page change =================
   The sample is generated in-house (filtered noise, two swishes + a low body, 0.30s, 3KB mp3), so there is
   no third-party sample and no third-party licence to honour. One cached Audio element, preloaded, 150ms
   throttle, and it stays silent during memorisation, while the recitation plays, when the setting is off,
   and when the device asks for reduced motion. */
(function(){
  var A=null,last=0,count=0;
  function allowed(){
    try{if(localStorage.getItem('pgsnd')==='0')return false}catch(e){}
    try{if(document.documentElement.classList.contains('mem'))return false}catch(e){}
    try{var au=window.__au;if(au&&!au.paused&&!au.ended&&au.currentTime>0)return false}catch(e){}
    try{if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return false}catch(e){}
    return true;
  }
  function el(){
    if(A)return A;
    try{
      A=new Audio('snd/page.mp3');
      A.preload='auto';A.volume=0.55;A.setAttribute('playsinline','');
      try{A.load()}catch(e){}
    }catch(e){A=null}
    return A;
  }
  window.__v66PlayPage=function(){
    if(!allowed())return false;
    var now=Date.now();
    if(now-last<150)return false;      /* a fast scroll must not machine-gun the sample */
    last=now;
    var a=el();
    if(!a)return false;
    try{a.currentTime=0}catch(e){}
    try{var p=a.play();if(p&&p.catch)p.catch(function(){})}catch(e){return false}
    count++;window.__v66SndCount=count;
    return true;
  };
  window.__v66SndState=function(){
    var a=el();
    return {ok:!!a,count:count,allowed:allowed(),paused:a?a.paused:null,t:a?+a.currentTime.toFixed(2):null,src:a?a.src:null};
  };
  function wrap(name){
    var f=window[name];
    if(!f||f.__v66snd)return;
    var w=function(){
      try{window.__v66PlayPage()}catch(e){}
      return f.apply(this,arguments);
    };
    w.__v66snd=1;w.__v66orig=f;
    try{window[name]=w}catch(e){}
  }
  function hook(){wrap('mpage');wrap('__v65Atext');}
  setInterval(hook,700);
  hook();
  /* preload once the app is up, not on first turn */
  setTimeout(function(){try{el()}catch(e){}},2000);
})();

/* ================= v66H: the audit fixes — page loading, reader chrome on back, offline chip, landscape nav ================= */
(function(){
  function ar(n){var d='٠١٢٣٤٥٦٧٨٩';return String(n).replace(/\d/g,function(x){return d[+x]})}
  var OV=null,TOK=0,TIMER=null,PRE=null,PT=null;
  function pgImgEl(){return document.querySelector('.mimgp img')||document.querySelector('.mpgi')}
  function overlay(){
    if(OV&&OV.parentNode)return OV;
    OV=document.createElement('div');OV.id='v66pgload';
    OV.innerHTML='<img class="v66prev" alt=""><div class="v66sp"></div>'+
      '<div class="v66err"><b>ما قدرت أجيب هالصفحة</b><span>هاي الصفحة بدها نت أول مرة، وبعدها بتشتغل أوفلاين.</span><button type="button">إعادة المحاولة</button></div>';
    document.body.appendChild(OV);
    OV.querySelector('.v66err button').addEventListener('click',function(){
      var p=PRE;hide();if(p!=null&&window.mpage)window.mpage(p);
    });
    return OV;
  }
  function hide(){
    var o=document.getElementById('v66pgload');
    if(o)o.style.display='none';
    clearTimeout(TIMER);
    schedulePreload();
  }
  function start(p){
    if(!document.documentElement.classList.contains('rd'))return 0;
    PRE=p;
    var o=overlay(),im=pgImgEl(),r=im?im.getBoundingClientRect():null,src=im?(im.currentSrc||im.src):'';
    o.style.display='block';
    var prev=o.querySelector('.v66prev');
    if(r&&src&&r.width>40){
      prev.style.cssText='display:block;position:fixed;left:'+Math.round(r.left)+'px;top:'+Math.round(r.top)+
        'px;width:'+Math.round(r.width)+'px;height:'+Math.round(r.height)+'px;object-fit:contain;background:var(--bg,#0b3d2a)';
      prev.src=src;
    } else prev.style.display='none';
    o.querySelector('.v66sp').style.display='block';
    o.querySelector('.v66err').style.display='none';
    var tok=++TOK;
    clearTimeout(TIMER);
    TIMER=setTimeout(function(){fail(tok)},12000);
    return tok;
  }
  function fail(tok){
    if(tok!==TOK)return;
    var o=document.getElementById('v66pgload');if(!o)return;
    o.style.display='block';
    o.querySelector('.v66sp').style.display='none';
    o.querySelector('.v66prev').style.display='none';
    o.querySelector('.v66err').style.display='flex';
  }
  function waitFor(tok,want){
    var t0=Date.now();
    (function poll(){
      if(tok!==TOK)return;
      var im=pgImgEl();
      var src=im?(im.currentSrc||im.src):'';
      if(im&&im.complete&&im.naturalWidth>0&&(!want||src.indexOf(want)>-1)){
        var done=function(){if(tok===TOK)hide()};
        try{if(im.decode)im.decode().then(done,done);else done()}catch(e){done()}
        return;
      }
      if(Date.now()-t0>11800){fail(tok);return}
      setTimeout(poll,120);
    })();
  }
  function schedulePreload(){
    clearTimeout(PT);
    PT=setTimeout(function(){
      var p=+window.__rp||0;if(!p||!window.__pgImg)return;
      [p-1,p+1].forEach(function(q){
        if(q<1||q>604)return;
        try{var i=new Image();i.src=window.__pgImg(q)}catch(e){}
      });
    },1400);
  }
  function hook(){
    var f=window.mpage;
    if(!f||f.__v66h)return;
    var w=function(p){
      var tok=0;
      try{tok=start(p==null?(+window.__rp||1):+p)}catch(e){}
      var r=f.apply(this,arguments);
      if(tok){
        var want='';
        try{var k=typeof p==='object'?0:p;want=(window.__pgImg&&k)?window.__pgImg(+k):''}catch(e){}
        waitFor(tok,want);
      }
      return r;
    };
    w.__v66h=1;w.__v66snd=1;w.__v66orig=f;
    try{window.mpage=w}catch(e){}
  }
  setInterval(hook,600);hook();

  /* 2) the tajweed key does not reopen itself on load; it opens only if the reader asked for it */
  function keyClose(){
    if(window.__v66KeyUser)return;
    var d=document.getElementById('twkey2');
    if(d&&getComputedStyle(d).display!=='none')d.style.display='none';
  }
  setTimeout(keyClose,400);setTimeout(keyClose,1600);
  document.addEventListener('click',function(e){
    var t=e.target;
    if(t&&t.closest&&(t.closest('#rtji')||t.closest('[data-m="twkey"]')))window.__v66KeyUser=1;
  },true);

  /* 3) leaving the reader must leave no reader chrome over the home */
  function strip(){
    try{
      var home=document.body.classList.contains('h57on');
      var reading=document.documentElement.classList.contains('rd')||document.documentElement.classList.contains('rtxt');
      if(home&&!reading){
        ['rdbar','rdnav','twkey2','v66pop','v66pgload','pbar','v65Abar','tfbox','v65Apop'].forEach(function(id){
          var e=document.getElementById(id);if(e&&e.parentNode)e.parentNode.removeChild(e);
        });
        ['rd','rtxt','tfb','rdbh','rdzm','rdwait','lsc'].forEach(function(c){document.documentElement.classList.remove(c)});
        OV=null;TOK++;
      }
    }catch(e){}
  }
  window.addEventListener('popstate',function(){setTimeout(strip,250)});
  window.addEventListener('hashchange',function(){setTimeout(strip,250)});
  setInterval(strip,900);

  /* 6) the offline chip */
  function netbar(){
    var b=document.getElementById('v66offline');
    if(navigator.onLine){if(b&&b.parentNode)b.parentNode.removeChild(b);return}
    if(!b){b=document.createElement('div');b.id='v66offline';
      b.textContent='بدون إنترنت — الصفحات والسور المحفوظة بس';
      /* v66P: the chip sits in the flow under the header so it pushes the sheet down
         instead of floating over the header or over a tile. */
      var host=document.querySelector('#h57 .sheet');
      if(host)host.insertBefore(b,host.firstChild);else document.body.appendChild(b)}
  }
  window.addEventListener('online',netbar);window.addEventListener('offline',netbar);
  setInterval(netbar,2000);netbar();

  /* 4) landscape page nav */
  function fitLand(){
    /* landscape: the page must fit the height, never be cropped. Set on the element itself so no other
       rule can win the cascade. */
    if(!(document.documentElement.classList.contains('rd')&&innerWidth>innerHeight))return;
    var im=document.querySelector('.mimgp img')||document.querySelector('.mpgi');
    if(!im)return;   /* the app re-sets inline width/height on every fit, so re-apply every tick */
    im.style.setProperty('width','100%','important');
    im.style.setProperty('height','100%','important');
    im.style.setProperty('max-width','100%','important');
    im.style.setProperty('max-height','100%','important');
    im.style.setProperty('object-fit','contain','important');
    im.style.setProperty('margin','0 auto','important');
    im.style.setProperty('display','block','important');
  }
  function landnav(){
    fitLand();
    var need=document.documentElement.classList.contains('rd')&&innerWidth>innerHeight;
    var b=document.getElementById('v66landnav');
    if(!need){if(b&&b.parentNode)b.parentNode.removeChild(b);return}
    if(!b){
      b=document.createElement('div');b.id='v66landnav';
      b.innerHTML='<button type="button" data-d="-1" aria-label="الصفحة السابقة">\u2039</button>'+
        '<span id="v66lnp">١</span>'+
        '<button type="button" data-d="1" aria-label="الصفحة التالية">\u203a</button>';
      document.body.appendChild(b);
      b.addEventListener('click',function(e){
        var t=e.target&&e.target.closest&&e.target.closest('button[data-d]');
        if(!t)return;e.preventDefault();e.stopPropagation();
        var p=(+window.__rp||1)+(+t.getAttribute('data-d'));
        if(p>=1&&p<=604&&window.mpage)window.mpage(p);
      },true);
    }
    var s=document.getElementById('v66lnp');
    if(s){var v=ar(+window.__rp||1);if(s.textContent!==v)s.textContent=v}
  }
  setInterval(landnav,700);landnav();
})();

/* v66H-8: give every home tile its own stagger index for the glint */
(function(){
  setInterval(function(){
    var cs=document.querySelectorAll('#h57 .grid .card');
    for(var i=0;i<cs.length;i++){
      if(cs[i].style.getPropertyValue('--gi')!==String(i))cs[i].style.setProperty('--gi',String(i));
    }
  },900);
})();

/* ===== v66H-10: dark page set for night and purple, light for day and green, switched in place ===== */
(function(){
  var LIGHT=null;
  function isDark(){try{var c=document.body.className;/* v84: الأخضر كمان على المجموعة الغامقة — الورق جزء من الثيم */ return /(^|\s)pn(\s|$)/.test(c)||/(^|\s)pp(\s|$)/.test(c)||/(^|\s)pg(\s|$)/.test(c)}catch(e){return false}}
  function urlFor(p){
    var f=LIGHT||window.__pgImg;if(!f)return '';
    var u='';try{u=f(p)}catch(e){return ''}
    return isDark()?u.replace('/light/','/dark/'):u;
  }
  function hook(){
    if(window.__pgImg&&!window.__pgImg.__v66dark){
      LIGHT=window.__pgImg;
      var w=function(p){return urlFor(p)};
      w.__v66dark=1;w.__v66light=LIGHT;
      try{window.__pgImg=w}catch(e){}
    }
  }
  setInterval(hook,500);hook();
  function repaint(){
    var im=document.querySelector('.mimgp img')||document.querySelector('.mpgi');
    if(!im)return;
    var p=+window.__rp||1,u=urlFor(p);if(!u)return;
    var now=im.currentSrc||im.src||'';
    if(now.indexOf(u)>-1)return;
    var go=function(){try{if((im.currentSrc||im.src)!==u)im.src=u}catch(e){}};
    var t=new Image();t.onload=go;t.onerror=go;t.src=u;
    try{if(t.decode)t.decode().then(go,go)}catch(e){}
  }
  try{new MutationObserver(function(){setTimeout(repaint,60)}).observe(document.body,{attributes:true,attributeFilter:['class']})}catch(e){}
  document.addEventListener('click',function(e){
    var t=e.target;if(t&&t.closest&&t.closest('#h58pal,[data-p]'))setTimeout(repaint,150);
  },true);
  setInterval(repaint,2500);
})();

/* ================= v66M (item 1): a tap on an ayah must open the tafsir =================
   The band's own onclick only fires when the click lands on the live band element; after the
   ayah layer is rebuilt (it is rebuilt on every page change and every 700ms while the page
   settles) the finger can land on a stale band and the sheet never opens. Measured: band click
   -> #tfbox height 0, while calling the same handler by hand -> height 336. This delegated
   handler opens the sheet for whatever ayah is under the finger, and does nothing when the
   sheet is already showing that ayah. */
/* v81: this handler opened the tafsir on the first touch of an ayah, which is exactly what Moamen asked
   to stop («مش عايز اضغط على الاية يطلع لي التفسير مباشرة»). A touch on an ayah now only selects it and
   shows the action row (تشغيل · استماع · تفسير · حفظ العلامة); the tafsir opens on the تفسير press alone.
   The v66F handler above already does the selecting and the row, so nothing replaces this. */


/* ================= v88: استماع آية بآية على صفحة المصحف المصوّرة، مع تمييز الآية الشغالة =================
   كان التمييز مربوط بعناصر .w (صفحات نصية) وهي مش موجودة في وضع الصور، فزر «ابدأ» كان يرجع صامت.
   هنا: قائمة آيات الصفحة من #aylayer، تشغيل mp3 لكل آية، التمييز على .ayband + مستطيلات #ayhl،
   يتوقف عند آخر آية في الصفحة، والإيقاف/الاستئناف على نفس الآية. */
(function(){
  if(window.__v88)return;
  /* v92: مرّة واحدة بس — مفتاح قارئ المصحف (fa_rc) يرجع لعبد الباسط لو كان فيه أي قيمة تانية.
     أمر المالك ٢٦ ديسمبر: «الأول الشيخ عبد الباسط». بعد التشغيل الواحد ده، اختيار المستخدم الحر
     بيفضل محفوظ زي ما هو للأبد (العلم fa_rc_mig1). */
  try{
    if(!localStorage.getItem('fa_rc_mig1')){
      var _f=localStorage.getItem('fa_rc');
      if(_f!==null&&_f!=='Abdul_Basit_Murattal_192kbps')localStorage.setItem('fa_rc','Abdul_Basit_Murattal_192kbps');
      localStorage.setItem('fa_rc_mig1','1');
    }
  }catch(e){}
  var au=null,list=[],i=-1,playing=false,startedPage=null;
  function pad(n){return String(n).padStart(3,'0')}
  function reciter(){var r=null;try{r=localStorage.getItem('fa_rc')}catch(e){}return r||'Abdul_Basit_Murattal_192kbps'}
  function urlOf(s,a){return 'https://everyayah.com/data/'+reciter()+'/'+pad(s)+pad(a)+'.mp3'}
  function curPage(){try{var m=location.hash.match(/read\/(\d+)/);if(m)return +m[1]}catch(e){}return +(window.__rp||localStorage.getItem('lastp')||1)}
  function pageKeys(){var o=[],b=document.querySelectorAll('#aylayer .ayband[data-k]');for(var j=0;j<b.length;j++){var k=b[j].dataset.k;if(k)o.push(k)}return o}
  function mark(k){try{window.v65setVK&&window.v65setVK(k)}catch(e){}try{window.__v65MarkAyah&&window.__v65MarkAyah(k)}catch(e){}}
  function say(m){try{window.toast&&toast(m)}catch(e){}}
  function audio(){if(!au){au=new Audio();au.preload='auto';window.__au=au;
      au.addEventListener('ended',function(){if(!playing)return;step(1)});
      au.addEventListener('error',function(){if(playing)halt('تعذّر تشغيل التلاوة. تحقّق من الاتصال أو اختر قارئًا آخر.')});}
    return au}
  function playIdx(){var k=list[i];if(!k)return halt();var p=k.split(':');mark(k);
    var a=audio();a.src=urlOf(+p[0],+p[1]);
    var pr=a.play();if(pr&&pr.catch)pr.catch(function(){halt('تعذّر التشغيل. تحقّق من الاتصال.')})}
  function step(d){var j=i+d;if(j<0||j>=list.length)return halt();i=j;playIdx()}
  function halt(m){playing=false;try{au&&au.pause()}catch(e){}if(m)say(m)}
  window.__v88start=function(){
    var ks=pageKeys();if(!ks.length){say('لا توجد آيات على هذه الصفحة');return 'no bands'}
    var pg=curPage();
    if(au&&au.src&&i>=0&&startedPage===pg&&i<ks.length&&ks[i]===list[i]&&!playing){
      playing=true;var pr=au.play();if(pr&&pr.catch)pr.catch(function(){halt('تعذّر التشغيل.')});return 'resume'}
    list=ks;startedPage=pg;
    var sel=document.querySelector('#aylayer .ayband.on');
    var k0=sel&&sel.dataset.k?sel.dataset.k:ks[0];
    i=list.indexOf(k0);if(i<0)i=0;
    playing=true;playIdx();return 'play '+k0;
  };
  window.__v88stop=function(){halt();return 'stopped'};
  window.__v88state=function(){return {playing:playing,i:i,list:list.slice(),key:list[i]||null,page:startedPage,src:au?String(au.currentSrc).split('/').slice(-1)[0]:null,t:au?+au.currentTime.toFixed(2):null}};
  window.__v88=1;
  /* زر «ابدأ» في ورقة الاستماع يمر من faStart؛ في وضع الصور بنستخدم المشغّل بتاعنا */
  var _fs=window.faStart;
  if(_fs){window.faStart=function(){
    var rc=document.getElementById('farc');if(rc){try{localStorage.setItem('fa_rc',rc.value)}catch(e){}}
    if(document.querySelector('.mframe.q.mimgp')){try{window.faClose&&window.faClose()}catch(e){}return window.__v88start()}
    return _fs.apply(this,arguments)}}
  var _fstop=window.faStop;
  window.faStop=function(){try{if(playing)halt()}catch(e){}return _fstop&&_fstop.apply(this,arguments)};
})();

/* v88: علامة على الصفحة لما ورقة التفسير تكون مفتوحة (عشان زراير الطفلة تختفي) */
(function(){var obs=null;
 function sync(){var box=document.getElementById('tfbox');
  var open=!!(box&&box.classList.contains('tfopen')&&getComputedStyle(box).display!=='none');
  document.documentElement.classList.toggle('tfsheet',open);
  if(box&&!obs){obs=1;try{new MutationObserver(sync).observe(box,{attributes:true,attributeFilter:['style','class']})}catch(e){obs=null}}}
 setInterval(sync,500);sync();
 window.__v88tfSync=sync;
})();

/* v89: شاشة المحفوظ — توحيد الكرت مع bmk3 + القديم من fav + فتح الصفحة على الآية */
(function(){
 var MK='bmk3', FV='fav', PM=null, TX=null;
 function ls(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
 function ar(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
 function pm(){ if(!PM) PM=fetch('data/pagemap.json').then(function(r){return r.json()}).catch(function(){return {}}); return PM }
 function tx(){ if(!TX) TX=fetch('tanzil/quran-uthmani.txt').then(function(r){return r.text()}).catch(function(){return ''}); return TX }
 function surahCounts(){ return (window.getSurahs?window.getSurahs():Promise.resolve([])).then(function(S){
   var c=[0],t=0; for(var i=0;i<114;i++){ t+=(S[i]&&+S[i].numberOfAyahs)||0; c.push(t) } return c }) }
 function pageOf(k){ return pm().then(function(M){
   for(var p in M){ if(M[p] && M[p][k]) return +p } return null }) }
 function words(k){
   var s=+k.split(':')[0], a=+k.split(':')[1];
   return Promise.all([tx(),surahCounts()]).then(function(r){
     var lines=r[0].split(/\r?\n/).filter(Boolean); var i=r[1][s-1]+a-1; var L=lines[i]||'';
     L=L.split('|').slice(2).join('|'); /* ملف تنزيل: سورة|آية|النص */
     L=L.replace(/[\u06DD\u06DE\u06E9]/g,'').replace(/[٠-٩]/g,'').trim();
     return L.split(/\s+/).slice(0,2).join(' ')+' …' }) }
 function dstr(ts){ if(!ts) return ''; try{ var d=new Date(ts); return ar(d.getDate())+'/'+ar(d.getMonth()+1)+'/'+ar(d.getFullYear()) }catch(e){ return '' } }
 function openAt(p,k){
   try{ window.bmClose&&window.bmClose() }catch(e){}
   try{ if(window.openReader) window.openReader(p); else window.show('mushaf') }catch(e){}
   /* v89b: التمييز بيتنادى على مراحل بعد الفتح — الصورة والشرائط بتتبني بعد ثوانٍ،
      والنداء المبكر بيروح على طبقة لسه ما اتولدتش. */
   [2600,4000,5500,7000].forEach(function(d){
     setTimeout(function(){
       try{ window.v65setVK&&window.v65setVK(k) }catch(e){}
       try{ window.__v65MarkAyah&&window.__v65MarkAyah(k) }catch(e){}
       var all=document.querySelectorAll('#aylayer .ayband[data-k]');
       for(var i=0;i<all.length;i++){ if(all[i].dataset.k===k){ try{all[i].scrollIntoView({block:'center'})}catch(e){} break } }
     },d);
   });
   setTimeout(function(){ try{ window.__v65MarkAyah&&window.__v65MarkAyah(null) }catch(e){} },9500);
 }
 function row4(e,i){
   var f=e&&e.p;
   var sub=f?('صفحة '+ar(e.p)+(e.a?' · آية '+ar(e.a.split(':')[1]):'')):'فارغة';
   return '<div class=bmr><i class=bmc style="background:'+['#e6c25a','#ff6b5e','#4dabf7','#c792ea'][i]+'">'+ar(i+1)+'</i>'+
     '<div class=bmt onclick="bmRename('+i+')"><b>'+((e&&e.n)||('علامة '+ar(i+1)))+' ✎</b><small>'+sub+'</small></div>'+
     '<button class="bmb pri" onclick="bmSetHere('+i+')">حفظ هنا</button>'+
     '<button class="bmb" '+(f?'':'disabled')+' onclick="bmGoto('+i+')">اذهب</button>'+
     (f?'<button class="bmb bmd" onclick="bmDelete('+i+')" aria-label="مسح العلامة">مسح</button>':'')+'</div>' }
 function savedRows(){
   var A=ls(MK,[null,null,null,null]).filter(function(e){return e&&e.p&&e.a});
   var F=ls(FV,[]);
   var out=[];
   A.forEach(function(e){ out.push({k:e.a,p:e.p,name:(e.t||'')+' · آية '+ar(e.a.split(':')[1]),d:e.d,old:false}) });
   return Promise.all(F.map(function(f){
     var k=null;
     if(window.SURAH_AYAH_OF) k=window.SURAH_AYAH_OF[f.id];
     return Promise.all([k?Promise.resolve(k):null,k?null:pageOf2(f.id)]).then(function(r){ return null })
   })).then(function(){ return out })
 }
 /* القديم: رقم الآية في المصحف → (سورة:آية) ثم صفحة */
 function pageOf2(globalId){
   return surahCounts().then(function(c){
     var s=1; while(s<=114 && c[s]<globalId) s++;
     var a=globalId-c[s-1]; var k=s+':'+a;
     return pageOf(k).then(function(p){ return {k:k,p:p} }) }) }
 function savedList(){
   var A=ls(MK,[null,null,null,null]).filter(function(e){return e&&e.p&&e.a});
   var F=ls(FV,[]);
   var items=A.map(function(e){ return {k:e.a,p:e.p,nm:(e.t||''),d:e.d,old:false} });
   return Promise.all(F.map(function(f){ return pageOf2(f.id).then(function(r){ return {k:r.k,p:r.p,nm:(f.t||'').replace(/ - آية.*/,''),d:null,old:true} }).catch(function(){return null}) }))
     .then(function(old){
       old.filter(Boolean).forEach(function(o){ items.push(o) });
       return Promise.all(items.map(function(it){
         return words(it.k).then(function(w){ it.w=w; return it }).catch(function(){ it.w=''; return it }) })) })
 }
 function render(){
   var a=ls(MK,[null,null,null,null]);
   while(a.length<4) a.push(null);
   window.scrollTo(0,0);
   document.getElementById('app').innerHTML=
     '<div class=card><h3>المفضلة</h3><div class=sub>لديك أربع علامات بأسماء تختارها. افتح المصحف، اضغط على آية، ثم «علاماتي» واختر «حفظ هنا».</div></div>'+
     '<div class="card bmlist">'+a.map(row4).join('')+'</div>'+
     '<div class=card id=v89saved><b>آيات محفوظة سابقًا</b><div class=sub>اضغط أي آية لتفتح صفحتها وتُعلَّم.</div><div class=sub>جارٍ التحميل…</div></div>';
   savedList().then(function(items){
     var box=document.getElementById('v89saved'); if(!box) return;
     if(!items.length){ box.innerHTML='<b>آيات محفوظة سابقًا</b><div class=sub>لا توجد آيات محفوظة بعد.</div>'; return }
     box.innerHTML='<b>آيات محفوظة سابقًا</b><div class=sub>اضغط أي آية لتفتح صفحتها وتُعلَّم.</div>'+
       items.map(function(it,i){
         return '<div class="item v89it" data-i="'+i+'"><span><b>'+it.nm+' · آية '+ar(it.k.split(':')[1])+'</b>'+
           (it.old?' <span class=v89old>قديم</span>':'')+
           '<br><small class=sub>'+it.w+(it.d?(' · '+dstr(it.d)):'')+(it.p?(' · صفحة '+ar(it.p)):'')+'</small></span><span>◀</span></div>'
       }).join('');
     box.querySelectorAll('.v89it').forEach(function(el){
       el.onclick=function(){ var it=items[+el.dataset.i]; if(it&&it.p) openAt(it.p,it.k) } }) }) }
 window.favs=function(){ try{ render() }catch(e){} };
 window.__v89open=openAt;
})();

/* v89: زر التشغيل في شريط القراءة يبقى توگل — ▶ واقف / ⏸ شغّال، بنفس العرض */
(function(){
 var b=null, playing=false, last='';
 function fix(){
   if(!b||!b.isConnected){ b=document.getElementById('pbPlay'); if(!b) return; last='' }
   if(!b.dataset.pbw){ var w=Math.round(b.getBoundingClientRect().width); if(w>20){ b.dataset.pbw=1; b.style.width=w+'px'; b.style.padding='0' } }
   var t=b.textContent||'';
   if(t!==last){ if(/إيقاف/.test(t)) playing=true; else if(/تشغيل/.test(t)) playing=false }
   var want=playing?'\u23F8':'\u25B6';
   if(t!==want){ b.textContent=want }
   last=want;
 }
 try{ new MutationObserver(function(){ fix() }).observe(document.body,{childList:true,subtree:true,characterData:true}) }catch(e){}
 setInterval(fix,700); fix();
 window.__v89pb=fix;
})();

/* v89e: تركيب شاشة «أذكار اليوم» في التطبيق — نفس منطق المسودة، بتفتح من بلاطة «ذكر تلقائي» */
(function(){
  function loadAdk(cb){ if(window.__adDay){cb();return} var s=document.createElement('script');
    s.src='adhkar_day.js'; s.onload=function(){ setTimeout(cb,400) };
    s.onerror=function(){ try{toast&&toast('تعذّر تحميل أذكار اليوم')}catch(e){} };
    document.head.appendChild(s) }
  window.adkDay=function(){
    try{ document.body.classList.remove('h57on'); document.body.classList.add('h57off') }catch(e){}
    loadAdk(function(){
      try{ window.__adDay.screen(localStorage.getItem('adklv')||'simple') }catch(e){}
      var app=document.getElementById('app');
      if(app && !document.getElementById('adkback')){
        var b=document.createElement('button'); b.id='adkback'; b.className='adkback'; b.textContent='‹ رجوع للرئيسية';
        b.onclick=function(){ try{ document.body.classList.remove('h57off'); document.body.classList.add('h57on') }catch(e){} };
        app.insertBefore(b, app.firstChild);
      }
      window.scrollTo(0,0);
    });
  };
  function bind(){
    var t=[].slice.call(document.querySelectorAll('#h57 .card')).filter(function(c){return /ذكر تلقائي/.test(c.textContent||'')})[0];
    if(t&&!t.__adkBind){ t.__adkBind=1; t.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation(); window.adkDay(); },true); }
  }
  setInterval(bind,1200); setTimeout(bind,600);
  /* كرت الرئيسية «ذكر هذه الفترة» بيتمدّى من نفس الملف */
  setTimeout(function(){ try{ loadAdk(function(){}) }catch(e){} },1500);
})();


/* v89r: لوحة يوم رمضان — بتحمّل الملف وتفتح من بلاطة «رمضان» */
(function(){
  function load(cb){ if(window.ramadanDay){cb();return}
    var s=document.createElement('script'); s.src='ramadan_day.js'; s.onload=function(){setTimeout(cb,300)}; document.head.appendChild(s) }
  /* v89w: المستمع كان على البلاطة نفسها، فمعالج التطبيق المسجّل قبلنا كان بيلحق يفتح
     «مواقيت الصلاة» (data-sec) قبل ما نلغي الحدث. المستمع بقى على document في مرحلة
     الالتقاط، فبيشتغل قبل أي معالج جوّا البلاطة وبيوقف الباقي. */
  /* v89w: مفتاح القسم «ramadan» نفسه بقى بيفتح اللوحة. المستمع على البلاطة كان بيخسر
     السباق مع معالج الأقسام (المسجَّل قبلنا) اللي بيفتح «مواقيت الصلاة» ويكتب فوق اللوحة. */
  function wrapOpenSec(){
    try{
      if(!window.openSec||window.openSec.__rmd)return;
      var o=window.openSec;
      window.openSec=function(k){
        if(k==='ramadan'){ try{ window.ramadanDay(); return }catch(e){} }
        return o.apply(this,arguments);
      };
      window.openSec.__rmd=1;
    }catch(e){}
  }
  setInterval(wrapOpenSec,500); setTimeout(wrapOpenSec,200);
  function bind(){
    if(window.__rmdDoc) return; window.__rmdDoc=1;
    /* v89w: البلاطة كانت شايلة data-sec="ramadan"، ومعالج الأقسام في v65 بيقراه ويفتح
       «مواقيت الصلاة» بعد ما اللوحة تكون رسمت، فيمسحها. بنشيل data-sec من البلاطة دي
       عشان المفتاح القديم ما يشتغلش أصلًا، والبلاطة بقت بتفتح اللوحة بس. */
    try{ [].slice.call(document.querySelectorAll('#h57 .grid .card[data-sec]')).forEach(function(c){
      var lb=c.querySelector('.v82lb'); if(lb&&String(lb.textContent).trim()==='رمضان'){ c.removeAttribute('data-sec'); c.setAttribute('data-board','ramadan'); }
    }); }catch(e){}
    document.addEventListener('click',function(e){
      var el=e.target; if(!el||!el.closest) return;
      var t=el.closest('#h57 .card'); if(!t) return;
      var lb=t.querySelector('.v82lb'); var txt=lb?String(lb.textContent).trim():'';
      if(txt!=='رمضان') return;
      if(t.hasAttribute('data-sec')) t.removeAttribute('data-sec');
      e.preventDefault(); e.stopPropagation(); if(e.stopImmediatePropagation)e.stopImmediatePropagation();
      load(function(){try{window.ramadanDay()}catch(_){}});
    },true);
  }
  setTimeout(bind,600); if(document.readyState!=='loading')bind(); else addEventListener('DOMContentLoaded',bind);
})();
