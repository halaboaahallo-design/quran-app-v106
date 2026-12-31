/* v59: the app's own transport. The native <audio controls> player prints its time inside the browser's
   shadow DOM, where no script can rewrite it, and it is drawn in the browser's own grey with a volume
   icon and a three-dot menu - none of it his palette. So the controls attribute is removed and this row
   is the player: play/pause, a seek bar that takes a drag, a tap and the arrow keys, and elapsed / total
   in Arabic-Indic. The <audio> element itself is untouched, so offline blob playback and verse stepping
   work exactly as before. */
(function(){
  var A='٠١٢٣٤٥٦٧٨٩';
  function ar(x){return String(x).replace(/[0-9]/g,function(d){return A[+d];});}
  function clock(t){
    if(!isFinite(t)||t<0)t=0;
    var x=Math.floor(t),m=Math.floor(x/60),s=x%60;
    return ar(m)+':'+ar(s<10?'0'+s:s);
  }
  var PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  var PAUSE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
  var DL='<svg viewBox="0 0 24 24" aria-hidden="true" width="15" height="15"><path d="M12 3v10m0 0l-4-4m4 4l4-4M4 19h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function build(au){
    if(!au||au.__tp)return; au.__tp=1;
    au.removeAttribute('controls'); au.removeAttribute('controlslist');
    au.style.display='none';
    var w=document.createElement('div');
    w.className='tp';
    w.innerHTML='<button class="tpb" type=button aria-label="تشغيل"><span class=tpi>'+PLAY+'</span></button>'+
      '<input class="tpr" type=range min=0 max=1 step=1 value=0 disabled aria-label="موضع التشغيل">'+
      '<span class="tpt" dir="ltr"><b class=tpe>٠:٠٠</b><i>/</i><span class=tpd>٠:٠٠</span></span>'+
      '<button class="tpdl" type=button aria-label="حفظ التلاوة للاستماع بلا إنترنت" hidden>'+DL+'</button>';
    au.insertAdjacentElement('afterend',w);
    var btn=w.querySelector('.tpb'), icon=w.querySelector('.tpi'), rng=w.querySelector('.tpr'),
        te=w.querySelector('.tpe'), td=w.querySelector('.tpd'), dl=w.querySelector('.tpdl');
    var dragging=false;
    function dur(){var d=au.duration;return isFinite(d)&&d>0?d:0;}
    function paint(){
      var d=dur();
      td.textContent=clock(d);
      te.textContent=clock(au.currentTime||0);
      /* P1: with no duration yet the bar is a real empty state - max 1, value 0, disabled - so the thumb
         cannot render at the end of the track and read as a finished bar before anything is loaded. */
      if(d>0){ rng.disabled=false; rng.max=1000; if(!dragging)rng.value=Math.round((au.currentTime||0)/d*1000); }
      else { rng.disabled=true; rng.max=1; rng.value=0; }
      var paused=au.paused||au.ended;
      icon.innerHTML=paused?PLAY:PAUSE;
      btn.setAttribute('aria-label',paused?'تشغيل':'إيقاف مؤقت');
      btn.setAttribute('aria-pressed',paused?'false':'true');
      /* S5: nothing chosen means nothing to save - the button appears with the surah, not before it. */
      dl.hidden=!(au.dataset.dl==='1'&&!!au.getAttribute('src'));
    }
    btn.onclick=function(){
      if(au.paused||au.ended){var p=au.play();if(p&&p.catch)p.catch(function(){});}
      else au.pause();
    };
    rng.addEventListener('input',function(){dragging=true;var d=dur();if(d)au.currentTime=rng.value/1000*d;te.textContent=clock(au.currentTime||0);});
    function endDrag(){dragging=false;paint();}
    rng.addEventListener('change',endDrag);
    ['pointerup','pointercancel','blur'].forEach(function(ev){rng.addEventListener(ev,endDrag);});
    ['loadedmetadata','durationchange','timeupdate','play','pause','ended','emptied','seeking','seeked','canplay','ratechange'].forEach(function(ev){au.addEventListener(ev,paint);});
    dl.onclick=function(){ if(window.svTap&&window.__curSurah)window.svTap(window.__curSurah); };
    paint();
  }
  function all(){if(!document.body)return;var q=document.querySelectorAll('audio');for(var i=0;i<q.length;i++)build(q[i]);}
  /* the audio screen's download affordance: the native overflow menu used to offer it. The save handler
     and the surah it belongs to already exist in the app; this only points the button at them. */
  var ps=window.playSurah;
  if(typeof ps==='function')window.playSurah=function(n){
    window.__curSurah=n;
    var au=document.getElementById('au');
    if(au){au.dataset.dl='1';var b=au.parentNode&&au.parentNode.querySelector?null:null;}
    var r=ps.apply(this,arguments);
    all();
    return r;
  };
  var mo=new MutationObserver(function(list){
    for(var i=0;i<list.length;i++){var a=list[i].addedNodes||[];
      for(var j=0;j<a.length;j++){var n=a[j];if(n.nodeType!==1)continue;
        if(n.nodeName==='AUDIO')build(n);
        else if(n.querySelectorAll){var q=n.querySelectorAll('audio');for(var k=0;k<q.length;k++)build(q[k]);}}}
  });
  function start(){all();mo.observe(document.body,{subtree:true,childList:true});[400,1500,3000].forEach(function(t){setTimeout(all,t);});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);
  else start();
})();
