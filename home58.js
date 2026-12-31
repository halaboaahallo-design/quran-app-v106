/* h58: the approved home (arch design, draft A/GC) wired to the app's own data.
   Logo القرآن/مؤمن · hijri date + city · the approved 27-dua ticker · the due-dhikr card
   and its gold dot · eight real tiles · five-item bar · four palettes, green by default. */
(function(){
  var AR=function(x){return String(x).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d];});};
  var built=false,DUAS=null,DUES=null,seenMark=null,activeTab='home';
  function q(s,r){return (r||document).querySelector(s);}
  function qa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}

  /* ---------- dates ---------- */
  function hijri(){
    try{
      var f=new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
      return f.format(new Date()).replace(/\s+/g,' ');
    }catch(e){return '';}
  }
  function hijriNum(){
    try{
      var o={};new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric'})
        .formatToParts(new Date()).forEach(function(x){o[x.type]=+x.value;});
      return (o.day&&o.month)?{d:o.day,m:o.month,y:o.year}:null;
    }catch(e){return null;}
  }
  function city(){
    try{
      var cs=document.getElementById('csel');
      if(cs&&cs.options[cs.selectedIndex])return cs.options[cs.selectedIndex].textContent.trim();
      var c=localStorage.getItem('city');
      if(c&&typeof CITIES!=='undefined'&&CITIES[c])return CITIES[c][2];
    }catch(e){}
    return 'الإسكندرية';
  }

  /* ---------- prayer slots (the app's own times; astronomical fallback for Alexandria) ---------- */
  /* the app prints its times in Arabic-Indic digits, so they have to be normalised before they can be
     read back: this is why the sheet used to fall through to the astronomy fallback. */
  function toEn(s){
    return String(s==null?'':s)
      .replace(/[\u0660-\u0669]/g,function(d){return String(d.charCodeAt(0)-0x0660);})
      .replace(/[\u06F0-\u06F9]/g,function(d){return String(d.charCodeAt(0)-0x06F0);});
  }
  function appTimes(){
    var out=[];
    qa('#pt .pr').forEach(function(r){
      var n=q('span',r),v=q('b',r);
      if(!n||!v)return;
      var t=toEn(v.textContent).trim();
      if(/^\d{1,2}:\d{2}/.test(t))out.push({n:n.textContent.trim(),v:t.slice(0,5)});
    });
    return out;
  }
  function astroTimes(){
    var LAT=31.2001,LNG=29.9187;
    var rad=function(d){return d*Math.PI/180;},dg=function(r){return r*180/Math.PI;};
    var now=new Date(),tz=-now.getTimezoneOffset()/60;
    var y=now.getFullYear(),m=now.getMonth()+1,d=now.getDate();
    var jd0=function(y,m,d){if(m<=2){y-=1;m+=12;}var A=Math.floor(y/100),B=2-A+Math.floor(A/4);
      return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5;};
    var jd=jd0(y,m,d)+0.5,dd=jd-2451545.0;
    var g=rad(357.529+0.98560028*dd),qq=280.459+0.98564736*dd;
    var L=rad(qq+1.915*Math.sin(g)+0.020*Math.sin(2*g)),e=rad(23.439-0.00000036*dd);
    var RA=dg(Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L)))/15; if(RA<0)RA+=24;
    var q2=qq%360; if(q2<0)q2+=360;
    var eqt=q2/15-RA; eqt=eqt-24*Math.round(eqt/24);
    var decl=dg(Math.asin(Math.sin(e)*Math.sin(L)));
    var noon=12+tz-LNG/15-eqt;
    var T=function(a){var c=(-Math.sin(rad(a))-Math.sin(rad(decl))*Math.sin(rad(LAT)))/(Math.cos(rad(decl))*Math.cos(rad(LAT)));
      return (c>1||c<-1)?null:dg(Math.acos(c))/15;};
    var asrA=-dg(Math.atan(1/(1+Math.tan(rad(Math.abs(LAT-decl))))));
    var mk=function(h){if(h==null)return null;h=((h%24)+24)%24;var mm=Math.round(h*60);
      return ('0'+Math.floor(mm/60)).slice(-2)+':'+('0'+(mm%60)).slice(-2);};
    return [['الفجر',T(19.5)],['الظهر',noon],['العصر',T(asrA)],['المغرب',T(0.833)],['العشاء',T(17.5)]]
      .map(function(x){return {n:x[0],v:mk(x[1])};}).filter(function(x){return x.v;});
  }
  function slot(){
    var t=appTimes(); if(t.length<5)t=astroTimes();
    if(!t.length)return null;
    var now=new Date(),mins=now.getHours()*60+now.getMinutes(),idx=-1,at=null;
    t.forEach(function(x,i){
      var p=x.v.split(':'),m=(+p[0])*60+(+p[1]);
      if(m<=mins){idx=i;at=new Date(now.getFullYear(),now.getMonth(),now.getDate(),+p[0],+p[1]);}
    });
    if(idx<0)return {idx:0,at:null,times:t};
    return {idx:idx,at:at,times:t};
  }

  /* ---------- the approved dua list (27, frozen) ---------- */
  function loadDuas(cb){
    if(DUAS){cb();return;}
    fetch('duas.json').then(function(r){return r.json();}).then(function(d){DUAS=d;cb();}).catch(function(){cb();});
  }
  function dayNo(){var n=new Date();return Math.round((Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())-Date.UTC(2026,0,1))/864e5);}
  function paintDua(){
    if(!DUAS||!DUAS.length)return;
    var s=slot(),idx=((dayNo()*5+(s?s.idx:0))%DUAS.length+DUAS.length)%DUAS.length;
    var e=DUAS[idx]||{},txt=e.text||e.t||'',ref=e.ref||e.r||'';
    if(!txt)return;
    var dts=qa('#dua .dt');
    dts.forEach(function(x){x.textContent=txt;});
    var dr=q('#dua .dr'); if(dr)dr.textContent=ref;
    var dot=q('#autodot');
    try{
      var v=localStorage.getItem('duaSeenAt');
      seenMark=v?+v:null;
    }catch(err){seenMark=null;}
    var due=(seenMark===null)||(s&&s.at&&s.at.getTime()>seenMark);
    if(dot)dot.classList.toggle('on',!!due);
    try{localStorage.setItem('duaSeenAt',String(Date.now()));}catch(err){}
    duaTick();
  }

  /* ---------- the dua bar is at rest (v62t) ----------
     The verse used to marquee past at 60px/s and was clipped mid-word at both edges. He reads a clipped
     verse as a display error, so the bar is static: one copy of the verse, wrapped, shown in full. */
  function duaTick(){
    var d=q('#dua');if(d)d.classList.add('fits');
  }
  function duaTick_legacy(){
    var d=q('#dua'),t=q('#track');if(!d||!t)return;
    var dts=t.querySelectorAll('.dt');if(dts.length<2)return;
    var a=dts[0].getBoundingClientRect(),b=dts[1].getBoundingClientRect();
    var u=Math.round(Math.abs(b.right-a.right));
    if(!u||u<40)return;
    var st=document.getElementById('h58kf');
    if(!st){st=document.createElement('style');st.id='h58kf';document.head.appendChild(st);}
    var SPEED=60,HOLD=1.2,total=u/SPEED+HOLD,pct=(HOLD/total*100).toFixed(2);
    t.style.setProperty('--to',u+'px');
    st.textContent='@keyframes tick{0%{transform:translate3d(0,0,0)}'+pct+'%{transform:translate3d(0,0,0)}100%{transform:translate3d('+u+'px,0,0)}}';
    t.style.animationDuration=total.toFixed(2)+'s';
    var vw=q('.tick').clientWidth,w0=dts[0].getBoundingClientRect().width;
    d.classList.toggle('fits',w0<=vw-8);
    var tm=/[?&]tick=([0-9.]+)/.exec(location.search);
    if(tm){d.classList.add('frozen');t.style.animationDelay='-'+tm[1]+'s';}
  }

  /* ---------- the due dhikr: a Hijri window on the device's own calendar ---------- */
  function dueNow(){
    if(!DUES||!DUES.length)return null;
    var h=hijriNum();if(!h)return null;
    for(var i=0;i<DUES.length;i++){
      var x=DUES[i],a=x.from,b=x.to;
      var inF=(h.m>a[0])||(h.m===a[0]&&h.d>=a[1]);
      var inT=(h.m<b[0])||(h.m===b[0]&&h.d<=b[1]);
      if(inF&&inT)return x;
    }
    return null;
  }
  function paintDue(){
    var box=q('#h58due'),tile=q('#h58auto');
    if(!box)return;
    var d=dueNow();
    var key='duex-'+new Date().toDateString();
    if(!d||localStorage.getItem(key)===d.id){
      box.classList.remove('on');if(tile)tile.classList.remove('dued');return;
    }
    q('.dl',box).textContent=d.title;
    q('.dt',box).textContent=d.body;
    q('.dr',box).textContent=d.ref;
    box.classList.add('on');if(tile)tile.classList.add('dued');
  }

  /* ---------- build ---------- */
  function build(){
    if(built)return;built=true;
    document.body.insertAdjacentHTML('beforeend',window.__HOME_HTML);
    var d=document.getElementById('h57');
    if(!d){built=false;return;}

    var cards=qa('.grid .card',d);
    cards.forEach(function(b,i){
      b.onclick=function(){tile(b.dataset.go||['','','auto','','tasbih','stories','prayer',''][i]||'',i);};
    });
    qa('.tabs .tab',d).forEach(function(b,i){
      b.onclick=function(){tab(['home','surahs','fav','books','set'][i]);};
    });
    q('#h58menu').onclick=function(){clearRd();if(window.showSections)showSections();};
    var pb=q('#h58pal'); if(pb) pb.onclick=cyclePal;
    q('#h58duex').onclick=function(){
      var dd=dueNow();if(dd)localStorage.setItem('duex-'+new Date().toDateString(),dd.id);
      paintDue();
    };
    palLabel();
    var hi=q('#h58hijri'); if(hi)hi.textContent=hijri();
    var lo=q('#h58loc'); if(lo)lo.textContent=city();
    loadDuas(paintDua);
    fetch('dues.json').then(function(r){return r.json();}).then(function(x){DUES=x;paintDue();}).catch(function(){});
    try{if(typeof loadPrayer==='function')loadPrayer();}catch(e){}
    var tries=0;
    (function poll(){
      if(appTimes().length>=5||tries++>25){
        paintDua();paintDue();
        var l2=q('#h58loc');if(l2)l2.textContent=city();
        return;
      }
      setTimeout(poll,400);
    })();
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(duaTick);
    addEventListener('resize',function(){clearTimeout(build._r);build._r=setTimeout(duaTick,150);});
  }

  /* ---------- palettes ---------- */
  var PAL=['g','p','n','d'],PNM=window.PALN||{g:'أخضر',p:'بنفسجي',n:'ليلي',d:'سماوي'};
  function palLabel(){
    var b=q('#h58pal');if(!b)return;
    var c=localStorage.getItem('pal')||'g';
    var s=b.querySelector('span');if(s)s.textContent=PNM[c]||'أخضر';
  }
  function applyPal(c){
    try{localStorage.setItem('pal',c);}catch(e){}
    var setCls=function(){
      var b=document.body;
      ['pg','pp','pn','pd','pe'].forEach(function(x){b.classList.remove(x);});
      b.classList.add('p'+c);
      b.classList.add('h57on');
      document.documentElement.classList.toggle('inv',c==='e');
      document.documentElement.style.colorScheme=(c==='d'||c==='e')?'only light':'only dark';
    };
    setCls();
    try{window.__ap&&window.__ap();}catch(e){}
    setCls();   /* __ap rewrites body.className; assert the colour after it, not before */
    try{document.querySelectorAll('meta[name=theme-color]').forEach(function(m){
      m.content=({g:'#002718',p:'#3a2170',n:'#12161b',d:'#dcecf9'})[c]||m.content;});}catch(e){}
    try{if(typeof apl==='function')apl();}catch(e){}
    palLabel();
  }
  function cyclePal(){
    var c=localStorage.getItem('pal')||'g';
    applyPal(PAL[(PAL.indexOf(c)+1)%PAL.length]);
  }
  window.__h58pal=palLabel;

  /* ---------- tiles ---------- */
  /* a screen that renders into #app needs the home flag off, or `body.h57on #app{display:none}` blanks it.
     The panel already goes through v61's wrapper; the tiles call show() directly, so they do it here. */
  function leaveHome(){
    activeTab='';
    try{document.body.classList.add('h57off');document.body.classList.remove('h57on');}catch(e){}
    clearRd();
    frameInsets();
  }
  /* the ornament frame hugs the content area: the app's header above it and its bottom bar below are
     left alone instead of being crossed by the frame's band. */
  function frameInsets(){
    try{
      var hd=document.querySelector('body>header');
      var top=hd?Math.max(0,Math.round(hd.getBoundingClientRect().bottom)):0;
      var bot=0;
      /* the app has more than one nav element; only the one actually sitting at the bottom counts */
      [].slice.call(document.querySelectorAll('nav,.tabs')).forEach(function(n){
        var r=n.getBoundingClientRect();
        if(r.height>10&&r.top>window.innerHeight*0.6){
          var b=Math.round(window.innerHeight-r.top);
          if(b>bot)bot=b;
        }
      });
      var de=document.documentElement;
      de.style.setProperty('--frTop',top+'px');
      de.style.setProperty('--frBot',bot+'px');
      /* no ornament frame on these screens any more; the only thing kept is the room the bottom bar needs
         so no text is ever cut under it */
      de.style.setProperty('--navB',(bot+8)+'px');
    }catch(e){}
  }
  window.__h58tile=tile;
  function tile(k,i){
    var p=Math.min(604,Math.max(1,+localStorage.getItem('lastp')||1));
    if(k==='mushaf'){if(window.openReader)openReader(p);else location.hash='read/'+p;return;}
    if(k==='read'){leaveHome();if(typeof show==='function')show('surahs');return;}
    if(k==='adhkar'){if(window.openSec)window.openSec('adhkar');else if(typeof show==='function')show('adhkar');return;}
    if(k==='tasbih'){if(window.tasbih)window.tasbih();return;}
    if(k==='stories'){leaveHome();if(typeof show==='function')show('stories');return;}
    if(k==='qibla'){if(window.openQibla)window.openQibla();return;}
    if(k==='prayer'){prayerSheet();return;}
    if(k==='auto'){autoSheet();return;}
  }
  /* the reader leaves `rd` on <html>; while it is there v57.css hides every .card (display:none!important),
     so the sections list and the books/stories screens come up blank. Home and the list screens are not the
     reader, so the flag is cleared before they render. */
  function clearRd(){try{document.documentElement.classList.remove('rd');}catch(e){}}
  window.__h58clearRd=clearRd;
  function goHome(){
    try{location.hash='';}catch(e){}
    clearRd();
    /* the app's own screens stay in <main id=app> behind the fixed home; leaving them there made the
       document 4258px tall with dead, unclickable space under the interface. */
    try{var ap=document.getElementById('app');if(ap)ap.innerHTML='';}catch(e){}
    setTimeout(clearLegacyApp,150);
    setTimeout(clearLegacyApp,700);
    try{if(window.__h58syncAudio)window.__h58syncAudio();}catch(e){}
    activeTab='home';
    document.body.classList.remove('h57off');
    document.body.classList.add('h57on');
    document.body.classList.remove('tason');
    if(window.__h58)window.__h58.view();
  }
  window.__h58home=goHome;
  /* screens opened from the ☰ list or a tile belong to no bottom tab: the bar must light nothing */
  window.__h58sync=function(){try{syncBar();}catch(e){}};
  window.__h58setTab=function(t){activeTab=t||'';
    qa('#h57bar button').forEach(function(b){b.classList.toggle('on',!!t&&b.dataset.t===t);});};
  /* the reader's own الرئيسية button, and any other route home, must land on this screen: the hash often
     does not change, so no hashchange fires and the app's legacy home would stay on screen. Captured
     before the app's handler, then the legacy markup it renders is cleared straight after. */
  document.addEventListener('click',function(e){
    var t=e.target&&e.target.closest&&e.target.closest('#rh');
    if(!t)return;
    goHome();
    setTimeout(clearLegacyApp,60);
    setTimeout(clearLegacyApp,400);
  },true);
  /* the app's own home route is this screen now: its reader الرئيسية button and any show('home') land in
     goHome(), which clears the reader flag and empties #app. Wrapping the call avoids watching the DOM,
     which the app's own observers turn into a loop. */

  /* the app renders its old home (the 13-row sections table) into #app on load. It is replaced by this
     screen, so it is deleted from the DOM once, after it has rendered - not on every view(), which the
     app's own mutation observers turn into a loop. */
  function clearLegacyApp(){
    try{
      if(document.body.classList.contains('h57on')){
        var ap=document.getElementById('app');
        if(ap&&ap.children.length)ap.innerHTML='';
      }
    }catch(e){}
  }
  setTimeout(clearLegacyApp,1400);
  setTimeout(clearLegacyApp,4000);
  function ensureBack(on){
    var h=document.body;if(!h)return;
    var b=document.getElementById('h58back');
    if(!b){
      b=document.createElement('button');b.id='h58back';b.type='button';b.setAttribute('aria-label','رجوع إلى الرئيسية');b.title='رجوع';
      b.innerHTML='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
      b.onclick=function(){goHome();};
      h.appendChild(b);
    }
  }
  function refreshBack(){
    var b=document.body;
    var homeOn=b.classList.contains('h57on')&&!b.classList.contains('h57off')&&!b.classList.contains('tason');
    var on=!homeOn&&!document.documentElement.classList.contains('rd');
    ensureBack(on);
    if(homeOn)sizeGrid();else frameInsets();
  }
  /* ---------- recitation that outlives the reader ---------- */
  function audioBar(){
    var b=document.getElementById('h58au');
    if(!b){
      b=document.createElement('div');b.id='h58au';
      b.innerHTML='<span class="n"></span><button class="s" type="button">إيقاف</button>';
      b.querySelector('.s').onclick=function(){
        try{if(window.__v57audio)window.__v57audio.stop();}catch(e){}
        syncAudio();
      };
      document.body.appendChild(b);
    }
    return b;
  }
  function syncAudio(){
    var on=false,nm='';
    try{on=!!(window.__v57audio&&window.__v57audio.playing());nm=on?window.__v57audio.name():'';}catch(e){}
    var b=audioBar();
    var show=on&&!document.body.classList.contains('h57off');
    b.style.display=show?'flex':'none';
    /* the grid pads itself by the bar's height so the last row is always reachable */
    document.body.classList.toggle('auon',show);
    sizeGrid();
    if(on){var n=b.querySelector('.n');if(n&&n.textContent!==nm)n.textContent=nm;}
  }
  /* three rows fill the visible box exactly, so the tiles stay large; the fourth row is a scroll away.
     A percentage row height does not resolve inside a scroll container, so it is measured here. */
  /* v62q: the tile keeps its designed proportions (166x190). Squashing it into a shorter row cut the
     rounded base off the arch, so the row is derived from the card's own height instead: three complete
     cards fill the visible box, the fourth row is a scroll away. */
  var TILE=166/190;          /* width / height of the arch */
  function sizeGrid(){
    var g=document.querySelector('#h57 .grid');if(!g)return;
    var cs=getComputedStyle(g);
    var padB=parseFloat(cs.paddingBottom)||0;
    var h=g.clientHeight-padB;
    var gapY=8;
    /* v82: في الأفقي الأعمدة الستة بتيجي من قاعدة v65 (minmax(0,1fr))، والصف كان بيتحسب من ارتفاع
       الصندوق فيطلع 90px والبلاطة 134 — فالصف اللي بعده يتراكب على قاعها ويقص التسمية.
       الصف هنا بيتحسب من عرض العمود نفسه، فمهما ضاقت الشاشة البلاطة تفضل بنسبتها والشبكة تسكرول. */
    if(window.innerWidth>window.innerHeight){
      var padL=parseFloat(cs.paddingLeft)||0,padR=parseFloat(cs.paddingRight)||0;
      var gw=g.clientWidth-padL-padR;
      var cols=6,gapX=8;
      var cw=(gw-(cols-1)*gapX)/cols;
      if(cw>0){
        var rh=Math.round(cw/TILE);
        g.style.setProperty('grid-template-rows','none','important');
        g.style.setProperty('grid-auto-rows',rh+'px','important');
        g.style.setProperty('row-gap',gapY+'px','important');
        g.style.setProperty('align-content','start','important');
        /* v82: صفوف الشبكة بتتحسب من محتوى البلاطة، والـ aspect-ratio لوحده مش بيدخل في الحساب
           فالصف كان بيطلع 90px والبلاطة 134 واللي بعده يغطي قاعها. الارتفاع هنا صريح من عرض العمود. */
        [].forEach.call(g.querySelectorAll('.card'),function(k){
          k.style.setProperty('height',rh+'px','important');
          k.style.setProperty('aspect-ratio','auto','important');
        });
        return;
      }
    }
    g.style.removeProperty('grid-template-rows');
    g.style.removeProperty('align-content');
    [].forEach.call(g.querySelectorAll('.card'),function(k){
      k.style.removeProperty('height'); k.style.removeProperty('aspect-ratio');
    });
    var w=Math.min(166,Math.floor((h-2*gapY)/3*TILE));
    var row=Math.round(w/TILE);
    g.style.gridTemplateColumns=w+'px '+w+'px';
    g.style.gridAutoRows=row+'px';
    g.style.columnGap='10px';g.style.rowGap=gapY+'px';
  }
  window.__h58sizeGrid=sizeGrid;
  window.addEventListener('resize',sizeGrid);
  window.addEventListener('orientationchange',function(){setTimeout(sizeGrid,200);});
  window.__h58syncAudio=syncAudio;
  setInterval(syncAudio,900);
  new MutationObserver(refreshBack).observe(document.body,{attributes:true,attributeFilter:['class']});
  setInterval(refreshBack,700);
  window.__h58back=refreshBack;
  function tab(t){
    if(t==='home'){goHome();return;}
    if(t==='set'){settingsSheet();return;}
    /* v62s: show() renders into #app, and `body.h57on #app{display:none}` kept the books, fav and search
       screens rendered but invisible - the bar looked dead. Leaving the home first drops the flag (and
       h57off is what makes the back button appear). */
    leaveHome();
    activeTab=t;
    /* the bar marks the screen it opened, not whichever hash the app happens to leave behind */
    qa('#h57bar button').forEach(function(b){b.classList.toggle('on',b.dataset.t===t);});
    if(typeof show==='function')show(t);
  }

  /* ---------- sheets ---------- */
  function sheet(html){
    var old=document.getElementById('h58sh');if(old)old.remove();
    var m=document.createElement('div');m.id='h58sh';
    m.innerHTML='<div class="bd">'+html+'</div>';
    document.body.appendChild(m);
    m.onclick=function(e){if(e.target===m)m.remove();};
    return m;
  }
  function prayerSheet(){
    var m=sheet('<h4>مواقيت الصلاة</h4><div id="h58ptslot"></div><button class="cl">إغلاق</button>');
    var slotEl=m.querySelector('#h58ptslot');
    /* loadPrayer() renders into #pt and does nothing at all when that element is absent, which is why this
       sheet used to sit on «جارٍ التحميل…» for ever: the app only created #pt inside its own home screen. */
    var pt=document.getElementById('pt');
    if(!pt){pt=document.createElement('div');pt.className='card';pt.id='pt';}
    slotEl.appendChild(pt);
    try{if(typeof loadPrayer==='function')loadPrayer();}catch(e){}
    /* a location prompt that is refused or never answered left this sheet spinning for ever. After eight
       seconds the sheet says so, and falls back to the stored city (الإسكندرية is the app's default). */
    var wd=setTimeout(function(){
      try{
        var pb=document.getElementById('pb');
        if(!pb)return;
        if(!/جارٍ/.test(pb.textContent))return;
        pb.innerHTML='<div class="sub" style="line-height:1.9">تعذّر جلب المواقيت الآن. اختر مدينتك من القائمة بالأعلى (الإسكندرية هي الافتراضية) ثم أعد المحاولة.</div>'+
          '<button class="btn" id="h58ptretry" type="button">إعادة المحاولة</button>';
        var rb=document.getElementById('h58ptretry');
        if(rb)rb.onclick=function(){try{if(typeof loadPrayer==='function')loadPrayer();}catch(e){}};
      }catch(e){}
    },8000);
    m.querySelector('.cl').onclick=function(){
      clearTimeout(wd);
      var p2=document.getElementById('pt'),hid=document.getElementById('h58pthidden');
      if(p2&&hid)hid.appendChild(p2);
      m.remove();
    };
  }
  function autoSheet(){
    var s=slot(),dd=dueNow();
    var t=s?s.times.map(function(x,i){return '<div class="pr"><span>'+x.n+'</span><b>'+AR(x.v)+'</b></div>';}).join(''):'';
    var body='<div style="font-size:13px;line-height:1.9">'+
      (s&&s.idx>=0?('الذكر المستحق الآن: <b>'+s.times[s.idx].n+'</b> — والدعاء في البطاقة يتغيّر مع كل وقت صلاة من قائمة الأدعية المعتمدة (٢٧).'):'يظهر الذكر في وقته بحسب مواقيت الصلاة المحفوظة في التطبيق.')+
      '</div>';
    if(dd)body='<div style="font:600 12px Cairo;color:var(--gold);margin-bottom:6px">'+dd.title+'</div>'+
      '<div style="font-family:UH,serif;font-size:16px;line-height:2">'+dd.body+'</div>'+
      '<div style="font-size:11px;opacity:.75;margin-top:6px">'+dd.ref+'</div><hr style="border:0;border-top:1px solid rgba(232,186,75,.25);margin:12px 0">'+body;
    var m=sheet('<h4>ذكر تلقائي</h4>'+body+
      '<div style="margin-top:12px">'+t+'</div>'+
      '<div style="font-size:11.5px;line-height:1.9;opacity:.7;margin-top:10px">التذكير يعمل داخل التطبيق عند فتحه. التطبيق المثبّت يعمل دون إنترنت ولا خادم له، فلا يستطيع إرسال تنبيه والبرنامج مغلق — هذا حدّ النظام لا حدّ التطبيق.</div>'+
      '<button class="cl">إغلاق</button>');
    m.querySelector('.cl').onclick=function(){m.remove();};
  }
  function settingsSheet(){
    var c=localStorage.getItem('pal')||'g';
    var m=sheet('<h4>الألوان</h4><div class="sw">'+
      [['g',PNM.g],['p',PNM.p],['n',PNM.n],['d',PNM.d]].map(function(x){
        return '<button data-p="'+x[0]+'" class="'+(c===x[0]?'on':'')+'">'+x[1]+'</button>';}).join('')+'</div>'+
      '<h4>حجم الخط</h4><div class="rw"><button id="h58szp">A+</button><button id="h58szm">A-</button></div>'+
      '<h4>القراءة</h4><div class="rw"><button id="h58tj">صور التجويد: '+(localStorage.getItem('mushafSet')==='tajweed'?'مفعّل':'موقوف')+'</button>'+
      '<button id="h58mem">التسميع</button></div>'+
      '<h4>الصوت</h4><div class="rw"><button id="h58pgsnd">صوت قلب الصفحة: '+(localStorage.getItem('pgsnd')==='0'?'موقوف':'مفعّل')+'</button></div>'+
      '<h4>المصادر</h4><div class="rw"><button id="h58cred">المصادر والتراخيص</button></div>'+
      '<h4>عن التطبيق</h4><div class="abt">القرآن — مؤمن · <span class=ltr dir=ltr>'+(window.APPV||'')+'</span><br><span>مصحف التجويد ٦٠٤ صفحات · النصوص والبيانات محفوظة على الجهاز · صور الصفحات تُحمَّل من الإنترنت</span></div>'+
      '<button class="cl">إغلاق</button>');
    m.querySelectorAll('[data-p]').forEach(function(b){
      b.onclick=function(){
        applyPal(b.dataset.p);
        m.querySelectorAll('[data-p]').forEach(function(x){x.classList.toggle('on',x===b);});
      };
    });
    m.querySelector('#h58szm').onclick=function(){var b=document.getElementById('sm');if(b)b.click();};
    m.querySelector('#h58szp').onclick=function(){var b=document.getElementById('sp');if(b)b.click();};
    m.querySelector('#h58cred').onclick=function(){m.remove();if(typeof credits==='function')credits();};
    var tjB=m.querySelector('#h58tj');
    if(tjB)tjB.onclick=function(){
      var on=localStorage.getItem('mushafSet')!=='tajweed';
      try{window.__setMushafSet(on?'tajweed':'plain')}catch(e){}
      tjB.textContent='صور التجويد: '+(on?'مفعّل':'موقوف');
    };
    var sndB=m.querySelector('#h58pgsnd');
    if(sndB)sndB.onclick=function(){
      var wasOff=localStorage.getItem('pgsnd')==='0';
      try{localStorage.setItem('pgsnd',wasOff?'1':'0')}catch(e){}
      sndB.textContent='صوت قلب الصفحة: '+(wasOff?'مفعّل':'موقوف');
      if(wasOff){try{window.__v66PlayPage&&window.__v66PlayPage()}catch(e){}}
    };
    var memB=m.querySelector('#h58mem');
    if(memB)memB.onclick=function(){
      m.remove();
      var pg=+localStorage.getItem('lastp')||1;
      try{window.__v65Atext(pg).then(function(){
        var b=document.getElementById('v65Amem');
        if(b&&!document.documentElement.classList.contains('mem'))b.click();
      });}catch(e){}
    };
    m.querySelector('.cl').onclick=function(){m.remove();};
  }

  /* ---------- the bar on every other screen ---------- */
  function makeBar(){
    if(document.getElementById('h57bar'))return;
    var icons={home:'<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',
      search:'<circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/>',
      fav:'<path d="M7 3h10v18l-5-4-5 4z"/>',
      books:'<rect x="4" y="4" width="5" height="16" rx="1"/><rect x="11" y="4" width="5" height="16" rx="1"/><path d="M17.5 6.2l3.2.9-3.4 12.6-3.2-.9z"/>',
      set:'<circle cx="12" cy="12" r="3.1"/><path d="M19.4 13.5a7.6 7.6 0 0 0 0-3l1.9-1.4-1.9-3.3-2.2.9a7.6 7.6 0 0 0-2.6-1.5L14.3 3h-4.6l-.3 2.2a7.6 7.6 0 0 0-2.6 1.5l-2.2-.9L2.7 9.1l1.9 1.4a7.6 7.6 0 0 0 0 3l-1.9 1.4 1.9 3.3 2.2-.9a7.6 7.6 0 0 0 2.6 1.5l.3 2.2h4.6l.3-2.2a7.6 7.6 0 0 0 2.6-1.5l2.2.9 1.9-3.3z"/>'};
    var items=[['home','الرئيسية'],['surahs','بحث'],['fav','المحفوظ'],['books','الكتب'],['set','الإعدادات']];
    var n=document.createElement('nav');n.id='h57bar';
    n.innerHTML=items.map(function(x,i){
      /* v65w: 'surahs' has no icon of its own - the bar drew the string "undefined" into the svg and it
         showed up in the page text as «undefinedبحث». Every tab now falls back to a real icon. */
      var ic=icons[x[0]]||icons[x[0]==='surahs'?'search':'home']||'';
      return '<button data-t="'+x[0]+'"'+(i===0?' class="on"':'')+'><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+ic+'</svg><span>'+x[1]+'</span></button>';
    }).join('');
    document.body.appendChild(n);
    n.querySelectorAll('button').forEach(function(b){
      b.onclick=function(){tab(b.dataset.t);};
    });
  }
  function syncBar(){
    makeBar();
    var h=(location.hash||'').replace('#','').split('/')[0]||'home';
    /* an inner screen opened from the bar leaves the hash empty, so the hash alone lit «الرئيسية» over
       الكتب/المحفوظ/بحث. The tab that opened the screen wins while that screen owns the page. */
    var inner=document.body.classList.contains('h57off');
    /* only a real tab lights a button: a section opened from ☰ or a tile owns the page with no tab */
    var TABS={home:1,surahs:1,fav:1,books:1,set:1};
    var homeVisible=document.body.classList.contains('h57on')&&!inner;
    var cur=inner?(activeTab||''):((homeVisible&&TABS[h])?h:'');
    qa('#h57bar button').forEach(function(b){b.classList.toggle('on',b.dataset.t===cur);});
    qa('#h57 .tabs .tab').forEach(function(b,i){b.classList.toggle('on',i===0);});
  }

  /* ---------- routing ---------- */
  /* v81 (defect 18): the sura index is reached from inside the mushaf reader, so its standalone tile must
     not be on the home grid. icons-preview2.js carries a HIDE list for it, but that list is only applied
     when its own paint() runs against the grid, which is not guaranteed after every rebuild - so the tile is
     retired here, on the same pass that builds the home. */
  function hideRetired(){
    try{
      var RET=['فهرس السور']; /* v89: الفهرس بيتشال من الشبكة — طلبه ٢٣/١٢ */
      qa('#h57 .grid .card').forEach(function(b){
        var l=b.querySelector('.ct'),t=(l?l.textContent:b.textContent||'').replace(/\s+/g,' ').trim();
        if(RET.indexOf(t)>-1){b.style.setProperty('display','none','important');b.setAttribute('aria-hidden','true');}
      });
    }catch(e){}
  }
  window.__h58hideRetired=hideRetired;
  function view(){
    var h=(location.hash||'').replace('#','');
    /* an inner screen (body.h57off) owns the page even when the hash still says home: without this the
       documentElement observer re-asserts the home flag and hides the very panel that was just opened. */
    var on=!document.documentElement.classList.contains('rd')&&!document.body.classList.contains('h57off')
      &&(h===''||h==='home'||h.indexOf('home')===0);
    /* v81: coming back from a screen that left its own hash (prayer times, adhkar) landed on a blank page -
       the hash said 'prayer', so the home refused to show, and nothing else was rendered. When no inner
       screen is on and #app is empty, the home is the only thing there is to show. */
    if(!on&&!document.documentElement.classList.contains('rd')&&!document.body.classList.contains('h57off')){
      var _ap=document.getElementById('app');
      if(!_ap||!(_ap.innerHTML||'').trim())on=true;
    }
    document.body.classList.toggle('h57on',on);
    if(on){build();palLabel();setTimeout(function(){paintDua();paintDue();},80);hideRetired();}
    refreshBack();
    syncBar();
  }
  addEventListener('hashchange',function(){setTimeout(view,60);});
  document.addEventListener('DOMContentLoaded',function(){setTimeout(view,400);});
  setTimeout(view,900);
  new MutationObserver(function(){view();}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  window.__h58={view:view,pal:palLabel,rebuild:function(){built=false;var d=document.getElementById('h57');if(d)d.remove();view();}};
})();

/* ===== v86-3: the home hero folds with the scroll and comes back (Moamen, 22 Dec) =====
   The old v81 block read `base` once and then re-read it on every resize - and a resize that landed
   while the hero was already folded made 64px the maximum, so the card could never return.
   Now: base is measured only while the sheet is at the top, the floor is 0, and a folded hero is
   hidden outright so no empty gold strip is left behind. */
(function(){
  var bound=false;
  function bind(){
    var sheet=document.querySelector('#h57 .sheet'), hero=document.querySelector('#h57 .v65hero');
    if(!sheet||!hero)return;
    if(sheet.__v86fold)return;
    sheet.__v86fold=1;
    var base=0, floor=0;
    /* v87: base is the TALLEST the hero has been while the page is at the top. Taking the current
       height captured a mid-animation 207.8 instead of 227. */
    function measure(){
      if((sheet.scrollTop||0)>1||(window.scrollY||0)>1)return;   /* never measure a folded hero */
      /* v89: القياس على الارتفاع المكتوب بيلتقط الهيرو وهو مقصوص (٩٦px)، فيفضل مقصوص للأبد.
         بنشيل الارتفاع inline لحظة، بنقيس الارتفاع الطبيعي، وبنرجّعه — كله متزامن من غير رسم. */
      var prev=hero.style.getPropertyValue('height'), pri=hero.style.getPropertyPriority('height');
      hero.style.removeProperty('height');
      var h=hero.getBoundingClientRect().height;
      var need=hero.scrollHeight||0;
      if(prev) hero.style.setProperty('height',prev,pri);
      if(need>h)h=need;
      if(h>base)base=h;
    }
    function remeasure(){
      if((sheet.scrollTop||0)>1||(window.scrollY||0)>1)return;
      hero.style.removeProperty('height');
      var h=hero.getBoundingClientRect().height;
      if(h>40)base=h;
      applyPos();
    }
    measure();
    if(!base){setTimeout(measure,300);setTimeout(measure,900);}
    /* v86: the sheet only has ~170px of travel, so shrinking by exactly what was scrolled left a
       76px strip on screen. The hero now folds shut past a small threshold and opens again at the top. */
    var FOLD=24;
    hero.style.setProperty('transition','height .18s ease,opacity .18s ease','important');
    function apply(){
      if(!base)measure();
      if(!base)return;
      var shut=(Math.max(sheet.scrollTop||0,window.scrollY||0)>FOLD);
      var h=shut?0:base;
      hero.style.setProperty('height',h+'px','important');
      hero.style.setProperty('min-height','0px','important');
      hero.style.setProperty('overflow','hidden','important');
      hero.style.setProperty('visibility',shut?'hidden':'visible','important');
      sheet.style.setProperty('--v81top',h+'px');
      if(!shut)measure();
    }
    sheet.addEventListener('scroll',apply,{passive:true});
    /* v87: على جهاز حقيقي السكرول ممكن يكون على النافذة أو على #h57 بدل .sheet (شريط العنوان
       بيتطوى، الارتفاع بيتغيّر، والسكرول بيتحوّل). بنسمع على الاتنين وعلى اللمس، وبنعمل حارس
       كل ٤٠٠ms: لو إحنا عند القمة والهيرو مقفول، بيفتح. */
    function pos(){
      var a=sheet.scrollTop||0, b=window.scrollY||0, c=document.documentElement.scrollTop||0,
          d=document.body?document.body.scrollTop:0;
      return Math.max(a,b,c,d);
    }
    function applyPos(){
      if(!base)measure();
      if(!base)return;
      var shut=pos()>FOLD;
      var h=shut?0:base;
      if(hero.style.getPropertyValue('height')!==h+'px'){
        hero.style.setProperty('height',h+'px','important');
        sheet.style.setProperty('--v81top',h+'px');
      }
      hero.style.setProperty('min-height','0px','important');
      hero.style.setProperty('overflow','hidden','important');
      hero.style.setProperty('visibility',shut?'hidden':'visible','important');
      if(!shut)measure();
    }
    window.addEventListener('scroll',applyPos,{passive:true,capture:true});
    document.addEventListener('scroll',applyPos,{passive:true,capture:true});
    document.addEventListener('touchstart',function(){setTimeout(applyPos,60);},{passive:true,capture:true});
    document.addEventListener('touchmove',applyPos,{passive:true,capture:true});
    document.addEventListener('touchend',function(){setTimeout(applyPos,120);setTimeout(applyPos,500);},{passive:true,capture:true});
    window.addEventListener('resize',function(){ if(pos()<=1) setTimeout(remeasure,450); });
    window.addEventListener('orientationchange',function(){ base=0; setTimeout(remeasure,600); });
    setInterval(function(){ if(pos()<=1 && hero.style.getPropertyValue('visibility')==='hidden') applyPos(); },400);
    /* v89: إعادة قياس بعد ما الخطوط والصورة يستقروا، وبعدها بنثبّت الارتفاع الصح */
    [400,900,1800,3200].forEach(function(d){setTimeout(function(){ if(pos()<=1){ measure(); applyPos(); } },d)});
    try{ if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ if(pos()<=1){ measure(); applyPos(); } }); }catch(e){}
    window.addEventListener('load',function(){ setTimeout(function(){ if(pos()<=1){ measure(); applyPos(); } },300); });
    applyPos();

  }
  setInterval(bind,800);
  document.addEventListener('DOMContentLoaded',bind);
})();
