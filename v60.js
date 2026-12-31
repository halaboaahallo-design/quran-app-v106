/* v60: the home shell must yield to every route, not only the reader.
   #h57 is position:fixed, inset:0, z-index:9000 and opaque, and home57's view() only lifts it when the hash
   is empty or home. show() renders into #app and uses history.replaceState, which fires no hashchange, so
   every screen except the reader was drawn underneath the shell and the user saw the home screen and
   nothing happening. The shell now steps aside for every target except home, and the app's own bottom bar
   comes back with it so there is always a way home. */
(function(){
  var _show=window.show;
  if(typeof _show!=='function')return;
  window.show=function(t,a){
    var home=(t==='home'||!t);
    document.body.classList.toggle('h57off',!home);
    return _show.apply(this,arguments);
  };
  /* the shell's own bar buttons call show() directly, so they pass through the same wrapper */
  var h=location.hash.replace(/^#/,'');
  if(h&&h!=='home'&&!/^read|^page/.test(h))document.body.classList.add('h57off');
})();
