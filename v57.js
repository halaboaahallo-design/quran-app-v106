/* v57: printed-page mushaf engine. Every page is a page image, centred by flex (margin:auto), with a
   playback bar over the reading. v57b: the pages are the publisher's own Dar al-Ma'rifah files, unchanged. */
(function(){
  /* v57b: the publisher's pages, byte for byte. Dar al-Ma'rifah publishes no plain version, so there is
     one set here and no tajweed toggle until a second, licensed plain set exists. */
  /* v57c: the KFGQPC Madani matched pair. Same sheet, same layout, so the toggle keeps the reader's place.
     LICENCE NOT CLEARED for the tajweed colour layer: build and test only, nothing published. */
  /* v65L: pinned to a commit, not @main. Two phones on the same build were pulling different pictures
     depending on when they last fetched, because @main moves. These SHAs are the head commits read from
     the GitHub API on 13 Dec 2026 (no tags exist in either repo), and each URL was checked to return a
     real 1080px page before shipping. To move to a newer page set, change the SHA here and bump PAGES
     in sw.js - the two must move together. */
  var CDN={tajweed:'https://cdn.jsdelivr.net/gh/SakinaDevGroup/mushaf-tajweed-cdn@3980ea94c03db158c3f18c80ecbc08e64f699abf/light/p',
           plain:'https://cdn.jsdelivr.net/gh/SakinaDevGroup/mushaf-madani-cdn@7679356bc96f468c334f5a7d74fd548fc8e22682/light/p'};
  /* One source of truth for the page set. The reader's toolbar flag (app.js, `__twOn`) wins, so the button
     can never show "on" over plain pages; the stored set is only the fallback when the flag is absent. */
  var SET=(function(){try{if(window.__twOn)return window.__twOn()?'tajweed':'plain';}catch(e){}
    return localStorage.getItem('mushafSet')||'tajweed';})();
  function applySet(s){
    if(s!=='tajweed'&&s!=='plain')return;
    SET=s;try{localStorage.setItem('mushafSet',s);}catch(e){}
    try{if(window.__twSet)window.__twSet(s==='tajweed');}catch(e){}
    var u=pgurl(curPage),ims=document.querySelectorAll('.mimgp img');
    for(var i=0;i<ims.length;i++){if(ims[i].getAttribute('src')!==u)ims[i].setAttribute('src',u);}
    try{tjBtn();label();}catch(e){}
  }
  window.__setMushafSet=applySet;
  try{localStorage.setItem('mushafSet',SET);}catch(e){}
  var AYBASE='https://everyayah.com/data/Alafasy_128kbps/';
  var Z=parseFloat(localStorage.getItem('pgz')||'1')||1;
  var PM=null,ORDER=null,IDX={},NAMES=null;
  var curPage=1,curVK=null,audio=null,playing=false;

  /* v65L: bidi isolation. A bare Arabic-Indic number next to a dash or a percent sign reorders on
     screen («صفحة ١ من ٦٠٤ — ٠٪» read as «٤-٦»). Every number we print inside a sentence goes in LRI..PDI. */
  function ISO(x){return '\u2066'+x+'\u2069'}
  function AR(x){return String(x).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d];});}
  function pad3(n){n=String(n);while(n.length<3)n='0'+n;return n;}
  /* v86: الصفحة بتتحمّل بالمجموعة الصح من أول مرة. قبل كده كانت بتتحمّل فاتحة دايماً
     وبعدين v65.js بيحوّلها لغامقة — على جهاز بطيء الصفحة الفاتحة بتفضل باينة وقت القلب. */
  function isDarkNow(){try{var c=' '+(document.body&&document.body.className||'')+' ';
    return /\s(pn|pp|pg)\s/.test(c);}catch(e){return false}}
  function pgurl(p){var u=(CDN[SET])+p+'.png';return isDarkNow()?u.replace('/light/','/dark/'):u;}
  window.__pgUrl=function(p){try{return pgurl(p);}catch(e){return '';}};
  window.__pgImg=function(p){return pgurl(p);};

  function loadData(){
    fetch('data/pagemap.json').then(function(r){return r.json();}).then(function(d){
      PM=d;ORDER=[];IDX={};
      for(var p=1;p<=604;p++){var o=d[p]||{};for(var vk in o){IDX[vk]={page:p,i:ORDER.length};ORDER.push(vk);}}
      place();
    }).catch(function(){});
    fetch('surahs.json').then(function(r){return r.json();}).then(function(d){NAMES=d;label();}).catch(function(){});
  }
  function sname(n){try{var s=(NAMES||[]).find(function(x){return +x.number===+n;});return (s&&s.name)||('سورة '+n);}catch(e){return 'سورة '+n;}}

  /* ---------- geometry ---------- */
  function scroller(){return document.querySelector('.mimgp .pgscroll');}
  function box(){return document.querySelector('.mimgp .pgbox');}
  function hl(){return document.querySelector('.mimgp .ahl');}

  /* v58 forceFrame: the app writes the reader frame's size and position as inline !important styles,
     which no stylesheet can override. We rewrite them so the page fills the screen above the bar. */
  function forceFrame(){
    var f=document.querySelector('.mframe.q.mimgp');if(!f)return;
    /* v65u: the playback bar is an overlay now - it hides until a tap - so the page frame owns the
       whole screen height instead of stopping above the bar. The bar's own room is given to the
       scroller as bottom padding, so a shown bar never sits on the last line. */
    /* v65u: the frame is always the whole screen. The playback bar is an overlay and its room is given
       to the scroller as bottom padding, so the page never shrinks and no line hides under the bar. */
    var h=Math.max(120,window.innerHeight),w=window.innerWidth;
    f.style.setProperty('width',w+'px','important');
    f.style.setProperty('height',h+'px','important');
    f.style.setProperty('top','0px','important');
    f.style.setProperty('left','0px','important');
    f.style.setProperty('transform','none','important');
    f.style.setProperty('background-image','none','important');
    f.style.setProperty('background-color','transparent','important');
    var mt=f.querySelector('.mtext2.mimg');
    if(mt){mt.style.setProperty('left','0px','important');mt.style.setProperty('right','0px','important');
      mt.style.setProperty('top','0px','important');mt.style.setProperty('bottom','0px','important');
      mt.style.setProperty('transform','none','important');mt.style.setProperty('width','auto','important');
      mt.style.setProperty('height','auto','important');}
    /* v66Y: on a wide window the frame ends up narrower than the screen (max-width caps it to the
       paper), so the page sat at the screen's left edge with a green band beside it. Centre the frame
       when it is narrower than the window. On a phone it already spans the width, so nothing moves. */
    var fw=f.getBoundingClientRect().width;
    var tfpOpen=document.documentElement.classList.contains('tfp');
    if(!tfpOpen&&fw>0&&fw<window.innerWidth-8){
      f.style.setProperty('left','50%','important');
      f.style.setProperty('transform','translateX(-50%)','important');
    }
  }
  function fit(){
    try{Z=Math.max(0.6,Math.min(3,+localStorage.getItem('rdz')||+localStorage.getItem('pgz')||1));}catch(e){}
    forceFrame();
    var sc=scroller(),bx=box();if(!sc||!bx)return;
    var img=bx.querySelector('img');
    var iw=(img&&img.naturalWidth)||1080, ih=(img&&img.naturalHeight)||2160;
    var cs=getComputedStyle(sc);
    var padX=(parseFloat(cs.paddingLeft)||0)+(parseFloat(cs.paddingRight)||0);
    var padY=(parseFloat(cs.paddingTop)||0)+(parseFloat(cs.paddingBottom)||0);
    /* v65u: the frame is the screen (it already gives the bar its room when the bar is up), so the
       height comes from the frame, not from the scroller's box - that box carries the bar padding. */
    var _fr=document.querySelector('.mframe.q.mimgp');
    var _fh=_fr?Math.round(_fr.getBoundingClientRect().height):0;
    /* v66Z: in landscape the page-turn pill (#v66landnav) floats over the bottom of the page and hid the
       last line of the mushaf (measured: pill top 706, page image bottom 761 on 1366x768). The pill's room
       is taken out of the page box and given to the scroller as bottom padding, the same way the phone
       playback bar already works. Where there is no pill (every phone) nothing changes. */
    var pillH=0;
    try{var pn=document.getElementById('v66landnav');
      if(pn){var pr=pn.getBoundingClientRect();
        if(pr.height>0&&pr.width>0)pillH=Math.round(pr.height+(window.innerHeight-pr.bottom)+8);}}catch(e){}
    /* v66AA: the playback bar (#pbar) also reserves room through --barh when it is up; my own inline
       padding must never be smaller than that, or the bar would sit on the last line. */
    var barh=0;try{barh=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--barh'))||0;}catch(e){}
    var padB=Math.max(pillH,barh>0?barh+8:0);
    try{if(padB>0)sc.style.setProperty('padding-bottom',padB+'px','important');
        else sc.style.removeProperty('padding-bottom');}catch(e){}
    /* v66AB: the page box is 100% of the scroller's CONTENT box, so the fit has to be measured from that
       same box. Measuring from the frame height while 107px of padding sat at the bottom sized the image
       taller than its box and the box clipped the bottom of the page (measured: paper 324x585, aspect
       0.554 instead of 0.500 - no bottom border, no page number). On a phone (no pill) nothing changes. */
    var w=(sc.clientWidth-padX)||360,h;
    /* v81: in landscape the page is bound by the height it can actually occupy - the scroller's own
       content box, not the frame (the frame is the whole screen, the scroller sits 4px inside it). Using
       the frame height sized the paper taller than its box and the bottom line was clipped. */
    var land=window.innerWidth>window.innerHeight;
    /* v81: the toolbar is an overlay that floats over the top of the screen, so in landscape it was
       covering the surah band of a page that now fills the height. When the bar is up its room is taken
       out of the page and given to the scroller as top padding, the same way the playback bar's room is
       given at the bottom. When the bar is hidden nothing is reserved. */
    /* v81: the toolbar is an overlay in both orientations (portrait already reads with it floating over
       the top of the page and hides itself after 3 s), so landscape does not reserve its height either -
       reserving it made the page shrink every time the bar appeared. */
    var barH=0;
    if(land){h=Math.max(160,(sc.clientHeight-padY))||(window.innerHeight-12);}
    else if(pillH>0){var cs2=getComputedStyle(sc),p2=(parseFloat(cs2.paddingTop)||0)+(parseFloat(cs2.paddingBottom)||0);
      h=(sc.clientHeight-p2)||600;}
    else h=(_fh?Math.max(200,_fh-pillH):(sc.clientHeight-padY))||600;
    /* v61: landscape fits the width ONLY once this page's first ink has been measured. Until then the
       page shows whole and small (fit-both), which is never blank - the blank-paper first open was
       fit-width at scrollTop 0 before the scan had an answer. */
    inkSync();
    /* v81: landscape fills the WIDTH. «الصفحة ما بتمطش للعرض. بتفضل زي ما هي» means the page keeps its own
       proportion - it does not mean a narrow page in a wide field. The page is drawn at the full width and
       its own height follows from 1080x2160, so the text is as large as the screen allows and the rest of
       the page is reached by scrolling (the scroller gets overflow-y in landscape). */
    var widthFit=(w>h)&&INK[curPage]!=null;
    /* v65u: portrait fills the screen width - the green side bands are gone and the page scrolls
       instead of shrinking. FR is the ring the ornament frame is drawn in, outside the paper. */
    var FR=7;
    var k=widthFit?(w/iw):Math.min(w/iw,h/ih);
    /* v65u: the page fills the screen height as well as the width (cover). At 1080x2160 the page is
       1:2 and the screen 1:2.31, so filling the height costs 27px of blank margin each side and no
       ink: the page's own side margins are 43-49px. Zooming out past 1x brings the full width back. */
    /* v65v: full width, no crop at all - the page keeps every pixel of its ornament. The height gap
       (108px at 360x800) is split above and below; zooming is the user's way to fill the screen. */
    if(w<=h)k=Math.max(0.05,(w-2*FR)/iw);
    /* a landscape page whose ink is not measured yet asks for the scan as soon as it is fitted, so
       the whole-page state lasts a few hundred ms rather than until the first startView */
    if(w>h&&INK[curPage]==null&&!INKBAD[curPage])setTimeout(function(){inkScan(curPage);},0);
    var s=k*Z;
    bx.style.width=Math.round(iw*s+14)+'px';
    bx.style.height=Math.round(ih*s+14)+'px';
    if(img){img.style.width=Math.round(iw*s)+'px';img.style.height=Math.round(ih*s)+'px';}
    /* v66Y: on a wide window the printed page is fitted by height, so it is narrower than the frame and
       sat at the frame's left edge with a green band beside it (measured: page 746px in a 1920px frame).
       Auto side margins centre the paper in the frame. On a phone the paper already fills the width, so
       this line changes nothing there. */
    try{bx.style.marginLeft='auto';bx.style.marginRight='auto';}catch(e){}
    /* v65u: when the page is wider than the screen (height-fill), the overflow is split evenly -
       27px off each side of blank margin - instead of being clipped on one edge. */
    /* v81: a landscape turn kept the portrait scroll offset and pushed the top of the page off screen
       (measured: page top -68 on a 360-high screen). A page that fits starts at its top. */
    if(land&&ih*s+14<=sc.clientHeight-padY-barH+2){try{sc.scrollTop=0;}catch(e){}}
    var _ov=Math.round(iw*s+14)-sc.clientWidth;
    if(_ov>0){try{sc.scrollLeft=getComputedStyle(sc).direction==='rtl'?-_ov/2:_ov/2;}catch(e){}}
    if(k*s>0 && (w>h||Z>1)){ /* landscape or zoomed: start at the top of the page */ }
    if(widthFit&&Z<=1)inkApply();
    /* v81: a scroll offset carried over from portrait pushed the top of the page off screen when the
       landscape page was zoomed (measured: page top -68 on a 360-high screen). In landscape the page starts
       at its top; there is no portrait position worth carrying into it. */
    /* v81: only the carried portrait offset is dropped here. The page is NOT forced back to scrollTop 0:
       inkApply() has just scrolled to the page's first line of ink, and resetting it left the landscape
       reader showing a blank white margin (page 1's top margin is 800x360 of nothing at width-fill). */
    if(land){INKHOLD=null;}
    if(INKHOLD&&INKHOLD.p===curPage){
      try{sc.scrollTop=INKHOLD.st;}catch(e){}
      if(widthFit||w<=h)INKHOLD=null;   /* carried position done (portrait has none to carry) */
    }
    setTimeout(imgProbe,1200);
    if(/[?&]dbg=1/.test(location.search)){setTimeout(dbgState,80);if(!window.__dbgT)window.__dbgT=setInterval(dbgState,400);}
  }

  /* v59 B1: on a button turn the app's own fit ran again (refit -> frSize/frFit, and the observer that
     kicks it), rewriting the arch-frame geometry on the reader for up to ~450ms: the page image was
     cropped and shifted inside that box until forceFrame corrected it a frame or two later. In the
     printed-page reader the app's fit has nothing to fit - the frame is the screen - so forceFrame is
     now its only writer. Nothing else may write that geometry during a turn. */
  function imgReader(){return !!document.querySelector('.mframe.q.mimgp');}
  /* v65w: the page must come out the same size whichever door the reader was opened from. fit() used to
     run once against whatever layout existed at that moment (a container that had not settled yet, an
     image that had not loaded), so the same page could show at 242px with a 52px green band or at the
     full 346px. It now re-runs on the image's load, on any size change of the reader box, on rotate and
     on resize, plus a few short retries - so it converges even if the first pass was wrong. */
  (function(){
    var pending=null;
    function settle(){
      if(pending)return; pending=1;
      [0,80,240,600,1200].forEach(function(t){setTimeout(function(){
        try{forceFrame();fit();}catch(e){}
        if(t===1200)pending=null;
      },t);});
    }
    window.__v65settle=settle;
    try{
      var ro=new ResizeObserver(function(){settle();});
      var tgt=document.querySelector('.mimgp .pgscroll');
      if(tgt)ro.observe(tgt);
      var mo=new MutationObserver(function(){
        var sc=document.querySelector('.mimgp .pgscroll');
        if(sc&&!sc.__v65ro){sc.__v65ro=1;try{ro.observe(sc);}catch(e){}settle();}
      });
      mo.observe(document.body,{childList:true,subtree:true});
    }catch(e){}
    window.addEventListener('orientationchange',settle);
    window.addEventListener('resize',settle);
  })();
  (function(){
    if(/[?&]nob1=1/.test(location.search))return;   /* evidence flag: the harness runs the same build both ways */
    var fsz=window.frSize,fft=window.frFit;
    window.frSize=function(){
      /* v65u: the bar is an overlay now (it hides until a tap), so the page owns the whole height */
      if(imgReader()){forceFrame();return {W:window.innerWidth,H:Math.max(120,window.innerHeight)};}
      return fsz?fsz.apply(this,arguments):null;};
    window.frFit=function(){
      if(imgReader()){forceFrame();return null;}
      return fft?fft.apply(this,arguments):null;};
  })();
  /* imgprobe: evidence that the printed page is displayed untouched */
  function imgProbe(){
    if(location.search.indexOf('imgprobe=1')<0)return;
    var im=document.querySelector('.mimgp img'),bx=document.querySelector('.mimgp .pgbox');
    if(!im){document.title='NOIMG';return;}
    var c=getComputedStyle(im),b=bx?getComputedStyle(bx):null;
    document.title='IMG '+JSON.stringify({
      src:im.currentSrc||im.src,
      nw:im.naturalWidth,nh:im.naturalHeight,
      dw:im.clientWidth,dh:im.clientHeight,
      filter:c.filter,opacity:c.opacity,mix:c.mixBlendMode,imgTransform:c.transform,
      boxTransform:b?b.transform:'',boxFilter:b?b.filter:'',
      set:SET,
      fr:(function(){var f=document.querySelector('.mframe.q.mimgp');return f?[f.clientWidth,f.clientHeight,f.getBoundingClientRect().top]:null})(),
      sc:(function(){var q=document.querySelector('.pgscroll');return q?[q.clientWidth,q.clientHeight,getComputedStyle(q).paddingTop]:null})(),
      hbl:(function(){var h=document.querySelector('.hbl');if(!h)return null;var c=getComputedStyle(h);return [c.display,c.visibility,h.clientWidth,h.clientHeight]})(),
      rd:document.documentElement.className,
      frameStyle:(function(){var f=document.querySelector('.mframe.q.mimgp');if(!f)return null;var c=getComputedStyle(f);
        return {inline:f.getAttribute('style'),left:c.left,top:c.top,transform:c.transform,margin:c.margin,width:c.width,height:c.height,pos:c.position};})(),
      rects:(function(){
        var o={},im=document.querySelector('.mimgp img'),bx=document.querySelector('.mimgp .pgbox'),sc=document.querySelector('.mimgp .pgscroll');
        function r(e){if(!e)return null;var b=e.getBoundingClientRect();return [Math.round(b.left),Math.round(b.top),Math.round(b.width),Math.round(b.height)];}
        o.img=r(im);o.box=r(bx);o.sc=r(sc);o.count=document.querySelectorAll('.mimgp img').length;
        o.style=im?im.getAttribute('style'):null;o.fit=im?getComputedStyle(im).objectFit:null;
        o.cssw=im?getComputedStyle(im).width:null;o.cssh=im?getComputedStyle(im).height:null;
        return o;})(),
      chain:(function(){var out=[],e=document.querySelector('.mimgp img');while(e&&e!==document.body&&out.length<7){var r=e.getBoundingClientRect(),c=getComputedStyle(e);out.push([e.tagName+'.'+(e.className||'').toString().slice(0,28),Math.round(r.width),Math.round(r.height),Math.round(r.top),c.position,c.borderWidth,c.backgroundImage.slice(0,28)]);e=e.parentElement;}return out;})()
    });
  }
  function dbgState(){
    var sc=scroller(),bx=box();if(!sc||!bx)return;
    var rr=bx.getBoundingClientRect(),pb=document.getElementById('pbar');
    var maxL=Math.max(0,bx.offsetWidth-sc.clientWidth),maxT=Math.max(0,bx.offsetHeight-sc.clientHeight);
    document.title='BOX w='+Math.round(rr.width)+' h='+Math.round(rr.height)+' left='+Math.round(rr.left)+
      ' | SCR cw='+sc.clientWidth+' ch='+sc.clientHeight+' maxL='+maxL+' maxT='+maxT+
      ' sl='+Math.round(sc.scrollLeft)+' st='+Math.round(sc.scrollTop)+
      ' | VP '+innerWidth+'x'+innerHeight+' bar='+(pb?pb.offsetHeight:0)+' Z='+Z+' dir='+getComputedStyle(sc).direction+' bg='+getComputedStyle(sc).backgroundColor+' bodybg='+getComputedStyle(document.body).backgroundColor+' cls='+document.body.className+' dl='+(document.getElementById('pbDl')||{}).textContent+' au='+(window.__au?String(window.__au.src).slice(0,18):'none');
    if(window.caches&&caches.open){caches.open(ACACHE).then(function(c){return c.keys();}).then(function(k){document.title+=' cache='+k.length;}).catch(function(){});}
  }
  /* The scans carry no per-ayah coordinates. This places the marker only when a verified band map for
     the publisher's pages exists; until then nothing is drawn rather than a guessed box. */
  /* v58: the ayah mark is removed. Its line map is not reliable on every page (it is one line off
     where a surah banner splits the page), so nothing is drawn rather than a wrong mark. Nothing
     else reads data/bands.json; the page-to-verse map (PM) is still used by the audio player. */
  function place(){}

  /* ---------- per-render setup ---------- */
  function setup(){
    try{if(localStorage.getItem('tw2')===null&&window.__twSet)window.__twSet(true);}catch(e){}
    var mt=document.querySelector('.mtext2.mimg');
    if(!mt){var b0=document.getElementById('pbar');if(b0)b0.remove();
      document.documentElement.style.removeProperty('--barh');return;}
    var fr=document.querySelector('.mframe[data-pg]');
    curPage=fr?+fr.getAttribute('data-pg'):curPage;
    mt.innerHTML='<div class="pgscroll"><div class="pgbox">'+
      '<img class="mpgi" alt="صفحة '+curPage+'" draggable="false" src="'+pgurl(curPage)+'">'+
      '</div></div>';
    var img=mt.querySelector('img');
    /* v65y: the page is not shown until it has been measured at its final size. The first fit used to run
       against a frame that had not taken the screen yet, so the reader opened at ~240px with green bands
       and then jumped to the right size. Now the page area stays invisible through one frame + two paints
       and appears already correct; a 900ms safety net reveals it even if the image never loads. */
    var firstOpen=!window.__rdReady;
    if(firstOpen){
      document.documentElement.classList.add('rdwait');
      var reveal=function(){
        try{forceFrame();fit();}catch(e){}
        try{document.documentElement.classList.remove('rdwait');}catch(e){}
        try{document.body.classList.remove('h57on');document.body.classList.add('h57off');}catch(e){}
        window.__rdReady=1;
      };
      var settle=function(){
        try{forceFrame();fit();}catch(e){}
        requestAnimationFrame(function(){requestAnimationFrame(function(){
          try{forceFrame();fit();}catch(e){}
          reveal();
        });});
      };
      if(img.decode){img.decode().then(settle).catch(settle);}else{img.addEventListener('load',settle);}
      setTimeout(reveal,900);
    }
    img.addEventListener('load',fit);
    /* jsDelivr occasionally answers 403 for a file that exists (rate limit or a bad edge entry).
       Retry once with a cache-buster, then fall back to the same path on raw.githubusercontent. */
    img.addEventListener('error',function(){
      var st=img.dataset.retry||'0';
      if(st==='0'){img.dataset.retry='1';img.src=pgurl(curPage)+'?r=1';}
      else if(st==='1'){img.dataset.retry='2';img.src=pgurl(curPage).replace('https://cdn.jsdelivr.net/gh/','https://raw.githubusercontent.com/').replace('@main/','/main/');}
      else{setSub('تعذّر تحميل الصفحة '+(curPage?ISO(AR(curPage)):'')+' ');}
    });
    bar();fit();place();preload(curPage);refit();watchSize();panInit();
    requestAnimationFrame(function(){bar();fit();panGuard();});
    setTimeout(function(){bar();fit();},250);
    setTimeout(function(){fit();startView();panGuard();panInit();refit();},900);
    if(window.__dl){var dn=window.__dl;window.__dl=0;setTimeout(function(){dlSurah(dn);},1500);}
    if(window.__play){window.__play=0;setTimeout(function(){if(curVK)playVK(curVK);},6000);}
  }
  function preload(p){
    [p-1,p+1,p+2].forEach(function(q){if(q>=1&&q<=604){var i=new Image();i.src=pgurl(q);if(i.decode)i.decode().catch(function(){});}});
  }

  /* ---------- playback bar ---------- */
  function bar(){
    var b=document.getElementById('pbar');
    if(!b){
      b=document.createElement('div');b.id='pbar';
      b.innerHTML='<div class=pl><b id=pbT>—</b><span id=pbS>اضغط تشغيل للاستماع</span>'+
        '<button id=pbDl class=sm title="حفظ صوت السورة للاستماع بلا إنترنت">⤓</button></div>'+
        '<div class=br>'+
        '<button id=pbPlay>تشغيل</button>'+
        '<button id=pbPrev>السابقة</button>'+
        '<button id=pbNext>التالية</button>'+'<button id=pbTj class=tg>التجويد: مفعّل</button>'+
        '<button id=pbZin class=sm>+</button>'+
        '<button id=pbZout class=sm>−</button></div>';
      document.body.appendChild(b);
      b.querySelector('#pbPlay').onclick=function(){toggle();};
      b.querySelector('#pbPrev').onclick=function(){step(-1);};
      b.querySelector('#pbNext').onclick=function(){step(1);};
      b.querySelector('#pbTj').onclick=function(){
        applySet(SET==='tajweed'?'plain':'tajweed');
        preload(curPage);
      };
      b.querySelector('#pbDl').onclick=function(){offlineToggle();};
      b.querySelector('#pbZin').onclick=function(){zoom(1);};
      b.querySelector('#pbZout').onclick=function(){zoom(-1);};
    }
    document.documentElement.style.setProperty('--barh',b.offsetHeight+'px');
    tjBtn();label();
  }
  function tjBtn(){var t=document.getElementById('pbTj');if(!t)return;
    var on=(SET==='tajweed');
    t.dataset.on=on?'1':'0';
    t.textContent=on?'تجويد ✓':'تجويد ✗';
    t.style.background=on?'var(--ac)':'transparent';
    t.style.color=on?'var(--bg)':'var(--cream)';
    t.style.borderColor=on?'var(--ac)':'var(--ln)';
    t.title=SET==='tajweed'?'اضغط للتبديل إلى المصحف بدون تجويد':'اضغط للتبديل إلى مصحف التجويد';}
  function label(){
    var t=document.getElementById('pbT'),s=document.getElementById('pbS');
    if(!t)return;
    if(!curVK){t.textContent='صفحة '+ISO(AR(curPage));s.textContent=(SET==='tajweed'?'بالتجويد':'بدون تجويد');return;}
    var a=curVK.split(':');
    t.textContent=sname(a[0])+' · آية '+ISO(AR(a[1]));
    s.textContent=(SET==='tajweed'?'بالتجويد':'بدون تجويد')+' · صفحة '+ISO(AR(curPage));
  }
  /* Zoom keeps the reader where they were: the current ayah band stays in the middle of the view,
     the page is centred across, and panning reaches every edge in both axes (RTL aware). */
  function scrollToAyah(){
    var sc=scroller(),bx=box();if(!sc||!bx)return;
    /* v59 M2: the scroller carries padding, so offsetWidth-clientWidth understated the real maximum and
       the centred start sat ~10px off centre at 3x. scrollWidth/scrollHeight include that padding. */
    var maxL=Math.max(0,sc.scrollWidth-sc.clientWidth),maxT=Math.max(0,sc.scrollHeight-sc.clientHeight);
    var rtl=getComputedStyle(sc).direction==='rtl';
    var h=hl(),top=maxT/2;
    if(h&&h.classList.contains('on'))top=(h.offsetTop+h.offsetHeight/2)-sc.clientHeight/2;
    top=Math.min(maxT,Math.max(0,top));
    sc.scrollTop=top;
    sc.scrollLeft=rtl?-maxL/2:maxL/2;
  }
  /* Where the view starts on a page: the current ayah in the middle when one is marked,
     otherwise the top of the page in landscape or when zoomed. */
  /* v61 ink start, landscape only. Landscape shows the page at full width, so a page with wide margins
     opens on blank paper unless the view starts at the page's first ink. The first ink row is measured,
     not guessed: the page is drawn at 200px wide on an offscreen canvas and rows are scanned from the
     top for the first pixel that is not paper-white. That row, as a fraction of the page height, is kept
     per page AND per image set in localStorage, so it is a one-time cost per page per device.
     No blank frame: while a page's fraction is unknown the page is shown WHOLE at fit-both, and the
     moment the scan resolves fit() switches that page to fit-width and the ink offset is set in the same
     frame. A scan that fails marks the page bad (persisted, so it is never retried) and that page simply
     stays at fit-both. Nothing here runs in portrait: fit() only kicks a scan when the scroller is wider
     than it is tall, and startView only asks for one in that same branch. */
  var INK={},INKBAD={},INKPEND={},INKSET=SET,INKKEY='pgink:'+INKSET;
  window.__ink=INK;window.__inkbad=INKBAD;window.__inkn=0;
  function inkLoad(){
    INK={};INKBAD={};INKPEND={};
    try{
      var raw=localStorage.getItem(INKKEY);
      if(raw){
        var o=JSON.parse(raw);
        if(o&&o.pages)for(var k in o.pages){var v=+o.pages[k];if(isFinite(v)&&v>=0&&v<1)INK[k]=v;}
        if(o&&o.bad)for(var b in o.bad)INKBAD[b]=1;
      }
    }catch(e){INK={};INKBAD={};INKPEND={};}     /* a parse failure is an empty map, never a crash */
    window.__ink=INK;window.__inkbad=INKBAD;
  }
  function inkSave(){try{localStorage.setItem(INKKEY,JSON.stringify({pages:INK,bad:INKBAD}));}catch(e){}}
  /* both image sets have identical page geometry, so a set change is not a new page: it must not move
     the reader. The current offset is carried across the fit for the new set and restored after it,
     and the marker is pre-set so the ink is not applied again on top of it. */
  function inkSync(){if(SET!==INKSET){
    var s=scroller();
    INKHOLD=(s&&document.querySelector('.mimgp')&&s.clientWidth>s.clientHeight)?{p:curPage,st:s.scrollTop}:null;
    INKSET=SET;INKKEY='pgink:'+SET;inkLoad();INKAT=INKSET+'/'+curPage;
  }}
  inkLoad();
  function scanInk(src,done){
    var W=200,c=null;
    try{
      if(!src||!src.width||!src.height)return done(null);
      var H=Math.max(1,Math.round(src.height*W/src.width));
      c=document.createElement('canvas');c.width=W;c.height=H;
      var x=c.getContext('2d');
      if(!x)return done(null);
      x.fillStyle='#fff';x.fillRect(0,0,W,H);
      x.drawImage(src,0,0,W,H);
      var d=x.getImageData(0,0,W,H).data;
      for(var y=0;y<H;y++){
        var row=y*W*4,end=row+W*4;
        for(var i=row;i<end;i+=4){
          if(d[i]<246||d[i+1]<246||d[i+2]<246){return done(y/H);}
        }
      }
      return done(null);           /* all white: do not guess */
    }catch(e){return done(null);}
  }
  function inkScan(p){
    if(INK[p]!=null||INKBAD[p]||INKPEND[p])return;
    var img=document.querySelector('.mimgp .pgscroll img');
    var u=img&&(img.currentSrc||img.src);
    if(!u)return;
    INKPEND[p]=1;window.__inkn=(window.__inkn||0)+1;
    function finish(f){
      delete INKPEND[p];
      if(f==null){INKBAD[p]=1;}else{INK[p]=f;}
      inkSave();
      if(curPage!==p)return;                       /* the page turned while scanning */
      var hold=!!(INKHOLD&&INKHOLD.p===p);         /* a set change is carrying the position */
      try{fit();}catch(e){}                        /* switch this page to fit-width (or stay fit-both) */
      if(f!=null&&!hold)inkApply(true);            /* fresh page view: the ink is authoritative */
    }
    fetch(u,{cache:'force-cache'}).then(function(r){
      if(!r||!r.ok)throw 0;return r.blob();
    }).then(function(b){
      if(window.createImageBitmap)return createImageBitmap(b);
      return new Promise(function(res,rej){var i=new Image();i.onload=function(){res(i);};i.onerror=rej;i.src=URL.createObjectURL(b);});
    }).then(function(src){scanInk(src,finish);}).catch(function(){finish(null);});
  }
  /* the applied marker is keyed on the image set AND the page: switching تجويد on a settled page is a
     new page as far as the offset is concerned, so it must land on the new set's ink, not be skipped */
  var INKAT=null,INKHOLD=null;
  function inkApply(force){
    var sc=scroller(),bx=box(),frac=INK[curPage];
    if(!sc||!bx||frac==null)return;
    if(!force&&INKAT===INKSET+'/'+curPage)return;   /* already applied here: never fight a scroll */
    try{
      sc.scrollTop=0;
      var b=bx.getBoundingClientRect(),s=sc.getBoundingClientRect();
      var target=Math.round(b.top+frac*b.height-s.top)-10;
      sc.scrollTop=Math.max(0,Math.min(sc.scrollHeight-sc.clientHeight,target));
      INKAT=INKSET+'/'+curPage;
    }catch(e){}
  }
  function startView(){
    var sc=scroller(),bx=box();if(!sc||!bx)return;
    var h=hl();
    if(h&&h.classList.contains('on')){scrollToAyah();return;}
    if(sc.clientWidth>sc.clientHeight||Z>1){
      var maxL=Math.max(0,sc.scrollWidth-sc.clientWidth);
      var rtl=getComputedStyle(sc).direction==='rtl';
      /* v61: at 1x in landscape the view starts at the page's first ink - so do not reset to 0 here,
         that reset is what blanked the page. If the ink is not measured yet the page is whole at
         fit-both and inkScan switches it when the answer arrives. Portrait never reaches this branch. */
      if(Z<=1&&INK[curPage]!=null){inkApply(true);}else{sc.scrollTop=0;}
      sc.scrollLeft=rtl?-maxL/2:maxL/2;
      if(Z<=1&&INK[curPage]==null)inkScan(curPage);
    }
  }
  function zoomHook(){setTimeout(function(){panInit();fit();},60);}
  function zoom(d){
    Z=Math.min(3,Math.max(0.7,+(Z+0.25*d).toFixed(2)));
    /* fit() reads `rdz` first (the A+/A- path writes it), so the bar's own +/- must write it too or the
       change only lands after a reload. */
    localStorage.setItem('pgz',Z);localStorage.setItem('rdz',Z);
    try{var rd=document.querySelector('.rd');if(rd)rd.style.setProperty('--rz',Z);}catch(e){}
    fit();zoomHook();
    requestAnimationFrame(function(){scrollToAyah();
      if(/[?&]dbg=1/.test(location.search))dbgState();});
  }

  /* ---------- audio: ayah by ayah, so the current ayah is known exactly ---------- */
  function au(){if(!audio){audio=new Audio();window.__au=audio;audio.preload='auto';audio.addEventListener('ended',function(){step(1,true);});audio.addEventListener('error',function(){setSub('تعذّر تحميل الصوت');});}return audio;}
  function setSub(x){var s=document.getElementById('pbS');if(s)s.textContent=x;}
  function playVK(vk){
    var u=ayahUrl(vk);
    curVK=vk;place();label();checkDl(+vk.split(':')[0]);
    var el=au();
    function go(src){
      el.src=src;
      var pr=el.play();if(pr&&pr.catch)pr.catch(function(e){setSub(e&&e.name==='NotAllowedError'?'اضغط «تشغيل» مرة تانية لتسمع الآية':'تعذّر تشغيل الصوت');});
      playing=true;pbIcon();preloadNext(vk);
    }
    /* a stored file plays from storage, so playback works with no connection */
    cacheStore().then(function(c){return c.match(u);}).then(function(r){
      if(!r){go(u);return;}
      return r.blob().then(function(b){
        if(lastBlob)URL.revokeObjectURL(lastBlob);
        lastBlob=URL.createObjectURL(b);go(lastBlob);
      });
    }).catch(function(){go(u);});
  }
  /* v77: fetch the next ayah while this one plays, so the gap between files is as short as the
     network allows and the highlight has something to land on immediately. */
  function preloadNext(vk){
    try{
      if(!IDX||IDX[vk]==null)return;
      var nk=ORDER[IDX[vk].i+1];if(!nk)return;
      if(!pre){pre=new Audio();pre.preload='auto';}
      var u=ayahUrl(nk);if(pre.getAttribute('src')!==u)pre.src=u;
    }catch(e){}
  }
  function toggle(){
    if(playing){au().pause();playing=false;pbIcon();return;}
    if(!curVK){var o=(PM&&PM[curPage])||{};var k=Object.keys(o)[0];if(k){playVK(k);return;}setSub('لا توجد آيات في هذه الصفحة');return;}
    playVK(curVK);
  }

  /* ---------- offline audio ----------
     Ayah files are cached in the browser's Cache Storage, keyed by the same URL the player uses.
     Downloading is per surah, resumable (files already stored are skipped) and cancellable. */
  var ACACHE='pg-audio-v1', dlBusy=false, dlStop=false, lastBlob=null;
  function ayahUrl(vk){var a=vk.split(':');return AYBASE+pad3(a[0])+pad3(a[1])+'.mp3';}
  function surahAyahs(n){
    if(!ORDER||!ORDER.length)return [];
    return ORDER.filter(function(k){return +k.split(':')[0]===+n;})
      .sort(function(x,y){return +x.split(':')[1]-+y.split(':')[1];});
  }
  function cacheStore(){return (window.caches&&caches.open)?caches.open(ACACHE):Promise.reject(new Error('no cache'));}
  function dlLabel(n,done,total,fail){
    setSub('جارٍ الحفظ '+AR(done)+'/'+AR(total)+(fail?' · تعذّر '+AR(fail):''));
  }
  function offlineToggle(){
    var a=(curVK||'').split(':'),n=+a[0];
    if(!n){var o=(PM&&PM[curPage])||{};var k=Object.keys(o)[0];if(k)n=+k.split(':')[0];}
    if(!n){setSub('لا توجد سورة في هذه الصفحة');return;}
    if(dlBusy){dlStop=true;setSub('سيُوقف الحفظ بعد الملف الحالي');return;}
    dlSurah(n);
  }
  function dlSurah(n){
    var keys=surahAyahs(n);
    if(!keys.length){setSub('قائمة الآيات لم تُحمّل بعد');return;}
    dlBusy=true;dlStop=false;
    var done=0,fail=0,have=0;
    cacheStore().then(function(c){
      function next(i){
        if(dlStop){dlBusy=false;setSub('توقف الحفظ · '+AR(done)+' من '+AR(keys.length));return;}
        if(i>=keys.length){
          dlBusy=false;
          /* v59 M1: the surah name already begins with سُورَةُ, so the label doubled the word. */
          setSub(sname(n)+' محفوظة · '+AR(done)+' آية'+(fail?' · تعذّر '+AR(fail):''));
          markDl(n,true);return;
        }
        var u=ayahUrl(keys[i]);
        c.match(u).then(function(hit){
          if(hit){done++;have++;dlLabel(n,done,keys.length,fail);return next(i+1);}
          return fetch(u,{cache:'no-store'}).then(function(r){
            if(!r||!r.ok)throw new Error('bad');
            return c.put(u,r.clone()).then(function(){done++;});
          }).catch(function(){fail++;}).then(function(){
            dlLabel(n,done,keys.length,fail);
            return new Promise(function(res){setTimeout(res,40);}).then(function(){next(i+1);});
          });
        }).catch(function(){fail++;next(i+1);});
      }
      next(0);
    }).catch(function(){dlBusy=false;setSub('المتصفح لا يدعم الحفظ دون إنترنت');});
  }
  function markDl(n,on){
    var t=document.getElementById('pbDl');if(!t)return;
    t.textContent=on?'✓':'⤓';
    t.title=on?'صوت السورة محفوظ':'حفظ صوت السورة للاستماع بلا إنترنت';
  }
  function checkDl(n){
    if(!n){markDl(0,false);return;}
    var keys=surahAyahs(n);if(!keys.length){markDl(0,false);return;}
    cacheStore().then(function(c){
      return c.match(ayahUrl(keys[keys.length-1])).then(function(last){
        if(!last){markDl(n,false);return;}
        return c.match(ayahUrl(keys[0])).then(function(first){markDl(n,!!first);});
      });
    }).catch(function(){markDl(0,false);});
  }
  function pbIcon(){var b=document.getElementById('pbPlay');if(b)b.textContent=playing?'إيقاف':'تشغيل';}
  function step(d,fromEnd){
    if(!ORDER||!ORDER.length)return;
    /* image mushaf: السابقة/التالية move a whole page. The ayah-level walk below left the first clicks
       with no visible effect (they only moved the ayah cursor inside the page, or started playback). */
    if(imgReader()&&!playing&&!fromEnd){
      var pg=Math.min(604,Math.max(1,curPage+d));
      if(pg!==curPage){curVK=null;curPage=pg;
        window.mpage(pg).then(function(){setTimeout(function(){place();label();},90);});}
      return;
    }
    var i=curVK&&IDX[curVK]!=null?IDX[curVK].i:null;
    if(i==null){var o=(PM&&PM[curPage])||{};var k=Object.keys(o)[0];if(k)playVK(k);return;}
    var j=Math.min(ORDER.length-1,Math.max(0,i+d));
    var vk=ORDER[j],pg=IDX[vk].page;
    if(pg!==curPage){
      curVK=vk;window.mpage(pg).then(function(){curPage=pg;setTimeout(function(){place();label();},90);});
      if(fromEnd||playing)setTimeout(function(){playVK(vk);},320);
    }else{
      if(fromEnd||playing)playVK(vk);else{curVK=vk;place();label();}
    }
  }

  /* ---------- wiring ---------- */
  function wrap(){
    var mp=window.mpage;if(!mp||mp.__v57)return;
    var w=async function(p,sn){var r=await mp.apply(this,arguments);setTimeout(setup,40);return r;};
    w.__v57=1;window.mpage=w;window.playVK=playVK;window.v65curVK=function(){return curVK;};window.v65setVK=function(k){curVK=k;place&&place();};
  }
  /* test hooks: ?hl=3:7 and ?z=2, used by the emulator checks */
  try{var q=location.search||'';
    var m=q.match(/hl=([0-9]+:[0-9]+)/);if(m)curVK=m[1];
    var z=q.match(/z=([0-9.]+)/);if(z)Z=Math.min(3,Math.max(1,parseFloat(z[1])));
    var st=q.match(/set=(tajweed|plain)/);if(st)SET=st[1];
    var dl=q.match(/dl=([0-9]+)/);if(dl)window.__dl=+dl[1];
    if(/[?&]play=1/.test(q))window.__play=1;
  }catch(e){}

  var tries=0;
  (function tick(){wrap();if(window.mpage&&window.mpage.__v57){loadData();return;}if(tries++<40)setTimeout(tick,100);})();
  document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){wrap();setup();},300);});
  /* While zoomed the finger pans the page, so the frame's swipe-to-flip must not also fire.
     At Z=1 the swipe still flips pages exactly as before. */

  /* v58 refit: the app sizes the reader frame a moment after it renders, so one fit() on open
     measured a half-built layout. Refit on every size change until it settles. */
  function refit(){
    var i=0,n=14;
    if(window.__refitting)return;window.__refitting=1;
    (function go(){
      try{window.__sv&&window.__sv();}catch(e){}
      try{fit();}catch(e){}
      if(++i<n)setTimeout(go,110);else window.__refitting=0;
    })();
  }
  function watchSize(){
    var sc=scroller(),fr=document.querySelector('.mframe.q.mimgp');
    if(!window.ResizeObserver)return;
    if(!window.__ro){window.__ro=new ResizeObserver(function(){requestAnimationFrame(function(){try{fit();}catch(e){}});});}
    [sc,fr].forEach(function(el){if(el&&!el.__ro){el.__ro=1;try{window.__ro.observe(el);}catch(e){}}});
  }
  /* v58 drag-pan: while zoomed the finger scrolls the page in both axes */
  function panInit(){
    var sc=scroller();if(!sc||sc.__pan)return;sc.__pan=1;
    var sx=0,sy=0,sl=0,st=0,drag=false,rtl=false;
    function rtlNow(){rtl=(getComputedStyle(sc).direction==='rtl');}
    sc.addEventListener('touchstart',function(e){
      if(Z<=1||!e.touches||e.touches.length!==1){drag=false;return;}
      rtlNow();drag=true;var t=e.touches[0];sx=t.clientX;sy=t.clientY;sl=sc.scrollLeft;st=sc.scrollTop;
    },{passive:true,capture:true});
    sc.addEventListener('touchmove',function(e){
      if(!drag||Z<=1)return;var t=e.touches[0];if(!t)return;
      var dx=t.clientX-sx,dy=t.clientY-sy;
      sc.scrollLeft=rtl?sl+dx:sl-dx;
      sc.scrollTop=st-dy;
      e.preventDefault();e.stopPropagation();
    },{passive:false,capture:true});
    sc.addEventListener('touchend',function(){drag=false;},{passive:true,capture:true});
    sc.addEventListener('touchcancel',function(){drag=false;},{passive:true,capture:true});
    try{sc.style.touchAction=(Z>1?'none':'auto');}catch(e){}
  }
  function panGuard(){
    var sc=scroller();if(!sc||sc.__pg)return;sc.__pg=1;
    ['touchstart','touchmove','touchend'].forEach(function(t){
      sc.addEventListener(t,function(e){if(Z>1)e.stopPropagation();},{capture:true,passive:true});
    });
  }
  window.addEventListener('resize',function(){bar();fit();panGuard();panInit();refit();});
  window.addEventListener('orientationchange',function(){setTimeout(function(){bar();fit();panGuard();scrollToAyah();},250);});
  ['hashchange','popstate'].forEach(function(t){window.addEventListener(t,function(){setTimeout(setup,120);});});
  /* the home screen and the other tabs are not reader pages: the bar must not follow the reader there */
  var _mo=new MutationObserver(function(){if(!document.querySelector('.mtext2.mimg')){
      var b=document.getElementById('pbar');if(b)b.remove();
      document.documentElement.style.removeProperty('--barh');}});
  setTimeout(function(){try{_mo.observe(document.body,{childList:true,subtree:true});}catch(e){}},1200);
  /* v62e: the page CDN sometimes answers 403 ("package size exceeded the configured limit") and the
     printed page painted as a blank white sheet: no message, no retry. Two attempts, then say so in place.
     Self-contained: retries the exact URL the app chose, so no second URL builder can drift from it.
     Nothing here runs when the image loads. */
  var PGTRY={}, PGSRC={};
  var pgCSS='.pgfail{position:absolute;inset:16px;display:flex;align-items:center;justify-content:center;flex-direction:column;'+
    'gap:10px;background:#fdf7e6;border:1.5px solid #d8c9a0;border-radius:14px;font-family:Cairo,Amiri,Tahoma,sans-serif;'+
    'font-size:14px;line-height:1.8;text-align:center;padding:24px;z-index:12;pointer-events:none;box-sizing:border-box}'+
    'html body .mframe.q .mtext2 .pgfail,html body .mframe.q .mtext2 .pgfail *{color:#7a1f1f!important}'+
    'html body .mframe.q .mtext2 .pgfail b{font-weight:700!important;font-size:16px!important}'+
    'html body .mframe.q .mtext2 .pgfail span{color:#5c4a1c!important;font-size:13.5px!important}'+
    'html body .mframe.q .mtext2 .pgfail small{color:#8a6a1c!important;font-size:11.5px!important;opacity:.9}'+
    'html body .mframe.q .mtext2 .pgfail button{font-family:inherit!important;font-size:14.5px!important;font-weight:700!important;'+
    'padding:10px 22px!important;border-radius:10px!important;border:1.5px solid #a67c1f!important;background:#f3e2b0!important;'+
    'color:#4a3308!important;cursor:pointer;pointer-events:auto}';
  function pgStyle(){if(document.getElementById('pgfailcss'))return;var st=document.createElement('style');st.id='pgfailcss';st.textContent=pgCSS;document.head.appendChild(st);}
  function pgNum(im){try{var f=im.closest&&im.closest('.mframe');var p=f&&+f.getAttribute('data-pg');if(p)return p;}catch(e){}
    var m=/(\d+)\.(png|jpg)/.exec(im.getAttribute('src')||'');
    if(m)return +m[1];
    try{var rp=+window.__rp;if(rp)return rp;}catch(e){}
    return 0;}
  function pgAr(x){return String(x).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d];});}
  function pgFailBox(im,p){
    pgStyle();var host=im.parentNode;if(!host||host.querySelector('.pgfail'))return;
    var d=document.createElement('div');d.className='pgfail';
    d.innerHTML='<b>تعذّر تحميل الصفحة '+pgAr(p)+'</b><span>الخادم ما ردّ على الطلب.</span>'+
      '<button type="button">إعادة المحاولة</button><small>إذا تكرّر، تحقّق من الشبكة وارجع للصفحة بعد قليل.</small>';
    d.querySelector('button').onclick=function(){
      PGTRY[p]=0;d.remove();try{im.style.visibility='';}catch(e){}
      im.src=(PGSRC[p]||im.getAttribute('src'))+'?rt='+Date.now();
    };
    try{im.style.visibility='hidden';}catch(e){}
    host.appendChild(d);
  }
  function pgRetry(im,p,n){
    if(!im||!im.isConnected)return;
    var base=PGSRC[p]||im.getAttribute('src')||'';
    /* attempt 2 uses the local copy only where the build has one (pages 1-2); elsewhere the CDN is the
       only source, so the second attempt goes there again. */
    im.src=(n===1)?(base+(base.indexOf('?')<0?'?':'&')+'rt=1'):((p<=2?'pages/p'+p+'.jpg':base+(base.indexOf('?')<0?'?':'&')+'rt=2'));
  }
  document.addEventListener('error',function(e){
    var im=e.target;
    if(!im||im.tagName!=='IMG'||!im.classList||!im.classList.contains('mpgi'))return;
    var p=pgNum(im);if(!p)return;
    if(!PGSRC[p])PGSRC[p]=im.getAttribute('src')||'';
    var n=PGTRY[p]=(PGTRY[p]||0)+1;
    if(n===1){setTimeout(function(){pgRetry(im,p,1);},1200);return;}
    if(n===2){setTimeout(function(){pgRetry(im,p,2);},900);return;}
    pgFailBox(im,p);
  },true);
  document.addEventListener('load',function(e){
    var im=e.target;
    if(!im||im.tagName!=='IMG'||!im.classList||!im.classList.contains('mpgi'))return;
    var p=pgNum(im);if(p)delete PGTRY[p];
    try{im.style.visibility='';var f=im.parentNode&&im.parentNode.querySelector('.pgfail');if(f)f.remove();}catch(err){}
  },true);
  document.addEventListener('click',function(e){
    var b=e.target&&e.target.closest&&e.target.closest('#rl,#rm');
    if(!b)return;
    setTimeout(function(){try{fit();}catch(err){}},60);
    setTimeout(function(){try{fit();}catch(err){}},320);
  },true);
  /* the toolbar's tajweed toggle now drives the image set itself: the reader carries a matched pair
     (tajweed colours / plain), so the button switches the page in place and keeps the reader's place. */
  function setFromToggle(){
    try{
      var want=window.__twOn?!!window.__twOn():true;
      var s=want?'tajweed':'plain';
      if(SET!==s)applySet(s);
      var b=document.getElementById('rtj');
      if(b){b.classList.toggle('on',want);b.setAttribute('aria-pressed',want?'true':'false');}
    }catch(e){}
  }
  function syncTj(){setFromToggle();}
  document.addEventListener('click',function(e){
    var b=e.target&&e.target.closest&&e.target.closest('#rtj');
    if(!b)return;
    setTimeout(setFromToggle,60);
  },true);
  setInterval(syncTj,900);
  /* the recitation outlives the reader: the home screen shows a stop bar while this says it is playing */
  window.__v57audio={
    playing:function(){try{return !!playing&&!!(audio&&!audio.paused);}catch(e){return false;}},
    stop:function(){try{if(audio)audio.pause();}catch(e){}playing=false;try{pbIcon();}catch(e){}
      try{label();}catch(e){}},
    name:function(){var n=curVK?+String(curVK).split(':')[0]:0;
      return n?('سورة '+sname(n)):('صفحة '+ISO(AR(curPage)));}
  };
  /* v80: back out of the reader must stop the recitation. He pressed back and the ayah kept playing. */
  function rdGone(){try{var f=document.querySelector('.mframe.q.mimgp');return !f||f.offsetParent===null||getComputedStyle(f).display==='none';}catch(e){return true}}
  window.addEventListener('popstate',function(){setTimeout(function(){try{if(rdGone())window.__v57audio.stop();}catch(e){}},350);});
  window.addEventListener('hashchange',function(){setTimeout(function(){try{if(rdGone())window.__v57audio.stop();}catch(e){}},350);});
  window.__v57={setup:setup,fit:fit,syncTj:syncTj};
})();
