/* v61: the doors. The home had no way into most of the app, and two cards were drawn and dead.
   - الأذكار opens the adhkar section, اتجاه القبلة opens the qibla screen.
   - one new row at the end of the home grid, كل الأقسام, opens a list of every section the app has,
     built from the app's own SEC list in his cream-mockup row language: icon on the right, title,
     subtitle under it, chevron on the left. Rows whose action is "soon" say قريبًا and do not navigate. */
(function(){
  function openSec(a){
    try{
      if(a==='rd'){ if(window.openReader)openReader(); return; }
      /* B2: sec() is not the show() that v60 wrapped, so a plain section (adhkar) used to render
         underneath the opaque shell. The shell steps aside here, exactly as it does for show(). */
      document.body.classList.add('h57off');
      try{if(window.__h58setTab)window.__h58setTab('')}catch(e){}
      if(a==='liveCh'){ if(typeof window.liveCh==='function') window.liveCh(); return; }
      if(typeof a==='string'&&a.indexOf('go:')===0){ show(a.slice(3)); return; }
      if(typeof window.sec==='function') window.sec(a);
      /* the screen that just rendered owns the bar: light nothing, once the render has settled */
      setTimeout(function(){try{if(window.__h58sync)window.__h58sync()}catch(e){}},220);
    }catch(e){}
  }
  /* B3: the fold fade is a look the owner has not chosen yet, so it ships off. This is the one-line flip. */
  window.setFoldFade=function(on){document.documentElement.classList.toggle('foldfade',!!on);return !!on;};
  window.openSec=openSec;
  var SVG=function(p,w){return '<svg viewBox="0 0 24 24" width="'+(w||19)+'" height="'+(w||19)+'" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';};
  /* one single-weight gold line icon per section, drawn from the same 24x24 stroke set the rest of the
     app uses - no emoji, nothing that arrives in colour or in another weight. */
  var SECIC={
    mushaf:'<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13C17 4 14 4.5 12 6z"/><path d="M12 6v13"/>',
    audio:'<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="14" width="4" height="6" rx="2"/><rect x="17" y="14" width="4" height="6" rx="2"/>',
    library:'<rect x="4" y="4" width="5" height="16" rx="1"/><rect x="11" y="4" width="5" height="16" rx="1"/><path d="M17.5 6.2l3.2.9-3.4 12.6-3.2-.9z"/>',
    adhkar:'<path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8z"/><path d="M18.5 15l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z"/>',
    fav:'<path d="M7 3h10v18l-5-4-5 4z"/>',
    written:'<path d="M8 7h12M8 12h12M8 17h12"/><circle cx="4" cy="7" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="17" r="1"/>',
    hifz:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16.5 9.5"/>',
    trans:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
    khatma:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    wird:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
    lessons:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
    khutab:'<path d="M4 20h16"/><path d="M6 20V9l6-4 6 4v11"/><path d="M10 20v-6h4v6"/>',
    ramadan:'<path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z"/>',
    live:'<circle cx="12" cy="12" r="3"/><path d="M6.5 6.5a8 8 0 000 11M17.5 6.5a8 8 0 010 11"/>',
    tracker:'<path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>'
  };
  /* rows folded away: أدعية وسنن يومية had no screen of its own and opened the adhkar index, so its
     content lives inside الأذكار instead of a row that lands somewhere else. */
  var FOLDED={dua:1};
  /* v65u: one list. The ☰ opens the same eight arch cards the home shows, as a layer over the home,
     then a "المزيد" list of the sections that actually open something. The sixteen emoji rows are gone. */
  var MORE=[
    ['audio','الصوتيات','تلاوات كاملة وقراء مختارون','go:audio'],
    ['library','المكتبة','الكتب والمراجع المتاحة','go:books'],
    ['fav','المفضلة','الآيات المحفوظة','go:fav'],
    ['written','فهرس السور','اختر سورة وافتحها في المصحف','go:surahs'],
    ['khatma','ختمة قراءة واستماع','عدد الختمات وتقدُّمك في الختمة','khatma'],
    ['lessons','دروس العلماء','دروس مختارة','lessons'],
    ['khutab','الخطب','تُفتح من مصادرها الرسمية','khutab'],
    ['ramadan','رمضان','مواقيت الإمساك والإفطار','ramadan'],
    ['live','البث المباشر','الحرمين والقنوات الرسمية','liveCh']
  ];
  window.showSections=function(){
    try{document.documentElement.classList.remove('rd')}catch(e){}
    var h=document.getElementById('h57');
    if(!h)return;
    var old=document.getElementById('h58sec');if(old){old.remove();return;}
    var g=h.querySelector('.grid'),tiles=g?g.innerHTML:'';
    var rows=MORE.map(function(x){
      return '<div class="secrow" data-a="'+x[3]+'"><div class="secic">'+SVG(SECIC[x[0]]||SECIC.mushaf)+'</div>'+
        '<div class="sectx"><b>'+x[1]+'</b><span>'+x[2]+'</span></div><div class="secchev">◀</div></div>';
    }).join('');
    var d=document.createElement('div');d.id='h58sec';
    d.innerHTML='<div class="hd2"><b>الأقسام</b><button class="x" aria-label="إغلاق">×</button></div>'+
      '<div class="grid">'+tiles+'</div>'+
      '<div class="sech2">المزيد</div>'+
      '<div class="seclist">'+rows+'</div>';
    h.appendChild(d);
    d.querySelector('.x').onclick=function(){d.remove()};
    d.querySelectorAll('.grid .card').forEach(function(b,i){
      b.onclick=function(){ d.remove();
        if(window.__h58tile)window.__h58tile(b.dataset.go||['','','auto','','tasbih','stories','prayer',''][i]||'',i); };
    });
    d.querySelectorAll('.secrow').forEach(function(r){
      r.onclick=function(){
        d.remove();
        var a=r.dataset.a;
        if(a==='khatma'){ if(window.__v65uKhatma)window.__v65uKhatma(); return; }
        openSec(a);
      };
    });
    window.scrollTo(0,0);
  };
  window.openQibla=function(){
    try{document.documentElement.classList.remove('rd')}catch(e){}
    try{document.body.classList.remove('h57on')}catch(e){}
    document.body.classList.add('h57off');
    if(typeof window.qibla==='function')window.qibla();
  };
  /* B5: a saved surah plays from the blob it was saved as, not from the HTTP cache and not from the CDN.
     The app's save path (app.js) writes 'mq-surah@'+pathname: a JSON meta entry at the plain URL
     {done,size,ch,n,type} plus n parts at u+'?p='+i of ch bytes each. The only assembler in the app lives
     inside sw.js (rangeFrom), which cannot be reached from a page, so this mirrors its chunk arithmetic
     exactly and uses the same createObjectURL blob path the app already uses for its other audio. */
  var ACACHE=function(){return 'mq-surah@'+new URL('./',location.href).pathname;};
  function assembleSaved(u){
    return caches.open(ACACHE()).then(function(c){
      return c.match(u).then(function(m){
        if(!m)return null;
        return m.json().then(function(meta){
          if(!meta||!meta.done||!meta.n||!meta.size)return null;
          var parts=[],i=0;
          function next(){
            if(i>=meta.n)return Promise.resolve(parts);
            return c.match(u+'?p='+i).then(function(pm){
              if(!pm)return null;
              return pm.blob().then(function(b){parts.push(b);i++;return next();});
            });
          }
          return next();
        }).catch(function(){return null;});
      });
    });
  }
  var _ps=window.playSurah;
  if(typeof _ps==='function')window.playSurah=function(n){
    var au=document.querySelector('#au');
    var p=_ps.apply(this,arguments);
    if(!au)return p;
    Promise.resolve().then(function(){
      if(typeof recs!=='function'||typeof curRec!=='function'||typeof aurl!=='function')return;
      return Promise.resolve(recs()).then(function(R){
        var u=aurl(curRec(R),n);
        return assembleSaved(u).then(function(parts){
          if(!parts||!parts.length)return;          /* not saved: leave the stream playing */
          var blob=new Blob(parts,{type:'audio/mpeg'});
          if(blob.size!==(parts.length*0+blob.size))return;
          if(au.__bu)try{URL.revokeObjectURL(au.__bu)}catch(e){}
          au.__bu=URL.createObjectURL(blob);
          au.src=au.__bu;
          var q=au.play();if(q&&q.catch)q.catch(function(){});
        });
      });
    }).catch(function(){});
    return p;
  };
})();


/* v61 nav: the scroll position used to carry across a screen change - the sections list scrolled to 980,
   tap a row, and the next screen opened 878px down with its header off-screen. Every route now opens at
   its top when you arrive from a different screen. Going back (a history traversal) is left alone, so
   back still lands where it did before. A re-render of the SAME screen (starring an ayah re-renders the
   reader, a palette switch re-renders the home) is not a screen change and does not move the view. */
(function(){
  var hist=false, cur='';
  addEventListener('popstate',function(){hist=true;setTimeout(function(){hist=false},900);},true);
  function topAll(){
    try{window.scrollTo(0,0);}catch(e){}
    var s=document.scrollingElement||document.documentElement;
    if(s){try{s.scrollTop=0;s.scrollLeft=0;}catch(e){}}
    var ids=['app','h57'];
    for(var i=0;i<ids.length;i++){var el=document.getElementById(ids[i]);
      if(el){try{el.scrollTop=0;el.scrollLeft=0;}catch(e){}}}
  }
  function wrap(name,keyOf){
    var f=window[name];
    if(typeof f!=='function'||f.__navTop)return;
    var w=function(){
      var k=null;try{k=keyOf.apply(null,arguments);}catch(e){}
      var r=f.apply(this,arguments);
      if(k!==null){
        if(k!==cur&&!hist){
          topAll();
          requestAnimationFrame(topAll);
          setTimeout(topAll,140);
        }
        cur=k;
      }
      return r;
    };
    w.__navTop=1;window[name]=w;
  }
  wrap('show',function(t,a){return 'show/'+t+'/'+(a==null?'':a);});
  wrap('sec',function(id){return 'sec/'+id;});
  wrap('qibla',function(){return 'qibla';});
  wrap('openReader',function(p){return 'read/'+(p==null?'':p);});
})();

/* v62e: sec() and liveCh() paint into #app, which sits under the fixed home shell (#h57). show() and
   the sections list already step the shell aside with body.h57off; these two did not, so الأذكار,
   دروس العلماء, رمضان, القبلة, ختم القرآن and البث المباشر rendered behind the home screen and looked
   missing. Same one-line rule as show(), applied at the call sites that bypassed it. */
(function(){
  ['sec','liveCh','qibla','khatm'].forEach(function(n){
    var f=window[n];
    if(typeof f!=='function'||f.__h57off)return;
    var w=function(){try{document.body.classList.add('h57off');document.body.classList.remove('h57on')}catch(e){}return f.apply(this,arguments)};
    w.__h57off=1;window[n]=w;
  });
})();
