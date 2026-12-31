/* v89y: لوحة يوم رمضان — حالة اليوم محفوظة محليًا، بلا سيرفر وبلا حساب. */
(function(){
  var K='rmd.day.v1', HIST='rmd.hist.v1';
  function today(){ var d=new Date(); return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2) }
  function load(){ try{ var o=JSON.parse(localStorage.getItem(K)||'{}'); if(o.date!==today()) o={date:today(),items:{}}; return o }catch(e){ return {date:today(),items:{}} } }
  function save(o){ try{ localStorage.setItem(K,JSON.stringify(o)) }catch(e){} }
  function hist(){ try{ return JSON.parse(localStorage.getItem(HIST)||'{}') }catch(e){ return {} } }
  var AR='٠١٢٣٤٥٦٧٨٩';
  function AR2(n){ return String(n).replace(/[0-9]/g,function(d){return AR[+d]}) }

  /* الصلوات: لكل صلاة علامتين — صلّيتها / صلّيتها جماعة */
  var PRAYERS=[['fajr','الفجر'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء'],['tarawih','التراويح']];
  var GROUPS=[
    ['النوافل',[['qiyam','قيام الليل',8],['tahajjud','التهجد',8]]],
    ['الختمة',[['wird','ورد القرآن اليومي',20]]],
    ['الأذكار',[['sabah','أذكار الصباح',1],['masa','أذكار المساء',1]]],
    ['العشر الأواخر',[['ashr','ورد العشر الأواخر',1],['itikaf','الاعتكاف',1]]],
    ['الزكاة والصدقة',[['zakat','زكاة الفطر',1],['sadaqa','صدقة',1]]],
    ['صلاة العيد',[['eid','صلاة العيد والتكبيرات',1]]],
    ['أعمال الخير',[['rahim','صلة رحم',1],['marid','عيادة مريض',1],['mufatir','إفطار صائم',1],['miskin','إطعام مسكين',1],['musada','مساعدة محتاج',1],['wird2','ورد إضافي',1]]]
  ];
  /* v89b: التاريخ الهجري من نفس مصدر التطبيق (Intl islamic-umalqura) — مفيش localStorage
     ومفيش تاريخ بداية ثابت. برّه رمضان اللوحة بتقول الحالة صريحة بدل رقم. */
  function hijAt(dt){
    try{
      var o={};
      new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric'})
        .formatToParts(dt).forEach(function(x){ if(x.type!=='literal') o[x.type]=x.value; });
      if(!o.day||!o.month) return null;
      return {d:+o.day,m:+o.month,y:+o.year};
    }catch(e){ return null }
  }
  function hij(){ return hijAt(new Date()) }
  function hijLabel(){
    try{ return new Intl.DateTimeFormat('ar-EG-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(new Date()) }catch(e){ return '' }
  }
  function daysToRamadan(){
    var t=new Date();
    for(var i=0;i<400;i++){ var h=hijAt(new Date(t.getTime()+i*86400000)); if(h&&h.m===9) return i }
    return null;
  }
  function dayNo(){ var h=hij(); return (h&&h.m===9)?h.d:null }
  function allIds(){ var a=[]; GROUPS.forEach(function(g){g[1].forEach(function(it){a.push(it[0])})}); PRAYERS.forEach(function(p){a.push('p_'+p[0])}); return a }

  /* تذكير زكاة الفطر: من ٧ أيام قبل العيد لحد صلاة العيد.
     رمضان ٢٩ أو ٣٠ يومًا، فبنقول «باقي N يوم» على أساس ٣٠، وبنعرض من يوم ٢٣. */
  function zakatInfo(){
    var h=hij(); if(!h) return null;
    if(h.month===9){ var d=+h.day; if(d>=23) return {left:30-d, eid:false} ; return null }
    if(h.month===10&&+h.day===1){ var now=new Date(); if(now.getHours()<12) return {left:0,eid:true} }
    return null;
  }

  function congCount(){ var s=load(), n=0; PRAYERS.forEach(function(p){ var c=s.items['p_'+p[0]]; if(c&&c.j) n++ }); return n }
  function congMonth(){ var h=hist(), n=0, me=today().slice(0,7); for(var k in h){ if(k.slice(0,7)===me&&h[k]&&h[k].j) n+=h[k].j } return n }

  function stamp(s){
    var h=hist(), d=0, p=0;
    GROUPS.forEach(function(g){g[1].forEach(function(it){ if((s.items[it[0]]||{}).done) d++ })});
    PRAYERS.forEach(function(x){ if((s.items['p_'+x[0]]||{}).done) p++ });
    var t=0; GROUPS.forEach(function(g){t+=g[1].length}); t+=PRAYERS.length;
    var j=0; PRAYERS.forEach(function(x){ if((s.items['p_'+x[0]]||{}).j) j++ });
    h[s.date]={done:d+p,total:t,j:j};
    try{ localStorage.setItem(HIST,JSON.stringify(h)) }catch(e){}
  }

  var VIEW='rmd.view.v1';
  function view(){ try{ return localStorage.getItem(VIEW)==='month'?'month':'day' }catch(e){ return 'day' } }
  function setView(v){ try{ localStorage.setItem(VIEW,v) }catch(e){} render() }
  function monthCells(){
    var h=hist(), now=new Date(), y=now.getFullYear(), mo=('0'+(now.getMonth()+1)).slice(-2);
    var dn=dayNo()||0, out=[];
    for(var d=1;d<=30;d++){
      var key=y+'-'+mo+'-'+('0'+d).slice(-2), e=h[key], pct=e&&e.total?Math.round(e.done/e.total*100):0;
      out.push({d:d,pct:pct,today:d===dn,done:e?e.done:0,total:e?e.total:0});
    }
    return out;
  }
  function monthHTML(){
    var c=monthCells(), full=0, part=0;
    c.forEach(function(x){ if(x.pct>=100)full++; else if(x.pct>0)part++ });
    /* v90: الحالة بقت بارتفاع تعبئة من تحت (أوضح من تدرّجين ذهبيين متشابهين)،
       واليوم الكامل بياخد علامة ✓ بدل النسبة. */
    var cells=c.map(function(x){
      var cls=x.pct>=100?'f':(x.pct>=50?'h':(x.pct>0?'q':'z'));
      return '<div class="rmdcell '+cls+(x.today?' today':'')+'" data-d="'+x.d+'">'+
             '<span class="rmdfill" style="height:'+x.pct+'%"></span>'+
             '<b>'+AR2(x.d)+'</b>'+
             (x.pct>=100?'<i>✓</i>':(x.pct>0?'<i>'+AR2(x.pct)+'٪</i>':''))+'</div>';
    }).join('');
    return '<div class="rmdhead"><b>شهر رمضان</b><span class="rmdpct">'+AR2(full)+' يوم كامل</span></div>'+
      '<div class="rmdsub">'+AR2(full)+' يوم كامل · '+AR2(part)+' يوم جزئي · من '+AR2(30)+'</div>'+
      '<div class="rmdgrid">'+cells+'</div>'+
      '<div class="rmdleg"><span class="z">فاضي</span><span class="q">١–٤٩٪</span><span class="h">٥٠–٩٩٪</span><span class="f">كامل</span></div>';
  }
  function render(){
    var st=load(), app=document.getElementById('app'); if(!app) return;
    if(view()==='month'&&dayNo()===null){ try{localStorage.setItem(VIEW,'day')}catch(e){} }
    if(view()==='month'){
      app.innerHTML='<div class="rmdtabs"><button data-v="day">اليوم</button><button data-v="month" class="on">الشهر</button></div>'+monthHTML();
      app.querySelectorAll('.rmdtabs button').forEach(function(b){ b.onclick=function(e){ e.stopPropagation(); setView(b.dataset.v) } });
      return;
    }
    var total=0, done=0;
    var rows=[];
    /* الصلوات أولًا بعد الصيام */
    function sec(title){ rows.push('<div class="rmdsec"><h4>'+title+'</h4></div>') }
    function counterRow(id,name,goal){
      var cur=st.items[id]||{n:0,done:false};
      total++; if(cur.done) done++;
      rows.push('<div class="rmdrow" data-id="'+id+'" data-goal="'+goal+'">'+
        '<button class="rmdchk'+(cur.done?' on':'')+'" aria-label="تمّ">✓</button>'+
        '<span class="rmdname">'+name+'</span>'+
        '<span class="rmdct"><button class="rmdminus">−</button><b>'+AR2(cur.n)+'</b><button class="rmdplus">+</button></span>'+
        '<span class="rmdgoal">/ '+AR2(goal)+'</span></div>');
    }
    function prayRow(id,name){
      var cur=st.items['p_'+id]||{done:false,j:false};
      total++; if(cur.done) done++;
      rows.push('<div class="rmdrow rmdpray" data-pid="'+id+'">'+
        '<span class="rmdname">'+name+'</span>'+
        '<button class="rmdchip p'+(cur.done?' on':'')+'" data-m="p">صلّيتها</button>'+
        '<button class="rmdchip j'+(cur.j?' on':'')+'" data-m="j">جماعة</button></div>');
    }
    sec('الصلوات'); PRAYERS.forEach(function(p){ prayRow(p[0],p[1]) });
    for(var i=0;i<GROUPS.length;i++){ sec(GROUPS[i][0]); GROUPS[i][1].forEach(function(it){ counterRow(it[0],it[1],it[2]) }) }

    var pct=total?Math.round(done/total*100):0, dn=dayNo();
    var inRamadan=(dn!==null);
    var dleft=inRamadan?0:daysToRamadan();
    var z=zakatInfo(), banner='';
    if(z){
      /* TODO(source): سطر الإسناد بيتضاف هنا لما يوصل المرجع الموثّق (اسم الكتاب + النسخة + الصفحة).
         ممنوع يتكتب من الذاكرة أو من ملف مش متأكد منه. */
      banner='<div class="rmdzak"><b>زكاة الفطر</b><span>'+
        (z.eid?'اليوم صلاة العيد — أخرجها قبل الصلاة':'باقي '+AR2(z.left)+' يوم على العيد')+
        '</span><i>تُخرج قبل صلاة العيد</i></div>';
    }
    var cj=congCount(), cm=congMonth();
    app.innerHTML=(inRamadan?'<div class="rmdtabs"><button data-v="day" class="on">اليوم</button><button data-v="month">الشهر</button></div>':'')+banner+
      '<div class="rmdhead"><b>'+(inRamadan?('يوم '+AR2(dn)+' من رمضان'):'رمضان لم يبدأ بعد')+'</b>'+(inRamadan?('<span class="rmdpct">'+AR2(pct)+'٪</span>'):'')+'</div>'+
      (inRamadan?'':('<div class="rmdpre">'+
         '<span class="pvchip">معاينة</span>'+
         '<span class="pvtx">'+(dleft!==null?('باقي '+AR2(dleft)+' يوم على رمضان'):'')+'</span>'+
         '<span class="pvdt">'+(hijLabel()||'')+'</span></div>'))+
      (inRamadan?('<div class="rmdbar"><i style="width:'+pct+'%"></i></div>'):'')+
      '<div class="rmdsub">خلّصت '+AR2(done)+' من '+AR2(total)+' بند النهاردة</div>'+
      '<div class="rmdcong"><span>جماعة النهاردة <b>'+AR2(cj)+'</b></span><span>جماعة الشهر <b>'+AR2(cm)+'</b></span></div>'+
      rows.join('');

    function top(){
      try{
        var s=load(), t=0, d=0, j=0;
        GROUPS.forEach(function(g){g[1].forEach(function(it){t++; if((s.items[it[0]]||{}).done)d++})});
        PRAYERS.forEach(function(x){ t++; var c=s.items['p_'+x[0]]||{}; if(c.done)d++; if(c.j)j++ });
        var p=t?Math.round(d/t*100):0;
        var bar=app.querySelector('.rmdbar i'); if(bar)bar.style.width=p+'%';
        var pc=app.querySelector('.rmdpct'); if(pc)pc.textContent=AR2(p)+'٪';
        var sb=app.querySelector('.rmdsub'); if(sb)sb.textContent='خلّصت '+AR2(d)+' من '+AR2(t)+' بند النهاردة';
        var c1=app.querySelector('.rmdcong span:nth-child(1) b'); if(c1)c1.textContent=AR2(j);
        stamp(s);
        var c2=app.querySelector('.rmdcong span:nth-child(2) b'); if(c2)c2.textContent=AR2(congMonth());
      }catch(e){}
    }

    app.querySelectorAll('.rmdrow[data-id]').forEach(function(r){
      var id=r.dataset.id, goal=+r.dataset.goal;
      function paint(){ var s=load(), cur=s.items[id]||{n:0,done:false};
        r.querySelector('.rmdct b').textContent=AR2(cur.n);
        r.querySelector('.rmdchk').classList.toggle('on',!!cur.done); top(); }
      function bump(d){
        var s=load(), cur=s.items[id]||{n:0,done:false};
        cur.n=Math.max(0,Math.min(goal,cur.n+d));
        if(cur.n>=goal) cur.done=true;
        s.items[id]=cur; save(s); paint();
      }
      r.querySelector('.rmdplus').onclick=function(e){e.stopPropagation();bump(1)};
      r.querySelector('.rmdminus').onclick=function(e){e.stopPropagation();bump(-1)};
      r.querySelector('.rmdchk').onclick=function(e){e.stopPropagation();
        var s=load(), cur=s.items[id]||{n:0,done:false}; cur.done=!cur.done; if(cur.done&&cur.n<goal)cur.n=goal;
        s.items[id]=cur; save(s); paint()};
    });

    app.querySelectorAll('.rmdpray').forEach(function(r){
      var id='p_'+r.dataset.pid;
      var bp=r.querySelector('.rmdchip.p'), bj=r.querySelector('.rmdchip.j');
      function paint(){ var s=load(), cur=s.items[id]||{done:false,j:false};
        bp.classList.toggle('on',!!cur.done); bj.classList.toggle('on',!!cur.j); top(); }
      bp.onclick=function(e){ e.stopPropagation(); var s=load(), cur=s.items[id]||{done:false,j:false};
        cur.done=!cur.done; if(!cur.done) cur.j=false; s.items[id]=cur; save(s); paint() };
      bj.onclick=function(e){ e.stopPropagation(); var s=load(), cur=s.items[id]||{done:false,j:false};
        cur.j=!cur.j; if(cur.j) cur.done=true; s.items[id]=cur; save(s); paint() };
    });
    app.querySelectorAll('.rmdtabs button').forEach(function(b){ b.onclick=function(e){ e.stopPropagation(); setView(b.dataset.v) } });
    top();
  }
  window.ramadanDay=function(){
    try{ document.body.classList.remove('h57on'); document.body.classList.add('h57off') }catch(e){}
    render(); window.scrollTo(0,0);
  };
  window.__rmdDay={render:render,load:load};
})();
