/* v93: قايمة القرّاء جوّا لوحة تشغيل المصحف — اختيار بس، بلا أي لمس للمشغّل.
   القايمة واحدة (٣٠٢ من reciters.json) وبتُحفظ في rkey لأنها هي اللي بتشغّل السورة كاملة.
   ولو القارئ المختار موجود كمان في قايمة الآية (العشرة)، نفس الاختيار بيتنسخ لـfa_rc عشان
   مشغّل الآية يمشي معاه. لو مش موجود، fa_rc بيفضل على آخر اختيار — من غير رسالة ولا تغيير خفي. */
(function(){
  if(window.__recPick)return; window.__recPick=1;
  var ALL=null, sheet=null;
  function rk(r){return r.n+'|'+r.r+'|'+r.s}
  /* خريطة العشرة (EveryAyah) — مطابقة بالاسم والرواية والنمط */
  var MAP={
    'عبدالباسط عبدالصمد|حفص عن عاصم|مرتّل':'Abdul_Basit_Murattal_192kbps',
    'عبدالباسط عبدالصمد|حفص عن عاصم|مجوّد':'Abdul_Basit_Mujawwad_128kbps',
    'مشاري العفاسي|حفص عن عاصم|مرتّل':'Alafasy_128kbps',
    'محمود خليل الحصري|حفص عن عاصم|مجوّد':'Husary_128kbps',
    'محمود خليل الحصري|حفص عن عاصم|مرتّل':'Husary_128kbps',
    'علي بن عبدالرحمن الحذيفي|حفص عن عاصم|مرتّل':'Hudhaify_128kbps',
    'عبدالرحمن السديس|حفص عن عاصم|مرتّل':'Abdurrahmaan_As-Sudais_192kbps',
    'شيخ أبو بكر الشاطري|حفص عن عاصم|مرتّل':'Abu_Bakr_Ash-Shaatree_128kbps',
    'ماهر المعيقلي|حفص عن عاصم|مرتّل':'MaherAlMuaiqly128kbps',
    'هاني الرفاعي|حفص عن عاصم|مرتّل':'Hani_Rifai_192kbps',
    'أحمد بن علي العجمي|حفص عن عاصم|مرتّل':'Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net'
  };
  function load(){ if(ALL)return Promise.resolve(ALL);
    return fetch('reciters.json').then(function(r){return r.json()}).then(function(d){ALL=d;return d}) }
  function curOf(R){ var k=null; try{k=localStorage.getItem('rkey')}catch(e){}
    return R.filter(function(r){return rk(r)===k})[0]
      || R.filter(function(r){return r.n==='مشاري العفاسي'&&r.s==='مرتّل'&&(r.r||'').indexOf('حفص')===0})[0]
      || R[0]; }
  function chipTxt(r){ return r?('القارئ: '+r.n):'القارئ' }
  function paintChip(){ if(!ALL)return; var r=curOf(ALL), b=document.getElementById('pbRec');
    if(!b)return; var t=chipTxt(r); if(b.textContent!==t)b.textContent=t;
    b.title=r?(r.n+(r.r?' · '+r.r:'')+(r.s?' · '+r.s:'')):''; }
  function css(){
    if(document.getElementById('recPickCss'))return;
    var s=document.createElement('style'); s.id='recPickCss';
    s.textContent=[
      '#pbar .pl>#pbRec{flex:0 1 auto!important;max-width:40%!important;min-width:0!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;background:transparent;',
      ' border:1px solid var(--ac,#e8ba4b);color:inherit;border-radius:8px;padding:1px 6px;font:600 11px/1.5 Cairo,system-ui,sans-serif;',
      ' min-height:24px;margin-inline-start:6px;box-sizing:border-box}',
      '#pbar .pl>#pbS{flex:0 0 auto!important;min-width:max-content!important;white-space:nowrap!important}',
      '#recSheetBack{position:fixed;inset:0;z-index:9998;background:rgba(0,0,0,.45);display:flex;align-items:flex-end}',
      '#recSheet{width:100%;max-height:72vh;background:#0b3a2c;border-radius:20px 20px 0 0;border-top:1px solid rgba(232,186,75,.55);',
      ' padding:12px 12px 18px;box-sizing:border-box;display:flex;flex-direction:column;font-family:Cairo,system-ui,sans-serif}',
      'body.pd #recSheet{background:#fbf6e6;color:#1b2a20}',
      '#recSheet .rch{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;font-weight:700;font-size:16px;color:#f3d77a}',
      'body.pd #recSheet .rch{color:#6b5115}',
      '#recSheet .rcx{background:#0f4a38;color:#f3d77a;border:1px solid rgba(232,186,75,.5);border-radius:10px;padding:6px 12px;font-family:inherit;font-size:13px;min-height:34px}',
      'body.pd #recSheet .rcx{background:#fffaf0;color:#1b2a20;border-color:#a67c1f}',
      '#recSheet input{width:100%;height:44px;border-radius:12px;border:1px solid rgba(232,186,75,.45);background:#0f4a38;color:#fff;',
      ' font-family:inherit;font-size:15px;padding:0 12px;box-sizing:border-box;margin-bottom:10px}',
      'body.pd #recSheet input{background:#fffaf0;color:#1b2a20;border-color:#a67c1f}',
      '#recList{overflow-y:auto;-webkit-overflow-scrolling:touch}',
      '#recList .rrow{display:flex;align-items:center;gap:10px;padding:11px 6px;border-bottom:1px solid rgba(232,186,75,.16);min-height:44px}',
      '#recList .rrow b{flex:1;font-size:15px;font-weight:500}',
      '#recList .rrow.on b{color:#f3d77a;font-weight:700}',
      'body.pd #recList .rrow.on b{color:#6b5115}',
      '#recList .rrow i{font-style:normal;font-size:12px;opacity:.75}'
    ].join('');
    document.head.appendChild(s);
  }
  function openSheet(){
    load().then(function(R){
      css();
      if(sheet){sheet.parentNode&&sheet.parentNode.removeChild(sheet)}
      var back=document.createElement('div'); back.id='recSheetBack';
      var sh=document.createElement('div'); sh.id='recSheet';
      sh.innerHTML='<div class="rch"><span>القارئ</span><button class="rcx" id="recClose">إغلاق</button></div>'+
        '<input id="recQ" placeholder="ابحث عن قارئ">'+
        '<div id="recList"></div>';
      back.appendChild(sh); document.body.appendChild(back); sheet=back;
      var list=sh.querySelector('#recList'), q=sh.querySelector('#recQ');
      var cur=curOf(R);
      function row(r){ var on=rk(r)===rk(cur);
        return '<div class="rrow'+(on?' on':'')+'" data-k="'+rk(r).replace(/"/g,'&quot;')+'"><b>'+r.n+'</b><i>'+
          (r.r||'')+(r.s?' · '+r.s:'')+'</i>'+(on?'<span style="color:#f3d77a">✓</span>':'')+'</div>' }
      function draw(){ var v=q.value.trim();
        list.innerHTML=R.filter(function(r){return !v||r.n.indexOf(v)>=0}).slice(0,80).map(row).join('') }
      draw();
      /* القايمة بتفتح على القارئ المختار مش على أول اسم */
      try{ var on=list.querySelector('.rrow.on'); if(on&&on.scrollIntoView) on.scrollIntoView({block:'center'}) }catch(e){}
      q.oninput=draw;
      list.onclick=function(e){
        var el=e.target.closest?e.target.closest('.rrow'):null; if(!el)return;
        var k=el.dataset.k, r=R.filter(function(x){return rk(x)===k})[0]; if(!r)return;
        try{localStorage.setItem('rkey',k)}catch(e2){}
        var id=MAP[k]; if(id){try{localStorage.setItem('fa_rc',id)}catch(e3){}}
        cur=r; paintChip(); close();
      };
      sh.querySelector('#recClose').onclick=close;
      back.onclick=function(e){ if(e.target===back)close() };
      function close(){ if(sheet){sheet.parentNode&&sheet.parentNode.removeChild(sheet);sheet=null} }
    });
  }
  function mount(){
    css();
    var pl=document.querySelector('#pbar .pl');
    if(pl&&!document.getElementById('pbRec')){
      var b=document.createElement('button'); b.id='pbRec'; b.type='button'; b.textContent='القارئ';
      b.onclick=function(e){ e.stopPropagation(); openSheet() };
      var t=pl.querySelector('#pbT');
      if(t&&t.parentNode===pl) pl.insertBefore(b,t.nextSibling); else pl.appendChild(b);
      load().then(paintChip);
    }
    if(ALL)paintChip();
  }
  try{new MutationObserver(function(){mount()}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
  setInterval(mount,700);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
