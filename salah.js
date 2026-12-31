/* v94: قسم «أداء الصلاة» — تعليم خطوات الصلاة للأطفال: صورة + سطر واحد لكل خطوة.
   مفيش أي نص شرعي هنا: أي ذكر أو دعاء مكانه فراغ معلَّم مكتوب فيه «الذكر يُضاف من مرجع موثّق».
   v97: صور الحركات (١٢ إطار) بدل الرسومات الخطية جوه الكروت، ومشغّل حركات ١٫٨ ثانية للإطار.
   v97: الصور شفافة (webp بألفا) — الخلفية بلون الثيم نفسه، والظل من الـCSS، فمجموعة واحدة تخدم الثيمات الأربعة.
   v98: الذكر ومصدره على كل خطوة، وتحت اسم الحركة في المشغّل. خطوة التشهد فيها نصّان، ولكل واحد سطر مصدره.
   النصوص منقولة حرفيًا من الجدول المعتمد، بلا عدد وبلا حكم وبلا صياغة.
   v99: خطوة «الجلوس الأوسط — التشهد الأول» بقت رقم ١١، والخطوات ١٤. سطر التكرار وجدول الركعات فوق الكروت.
   v100: النية اتشرح معناها في الخطوة ١ (في القلب، مش باللسان)، ودعاء الاستفتاح بقى كارت مش مرقّم بعد التكبير، للركعة الأولى بس.
   الخط Cairo، والذهبي والأخضر من متغيرات التطبيق. */
(function(){
  if(window.__salah)return; window.__salah=1;

  var PRAYERS=[
    ['الفجر','ركعتان','٢'],
    ['الظهر','أربع ركعات','٤'],
    ['العصر','أربع ركعات','٤'],
    ['المغرب','ثلاث ركعات','٣'],
    ['العشاء','أربع ركعات','٤']
  ];

  /* ---- رسومات: خطوط سميكة، ظلّ رمادي، بلا ملامح ---- */
  var S='stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"';
  var H='fill="currentColor"';
  function fig(kind){
    var head='<circle cx="60" cy="26" r="12" '+H+'/>';
    switch(kind){
      case 'qibla':   return head+'<path d="M60,38 L60,96" '+S+'/><path d="M60,58 L40,84" '+S+'/><path d="M60,58 L80,84" '+S+'/><path d="M60,96 L46,150" '+S+'/><path d="M60,96 L74,150" '+S+'/>';
      case 'takbir':  return head+'<path d="M60,38 L60,96" '+S+'/><path d="M56,52 L44,68 L42,52" '+S+'/><path d="M64,52 L76,68 L78,52" '+S+'/><path d="M60,96 L46,150" '+S+'/><path d="M60,96 L74,150" '+S+'/>';
      case 'goRuku':  return head+'<path d="M60,38 L58,96" '+S+'/><path d="M58,56 L46,96" '+S+'/><path d="M62,56 L74,96" '+S+'/><path d="M58,96 L48,148" '+S+'/><path d="M58,96 L72,148" '+S+'/><path d="M46,96 L44,110" '+S+'/><path d="M74,96 L76,110" '+S+'/>';
      case 'goSujud': return head+'<path d="M60,44 L54,96" '+S+'/><path d="M56,60 L40,86" '+S+'/><path d="M58,62 L74,84" '+S+'/><path d="M54,96 L40,132" '+S+'/><path d="M54,96 L70,130" '+S+'/><path d="M40,86 L36,104" '+S+'/>';
      case 'qiyam':   return head+'<path d="M60,38 L60,96" '+S+'/><path d="M60,62 L44,74" '+S+'/><path d="M60,62 L76,74" '+S+'/><path d="M60,96 L46,150" '+S+'/><path d="M60,96 L74,150" '+S+'/>';
      case 'ruku':    return '<circle cx="34" cy="60" r="12" '+H+'/><path d="M46,62 L104,74" '+S+'/><path d="M74,70 L72,100" '+S+'/><path d="M74,70 L82,100" '+S+'/><path d="M104,74 L110,116" '+S+'/><path d="M104,74 L118,112" '+S+'/>';
      case 'rise':    return head+'<path d="M60,38 L60,88" '+S+'/><path d="M60,56 L42,44" '+S+'/><path d="M60,56 L78,44" '+S+'/><path d="M60,88 L48,132" '+S+'/><path d="M60,88 L72,132" '+S+'/><path d="M92,60 L104,44" '+S+'/>';
      case 'sujud':   return '<circle cx="26" cy="118" r="12" '+H+'/><path d="M38,120 L96,104" '+S+'/><path d="M96,104 L120,124" '+S+'/><path d="M60,112 L58,138" '+S+'/><path d="M78,108 L84,138" '+S+'/>';
      case 'julus':   return head+'<path d="M60,38 L60,104" '+S+'/><path d="M60,60 L42,80" '+S+'/><path d="M60,60 L78,80" '+S+'/><path d="M60,104 L104,118" '+S+'/><path d="M60,104 L30,120" '+S+'/>';
      case 'tashahhud':return head+'<path d="M60,38 L60,104" '+S+'/><path d="M60,62 L44,88" '+S+'/><path d="M60,62 L78,84" '+S+'/><path d="M60,104 L104,118" '+S+'/><path d="M60,104 L30,120" '+S+'/><path d="M78,84 L86,70" '+S+'/>';
      case 'tasleem': return head+'<path d="M60,38 L60,104" '+S+'/><path d="M60,62 L44,88" '+S+'/><path d="M60,62 L80,86" '+S+'/><path d="M60,104 L104,118" '+S+'/><path d="M60,104 L30,120" '+S+'/>';
      default:        return head+'<path d="M60,38 L60,96" '+S+'/>';
    }
  }
  function art(kind){
    return '<svg class="slhfig" viewBox="0 0 150 165" aria-hidden="true">'+fig(kind)+'</svg>';
  }

  /* ---- الخطوات: ١٣ خطوة، سطر واحد لكل واحدة ---- */
  var STEPS=[
    ['استقبال القبلة والنية','تقف مستقبلًا القبلة، وتعرف أي صلاة تصلي، وكم ركعة فيها، وأنها في وقتها.','qibla',[['النية محلها القلب','البخاري ١']],'',''],
    ['تكبيرة الإحرام','ترفع يديك عند الكتفين ثم تُكبر.','takbir',[['الله أكبر','أبو داود ٨٧٤']],'',''],
    ['دعاء الاستفتاح','تقوله بعد التكبير وقبل الفاتحة.','qiyam',[['اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَاىَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ، اللَّهُمَّ نَقِّنِي مِنَ الْخَطَايَا كَمَا يُنَقَّى الثَّوْبُ الأَبْيَضُ مِنَ الدَّنَسِ، اللَّهُمَّ اغْسِلْ خَطَايَاىَ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ','البخاري ٧٤٤، مسلم ٥٩٨']],'unnum','وفي الاستفتاح صيغ أخرى ثابتة.'],
    ['القيام: الفاتحة وسورة','تقرأ الفاتحة ثم سورة قصيرة.','qiyam',[['سورة الفاتحة كاملة','البخاري ٧٥٦']],'',''],
    ['التكبير عند الانتقال إلى الركوع','تُكبر وأنت رايح للركوع، وإيديك ما تترفعش.','goRuku',[['الله أكبر','البخاري ٧٨٩']],'',''],
    ['الركوع','تنحني حتى يطمئن ظهرك، ويداك على ركبتيك.','ruku',[['سُبْحَانَ رَبِّيَ الْعَظِيمِ','مسلم ٧٧٢']],'',''],
    ['الرفع من الركوع','ترفع رأسك وتعتدل قائمًا.','rise',[['سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ، رَبَّنَا لَكَ الْحَمْدُ','البخاري ٧٨٩']],'',''],
    ['التكبير عند الانتقال إلى السجود','تُكبر وأنت نازل للسجود، وإيديك ما تترفعش.','goSujud',[['الله أكبر','البخاري ٧٨٩']],'',''],
    ['السجود الأول','تسجد على سبعة أعضاء وتطمئن.','sujud',[['سُبْحَانَ رَبِّيَ الْأَعْلَى','مسلم ٧٧٢']],'',''],
    ['الجلوس بين السجدتين','تجلس مطمئنًا بين السجدتين.','julus',[['رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي','أبو داود ٨٧٤، ابن ماجه ٨٩٧']],'',''],
    ['السجود الثاني','تسجد مرة ثانية وتطمئن.','sujud',[['سُبْحَانَ رَبِّيَ الْأَعْلَى','مسلم ٧٧٢']],'',''],
    ['الجلوس الأوسط — التشهد الأول','تجلس للتشهد الأول ثم تقوم للركعة التالية.','tashahhud',[['التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ','البخاري ٨٣١، مسلم ٤٠٢']],'',''],
    ['القيام للركعة التالية','تقوم وتصلّي الركعة الثانية مثل الأولى تماماً: الفاتحة وسورة، ثم الركوع والسجود.','qiyam',[['الله أكبر','البخاري ٧٨٩']],'',''],
    ['التشهد','تجلس للتشهد وتقرأه.','tashahhud',[
      ['التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ','البخاري ٨٣١، مسلم ٤٠٢'],
      ['اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ، وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ، وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ، وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ','البخاري ٣٣٧٠']
    ],'',''],
    ['التسليم','تسلم عن يمينك وعن شمالك.','tasleem',[['السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ','الترمذي ٢٩٥']],'','']
  ];
  /* الذكر اللي يظهر مع كل إطار في المشغّل: الإطار التاسع هو التشهد، والعاشر والحادي عشر هما التسليم. */
  var FRAMEDHIKR=[0,1,3,4,5,6,7,8,9,10,13,14,14];
  var NIYYAH='نويت أصلي أربع ركعات الظهر حاضر الوقت';
  function dhikrCard(list){ return list.map(function(d){ return '<div class="slhk">'+d[0]+'</div><div class="slhs">المصدر: '+d[1]+'</div>' }).join('') }
  function dhikrPlay(list){ return list.map(function(d){ return '<div class="slhpk">'+d[0]+'</div><div class="slhps">المصدر: '+d[1]+'</div>' }).join('') }

  var css='#slh{scrollbar-width:none;-ms-overflow-style:none}#slh::-webkit-scrollbar{width:0;height:0;display:none}#slh{position:fixed;inset:0;z-index:12000;direction:rtl;overflow-y:auto;-webkit-overflow-scrolling:touch;'
   +'background:#00170d;color:var(--ink,#fff);'
   +'font-family:Cairo,system-ui,sans-serif;padding:14px 14px 96px;box-sizing:border-box;display:flex;flex-direction:column}'
   +'#slh .slhh{display:flex;align-items:center;gap:10px;margin:2px 0 14px}'
   +'#slh .slhb{min-width:44px;min-height:44px;border-radius:12px;border:1px solid var(--gold,#e8ba4b);background:transparent;color:var(--gold,#e8ba4b);font-size:20px;line-height:1;cursor:pointer}'
   +'#slh h2{font-size:20px;margin:0;font-weight:700;color:var(--title,#f0c866)}'
   +'#slh .slhp{display:grid;grid-template-columns:1fr 1fr;gap:10px}'
   +'#slh .slhc:last-child{grid-column:1/-1;max-width:calc(50% - 5px);justify-self:center;width:100%}'
   +'#slh .slhc{position:relative;border:1px solid var(--edge,rgba(232,186,75,.34));border-radius:13px;padding:12px 14px;background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(0,0,0,.10)),var(--card,#0d6f3c);box-shadow:0 1px 0 rgba(0,0,0,.45),0 6px 14px -8px rgba(0,0,0,.6);display:flex;flex-direction:column;gap:4px;cursor:pointer;min-height:132px;justify-content:center;padding:18px 16px}'
   +'#slh .slhc::before{content:\'\';position:absolute;inset:4px;border-radius:9px;border:1px solid var(--edge-in,rgba(232,186,75,.15));pointer-events:none}'
   +'#slh .slhc b{font-size:21px;color:var(--title,#f0c866)}'
   +'#slh .slhc .row{display:flex;align-items:baseline;gap:8px;margin-top:2px}'
   +'#slh .slhc i{font-style:normal;font-size:36px;font-weight:700;color:var(--gold,#e8ba4b);line-height:1.1}'
   +'#slh .slhc span{font-size:15px;opacity:.9}'
   +'#slh .slhstep{position:relative;border:1px solid var(--edge,rgba(232,186,75,.34));border-radius:13px;padding:12px;margin-bottom:10px;display:flex;gap:12px;align-items:center;background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(0,0,0,.10)),var(--card,#0d6f3c);box-shadow:0 1px 0 rgba(0,0,0,.45),0 6px 14px -8px rgba(0,0,0,.6)}'
   +'#slh .slhfig{width:60px;height:68px;flex:0 0 60px;color:var(--gold,#e8ba4b);opacity:.95}'
   +'#slh .slhtx{flex:1;min-width:0}'
   +'#slh .slhtx b{display:block;font-size:15.5px;margin-bottom:3px;color:var(--title,#f0c866)}'
   +'#slh .slhtx p{margin:0;font-size:13.5px;line-height:1.55;opacity:.95}'
   +'#slh .slhn{flex:0 0 26px;height:26px;border-radius:50%;border:1px solid var(--gold,#e8ba4b);display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--gold,#e8ba4b)}'
   +'#slh .slhd{margin-top:5px;font-size:11.5px;opacity:.7;line-height:1.5}'
   +'#slh .slhintro{margin:2px 0 16px;font-size:14px;line-height:1.7;opacity:.9;text-align:center}'
   +'#slh .slhorn{display:flex;align-items:center;justify-content:center;gap:10px;margin:0 0 12px;color:var(--gold,#e8ba4b);opacity:.85}'
   +'#slh .slhorn i{display:block;height:1px;width:64px;background:linear-gradient(90deg,rgba(232,186,75,0),var(--gold-hi,#f6d98a),rgba(232,186,75,0))}'
   +'#slh .slhorn b{font-size:9px;font-weight:400;line-height:1}'
   +'#h57 .grid [data-go="salah"] .ic-wrap{background:linear-gradient(180deg,var(--g1,#01491f) 0%,var(--card,#0a3d22) 55%,var(--g3,#01240f) 100%)}'
   +'#slh .slhwrap{max-width:760px;margin:auto;width:100%}'
   +'@media(min-width:900px){#slh{padding:28px 20px 40px;display:flex;flex-direction:column}#slh .slhwrap{max-width:900px;margin:auto;width:100%}'
   +'#slh .slhp{grid-template-columns:repeat(3,1fr)}#slh .slhc:last-child{grid-column:auto;max-width:none}'
   +'#slh .slhsteps{display:grid;grid-template-columns:1fr 1fr;gap:10px}#slh .slhsteps .slhstep{margin-bottom:0}'
   +'#slh .slhc{min-height:140px}#slh .slhc b{font-size:21px}#slh .slhc i{font-size:36px}#slh h2{font-size:23px}'
   +'#slh .slhintro{font-size:15.5px;margin:6px 0 22px}}';
  /* ---- v96: صور الحركات + المشغّل ---- */
  var FDIR='assets/salah/steps/';
  var FRAMES=[
    ['01-standing','استقبال القبلة'],
    ['02-takbir','تكبيرة الإحرام'],
    ['03-qiyam','القيام والقراءة'],
    ['04-to-ruk','التكبير للركوع'],
    ['05-rukoo','الركوع'],
    ['06-rise','الرفع من الركوع'],
    ['07-to-sujood','التكبير للسجود'],
    ['08-sujood','السجود الأول'],
    ['09-sitting','الجلوس بين السجدتين'],
    ['08-sujood','السجود الثاني'],
    ['10-tashahhud','التشهد'],
    ['11-tasleem','التسليم عن اليمين'],
    ['12-tasleem-left','التسليم عن الشمال']
  ];
  /* الخطوات ١٣، والصور ١٢: خطوة السجود الثاني بتاخد صورة السجود، والقيام للركعة التالية بتاخد صورة القيام،
     وخطوة التسليم بتاخد صورة التسليم عن اليمين (والتسليم عن الشمال إطار في المشغّل بس). */
  var STEPIMG=[0,1,2,2,3,4,5,6,7,8,7,9,2,9,10];
  function fsrc(i){ return FDIR+FRAMES[i][0]+'.webp?v=97' }
  function playIcon(playing){
    return playing
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="4.6" width="3.5" height="14.8" rx="1"/><rect x="13.5" y="4.6" width="3.5" height="14.8" rx="1"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4.6v14.8L19.4 12z"/></svg>';
  }
  var css2=[
    '#slh .slhplay{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;min-height:48px;margin:0 0 12px;padding:0 14px;border-radius:13px;border:1px solid var(--gold,#e8ba4b);background:transparent;color:var(--gold,#e8ba4b);font-family:inherit;font-size:16px;font-weight:700;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '#slh .slhplay:active{background:rgba(232,186,75,.16)}',
    '#slh .slhplay svg{width:15px;height:15px;fill:currentColor;flex:0 0 15px}',
    '#slh .slhk{margin-top:7px;font-size:15px;font-weight:700;line-height:1.75;color:var(--ac-tx,#f6d98a)}',
    '#slh .slhs{margin-top:3px;font-size:12px;font-weight:400;line-height:1.5;color:var(--ac-tx,#f6d98a)}',
    '#slh .slhs + .slhk{margin-top:12px}',
    '#slh .slhstep.slhlong{align-items:flex-start}',
    '#slh .slhnd{font-size:10px;opacity:.85}',
    '#slh .slhtag{display:inline-block;margin-top:5px;padding:2px 8px;border-radius:8px;border:1px solid var(--edge,rgba(232,186,75,.34));font-size:10.5px;line-height:1.5;color:var(--ac-tx,#f6d98a)}',
    '#slh .slhny{margin-top:8px;padding:9px 11px;border-radius:11px;border:1px solid var(--edge,rgba(232,186,75,.34));background:rgba(0,0,0,.16)}',
    '#slh .slhny b{display:block;font-size:14.5px;font-weight:700;line-height:1.7;color:var(--ac-tx,#f6d98a)}',
    '#slh .slhny i{display:block;margin-top:5px;font-style:normal;font-size:12.5px;line-height:1.6;opacity:.92}',
    '#slh .slhex{margin-top:6px;font-size:12px;line-height:1.6;opacity:.8}',
    '[data-theme="pd"] #slh .slhny{background:rgba(120,90,30,.08)}',
    '#slh .slhnote{margin:0 0 10px;font-size:13.5px;line-height:1.7;text-align:center;opacity:.92}',
    '#slh .slhnote2{margin:10px 0 14px;font-size:12.5px;opacity:.82}',
    '#slh .slhrk{display:grid;grid-template-columns:repeat(5,1fr);gap:7px;margin:0 0 4px}',
    '#slh .slhrk div{border:1px solid var(--edge,rgba(232,186,75,.34));border-radius:11px;padding:7px 3px 6px;text-align:center;background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(0,0,0,.10)),var(--card,#0d6f3c)}',
    '#slh .slhrk b{display:block;font-size:12.5px;font-weight:700;color:var(--title,#f0c866);white-space:nowrap}',
    '#slh .slhrk i{font-style:normal;display:block;margin-top:2px;font-size:19px;font-weight:700;line-height:1.2;color:var(--ac-tx,#f6d98a)}',
    '#slh .slhth{flex:0 0 72px;width:72px;height:72px;border-radius:12px;overflow:hidden;border:1px solid var(--edge,rgba(232,186,75,.34));background:#06412c;display:block}',
    '#slh .slhth img{width:100%;height:100%;object-fit:contain;display:block;filter:drop-shadow(0 2px 3px rgba(0,0,0,.45))}',
    'html[data-theme="pp"] #slh .slhth{background:#3a1f63}',
    'html[data-theme="pn"] #slh .slhth{background:#262d36}',
    'html[data-theme="pd"] #slh .slhth{background:transparent}',
    'html[data-theme="pd"] #slh .slhth img{filter:drop-shadow(0 3px 5px rgba(0,0,0,.30))}',
    '#slhp{position:fixed;inset:0;z-index:13000;direction:rtl;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:14px 14px calc(14px + env(safe-area-inset-bottom));box-sizing:border-box;background:#00170d;color:#fff;font-family:Cairo,system-ui,sans-serif}',
    '#slhp .slhpwrap{width:100%;max-width:440px;margin:auto;display:flex;flex-direction:column}',
    '#slhp .slhph{display:flex;align-items:center;gap:10px;margin:0 0 12px}',
    '#slhp .slhb{min-width:44px;min-height:44px;border-radius:12px;border:1px solid var(--gold,#e8ba4b);background:transparent;color:var(--gold,#e8ba4b);font-size:20px;line-height:1;cursor:pointer;font-family:inherit}',
    '#slhp h2{font-size:19px;margin:0;font-weight:700;color:var(--title,#f0c866);flex:1;min-width:0}',
    '#slhp .slhpc{font-size:13px;color:var(--gold,#e8ba4b);opacity:.85;font-variant-numeric:tabular-nums;white-space:nowrap}',
    '#slhp .slhpst{position:relative;width:100%;aspect-ratio:1/1;border-radius:16px;overflow:hidden;border:1px solid var(--edge,rgba(232,186,75,.34));background:#06412c}',
    '#slhp .slhpst img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block;filter:drop-shadow(0 10px 16px rgba(0,0,0,.5))}',
    'html[data-theme="pp"] #slhp .slhpst{background:#3a1f63}',
    'html[data-theme="pn"] #slhp .slhpst{background:#262d36}',
    'html[data-theme="pd"] #slhp .slhpst{background:transparent}',
    'html[data-theme="pd"] #slhp .slhpst img{filter:drop-shadow(0 10px 20px rgba(0,0,0,.30))}',
    '#slhp .slhpn{margin:11px 0 0;text-align:center;font-size:17px;font-weight:700;color:var(--title,#f0c866);min-height:24px}',
    '#slhp .slhpk{margin:6px auto 0;max-width:430px;text-align:center;font-size:15.5px;font-weight:700;line-height:1.7;color:var(--ac-tx,#f6d98a)}',
    '#slhp .slhps{margin:3px auto 0;max-width:430px;text-align:center;font-size:11.5px;font-weight:400;line-height:1.5;color:var(--ac-tx,#f6d98a)}',
    '#slhp .slhps + .slhpk{margin-top:12px}',
    '#slhp .slhlong .slhpk{font-size:13.5px;line-height:1.6}',
    '#slhp .slhlong .slhps{font-size:11px}',
    '#slhp .slhpc2{display:flex;align-items:center;justify-content:center;margin:12px 0 0}',
    '#slhp .slhpp{width:58px;height:58px;border-radius:50%;border:1px solid var(--gold,#e8ba4b);background:transparent;color:var(--gold,#e8ba4b);display:flex;align-items:center;justify-content:center;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '#slhp .slhpp:active{background:rgba(232,186,75,.16)}',
    '#slhp .slhpp svg{width:22px;height:22px;fill:currentColor}',
    '#slhp .slhpdots{display:flex;align-items:center;justify-content:center;gap:0;margin:10px 0 0}',
    '#slhp .slhpd{position:relative;flex:0 0 26px;width:26px;min-width:26px;height:28px;box-sizing:border-box;padding:0;border:0;background:transparent;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '#slhp .slhpd::after{content:"";position:absolute;left:50%;top:50%;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;border-radius:50%;border:1px solid var(--gold,#e8ba4b);opacity:.55}',
    '#slhp .slhpd.on::after{background:var(--gold,#e8ba4b);opacity:1}',
    '@media(min-width:900px){#slhp .slhpwrap{max-width:520px}}'
  ].join('');
  function cssOnce(){ if(document.getElementById('slhCss'))return; var s=document.createElement('style'); s.id='slhCss'; s.textContent=css+css2; document.head.appendChild(s) }

  function ar(n){ var d='٠١٢٣٤٥٦٧٨٩'; return String(n).split('').map(function(c){ return /[0-9]/.test(c)?d[+c]:c }).join('') }
  function host(){ var h=document.getElementById('slh'); if(!h){ h=document.createElement('div'); h.id='slh'; document.body.appendChild(h) } return h }
  function back(){ var h=document.getElementById('slh'); if(h&&h.parentNode)h.parentNode.removeChild(h) }

  var cur=null;
  function stepsScreen(name){
    cur=name||cur;
    var h='<div class="slhwrap"><div class="slhh"><button class="slhb" id="slhBack" aria-label="رجوع">‹</button><h2>'+(cur?'خطوات صلاة '+cur:'خطوات الصلاة')+'</h2></div>'
      +'<button class="slhplay" id="slhPlayBtn" type="button">'+playIcon(0)+'<span>شغّل الحركات</span></button>'
      +'<div class="slhnote">الحركات من الخطوة الأولى إلى السجود الثاني تتكرر في كل ركعة بالترتيب نفسه، والفرق بين الصلوات هو عدد الركعات.</div>'
      +'<div class="slhrk">'+PRAYERS.map(function(p){ return '<div><b>'+p[0]+'</b><i>'+p[2]+'</i></div>' }).join('')+'</div>'
      +'<div class="slhnote slhnote2">الجلوس الأوسط في الركعة الثانية من الصلوات الثلاثية والرباعية، والتشهد الأخير في الركعة الأخيرة: الثانية في الفجر، والثالثة في المغرب، والرابعة في الباقي.</div>'
      +'<div class="slhsteps">';
    var num=0;
    STEPS.forEach(function(s,i){
      var un=(s[4]==='unnum'); if(!un)num++;
      var ny=(i===0)?('<div class="slhny"><b>'+NIYYAH+'</b><i>ولا تُقال باللسان.</i></div>'):'';
      var ex=s[5]?('<div class="slhex">'+s[5]+'</div>'):'';
      var tg=un?('<div class="slhtag">الركعة الأولى فقط</div>'):'';
      h+='<div class="slhstep'+(s[3].length>1?' slhlong':'')+'">'
        +(un?'<span class="slhn slhnd">◆</span>':'<span class="slhn">'+ar(num)+'</span>')
        +'<span class="slhth"><img src="'+fsrc(STEPIMG[i])+'" alt="" loading="lazy"></span>'
        +'<div class="slhtx"><b>'+s[0]+'</b><p>'+s[1]+'</p>'+tg+ny+dhikrCard(s[3])+ex+'</div></div>';
    });
    h+='</div></div>';
    host().innerHTML=h; paint();
    document.getElementById('slhBack').onclick=function(){ sectionScreen() };
    document.getElementById('slhPlayBtn').onclick=function(){ playerScreen() };
  }

  /* ---- المشغّل: ١٢ إطار، ١٫٨ ثانية للإطار، تشغيل/إيقاف ونقاط للانتقال ---- */
  var PI=1800;
  function playerScreen(){
    if(document.getElementById('slhp'))return;
    var p=document.createElement('div'); p.id='slhp';
    var dots='';
    FRAMES.forEach(function(f,i){ dots+='<button class="slhpd'+(i?'':' on')+'" type="button" data-i="'+i+'" aria-label="'+f[1]+'"></button>' });
    p.innerHTML='<div class="slhpwrap"><div class="slhph"><button class="slhb" id="slhpBack" aria-label="رجوع">‹</button><h2>'+(cur?'حركات صلاة '+cur:'حركات الصلاة')+'</h2><span class="slhpc" id="slhpN">'+ar(1)+' من '+ar(FRAMES.length)+'</span></div>'
      +'<div class="slhpst"><img id="slhpImg" src="'+fsrc(0)+'" alt=""></div>'
      +'<div class="slhpn" id="slhpName">'+FRAMES[0][1]+'</div>'
      +'<div id="slhpK">'+dhikrPlay(STEPS[FRAMEDHIKR[0]][3])+'</div>'
      +'<div class="slhpc2"><button class="slhpp" id="slhpPlay" type="button" aria-label="إيقاف مؤقت">'+playIcon(1)+'</button></div>'
      +'<div class="slhpdots" id="slhpDots">'+dots+'</div></div>';
    document.body.appendChild(p); paintTo(p);
    var img=p.querySelector('#slhpImg'), nEl=p.querySelector('#slhpN'), nameEl=p.querySelector('#slhpName'),
        kEl=p.querySelector('#slhpK'),
        playB=p.querySelector('#slhpPlay'), dotEls=p.querySelectorAll('.slhpd');
    var i=0,playing=1,tm=null;
    function show(k){
      i=(k%FRAMES.length+FRAMES.length)%FRAMES.length;
      img.src=fsrc(i); nameEl.textContent=FRAMES[i][1]; nEl.textContent=ar(i+1)+' من '+ar(FRAMES.length);
      kEl.innerHTML=dhikrPlay(STEPS[FRAMEDHIKR[i]][3]); kEl.className=(STEPS[FRAMEDHIKR[i]][3].length>1)?'slhlong':'';
      for(var j=0;j<dotEls.length;j++) dotEls[j].classList.toggle('on',j===i);
    }
    function tick(){ tm=setTimeout(function(){ show(i+1); if(playing)tick() },PI) }
    function setPlay(v){
      playing=v; playB.innerHTML=playIcon(v); playB.setAttribute('aria-label',v?'إيقاف مؤقت':'تشغيل');
      clearTimeout(tm); if(v)tick();
    }
    playB.onclick=function(){ setPlay(playing?0:1) };
    for(var j=0;j<dotEls.length;j++) dotEls[j].onclick=function(){ clearTimeout(tm); setPlay(0); show(+this.getAttribute('data-i')) };
    p.querySelector('#slhpBack').onclick=function(){ clearTimeout(tm); if(p.parentNode)p.parentNode.removeChild(p) };
    FRAMES.forEach(function(f,k){ var im=new Image(); im.src=fsrc(k) });
    tick();
  }

  function sectionScreen(){
    var h='<div class="slhwrap"><div class="slhh"><button class="slhb" id="slhBack" aria-label="رجوع">‹</button><h2>أداء الصلاة</h2></div><div class="slhorn"><i></i><b>◆</b><i></i></div><div class="slhintro">خمس صلوات في اليوم، وكلها بنفس الخطوات.</div><div class="slhp">';
    PRAYERS.forEach(function(p){
      h+='<div class="slhc" data-slhp="1" data-nm="'+p[0]+'"><b>'+p[0]+'</b><div class="row"><i>'+p[2]+'</i><span>'+p[1]+'</span></div></div>';
    });
    h+='</div><div class="slhd" style="margin-top:14px;text-align:center">اضغط على أي صلاة لخطواتها.</div></div>';
    host().innerHTML=h; paint();
    document.getElementById('slhBack').onclick=back;
    Array.prototype.forEach.call(document.querySelectorAll('#slh .slhc'),function(c){ c.onclick=function(){ stepsScreen(c.getAttribute('data-nm')) } });
  }

  /* ناخد خلفية الشاشة الكاملة بتاعة التطبيق نفسه (نفس التدرّج بالألوان الأربعة) */
  function paintTo(el){
    try{
      var ref=document.getElementById('h57tas')||document.getElementById('h57');
      if(!ref)return; var cs=getComputedStyle(ref);
      var im=cs.backgroundImage;
      if(im&&im!=='none'){el.style.backgroundImage=im;el.style.backgroundColor='transparent'}
      else el.style.backgroundColor=cs.backgroundColor||'#00170d';
      el.style.color=cs.color||'#fff';
    }catch(e){}
  }
  function paint(){ var h=document.getElementById('slh'); if(h)paintTo(h) }
  function open(){ cssOnce(); sectionScreen(); paint(); try{window.scrollTo(0,0)}catch(e){} }

  /* ---- البلاطة: نسخة من بلاطة «مواقيت الصلاة» بنفس الشكل، برسم وشعار مختلفين ---- */
  function inject(){
    var g=document.querySelector('#h57 .grid'); if(!g)return;
    var ex=g.querySelector('[data-go="salah"]');
    if(ex){ var w=ex.closest('.cell')||ex; if(g.lastElementChild!==w) g.appendChild(w); dress(ex); return }
    var btn=g.querySelector('[data-go="prayer"]'); if(!btn)return;
    var cell=btn.parentElement, clone=cell.cloneNode(true);
    var b=clone.querySelector('[data-go]'); if(!b)return;
    b.setAttribute('data-go','salah');
    var ct=b.querySelector('.ct'); if(ct)ct.textContent='أداء الصلاة';
    var a=b.querySelector('.art');
    if(a)a.innerHTML='<g transform="translate(83,98) scale(0.60) translate(-60,-86)">'+fig('takbir')+'</g>';
    /* مفاتيح SVG متكررة في النسخة — نعيد تسميتها عشان ما تتعارضش */
    Array.prototype.forEach.call(clone.querySelectorAll('[id]'),function(el){
      var old=el.id, nw=old+'_slh'; el.id=nw;
      Array.prototype.forEach.call(clone.querySelectorAll('[href="#'+old+'"]'),function(u){ u.setAttribute('href','#'+nw) });
      Array.prototype.forEach.call(clone.querySelectorAll('[mask="url(#'+old+')"]'),function(u){ u.setAttribute('mask','url(#'+nw+')') });
      Array.prototype.forEach.call(clone.querySelectorAll('[clip-path="url(#'+old+')"]'),function(u){ u.setAttribute('clip-path','url(#'+nw+')') });
    });
    /* نضيفه آخر الشبكة — كده مفيش بلاطة موجودة بتتحرك من مكانها */
    cell.parentElement.appendChild(clone);
    if(b.classList)b.classList.add('pv-nt');
    dress(b);
  }

  /* البلاطة بتاخد نفس شكل البلاطات التانية: صورة من نفس مجلد اللوحة + نفس تسمية الـCSS */
  function hideTile(b){
    /* لغاية ما صورة البلاطة تيجي من مؤمّن: البلاطة ما تظهرش خالص بدل ما تبان مكسورة */
    try{ var c=b.closest('.cell')||b; c.style.setProperty('display','none','important'); }catch(e){}
  }
  function tileSrc(){
    var im=document.querySelector('#h57 .grid .ic-img');
    var base=im?im.src.replace(/tile-[^/]*$/,''):'assets/tiles2/';
    return base+'tile-17-salah.png?v=95';
  }
  function dress(b){
    try{
      var src=document.querySelector('#h57 .grid [data-go="prayer"]')||b;
      var sw=src.querySelector('.ic-wrap');
      if(sw){
        var w=b.querySelector('.ic-wrap');
        if(!w){ w=sw.cloneNode(true); b.appendChild(w); }
        var im=w.querySelector('img');
        if(im){
          if(im.getAttribute('data-src')!=='t17'){ im.setAttribute('data-src','t17'); im.onerror=function(){ hideTile(b) }; }
          if(!w.dataset.pvSweep){ w.dataset.pvSweep='1'; w.classList.add('pv-sweep'); }
          var want=tileSrc(); if(im.getAttribute('src')!==want) im.src=want;
        }
        Array.prototype.forEach.call(b.querySelectorAll('svg'),function(s){ s.style.display='none' });
      }
      /* الاسم محروق جوّا صورة البلاطة — ممنوع نرسم أي تسمية فوقها */
      var old1=b.querySelector('.v82lb'); if(old1) old1.remove();
      var ct=b.querySelector('.ct'); if(ct){ ct.style.display='none'; ct.setAttribute('aria-hidden','true'); }
      var cell=b.closest('.cell')||b;
      cell.querySelectorAll('.v82lb,.ct,.cl').forEach(function(n){ n.style.display='none' });
      cell.setAttribute('aria-label','كيفية الصلاة');
    }catch(e){}
  }

  document.addEventListener('click',function(e){
    var t=e.target&&e.target.closest?e.target.closest('[data-go="salah"]'):null;
    if(!t)return; e.preventDefault(); e.stopPropagation(); open();
  },true);

  try{ new MutationObserver(inject).observe(document.documentElement,{childList:true,subtree:true}) }catch(e){}
  setInterval(inject,900);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();
