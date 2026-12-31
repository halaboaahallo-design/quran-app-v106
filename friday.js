/* v90: شاشة «يوم الجمعة» — تقرأ friday.json، وكل بند بيظهر بمصدره ودرجته.
   الدخول للعرض: index.html?friday=1 — ما في أي زر على الرئيسية لسه. */
(function(){
  var D=null;
  function esc(s){return String(s==null?'':s).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
  function paint(){
    var app=document.getElementById('app'); if(!app) return;
    if(!D){ fetch('friday.json?v=v90').then(function(r){return r.json()}).then(function(j){D=j;paint()}).catch(function(){}); return }
    try{ document.body.classList.remove('h57on'); document.body.classList.add('h57off','frdopen') }catch(e){}
    var h='<div class="frdhead"><b>يوم الجمعة</b><span class="frdsub2">من ليلة الخميس إلى الصلاة</span></div>';
    D.sections.forEach(function(s){
      h+='<div class="frdsec"><h4>'+esc(s.t)+(s.sub?'<i>'+esc(s.sub)+'</i>':'')+'</h4>';
      s.items.forEach(function(it){
        h+='<div class="frdcard"><div class="frdt">'+esc(it.t)+'</div>'+
           (it.x?'<div class="frdx">'+esc(it.x)+'</div>':'')+
           (it.n?'<div class="frdn">'+esc(it.n)+'</div>':'')+
           '<div class="frds"><span class="frdg">'+esc(it.g)+'</span><span>'+esc(it.s)+'</span></div></div>';
      });
      h+='</div>';
    });
    app.innerHTML=h; window.scrollTo(0,0);
  }
  window.fridayDay=paint;
  function boot(){ if(/[?&]friday=1/.test(location.search)) setTimeout(paint,80) }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
