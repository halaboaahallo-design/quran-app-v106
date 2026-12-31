/* v58: every number the app itself prints is Arabic-Indic, on every screen it owns.
   The printed mushaf page is an image and is never touched.
   Hardened: never writes inside a form control or an editable region, never re-enters its own
   writes, never touches the page image, and does nothing to attributes. */
(function(){
  var A='٠١٢٣٤٥٦٧٨٩';
  var SKIPTAG={SCRIPT:1,STYLE:1,INPUT:1,TEXTAREA:1,CODE:1,PRE:1};
  var busy=false;
  function fix(t){return t.replace(/[0-9]/g,function(d){return A[+d];});}
  function inEditable(el){
    for(var e=el;e&&e.nodeType===1;e=e.parentElement){
      if(SKIPTAG[e.nodeName])return true;
      if(e.isContentEditable)return true;
      if(e.classList&&(e.classList.contains('mpgi')||e.classList.contains('mimg')))return true;
      /* v66S: anything marked Latin (a file name, a licence, a URL) keeps its own digits */
      if(e.classList&&e.classList.contains('ltr'))return true;
      if(e.getAttribute&&e.getAttribute('dir')==='ltr')return true;
      if(e.getAttribute&&e.getAttribute('contenteditable')!=null)return true;
    }
    return false;
  }
  function write(n,v){busy=true;try{n.nodeValue=v;}finally{busy=false;}}
  function walk(n){
    if(n.nodeType===3){
      var p=n.parentNode;
      if(!p||inEditable(p))return;
      if(!/[0-9]/.test(n.nodeValue))return;
      var v=fix(n.nodeValue);
      if(v!==n.nodeValue)write(n,v);
      return;
    }
    if(n.nodeType!==1)return;
    if(SKIPTAG[n.nodeName])return;
    /* v59 W2: an <option>'s text node is the label the closed select shows, and the converter used to skip
       the whole control, so "أذان المسجد الحرام (تسجيل 2013)" stayed Western on screen. Only text nodes are
       rewritten here; an option's value is an attribute and is never touched. */
    if(n.nodeName==='SELECT'||n.nodeName==='OPTGROUP'){
      for(var oi=0;oi<n.children.length;oi++)walk(n.children[oi]);
      return;
    }
    if(n.isContentEditable||(n.getAttribute&&n.getAttribute('contenteditable')!=null))return;
    if(n.classList&&(n.classList.contains('mpgi')||n.classList.contains('mimg')))return;
    for(var c=n.firstChild;c;c=c.nextSibling)walk(c);
  }
  function all(){if(document.body)walk(document.body);}
  var mo=new MutationObserver(function(list){
    if(busy)return;                       /* our own write, already correct */
    for(var i=0;i<list.length;i++){
      var m=list[i];
      if(m.type==='characterData'){
        var t=m.target;
        if(t&&t.nodeValue&&/[0-9]/.test(t.nodeValue)&&!inEditable(t.parentNode)){
          var v=fix(t.nodeValue);
          if(v!==t.nodeValue)write(t,v);
        }
      }else if(m.addedNodes){
        for(var j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j]);
      }
    }
  });
  function start(){
    all();
    mo.observe(document.body,{subtree:true,childList:true,characterData:true});
    [400,1200,2500,5000].forEach(function(t){setTimeout(all,t);});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);
  else start();
})();
