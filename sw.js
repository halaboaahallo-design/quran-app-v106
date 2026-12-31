const SC=new URL(self.registration.scope).pathname,P='mq@'+SC+'@',V=P+"v106",SHELL=['./','index.html','frame.svg','fonts/KFGQPC-Hafs-V30.ttf','layout.json','pages.json','nosleep.mp4','nosleep.webm','app.js','home57.css','home58.css','home58.markup.js','home58.js','tasbih.markup.js','tasbih.js','duas.json','v57.css','v57.js','v58.js','v59.js','v60.js','v61.js','manifest.json','books.json','reciters.json','ramadan.json','adhkar.json','audio.json','audio-sizes.json','khatm.json','scholars.json','surahs.json','tanzil/quran-uthmani.txt','tanzil/quran-data.json','indexes.json','pages/mushaf-banner.webp','pages/mushaf-spread.jpg','snd/page.mp3','pattern.svg','frames/orn.webp','frames/gold.webp','frames/band.webp','frames/fA.webp','frames/fB.webp','frames/fC.webp','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png','fonts/aref-ruqaa-700.woff2','fonts/reem-kufi-700.woff2','fonts/lalezar-400.woff2','fonts/cairo-arabic-500.woff2','fonts/cairo-arabic-700.woff2','fonts/amiri-arabic-400-normal.woff2','fonts/amiri-quran-arabic-400-normal.woff2','fonts/amiri-arabic-700-normal.woff2'];
/* v65T: these MUST be declared before the activate listener is registered. When they sat further down
   the file the browser could dispatch activate while the worker was still evaluating its top-level code,
   so the handler hit «PAGES is not defined», swallowed the error, and no cache was ever deleted.
   That was the real reason the old cleanup never ran. */
/* v65T: one cache per edition, and the name carries the pinned commit (the content fingerprint), so a
   page set can never mix editions or builds. v1 was a single cache for both editions fed by @main. */
const PAGES_TAJ_L=P+'mushaf-pages-tajweed-light-3980ea94';
const PAGES_TAJ_D=P+'mushaf-pages-tajweed-dark-3980ea94';
const PAGES_MAD_L=P+'mushaf-pages-plain-light-7679356b';
const PAGES_MAD_D=P+'mushaf-pages-plain-dark-7679356b';
const PAGES=[PAGES_TAJ_L,PAGES_TAJ_D,PAGES_MAD_L,PAGES_MAD_D];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>0)))).then(()=>self.skipWaiting()))});
/* v65T: the old activate chained a floating Promise.all. It is rewritten as one awaited async task so the
   worker cannot be shut down before every delete has actually finished. */
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    try{
      const keys=await caches.keys();
      const doomed=keys.filter(x=>x!==V&&PAGES.indexOf(x)<0&&(x.indexOf(P)===0||(SC==='/quran-app/'&&/^mq-v\d/.test(x))));
      await Promise.all(doomed.map(k=>caches.delete(k)));
    }catch(err){}
    try{await self.clients.claim()}catch(_){}
  })());
});
const AC='mq-surah@'+SC;
const rangeFrom=async(c,meta,u,r)=>{const n=meta.size,CH=meta.ch,ct=meta.type||'audio/mpeg',h=r.headers.get('range');let s=0,t=n-1,part=false;
 if(h){const x=/bytes=(\d*)-(\d*)/.exec(h);if(x){part=true;if(x[1]===''){s=Math.max(0,n-(+x[2]));t=n-1}else{s=+x[1];t=x[2]===''?n-1:Math.min(+x[2],n-1)}}}
 if(s>=n)return new Response(null,{status:416,headers:{'content-range':'bytes */'+n}});
 if(t-s+1>8*CH){t=s+8*CH-1;part=true}
 const bl=[];for(let i=Math.floor(s/CH);i<=Math.floor(t/CH);i++){const m=await c.match(u+'?p='+i);if(!m)return null;const b=await m.blob();const a0=i*CH;bl.push(b.slice(Math.max(s,a0)-a0,Math.min(t,a0+b.size-1)-a0+1))}
 const body=new Blob(bl);const hd={'content-type':ct,'content-length':String(body.size),'accept-ranges':'bytes'};
 if(part){hd['content-range']='bytes '+s+'-'+t+'/'+n;return new Response(body,{status:206,headers:hd})}return new Response(body,{status:200,headers:hd})};
const saved=async r=>{const c=await caches.open(AC);const m=await c.match(r.url);if(!m)return null;let meta;try{meta=await m.json()}catch(e){return null}if(!meta||!meta.done)return null;return rangeFrom(c,meta,r.url,r)};
self.addEventListener('fetch',e=>{const r=e.request;const u0=new URL(r.url);
 if(r.method==='GET'&&/\.mp3$/i.test(u0.pathname)&&/(^|\.)mp3quran\.net$|^cdn\.islamic\.network$/.test(u0.host)&&(r.destination==='audio'||r.destination==='video')){
  e.respondWith(saved(r).then(x=>x||fetch(r)).catch(()=>fetch(r)));return}
 if(r.method!=='GET'||r.headers.has('range'))return;const u=new URL(r.url);
 if(/\.mp3$/i.test(u.pathname)||r.destination==='audio'||r.destination==='video')return;
 if(u.origin===location.origin){e.respondWith(Promise.race([fetch(r,{cache:r.mode==='navigate'?'no-store':'no-cache'}),new Promise((_,j)=>setTimeout(()=>j(0),9000))]).then(x=>{if(x.ok){caches.open(V).then(c=>c.put(r,x.clone()));return x}return caches.match(r,{ignoreSearch:true}).then(c=>c||x)}).catch(()=>caches.match(r,{ignoreSearch:true})));return}
 // API data (quran text, pages, tafsir, prayer times): network first, fall back to cache
 /* v65T: page images and the Quran text live in their own cache, keyed by content not by build, so a
   new build never throws away the pages the user already downloaded. Bump PAGES when the page set
   itself changes (a new mushaf edition or a corrected page), and the old pages are dropped then. */
if(/jsdelivr\.net|raw\.githubusercontent\.com/.test(u.host)){
  /* pinned commit URL = immutable bytes, so cache-first is right; but a damaged entry must not live for
     ever, so every hit is size-checked and a bad one is dropped and refetched (v65T). */
  var _taj=/tajweed-cdn/.test(u.pathname);
  var _dark=/\/dark\//.test(u.pathname);
  var _cn=_taj?(_dark?PAGES_TAJ_D:PAGES_TAJ_L):(_dark?PAGES_MAD_D:PAGES_MAD_L);
  e.respondWith((async()=>{
    const c=await caches.open(_cn);
    let hit=await c.match(r);
    if(hit){
      try{const b=await hit.clone().blob();if(!b||b.size<1000){await c.delete(r);hit=null;console.log('[sw] dropped a bad page entry:',r.url)}}catch(_){await c.delete(r).catch(()=>0);hit=null}
    }
    if(hit)return hit;
    try{const x=await fetch(r);if(x&&(x.ok||x.type==='opaque'))c.put(r,x.clone()).catch(()=>0);return x}
    catch(_){return new Response('',{status:504})}
  })())}
else if(/api\.quran\.com|api\.alquran\.cloud|aladhan\.com|quranenc\.com/.test(u.host)){e.respondWith(fetch(r).then(x=>{if(x.ok)caches.open(V).then(c=>c.put(r,x.clone()));return x}).catch(()=>caches.match(r)))}
});
