/* v90: «ذكر يوم الجمعة» — بطاقة مجموعة جوّا شاشة الأذكار جنب الصباح والمساء،
   بنفس إطار بطاقة المجموعة. النصوص من friday.json وكل بند بمصدره ودرجته. */
(function(){
  var DK='frd.dk.v1';
  function today(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
  function load(){try{var o=JSON.parse(localStorage.getItem(DK)||'{}');if(o.date!==today())o={date:today(),items:{}};return o}catch(e){return {date:today(),items:{}}}}
  function save(o){try{localStorage.setItem(DK,JSON.stringify(o))}catch(e){}}
  function esc(s){return String(s==null?'':s).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
  var D=null;
  function data(cb){ if(D)return cb(D); fetch('friday.json?v=v90').then(function(r){return r.json()}).then(function(j){D=j;cb(D)}).catch(function(){}) }

  function openScreen(){
    data(function(j){
      var items=(j.dhikr||[]), st=load();
      var app=document.getElementById('app'); if(!app)return;
      try{ document.body.classList.remove('h57on'); document.body.classList.add('h57off','frdopen') }catch(e){}
      var h='<div class="frdhead"><b>ذكر يوم الجمعة</b></div>';
      items.forEach(function(it){
        h+='<div class="frdcard frddk" data-id="'+esc(it.id)+'"><div class="frdt">'+esc(it.t)+'</div>'+
           '<div class="frdx">'+esc(it.x)+'</div>'+
           (it.n?'<div class="frdn">'+esc(it.n)+'</div>':'')+
           '<div class="frds"><span class="frdg">'+esc(it.g)+'</span><span>'+esc(it.s)+'</span></div>'+
           '<button class="frddone'+(st.items[it.id]?' on':'')+'" type="button">'+(st.items[it.id]?'تم ✓':'علّم إن قرأته')+'</button></div>';
      });
      app.innerHTML=h; window.scrollTo(0,0);
      app.querySelectorAll('.frddone').forEach(function(b){
        b.onclick=function(e){ e.stopPropagation();
          var card=b.closest('.frdcard'), id=card.getAttribute('data-id'), s=load();
          s.items[id]=!s.items[id]; save(s);
          b.classList.toggle('on',!!s.items[id]); b.textContent=s.items[id]?'تم ✓':'علّم إن قرأته';
        };
      });
    });
  }
  window.fridayDhikr=openScreen;

  function inject(){
    var wrap=document.querySelector('.adcards'); if(!wrap)return;
    if(document.getElementById('frdAdkCard'))return;
    var cards=wrap.querySelectorAll('.adcard'); if(cards.length<2)return;
    data(function(j){
      if(document.getElementById('frdAdkCard'))return;
      var n=(j.dhikr||[]).length;
      var el=document.createElement('div');
      el.className='card adcard still'; el.id='frdAdkCard';
      el.innerHTML='<div class="adinfo"><b>ذكر يوم الجمعة</b><span>'+String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]})+' بنود · بمصادرها</span></div>'+
        '<div class="adrow"><button class="btn adb pri" type="button"><span>افتح</span></button></div>';
      el.querySelector('button').onclick=function(e){ e.stopPropagation(); openScreen() };
      var cur=wrap.querySelectorAll('.adcard');
      (cur[1]||cur[cur.length-1]).after(el);
    });
  }
  function boot(){
    inject();
    try{ new MutationObserver(function(){ if(!document.getElementById('frdAdkCard')) inject() })
      .observe(document.getElementById('app')||document.body,{childList:true,subtree:true}) }catch(e){}
    setInterval(inject,1200);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
