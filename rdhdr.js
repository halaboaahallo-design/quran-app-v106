/* v91: شريط أعلى صفحة المصحف — الجزء يمين، اسم السورة شمال، ورقم الصفحة في الوسط،
   وتحته زخرفة رفيعة. شريط فقط، مش إطار كامل، فالآيات ما تتضيّقش من الجناب.
   كان `html.rd .mframe.q .mhead/.tabR/.tabL/.mpn` مخفيًّا في القارئ، فالصفحة تبدأ بالآيات
   بلا أي شيء يقول للمستخدم هو في أي جزء وأي سورة وأي صفحة.
   الشريط مستقل عن شريط الأدوات وعن الإخفاء بالضغط (rdbh): بيظهر من أول فتح للصفحة. */
(function(){
  var SH=30, OH=10, H=SH+OH, el=null;
  function ar(x){return String(x).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]});}
  function clean(t){return (t||'').replace(/\s+/g,' ').split('·')[0].trim();}
  function typeOf(t){var m=/\s·\s*([^\s]+)\s*$/.exec((t||'').replace(/\s+/g,' '));return m?m[1]:'';}
  function val(){
    var f=document.querySelector('.mframe.q');
    if(!f)return null;
    var mh=f.querySelector('.mhead');
    var s1=mh?mh.querySelector('span:first-child'):null;
    var s2=mh?mh.querySelector('span:last-child'):null;
    var tr=f.querySelector('.tabR b'), tl=f.querySelector('.tabL b');
    var mpn=f.querySelector('.mpn');
    var pg=f.getAttribute('data-pg')||'';
    var raw=(s1?s1.textContent:'')||'';
    var name=clean(raw);
    var type=typeOf(raw);
    var juz=(tl?tl.textContent:(s2?s2.textContent:'')).trim();
    var page=(mpn?mpn.textContent:'').trim();
    if(!page&&pg)page=ar(pg);
    if(!name&&!juz&&!page)return null;
    return {name:name,type:type,juz:juz,page:page};
  }
  function css(){
    if(document.getElementById('rdhdrCss'))return;
    var s=document.createElement('style');s.id='rdhdrCss';
    s.textContent=[
      '#rdhdr{position:fixed;left:0;right:0;top:0;z-index:90;display:none;box-sizing:border-box;',
      ' height:calc('+SH+'px + env(safe-area-inset-top));padding-top:env(safe-area-inset-top);',
      ' align-items:center;justify-content:space-between;gap:8px;direction:rtl;pointer-events:none;',
      ' padding-left:calc(env(safe-area-inset-left) + 16px);padding-right:calc(env(safe-area-inset-right) + 16px);',
      ' font:700 12.5px/1 Cairo,system-ui,sans-serif;letter-spacing:normal;background:transparent;',
      ' border-bottom:1px solid rgba(232,186,75,.42)}',
      '#rdhdr.on{display:flex}',
      '#rdhdr .rh{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '#rdhdr .rh.j{flex:0 0 auto;min-width:56px;text-align:right}',
      '#rdhdr .rh.p{flex:0 0 auto;min-width:46px;text-align:center;opacity:.95}',
      '#rdhdr .rh.n{flex:1 1 auto;min-width:0;text-align:left}',
      '#rdhdr .rh.n i{font-style:normal;font-weight:600;font-size:10.5px;opacity:.8;margin-right:6px}',
      /* الزخرفة: خط ذهبي رفيع وفصّ في النص */
      '#rdhor{position:fixed;left:0;right:0;top:calc('+SH+'px + env(safe-area-inset-top));height:'+OH+'px;',
      ' z-index:90;display:none;align-items:center;justify-content:center;pointer-events:none;',
      ' background:linear-gradient(90deg,transparent 0,rgba(232,186,75,.55) 14%,rgba(232,186,75,.55) 43%,transparent 43%,transparent 57%,rgba(232,186,75,.55) 57%,rgba(232,186,75,.55) 86%,transparent 100%) center/100% 1px no-repeat}',
      '#rdhor.on{display:flex}',
      '#rdhor b{width:7px;height:7px;background:transparent;border:1px solid #e8ba4b;transform:rotate(45deg);',
      ' box-shadow:0 0 0 2px rgba(0,0,0,.18)}',
      'body.pg #rdhdr,body.pp #rdhdr,body.pn #rdhdr{color:#f3d77a}',
      'body.pg #rdhor b,body.pp #rdhor b,body.pn #rdhor b{border-color:#e8ba4b}',
      'body.pd #rdhdr,body.pe #rdhdr{color:#6b5115;border-bottom-color:rgba(138,106,28,.45)}',
      'body.pd #rdhor{background-image:linear-gradient(90deg,transparent 0,rgba(138,106,28,.5) 14%,rgba(138,106,28,.5) 43%,transparent 43%,transparent 57%,rgba(138,106,28,.5) 57%,rgba(138,106,28,.5) 86%,transparent 100%)}',
      'body.pd #rdhor b{border-color:#8a6a1c}',
      /* الورقة بتنزل تحت الشريط والزخرفة بدل ما تتغطّى، وشريط الأدوات بيقعد تحتهما */
      'html.rd body .mframe.q{top:calc('+H+'px + env(safe-area-inset-top))!important;',
      ' height:calc(100dvh - '+H+'px - env(safe-area-inset-top))!important;max-height:calc(100dvh - '+H+'px - env(safe-area-inset-top))!important}',
      'html.rd body .mframe.q.mimgp.mimgp{top:calc('+H+'px + env(safe-area-inset-top))!important;',
      ' height:calc(100dvh - '+H+'px - env(safe-area-inset-top))!important}',
    ].join('');
    (document.body||document.head).appendChild(s);
  }
  function paint(){
    var v=val();
    if(!v){if(el)el.classList.remove('on');var o0=document.getElementById('rdhor');if(o0)o0.classList.remove('on');return;}
    if(!el){
      el=document.createElement('div');el.id='rdhdr';
      el.innerHTML='<span class="rh j"></span><span class="rh p"></span><span class="rh n"></span>';
      document.body.appendChild(el);
      var o=document.createElement('div');o.id='rdhor';o.innerHTML='<b></b>';
      document.body.appendChild(o);
    }
    var j=el.querySelector('.j'),p=el.querySelector('.p'),n=el.querySelector('.n');
    if(j.textContent!==v.juz)j.textContent=v.juz;
    var pt='ص '+v.page; if(p.textContent!==pt)p.textContent=pt;
    var nt=v.name+(v.type?'<i>'+v.type+'</i>':'');
    if(n.innerHTML!==nt)n.innerHTML=nt;
    el.classList.add('on');
    var o=document.getElementById('rdhor');if(o)o.classList.add('on');
  }
  function tick(){
    var bar=document.getElementById('rdbar');
    if(bar&&document.documentElement.classList.contains('rd')){
      var hid=document.documentElement.classList.contains('rdbh');
      if(hid){if(bar.style.getPropertyValue('margin-top'))bar.style.removeProperty('margin-top');}
      else bar.style.setProperty('margin-top','calc('+H+'px + env(safe-area-inset-top))','important');
    }
    if(!document.documentElement.classList.contains('rd')){if(el)el.classList.remove('on');var o=document.getElementById('rdhor');if(o)o.classList.remove('on');return;}
    css();paint();
  }
  setInterval(tick,300);
  try{new MutationObserver(tick).observe(document.documentElement,{attributes:true,attributeFilter:['class']})}catch(e){}
  document.addEventListener('click',function(){setTimeout(tick,60)},true);
  document.addEventListener('touchend',function(){setTimeout(tick,60)},true);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tick);else tick();
})();
