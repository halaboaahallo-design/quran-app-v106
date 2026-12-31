/* v103: «خطة رمضان» — الشكل من صور المرجع اللي بعتهم مؤمن، والألوان من ثيمات التطبيق الأربعة.
   البنية: بطاقة التاريخ، بطاقة «إظهار خطة رمضان» بمفتاح، بطاقة «الورد القرآني» بهدف الصفحات،
   شبكة ٣٠ يوم، ثم صفحة اليوم: ثلاثة بنود + الأعمال المضافة، ثم التنبيه، ثم قسم التذكيرات.
   صفحة إضافة عمل حقيقية: اسم + أيقونة + حفظ، والصف يظهر في كل الأيام وينعدّ ويتشال.
   كل الحالة على الجهاز (localStorage). مفيش أي نص شرعي جديد: التسميات والنصوص منقولة من المرجع. */
(function(){
  if(window.__wird)return; window.__wird=1;

  var K='wrd.v1';
  var AR='٠١٢٣٤٥٦٧٨٩';
  function ar(n){ return String(n).replace(/[0-9]/g,function(d){ return AR[+d] }) }

  function load(){
    var o;
    try{ o=JSON.parse(localStorage.getItem(K)||'{}') }catch(e){ o={} }
    if(!o||typeof o!=='object')o={};
    if(!o.days)o.days={};
    if(!o.custom)o.custom=[];
    if(o.planOn==null)o.planOn=1;
    if(o.pages==null)o.pages=1;
    var r=o.rem||{};
    o.rem={ready:r.ready?1:0,master:r.master?1:0,iftar:r.iftar==null?1:(r.iftar?1:0),
           when:r.when||'maghrib',suhur:r.suhur==null?1:(r.suhur?1:0),answer:r.answer||''};
    return o;
  }
  function save(o){ try{ localStorage.setItem(K,JSON.stringify(o)) }catch(e){} }
  function D(n){ var o=load(); if(!o.days[n])o.days[n]={q:0,f:0,t:0,c:{}}; var d=o.days[n]; if(!d.c)d.c={}; return d }

  var ITEMS=[['q','تلاوة القرآن'],['f','الصيام'],['t','القيام (التراويح)']];

  var ICO={
    book:'<path d="M4 5.5c3-1.2 5.6-1.2 8 .5 2.4-1.7 5-1.7 8-.5v13c-3-1.2-5.6-1.2-8 .5-2.4-1.7-5-1.7-8-.5z"/><path d="M12 6v13"/>',
    dome:'<path d="M5 20v-5.5a7 7 0 0 1 14 0V20"/><path d="M3 20h18"/><path d="M12 4v2.5"/>',
    moon:'<path d="M15.5 4.2a8 8 0 1 0 3.8 13.4 6.6 6.6 0 0 1-3.8-13.4z"/>',
    heart:'<path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9z"/>',
    gift:'<path d="M4 10.5h16V20H4z"/><path d="M12 10.5V20"/><path d="M8.2 10.5a2.4 2.4 0 1 1 3.8-2 2.4 2.4 0 1 1 3.8 2"/>',
    beads:'<circle cx="12" cy="5" r="1.5"/><circle cx="17.4" cy="8.2" r="1.5"/><circle cx="17.4" cy="14.6" r="1.5"/><circle cx="12" cy="18" r="1.5"/><circle cx="6.6" cy="14.6" r="1.5"/><circle cx="6.6" cy="8.2" r="1.5"/><path d="M12 6.6v9.8" opacity=".45"/>',
    shield:'<path d="M12 3.2l7 2.9v5.6c0 4.3-3 7.1-7 9.1-4-2-7-4.8-7-9.1V6.1z"/><path d="M12 8.6v4"/><path d="M12 15.4v.1"/>',
    star:'<path d="M12 4.2l2.3 4.9 5.4.7-3.9 3.8.9 5.4-4.7-2.6-4.7 2.6.9-5.4L4.3 9.8l5.4-.7z"/>'
  };
  var ICOKEYS=['book','dome','moon','heart','gift','beads','shield','star'];
  function esc(t){ return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;') }
  function icon(k,sz){ sz=sz||22; var p=ICO[k]||ICO.book; return '<svg viewBox="0 0 24 24" width="'+sz+'" height="'+sz+'" preserveAspectRatio="xMidYMid meet" style="width:'+sz+'px;height:'+sz+'px;display:block;flex:0 0 auto" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>' }

  function hij(dt){
    try{
      var o={};
      new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric'})
        .formatToParts(dt).forEach(function(x){ if(x.type!=='literal')o[x.type]=x.value });
      if(!o.day||!o.month)return null;
      return {d:+o.day,m:+o.month,y:+o.year};
    }catch(e){ return null }
  }
  function ramadanDay(){ var h=hij(new Date()); return (h&&h.m===9)?h.d:null }
  function dateLine(){
    var now=new Date(), h='', g='';
    try{ h=new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(now) }
    catch(e){ var x=hij(now); h=x?(ar(x.d)+'/'+ar(x.m)+'/'+ar(x.y)):'' }
    try{ g=new Intl.DateTimeFormat('ar-EG',{day:'numeric',month:'long',year:'numeric'}).format(now) }catch(e){}
    return {h:h,g:g};
  }

  /* مواقيت الصلاة: من كاش التطبيق نفسه (app.js) لو موجودة لليوم ده — مفيش حساب من عندي ولا وقت مخترع. */
  function todayKey(){
    var d=new Date();
    function p(n){ return (n<10?'0':'')+n }
    return p(d.getDate())+'-'+p(d.getMonth()+1)+'-'+d.getFullYear();
  }
  function times(){
    try{
      var want=todayKey(), best=null;
      for(var i=0;i<localStorage.length;i++){
        var k=localStorage.key(i);
        if(!k||k.indexOf('pt2-')!==0||k.slice(-10)!==want)continue;
        var p=JSON.parse(localStorage.getItem(k)||'null');
        if(!p||!p.timings)continue;
        var dt=p.meta&&p.meta.date&&p.meta.date.gregorian&&p.meta.date.gregorian.date;
        if(dt&&dt!==want)continue;
        best=p.timings; break;
      }
      if(!best)return null;
      return {fajr:best.Fajr||'',maghrib:best.Maghrib||''};
    }catch(e){ return null }
  }

  var css='#wrd{scrollbar-width:none;-ms-overflow-style:none}#wrd::-webkit-scrollbar{width:0;height:0;display:none}'
   +'#wrd{position:fixed;inset:0;z-index:12000;overflow-y:auto;overflow-x:hidden;touch-action:pan-y;-webkit-overflow-scrolling:touch;'
   +'background:#0b3d2a;color:var(--tx,#fff);font-family:Cairo,system-ui,sans-serif;padding:12px 12px 90px;box-sizing:border-box}'
   +'#wrd *{box-sizing:border-box}'
   +'#wrd .wrdwrap{max-width:760px;margin:0 auto;width:100%}'
   /* شريط علوي */
   +'#wrd .wrdh{display:flex;align-items:center;gap:10px;margin:2px 0 12px;direction:ltr}'
   +'#wrd .wrdb{min-width:44px;min-height:44px;border-radius:12px;border:1px solid var(--ln,#c9a43c);background:transparent;color:var(--ac,#e6c25a);font-size:20px;line-height:1;cursor:pointer;font-family:inherit}'
   +'#wrd .wrdh h2{font-size:19px;margin:0;font-weight:700;color:var(--ac,#e6c25a);direction:rtl}'
   /* بطاقات */
   +'#wrd .wrdcard{border:1px solid var(--ln,#c9a43c);border-radius:16px;padding:15px;background:var(--card,#0d6f3c);'
   +'box-shadow:0 1px 0 rgba(0,0,0,.25),0 8px 18px -12px rgba(0,0,0,.7);margin-bottom:12px}'
   +'#wrd .wrdcard.plain{padding:0;overflow:hidden}'
   /* بطاقة التاريخ */
   +'#wrd .wrddate{display:flex;align-items:flex-start;gap:12px;direction:rtl;text-align:right}'
   +'#wrd .wrddate .mo{flex:0 0 26px;color:var(--ac,#e6c25a);line-height:1}'
   +'#wrd .wrddate .mo svg{width:26px;height:26px;display:block}'
   +'#wrd .wrddate .dtx{flex:1;min-width:0}'
   +'#wrd .wrddate b{display:block;font-size:15px;font-weight:700;color:var(--tx,#fff);line-height:1.7}'
   +'#wrd .wrddate .gr{display:block;font-size:12.5px;opacity:.92;margin-top:2px}'
   +'#wrd .wrddate .sb{display:block;font-size:11.5px;opacity:.8;margin-top:6px;line-height:1.7}'
   /* بطاقة إظهار الخطة (ذهبية) */
   +'#wrd .wrdgold{display:flex;align-items:center;gap:12px;direction:ltr;background:var(--ac,#e6c25a);border-color:var(--ac,#e6c25a);color:#2a1e05}'
   +'#wrd .wrdgold .tx{flex:1;min-width:0;direction:rtl;text-align:left}'
   +'#wrd .wrdgold b{display:block;font-size:15.5px;font-weight:700;line-height:1.6}'
   +'#wrd .wrdgold span{display:block;font-size:11.5px;line-height:1.7;opacity:.85;margin-top:2px}'
   +'[data-theme="pd"] #wrd .wrdgold{color:#fff}'
   /* مفتاح */
   +'#wrd .tg{flex:0 0 50px!important;width:50px!important;height:28px!important;min-height:0!important;min-width:0!important;border-radius:999px;border:1px solid rgba(255,255,255,.45);padding:0;cursor:pointer;position:relative;background:rgba(255,255,255,.20);transition:background .16s ease}'
   +'#wrd .tg .kn{display:block!important;position:absolute!important;top:3px!important;left:auto!important;right:3px!important;width:22px!important;height:22px!important;max-width:none!important;min-width:0!important;border-radius:50%!important;background:#fff!important;transition:left .16s ease;box-sizing:border-box}'
   +'#wrd .tg.on{background:var(--ac,#e6c25a);border-color:var(--ac,#e6c25a)}'
   +'#wrd .tg.on .kn{left:3px!important;right:auto!important}'
   +'#wrd .wrdgold .tg{background:rgba(0,0,0,.22);border-color:rgba(0,0,0,.30)}'
   +'#wrd .wrdgold .tg.on{background:#2a1e05;border-color:#2a1e05}'
   +'#wrd .wrdgold .tg.on .kn{background:#fff!important}'
   /* بطاقة الورد القرآني */
   +'#wrd .wrdpaper{display:flex;align-items:center;gap:10px;direction:ltr;background:#f6f2e6;border-color:#d9cfa8;color:#1b2a20}'
   +'#wrd .wrdpaper .pm{flex:0 0 40px;width:40px;height:40px;border-radius:12px;border:0;background:#e9e4d4;color:#1b2a20;'
   +'font-size:20px;line-height:1;font-family:inherit;cursor:pointer}'
   +'#wrd .wrdpaper .tx{flex:1;min-width:0;direction:rtl;text-align:left;padding:0 2px}'
   +'#wrd .wrdpaper b{display:block;font-size:15.5px;font-weight:700;line-height:1.6}'
   +'#wrd .wrdpaper span{display:block;font-size:11.5px;opacity:.7;margin-top:2px}'
   +'#wrd .wrdpaper .bk{flex:0 0 26px;color:#123a5c;opacity:.9}'
   +'#wrd .wrdpaper .bk svg{width:26px;height:26px;display:block}'
   +'[data-theme="pd"] #wrd .wrdpaper{background:#fff;border-color:var(--ln,#d8c9a0)}'
   /* شبكة الأيام */
   +'#wrd .wrdttl{font-size:18px;font-weight:700;color:var(--ac,#e6c25a);margin:0 0 5px;direction:rtl;text-align:left}'
   +'#wrd .wrdsub{font-size:12px;opacity:.85;margin:0 0 13px;line-height:1.7;direction:rtl;text-align:left}'
   +'#wrd .wrdgrid{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}'
   +'#wrd .wrdcell{position:relative;aspect-ratio:1/1.06;border-radius:50%;border:1px solid var(--ln,#c9a43c);'
   +'background:rgba(255,255,255,.12);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;'
   +'cursor:pointer;padding:0;font-family:inherit;color:inherit}'
   +'#wrd .wrdcell .dc{font-size:9.5px;line-height:1;color:var(--ac,#e6c25a);letter-spacing:-.5px}'
   +'#wrd .wrdcell b{font-size:14.5px;font-weight:700;color:var(--ac,#e6c25a);line-height:1.15}'
   +'#wrd .wrdcell.today{box-shadow:0 0 0 3px var(--tx,#fff),0 0 0 6px var(--ac,#e6c25a)}'
   +'#wrd .wrdcell .lt{position:absolute;top:3px;left:5px;width:13px;height:13px;color:var(--ac,#e6c25a);transform:rotate(-18deg)}'
   +'#wrd .wrdcell .lt svg{width:13px;height:13px;display:block}'
   +'#wrd .wrdcell.done{background:rgba(230,194,90,.22)}'
   +'#wrd .wrdleg{display:flex;align-items:center;gap:7px;margin-top:13px;font-size:12px;opacity:.9;justify-content:center;direction:rtl}'
   +'#wrd .wrdleg i{font-style:normal;color:var(--ac,#e6c25a)}'
   +'[data-theme="pd"] #wrd .wrdcell{background:rgba(0,0,0,.05)}'
   +'[data-theme="pd"] #wrd .tg{background:rgba(0,0,0,.14);border-color:rgba(0,0,0,.35)}'
   /* صفحة اليوم */
   +'#wrd .wrddh{font-size:18px;font-weight:700;color:var(--ac,#e6c25a);margin:0 0 13px;direction:rtl;text-align:left}'
   +'#wrd .wrdpill{display:flex;align-items:center;gap:12px;justify-content:flex-start;width:100%;min-height:62px;'
   +'border-radius:14px;border:1px solid var(--ln,#c9a43c);background:rgba(255,255,255,.05);margin-bottom:10px;'
   +'padding:8px 16px;cursor:pointer;font-family:inherit;color:inherit;direction:ltr}'
   +'#wrd .wrdpill .nm{font-size:16.5px;color:var(--tx,#fff);direction:rtl}'
   +'#wrd .wrdpill .ic{flex:0 0 22px;color:var(--ac,#e6c25a)}'
   +'#wrd .wrdpill .ic svg{width:22px;height:22px;display:block}'
   +'#wrd .wrdck{flex:0 0 28px;width:28px;height:28px;border-radius:50%;border:2.5px solid var(--ac,#e6c25a);position:relative;overflow:hidden;background:transparent;padding:0}'
   +'#wrd .wrdck .cf{position:absolute;left:0;right:0;bottom:0;height:0;background:var(--ac,#e6c25a);transition:height .18s ease}'
   +'#wrd .wrdck.on .cf{height:100%}'
   +'#wrd .wrdck .tk{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:14px;color:#2a1e05;opacity:0}'
   +'#wrd .wrdck.on .tk{opacity:1}'
   +'#wrd .wrdrow{display:flex;align-items:center;gap:12px;justify-content:flex-start;min-height:58px;border-radius:14px;'
   +'border:1px dashed var(--ln,#c9a43c);padding:8px 12px 8px 16px;margin-bottom:10px;cursor:pointer;direction:ltr}'
   +'#wrd .wrdrow .nm{font-size:15.5px;direction:rtl;flex:1;min-width:0}'
   +'#wrd .wrdrow .ic{flex:0 0 30px;width:30px;height:30px;border-radius:50%;border:1.5px solid var(--ac,#e6c25a);color:var(--ac,#e6c25a);display:flex;align-items:center;justify-content:center}'
   +'#wrd .wrdrow .ic svg{width:17px;height:17px;display:block}'
   +'#wrd .wrdrow .del{flex:0 0 30px;min-height:30px;border:0;background:transparent;color:var(--tx,#fff);opacity:.55;font-size:18px;cursor:pointer;font-family:inherit}'
   +'#wrd .wrdaddtx{font-size:12.5px;opacity:.85;margin:6px 2px 10px;line-height:1.7;direction:rtl;text-align:left}'
   +'#wrd .wrdadd{display:flex;gap:10px;align-items:center;direction:ltr}'
   +'#wrd .wrdadd input{flex:1;min-width:0;min-height:52px;border-radius:14px;border:1px solid var(--ln,#c9a43c);'
   +'background:rgba(0,0,0,.16);color:var(--tx,#fff);font-family:inherit;font-size:14px;padding:0 14px;direction:rtl;text-align:right}'
   +'#wrd .wrdadd input::placeholder{color:var(--tx,#fff);opacity:.55}'
   +'#wrd .wrdadd button{min-width:132px;min-height:52px;border-radius:14px;border:0;background:var(--ac,#e6c25a);'
   +'color:#2a1e05;font-family:inherit;font-size:14.5px;font-weight:700;cursor:pointer}'
   +'[data-theme="pd"] #wrd .wrdadd button{color:#fff}'
   +'#wrd .wrdadd button.sm{min-width:0;width:100%;margin-top:14px}'
   /* التنبيه */
   +'#wrd .wrdnote{display:flex;gap:10px;align-items:center;direction:ltr;font-size:12px;line-height:1.8;padding:12px 14px;'
   +'border-radius:14px;border:1px solid #e2d6ae;background:#f7f1de;color:#2b2a20}'
   +'#wrd .wrdnote .tx{direction:rtl;text-align:left;flex:1;min-width:0}'
   +'#wrd .wrdnote .ic{flex:0 0 22px;width:22px;height:22px;color:#8a6a1c;background:none;border:0;display:flex;align-items:center;justify-content:center}'
   +'#wrd .wrdnote .ic svg{width:22px;height:22px;display:block}'
   /* التذكيرات */
   +'#wrd .wrdrem{display:block}'
   +'#wrd .wrdrt{font-size:18px;font-weight:700;color:var(--ac,#e6c25a);margin:0 0 13px;direction:rtl;text-align:left}'
   +'#wrd .wrdrrow{display:flex;align-items:center;gap:12px;justify-content:space-between;min-height:60px;border-radius:14px;'
   +'border:1px solid var(--ln,#c9a43c);background:rgba(255,255,255,.05);padding:8px 16px;margin-bottom:10px;direction:ltr}'
   +'#wrd .wrdrrow .nm{font-size:15.5px;direction:rtl;text-align:left;flex:1;min-width:0;line-height:1.5}'
   +'#wrd .wrdp{font-size:12.5px;line-height:1.9;margin:0 0 10px;direction:rtl;text-align:left;opacity:.92}'
   +'#wrd .wrdgoldline{font-size:13px;line-height:1.9;margin:4px 0 10px;color:var(--ac,#e6c25a);direction:rtl;text-align:left}'
   +'#wrd .wrdbtn{display:block;width:100%;min-height:56px;border-radius:14px;border:0;background:var(--ac,#e6c25a);'
   +'color:#2a1e05;font-family:inherit;font-size:15px;font-weight:700;cursor:pointer;margin:0 0 12px;padding:10px 14px;line-height:1.5}'
   +'[data-theme="pd"] #wrd .wrdbtn{color:#fff}'
   +'#wrd .wrdpills{display:flex;gap:10px;margin:0 0 10px;direction:ltr}'
   +'#wrd .wrdpills button{flex:1;min-height:56px;border-radius:14px;border:1px solid var(--ln,#c9a43c);'
   +'background:rgba(255,255,255,.05);color:var(--tx,#fff);font-family:inherit;font-size:14.5px;cursor:pointer;padding:6px 8px}'
   +'#wrd .wrdpills button.on{background:var(--ac,#e6c25a);border-color:var(--ac,#e6c25a);color:#2a1e05;font-weight:700}'
   +'[data-theme="pd"] #wrd .wrdpills button.on{color:#fff}'
   +'#wrd .wrdtimes{font-size:11.5px;opacity:.75;direction:rtl;text-align:left;margin:-2px 0 10px}'
   /* صفحة الإضافة */
   +'#wrd .wrdfl{font-size:13px;font-weight:700;margin:0 0 8px;direction:rtl;text-align:left;color:var(--tx,#fff)}'
   +'#wrd .wrdin{width:100%;min-height:54px;border-radius:14px;border:1px solid var(--ln,#c9a43c);background:rgba(0,0,0,.16);'
   +'color:var(--tx,#fff);font-family:inherit;font-size:15px;padding:0 14px;margin-bottom:16px;direction:rtl;text-align:right}'
   +'#wrd .wrdin::placeholder{color:var(--tx,#fff);opacity:.55}'
   +'#wrd .wrdicos{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:6px;direction:ltr}'
   +'#wrd .wrdico{aspect-ratio:1/1;border-radius:14px;border:1px solid var(--ln,#c9a43c);background:rgba(255,255,255,.05);'
   +'color:var(--ac,#e6c25a);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}'
   +'#wrd .wrdico svg{width:26px;height:26px;display:block}'
   +'#wrd .wrdico.on{background:var(--ac,#e6c25a);color:#2a1e05;border-color:var(--ac,#e6c25a)}'
   +'[data-theme="pd"] #wrd .wrdico.on{color:#fff}'
   +'@media(min-width:900px){#wrd{padding:24px 20px 40px}#wrd .wrdwrap{max-width:820px}#wrd .wrdgrid{grid-template-columns:repeat(10,1fr)}#wrd .wrdh h2{font-size:22px}}';

  function cssOnce(){ if(document.getElementById('wrdCss'))return; var s=document.createElement('style'); s.id='wrdCss'; s.textContent=css; document.head.appendChild(s) }
  function host(){ var h=document.getElementById('wrd'); if(!h){ h=document.createElement('div'); h.id='wrd'; document.body.appendChild(h) } return h }
  function close(){ var h=document.getElementById('wrd'); if(h&&h.parentNode)h.parentNode.removeChild(h) }
  function paintTo(el){
    try{
      var ref=document.getElementById('h57tas')||document.getElementById('h57'); if(!ref)return;
      var cs=getComputedStyle(ref), im=cs.backgroundImage;
      if(im&&im!=='none'){ el.style.backgroundImage=im; el.style.backgroundColor='transparent' }
      else el.style.backgroundColor=cs.backgroundColor||'#0b3d2a';
      el.style.color=cs.color||'#fff';
    }catch(e){}
  }

  var sel=null, view='plan', pickIcon='book', draft='';

  function total(){ var o=load(); return ITEMS.length+o.custom.length }
  function doneOf(n){ var o=load(), d=D(n), k=0; ITEMS.forEach(function(it){ if(d[it[0]])k++ }); o.custom.forEach(function(c){ if(d.c[c.id])k++ }); return k }

  function headHTML(title){
    return '<div class="wrdh"><button class="wrdb" id="wrdBack" aria-label="رجوع">‹</button><h2>'+title+'</h2></div>';
  }
  function dateCard(){
    var d=dateLine();
    return '<div class="wrdcard"><div class="wrddate"><span class="mo">'+icon('moon')+'</span><div class="dtx">'
      +'<b>'+d.h+'</b>'
      +(d.g?'<span class="gr">الموافق '+d.g+'</span>':'')
      +'<span class="sb">رتّب خطواتك اليومية بما يناسبك، وتُحفظ الخطة على جهازك فقط.</span></div></div></div>';
  }
  function goldCard(){
    var o=load();
    return '<div class="wrdcard wrdgold"><div class="tx"><b>إظهار خطة رمضان</b>'
      +'<span>يمكنك إيقافها دون حذف إنجازك المسجل.</span></div>'
      +'<button class="tg'+(o.planOn?' on':'')+'" id="wrdPlan" role="switch" aria-checked="'+(o.planOn?'true':'false')+'" aria-label="إظهار خطة رمضان"><span class="kn"></span></button></div>';
  }
  function paperCard(){
    var o=load();
    return '<div class="wrdcard wrdpaper">'
      +'<button class="pm" id="wrdMinus" aria-label="أنقص">−</button>'
      +'<button class="pm" id="wrdPlus" aria-label="زد">+</button>'
      +'<div class="tx"><b>الورد القرآني</b><span>هدف اليوم: '+(o.pages===2?'صفحتان':ar(o.pages)+' صفحة')+'</span></div>'
      +'<span class="bk">'+icon('book')+'</span></div>';
  }
  function gridCard(){
    var rd=ramadanDay(), cells='';
    for(var i=1;i<=30;i++){
      var t=total(), k=doneOf(i);
      cells+='<button class="wrdcell'+(rd===i?' today':'')+(t&&k>=t?' done':'')+'" data-d="'+i+'" aria-label="اليوم '+ar(i)+'">'
        +'<span class="dc">★☾</span><b>'+ar(i)+'</b>'
        +(i>=21?'<span class="lt">'+icon('moon')+'</span>':'')
        +'</button>';
    }
    return '<div class="wrdcard"><div class="wrdttl">أيام رمضان</div>'
      +'<div class="wrdsub">اختر اليوم لتعلم ما أجريته فيه. تُحفظ العلامات على جهازك فقط.</div>'
      +'<div class="wrdgrid">'+cells+'</div>'
      +'<div class="wrdleg"><i>☾</i><span>العشر الأواخر (من اليوم ٢١)</span></div></div>';
  }
  function planHTML(){
    var o=load();
    return headHTML('خطة رمضان')+dateCard()+goldCard()+paperCard()+(o.planOn?gridCard():'');
  }

  function reminderHTML(){
    var o=load(), r=o.rem, tm=times();
    var when=r.when||'maghrib';
    return '<div class="wrdcard wrdrem">'
      +'<div class="wrdrt">تذكيرات أعمال رمضان</div>'
      +'<div class="wrdrrow"><span class="nm">رسالة الاستعداد قبل رمضان بثلاثة أيام</span>'
      +'<button class="tg'+(r.ready?' on':'')+'" data-tg="ready" role="switch" aria-checked="'+(r.ready?'true':'false')+'"><span class="kn"></span></button></div>'
      +'<p class="wrdp">يظهر السؤال عند كل صلاة من الصلوات الخمس في الأيام الثلاثة قبل بداية رمضان الحسابية (١٥ رسالة كحد أقصى). إذا أجبت لا يعود في الصلاة التالية، وإذا أجبت نعم تتوقف الرسائل وتُشغَّل تذكيرات رمضان فورًا. مفعلة افتراضيًا إذا سمح إذن الإشعارات. لا تُشغَّل تذكيرات رمضان اليومية إلا باختيارك نعم أو تشغيلها من المفتاح أدناه.</p>'
      +'<div class="wrdgoldline">إجابتك عن سؤال «هل أنت مستعد لصيام رمضان؟»: '+(r.answer==='yes'?'نعم':'لم تُجب بعد')+'</div>'
      +'<button class="wrdbtn" id="wrdYes">غيّر الإجابة إلى نعم وشغّل تذكيرات رمضان</button>'
      +'<p class="wrdp">اختيارية وموقوفة افتراضيًا. تذكيرات محلية لمراجعة أعمالك، وليست أذانًا ولا مواقيت للصلاة. لا تحتاج خادمًا ولا اشتراكًا.</p>'
      +'<div class="wrdrrow"><span class="nm">تشغيل تذكيرات رمضان</span>'
      +'<button class="tg'+(r.master?' on':'')+'" data-tg="master" role="switch" aria-checked="'+(r.master?'true':'false')+'"><span class="kn"></span></button></div>'
      +'<div class="wrdp" id="wrdNotif"></div>'
      +'<p class="wrdp">تذكيران فقط، وفق مواقيت صلاة موقعك المحفوظ: تذكير الإفطار عند المغرب أو قبله ثلاثين دقيقة، وتذكير السحور قبل الفجر بثلاثين دقيقة.</p>'
      +'<p class="wrdp">تُجدول لرمضان الحالي أو القادم حسب تقويم أم القرى، وتتوقف بنهايته. راجع الإعدادات عند إعلان بداية الشهر أو تغيير المنطقة الزمنية؛ التقويم الحسابي لا يثبت بداية رمضان شرعًا. قد يؤخر نظام الجهاز التذكير.</p>'
      +'<div class="wrdrrow"><span class="nm">تذكير الإفطار</span>'
      +'<button class="tg'+(r.iftar?' on':'')+'" data-tg="iftar" role="switch" aria-checked="'+(r.iftar?'true':'false')+'"><span class="kn"></span></button></div>'
      +'<div class="wrdpills"><button data-when="maghrib" class="'+(when==='maghrib'?'on':'')+'">عند المغرب</button>'
      +'<button data-when="before" class="'+(when==='before'?'on':'')+'">قبلها ٣٠ دقيقة</button></div>'

      +'<div class="wrdrrow"><span class="nm">تذكير السحور (٣٠ دقيقة قبل الفجر)</span>'
      +'<button class="tg'+(r.suhur?' on':'')+'" data-tg="suhur" role="switch" aria-checked="'+(r.suhur?'true':'false')+'"><span class="kn"></span></button></div>'
      +'</div>';
  }

  function dayHTML(){
    var n=sel||1, d=D(n), o=load();
    var pills=ITEMS.map(function(it){
      var on=!!d[it[0]];
      return '<button class="wrdpill" data-id="'+it[0]+'"><span class="wrdck'+(on?' on':'')+'"><span class="cf"></span><span class="tk">✓</span></span>'
        +'<span class="nm">'+it[1]+'</span></button>';
    }).join('');
    var rows=o.custom.map(function(c){
      var on=!!d.c[c.id];
      return '<div class="wrdrow" data-cid="'+c.id+'"><span class="wrdck'+(on?' on':'')+'"><span class="cf"></span><span class="tk">✓</span></span>'
        +'<span class="nm">'+c.t+'</span><span class="ic">'+icon(c.i)+'</span>'
        +'<button class="del" data-del="'+c.id+'" aria-label="حذف">×</button></div>';
    }).join('');
    return headHTML('اليوم '+ar(n))
      +'<div class="wrdcard">'
      +'<div class="wrddh">اليوم '+ar(n)+' · '+ar(doneOf(n))+'/'+ar(total())+'</div>'
      +pills+rows
      +'<div class="wrdaddtx">أضف عملاً صالحاً يظهر في كل أيام رمضان.</div>'
      +'<div class="wrdadd"><input id="wrdIn" type="text" placeholder="ما هو العمل الصالح؟ مثال: قراءة سورة" autocomplete="off">'
      +'<button id="wrdAdd" type="button">أضف عملاً صالحاً</button></div>'
      +'</div>'
      +'<div class="wrdnote"><div class="tx">هذه لوحة تنظيم شخصية وليست تقويمًا شرعيًا لتثبيت بداية أو نهاية رمضان، ويعتمد الصيام على قرار المستخدم.</div>'
      +'<span class="ic">'+icon('shield')+'</span></div>'
      +reminderHTML();
  }

  function addHTML(){
    var icos=ICOKEYS.map(function(k){
      return '<button class="wrdico'+(k===pickIcon?' on':'')+'" data-ic="'+k+'" aria-label="أيقونة">'+icon(k)+'</button>';
    }).join('');
    return headHTML('أضف عملاً صالحاً')
      +'<div class="wrdcard">'
      +'<div class="wrdfl">اسم العمل</div>'
      +'<input class="wrdin" id="wrdName" type="text" placeholder="مثال: صلاة الجماعة" autocomplete="off" value="'+esc(draft)+'">'
      +'<div class="wrdfl">اختر أيقونة</div>'
      +'<div class="wrdicos">'+icos+'</div>'
      +'<button class="wrdbtn sm" id="wrdSave">حفظ</button>'
      +'</div>';
  }

  function render(){
    var h=host();
    h.innerHTML='<div class="wrdwrap">'+(view==='day'?dayHTML():view==='add'?addHTML():planHTML())+'</div>';
    paintTo(h);
    var b=document.getElementById('wrdBack');
    if(b)b.onclick=function(){
      if(view==='day'){ view='plan' } else if(view==='add'){ view='day' } else { close(); return }
      render();
    };
    Array.prototype.forEach.call(h.querySelectorAll('.wrdcell'),function(c){
      c.onclick=function(){ sel=+c.getAttribute('data-d'); view='day'; render() };
    });
    var pl=document.getElementById('wrdPlan');
    if(pl)pl.onclick=function(){ var o=load(); o.planOn=o.planOn?0:1; save(o); render() };
    var mn=document.getElementById('wrdMinus'), px=document.getElementById('wrdPlus');
    if(mn)mn.onclick=function(){ var o=load(); o.pages=Math.max(1,o.pages-1); save(o); render() };
    if(px)px.onclick=function(){ var o=load(); o.pages=Math.min(20,o.pages+1); save(o); render() };
    Array.prototype.forEach.call(h.querySelectorAll('.wrdpill'),function(p){
      p.onclick=function(){
        var id=p.getAttribute('data-id'), o=load(), d=D(sel||1);
        d[id]=d[id]?0:1; o.days[sel||1]=d; save(o); render();
      };
    });
    Array.prototype.forEach.call(h.querySelectorAll('.wrdrow'),function(r){
      var cid=r.getAttribute('data-cid');
      r.onclick=function(e){
        if(e.target&&e.target.closest&&e.target.closest('[data-del]'))return;
        var o=load(), d=D(sel||1); d.c[cid]=d.c[cid]?0:1; o.days[sel||1]=d; save(o); render();
      };
      var del=r.querySelector('.del');
      if(del)del.onclick=function(e){
        e.stopPropagation();
        var o=load(), id=del.getAttribute('data-del');
        o.custom=o.custom.filter(function(x){ return x.id!==id });
        Object.keys(o.days).forEach(function(k){ if(o.days[k].c)delete o.days[k].c[id] });
        save(o); render();
      };
    });
    var add=document.getElementById('wrdAdd');
    if(add)add.onclick=function(e){ e.stopPropagation(); pickIcon='book'; draft=''; view='add'; render() };
    /* مفاتيح التذكيرات */
    Array.prototype.forEach.call(h.querySelectorAll('[data-tg]'),function(t){
      t.onclick=function(){
        var k=t.getAttribute('data-tg'), o=load();
        o.rem[k]=o.rem[k]?0:1; save(o);
        if(k==='master'&&o.rem.master&&notifState()==='default'){
          try{ Notification.requestPermission().then(function(){ arm(); render() }) }catch(e){}
        } else { arm() }
        render();
      };
    });
    Array.prototype.forEach.call(h.querySelectorAll('[data-when]'),function(t){
      t.onclick=function(){ var o=load(); o.rem.when=t.getAttribute('data-when'); save(o); arm(); render() };
    });
    function notifState(){
      try{ if(!('Notification' in window))return 'unsupported'; return Notification.permission }catch(e){ return 'unsupported' }
    }
    var timers=[];
    function clearTimers(){ timers.forEach(function(t){ try{ clearTimeout(t) }catch(e){} }); timers=[] }
    function arm(){
      try{
        clearTimers();
        if(notifState()!=='granted')return;
        var tm=times(); if(!tm)return;
        var o=load(); if(!o.rem.master)return;
        var now=new Date();
        function mins(s){ var p=String(s||'').split(':'); return (+p[0])*60+(+p[1]) }
        function at(mins0,title,body,on){
          if(!on)return;
          var d=new Date(now.getFullYear(),now.getMonth(),now.getDate(),Math.floor(mins0/60),mins0%60,0);
          if(!(d.getTime()>now.getTime()))return;
          timers.push(setTimeout(function(){ try{ new Notification(title,{body:body}) }catch(e){} },Math.min(d.getTime()-now.getTime(),2147483000)));
        }
        var tgt=mins(tm.maghrib)-(o.rem.when==='before'?30:0);
        at(tgt,'تذكير الإفطار','اقترب موعد الإفطار',o.rem.iftar);
        at(mins(tm.fajr)-30,'تذكير السحور','بقي ثلاثون دقيقة على الفجر',o.rem.suhur);
      }catch(e){}
    }
    var yes=document.getElementById('wrdYes');
    if(yes)yes.onclick=function(){ var o=load(); o.rem.answer='yes'; o.rem.master=1; save(o); render() };
    var nf=document.getElementById('wrdNotif');
    if(nf){ var st=notifState();
      if(st==='denied')nf.textContent='الإشعارات مرفوضة من المتصفح — اسمح بها من إعدادات الموقع لتصل التذكيرات.';
      else if(st==='unsupported')nf.textContent='هذا المتصفح لا يدعم الإشعارات، فالتذكيرات محفوظة هنا فقط.';
      else if(st==='granted'&&load().rem.master)nf.textContent='الإشعارات مسموحة، والتذكير مبني على مواقيت موقعك المحفوظ.';
    }
    /* صفحة الإضافة */
    Array.prototype.forEach.call(h.querySelectorAll('.wrdico'),function(i){
      i.onclick=function(){
        var nm2=document.getElementById('wrdName'); if(nm2)draft=nm2.value;
        pickIcon=i.getAttribute('data-ic');
        Array.prototype.forEach.call(h.querySelectorAll('.wrdico'),function(x){ x.classList.toggle('on',x===i) });
      };
    });
    var nm=document.getElementById('wrdName');
    if(nm)nm.oninput=function(){ draft=nm.value };
    var sv=document.getElementById('wrdSave');
    if(sv)sv.onclick=function(){
      var inp=document.getElementById('wrdName');
      var v=((inp&&inp.value)||draft||'').trim(); if(!v)return;
      var o=load(); o.custom.push({id:'c'+Date.now(),t:v.slice(0,60),i:pickIcon}); save(o);
      draft=''; view='day'; render();
    };
    try{ h.scrollTop=0 }catch(e){}
  }

  function open(){ cssOnce(); host(); view='plan'; render(); try{ window.scrollTo(0,0) }catch(e){} }

  /* تسمية البلاطة: «خطة رمضان» بدل «رمضان» */
  function renameTile(){
    try{
      var cards=document.querySelectorAll('#h57 .grid .card');
      Array.prototype.forEach.call(cards,function(c){
        var lb=c.querySelector('.v82lb'), ct=c.querySelector('.ct');
        var t=lb?String(lb.textContent).trim():(ct?String(ct.textContent).trim():'');
        if(t!=='رمضان'&&t!=='خطة رمضان')return;
        if(c.hasAttribute('data-sec'))c.removeAttribute('data-sec');
        c.setAttribute('data-board','ramadan');
        if(ct&&ct.textContent.trim()!=='خطة رمضان')ct.textContent='خطة رمضان';
        if(lb&&lb.textContent.trim()!=='خطة رمضان')lb.textContent='خطة رمضان';
      });
    }catch(e){}
  }
  renameTile(); setInterval(renameTile,700);
  try{ new MutationObserver(renameTile).observe(document.body,{childList:true,subtree:true}) }catch(e){}

  function rmdTile(t){
    if(!t||!t.closest)return null;
    var c=t.closest('#h57 .card'); if(!c)return null;
    if(c.getAttribute('data-board')==='ramadan')return c;
    var lb=c.querySelector('.v82lb')||c.querySelector('.ct');
    if(lb){ var s=String(lb.textContent).trim(); if(s==='رمضان'||s==='خطة رمضان')return c }
    return null;
  }
  document.addEventListener('click',function(e){
    if(e.target&&e.target.closest&&e.target.closest('#wrd'))return;
    var c=rmdTile(e.target); if(!c)return;
    e.preventDefault(); e.stopPropagation(); if(e.stopImmediatePropagation)e.stopImmediatePropagation();
    open();
  },true);

  function wrapSec(){
    try{
      if(window.openSec&&!window.openSec.__wrd){
        var o=window.openSec;
        var w=function(k){ if(k==='ramadan'){ try{ open(); return }catch(e){} } return o.apply(this,arguments) };
        w.__wrd=1; w.__rmd=1; window.openSec=w;
      }
      if(window.ramadanDay&&!window.ramadanDay.__wrd){
        var rd=function(){ try{ open(); return }catch(e){} };
        rd.__wrd=1; window.ramadanDay=rd;
      }
    }catch(e){}
  }
  wrapSec(); setInterval(wrapSec,500); setTimeout(wrapSec,200);

  window.wirdDay=open;
})();
