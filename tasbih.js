/* Tasbih: Realistic 33-bead prayer strand (مسبحة) with 4 materials, gold spacers at 11 & 22,
   Imam bead & swaying silk tassel, dhikr cycle, optional tactile click sound (Web Audio),
   vibration feedback, rounds, and localStorage persistence. */
(function(){
  var LS = 'quran.tasbih.v1';
  var AR = '٠١٢٣٤٥٦٧٨٩';
  var MATS = ['amber', 'emerald', 'oud', 'pearl'];
  var DHIKR = [
    'سبحان الله',
    'الحمد لله',
    'الله أكبر',
    'لا إله إلا الله',
    'أستغفر الله',
    'اللهم صلِّ على محمد',
    'سبحان الله وبحمده'
  ];
  var BEAD_COUNT = 33;

  var S = { count: 0, target: 33, rounds: 1, custom: 33, mat: 'amber', dhikr: 0, snd: true };
  var built = false, beadEls = [], beadPts = [], audioCtx = null;

  function ar(n){ return String(n).replace(/[0-9]/g, function(d){ return AR[+d]; }); }
  function toEn(s){ return String(s).replace(/[٠-٩]/g, function(d){ return AR.indexOf(d); }).replace(/[^0-9]/g, ''); }
  function $(s){ return document.querySelector('#h57tas ' + s) || document.querySelector(s); }

  function load(){
    try{
      var r = JSON.parse(localStorage.getItem(LS) || 'null');
      if(r && typeof r === 'object'){
        if(typeof r.count === 'number' && r.count >= 0) S.count = Math.floor(r.count);
        if(typeof r.target === 'number' && r.target >= 1 && r.target <= 9999) S.target = Math.floor(r.target);
        if(typeof r.rounds === 'number' && r.rounds >= 1) S.rounds = Math.floor(r.rounds);
        if(typeof r.custom === 'number' && r.custom >= 1 && r.custom <= 9999) S.custom = Math.floor(r.custom);
        if(MATS.indexOf(r.mat) >= 0) S.mat = r.mat;
        if(typeof r.dhikr === 'number' && r.dhikr >= 0 && r.dhikr < DHIKR.length) S.dhikr = r.dhikr;
        if(typeof r.snd === 'boolean') S.snd = r.snd;
      }
    }catch(e){}
  }

  function save(){
    try{ localStorage.setItem(LS, JSON.stringify(S)); }catch(e){}
  }

  /* Soft tactile click synthesized via Web Audio API — no external files needed */
  function playClick(done){
    if(!S.snd) return;
    try{
      var AC = window.AudioContext || window.webkitAudioContext;
      if(!AC) return;
      if(!audioCtx) audioCtx = new AC();
      if(audioCtx.state === 'suspended') audioCtx.resume();
      var now = audioCtx.currentTime;
      if(done){
        /* Gentle warm double-chime on completing a round */
        [523.25, 659.25].forEach(function(freq, idx){
          var o = audioCtx.createOscillator();
          var g = audioCtx.createGain();
          o.type = 'sine';
          o.frequency.setValueAtTime(freq, now + idx * 0.09);
          g.gain.setValueAtTime(0.0001, now + idx * 0.09);
          g.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.09 + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.09 + 0.36);
          o.connect(g); g.connect(audioCtx.destination);
          o.start(now + idx * 0.09);
          o.stop(now + idx * 0.09 + 0.4);
        });
      } else {
        /* Crisp wooden/amber bead clack */
        var o1 = audioCtx.createOscillator();
        var g1 = audioCtx.createGain();
        o1.type = 'triangle';
        o1.frequency.setValueAtTime(520, now);
        o1.frequency.exponentialRampToValueAtTime(165, now + 0.042);
        g1.gain.setValueAtTime(0.0001, now);
        g1.gain.exponentialRampToValueAtTime(0.11, now + 0.004);
        g1.gain.exponentialRampToValueAtTime(0.0001, now + 0.048);
        o1.connect(g1); g1.connect(audioCtx.destination);
        o1.start(now); o1.stop(now + 0.055);
      }
    }catch(e){}
  }

  /* Compute 33 bead positions + 2 gold spacer positions along an elegant teardrop-oval loop */
  function buildBeads(){
    var g = $('#beads'), cord = $('#beadCord');
    if(!g || !cord) return;
    while(g.firstChild) g.removeChild(g.firstChild);
    beadEls = []; beadPts = [];

    var cx = 160, cy = 160, rx = 122, ry = 132;
    /* Angle starts right of the bottom Imam bead (90° + gap) going clockwise around to left of Imam */
    var gap = 0.145; /* radians on each side of bottom center */
    var startA = Math.PI / 2 + gap;
    var endA = Math.PI / 2 + Math.PI * 2 - gap;
    var span = endA - startA;

    /* Set silk cord path connecting all beads through the Imam */
    var cordPts = [];
    for(var k = 0; k <= 64; k++){
      var a = startA + (span * k / 64);
      var x = cx + Math.cos(a) * rx;
      var y = cy + Math.sin(a) * ry;
      /* Subtle teardrop pinch near bottom */
      var pinch = Math.max(0, Math.sin(a));
      x = cx + (x - cx) * (1 - pinch * 0.06);
      cordPts.push((k === 0 ? 'M' : 'L') + x.toFixed(1) + ',' + y.toFixed(1));
    }
    /* Close cord cleanly into Imam top crown */
    cord.setAttribute('d', 'M160,292 ' + cordPts.join(' ') + ' L160,292');

    var NS = 'http://www.w3.org/2000/svg';
    /* Position along angle with tiny extra space around the two gold dividers (after bead 11 and 22) */
    function posAt(slot){
      /* Total slots: 33 beads + 2 spacers = 35 visual weights */
      var t = slot / (BEAD_COUNT + 1);
      var a = startA + span * t;
      var pinch = Math.max(0, Math.sin(a));
      return {
        x: cx + Math.cos(a) * rx * (1 - pinch * 0.06),
        y: cy + Math.sin(a) * ry,
        a: a
      };
    }

    var slot = 0;
    for(var i = 0; i < BEAD_COUNT; i++){
      slot += (i === 0) ? 0.42 : 1;
      if(i === 11 || i === 22){
        /* Gold divider spacer (شاهد / فاصل) */
        var sp = posAt(slot - 0.15);
        var deg = (sp.a * 180 / Math.PI) + 90;
        var sRect = document.createElementNS(NS, 'rect');
        sRect.setAttribute('x', (sp.x - 6.2).toFixed(1));
        sRect.setAttribute('y', (sp.y - 2.6).toFixed(1));
        sRect.setAttribute('width', '12.4');
        sRect.setAttribute('height', '5.2');
        sRect.setAttribute('rx', '2.5');
        sRect.setAttribute('fill', 'url(#tasGold)');
        sRect.setAttribute('stroke', '#61420b');
        sRect.setAttribute('stroke-width', '0.55');
        sRect.setAttribute('transform', 'rotate(' + deg.toFixed(1) + ' ' + sp.x.toFixed(1) + ' ' + sp.y.toFixed(1) + ')');
        g.appendChild(sRect);
        slot += 0.34;
      }

      var pt = posAt(slot);
      beadPts.push(pt);

      var grp = document.createElementNS(NS, 'g');
      grp.setAttribute('class', 'tas-bead');
      grp.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ',' + pt.y.toFixed(1) + ')');

      /* Main 3D shaded sphere */
      var c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', '9.6');
      c.setAttribute('class', 'b-sphere');
      grp.appendChild(c);

      /* Subtle golden rim ring shown when counted */
      var rim = document.createElementNS(NS, 'circle');
      rim.setAttribute('r', '9.6');
      rim.setAttribute('fill', 'none');
      rim.setAttribute('class', 'b-rim');
      grp.appendChild(rim);

      /* Crisp specular glass/polish highlight */
      var hl = document.createElementNS(NS, 'ellipse');
      hl.setAttribute('cx', '-3.1');
      hl.setAttribute('cy', '-3.3');
      hl.setAttribute('rx', '3.0');
      hl.setAttribute('ry', '1.9');
      hl.setAttribute('transform', 'rotate(-32 -3.1 -3.3)');
      hl.setAttribute('class', 'b-spec');
      grp.appendChild(hl);

      /* Tiny secondary bounce light at bottom-right */
      var hl2 = document.createElementNS(NS, 'circle');
      hl2.setAttribute('cx', '3.8');
      hl2.setAttribute('cy', '4.1');
      hl2.setAttribute('r', '1.15');
      hl2.setAttribute('class', 'b-rim-dot');
      grp.appendChild(hl2);

      g.appendChild(grp);
      beadEls.push(grp);
    }
  }

  function build(){
    if(built) return;
    built = true;
    document.body.insertAdjacentHTML('beforeend', window.__TAS_HTML);
    var wrap = document.getElementById('h57tas');
    var sh = document.getElementById('tasSheet');
    if(wrap && sh && sh.parentElement !== wrap) wrap.appendChild(sh);

    load();
    buildBeads();

    var bk = $('.back');
    if(bk) bk.onclick = function(){ close(); };

    var sndBtn = $('#tsnd');
    if(sndBtn) sndBtn.onclick = function(){
      S.snd = !S.snd;
      renderSound();
      save();
      if(S.snd) playClick(false);
    };

    var dhikrBtn = $('#dhikrBtn');
    if(dhikrBtn) dhikrBtn.onclick = function(){
      S.dhikr = (S.dhikr + 1) % DHIKR.length;
      renderDhikr();
      save();
    };

    var matRow = $('#matRow');
    if(matRow) matRow.onclick = function(e){
      var b = e.target.closest('button[data-m]');
      if(!b) return;
      var m = b.getAttribute('data-m');
      if(MATS.indexOf(m) >= 0){
        S.mat = m;
        render();
        save();
      }
    };

    $('#counter').onclick = function(e){ tap(e); };
    $('#counter').addEventListener('keydown', function(e){
      if(e.key === ' ' || e.key === 'Enter'){ e.preventDefault(); tap(null); }
    });

    $('#seg').onclick = function(e){
      var b = e.target.closest('button');
      if(!b) return;
      var v = b.getAttribute('data-t');
      if(v === 'custom'){ openSheet(); return; }
      S.target = +v;
      if(S.count > S.target) S.count = 0;
      render();
      save();
    };

    $('#tasShOk').onclick = function(){
      var v = +toEn($('#tasCust').value);
      if(v >= 1 && v <= 9999){
        S.target = v;
        S.custom = v;
        if(S.count > S.target) S.count = 0;
        render();
        save();
      }
      closeSheet();
    };
    $('#tasShNo').onclick = closeSheet;
    $('#tasScrim').onclick = closeSheet;
    $('#tasCust').addEventListener('input', function(){
      var v = toEn(this.value).slice(0, 4);
      this.value = v ? ar(v) : '';
    });
    $('#tasCust').addEventListener('keydown', function(e){
      if(e.key === 'Enter'){ e.preventDefault(); $('#tasShOk').click(); }
      else if(e.key === 'Escape'){ closeSheet(); }
    });

    var rb = $('#reset'), rf = $('#rfill'), HOLD = 240, t0 = 0, holding = false;
    function step(ts){
      if(!holding) return;
      var p = Math.min(1, (ts - t0) / HOLD);
      rf.style.width = (p * 100) + '%';
      if(p >= 1){
        holding = false;
        rf.style.width = '0%';
        S.count = 0;
        S.rounds = 1;
        render();
        save();
        rb.classList.add('done');
        setTimeout(function(){ rb.classList.remove('done'); }, 520);
        if(navigator.vibrate) navigator.vibrate([0, 10, 40, 10]);
        return;
      }
      requestAnimationFrame(step);
    }
    rb.addEventListener('click', function(){
      if(holding) return;
      holding = true;
      t0 = performance.now();
      requestAnimationFrame(step);
    });
    rb.addEventListener('contextmenu', function(e){ e.preventDefault(); });

    $('.tabs').querySelectorAll('.tab').forEach(function(b, i){
      b.onclick = function(){
        if(i === 0){ close(); return; }
        close();
        var t = ['home', 'surahs', 'fav', 'books', 'set'][i];
        if(t === 'set'){
          var p = document.getElementById('h58pal');
          if(p) p.click();
          return;
        }
        if(typeof show === 'function') show(t);
      };
    });

    render();
  }

  function renderSound(){
    var btn = $('#tsnd');
    if(!btn) return;
    btn.setAttribute('aria-pressed', S.snd ? 'true' : 'false');
    var use = btn.querySelector('use');
    if(use) use.setAttribute('href', S.snd ? '#i-snd-on' : '#i-snd-off');
  }

  function renderDhikr(){
    var el = $('#dhikrTxt');
    if(el) el.textContent = DHIKR[S.dhikr % DHIKR.length];
  }

  function render(){
    var wrap = $('#h57tas');
    if(!wrap) return;
    wrap.setAttribute('data-mat', S.mat);

    renderSound();
    renderDhikr();

    var num = $('#count');
    if(!num) return;
    var zero = (S.count === 0);
    num.textContent = ar(S.count);
    num.setAttribute('data-d', S.count >= 1000 ? 4 : (S.count >= 100 ? 3 : (S.count >= 10 ? 2 : 1)));
    var counter = $('#counter');
    if(counter) counter.classList.toggle('zero', zero);

    var hint = $('#tapHint');
    if(hint) hint.hidden = !zero;

    $('#tgt').textContent = ar(S.target);
    $('#rounds').textContent = ar(S.rounds);

    /* Determine how many of the 33 physical beads are lit */
    var litCount = 0;
    var lapInfo = $('#lapInfo');
    if(S.target === BEAD_COUNT){
      litCount = Math.min(BEAD_COUNT, S.count);
      if(lapInfo) lapInfo.hidden = true;
    } else if(S.target > BEAD_COUNT && S.target % BEAD_COUNT === 0){
      /* e.g. 99 => 3 full realistic laps of 33 beads */
      var totalLaps = S.target / BEAD_COUNT;
      var curLap = S.count === 0 ? 1 : Math.min(totalLaps, Math.ceil(S.count / BEAD_COUNT));
      litCount = (S.count === 0) ? 0 : (((S.count - 1) % BEAD_COUNT) + 1);
      if(lapInfo){
        lapInfo.hidden = false;
        lapInfo.textContent = 'دورة ' + ar(curLap) + ' من ' + ar(totalLaps);
      }
    } else if(S.target === 100){
      /* 100 => 3 laps of 33 + final bead glow */
      var lap100 = S.count === 0 ? 1 : (S.count >= 100 ? 3 : Math.ceil(S.count / BEAD_COUNT));
      litCount = S.count === 0 ? 0 : (S.count >= 100 ? BEAD_COUNT : (((S.count - 1) % BEAD_COUNT) + 1));
      if(lapInfo){
        lapInfo.hidden = false;
        lapInfo.textContent = 'دورة ' + ar(lap100) + ' من ' + ar(3);
      }
    } else {
      litCount = Math.round((Math.min(S.count, S.target) / S.target) * BEAD_COUNT);
      if(lapInfo) lapInfo.hidden = true;
    }

    var ring = $('#beadRing');
    for(var i = 0; i < beadEls.length; i++){
      var isLit = i < litCount;
      var isCur = (litCount > 0 && i === litCount - 1);
      beadEls[i].classList.toggle('lit', isLit);
      beadEls[i].classList.toggle('cur', isCur);
    }
    if(ring){
      if(litCount > 0 && beadPts[litCount - 1]){
        var pt = beadPts[litCount - 1];
        ring.setAttribute('cx', pt.x.toFixed(1));
        ring.setAttribute('cy', pt.y.toFixed(1));
        ring.setAttribute('opacity', '1');
      } else {
        ring.setAttribute('opacity', '0');
      }
    }

    var done = S.count >= S.target;
    if(counter) counter.classList.toggle('done', done);
    var dt = $('#doneT');
    if(dt) dt.setAttribute('data-on', done ? '1' : '0');

    $('#seg').querySelectorAll('button').forEach(function(b){
      var v = b.getAttribute('data-t');
      var on = (v === 'custom') ? (S.target !== 33 && S.target !== 99 && S.target !== 100) : (+v === S.target);
      b.classList.toggle('on', on);
    });

    $('#matRow').querySelectorAll('button[data-m]').forEach(function(b){
      b.classList.toggle('on', b.getAttribute('data-m') === S.mat);
    });
  }

  function buzz(done){
    if(navigator.vibrate) navigator.vibrate(done ? [0, 18, 60, 18, 60, 32] : 10);
  }

  function pulse(ev){
    var c = $('#counter'), pl = $('#pulse');
    if(!c || !pl) return;
    var r = c.getBoundingClientRect();
    var x = ev && ev.clientX ? ev.clientX - r.left : r.width / 2;
    var y = ev && ev.clientY ? ev.clientY - r.top : r.height / 2;
    pl.style.left = x + 'px';
    pl.style.top = y + 'px';
    pl.classList.remove('go'); void pl.offsetWidth; pl.classList.add('go');

    var n = $('#count');
    if(n){ n.classList.remove('bump'); void n.offsetWidth; n.classList.add('bump'); }

    var ts = $('#tasTassel');
    if(ts){ ts.classList.remove('sway'); void ts.offsetWidth; ts.classList.add('sway'); }
  }

  function tap(ev){
    if(S.count >= S.target){
      S.rounds++;
      S.count = 0;
    }
    S.count++;
    var done = S.count >= S.target;
    render();
    save();
    buzz(done);
    playClick(done);
    pulse(ev);
  }

  function openSheet(){
    var c = $('#tasCust');
    if(!c) return;
    c.value = ar(S.custom || S.target);
    $('#tasSheet').hidden = false;
    setTimeout(function(){ try{ c.focus(); c.select(); }catch(e){} }, 40);
  }

  function closeSheet(){
    var s = $('#tasSheet');
    if(s) s.hidden = true;
  }

  function open(){
    try{ build(); }catch(e){ console.error('tasbih build', e); return; }
    document.body.classList.add('tason');
    try{ history.replaceState(null, '', '#tasbih'); }catch(e){ location.hash = 'tasbih'; }
    render();
  }

  function close(){
    document.body.classList.remove('tason');
    try{ history.replaceState(null, '', '#'); }catch(e){ location.hash = ''; }
    if(window.__h58) window.__h58.view();
  }

  window.tasbih = open;
  window.__tasbihClose = close;
  addEventListener('hashchange', function(){
    var h = (location.hash || '').replace('#', '');
    if(h !== 'tasbih') document.body.classList.remove('tason');
    else open();
  });
})();
