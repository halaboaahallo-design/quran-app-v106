window.__TAS_HTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <symbol id="i-home" viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/></symbol>
  <symbol id="i-mark" viewBox="0 0 24 24"><path d="M7 3h10v18l-5-4-5 4z"/></symbol>
  <symbol id="i-books" viewBox="0 0 24 24"><rect x="4" y="4" width="5" height="16" rx="1"/><rect x="11" y="4" width="5" height="16" rx="1"/><path d="M17.5 6.2l3.2.9-3.4 12.6-3.2-.9z"/></symbol>
  <symbol id="i-gear" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.1"/><path d="M19.4 13.5a7.6 7.6 0 0 0 0-3l1.9-1.4-1.9-3.3-2.2.9a7.6 7.6 0 0 0-2.6-1.5L14.3 3h-4.6l-.3 2.2a7.6 7.6 0 0 0-2.6 1.5l-2.2-.9L2.7 9.1l1.9 1.4a7.6 7.6 0 0 0 0 3l-1.9 1.4 1.9 3.3 2.2-.9a7.6 7.6 0 0 0 2.6 1.5l.3 2.2h4.6l.3-2.2a7.6 7.6 0 0 0 2.6-1.5l2.2.9 1.9-3.3z"/></symbol>
  <symbol id="i-back" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></symbol>
  <symbol id="i-beads" viewBox="0 0 24 24"><circle cx="12" cy="4.6" r="1.45"/><circle cx="17.4" cy="7.6" r="1.45"/><circle cx="19.4" cy="13.4" r="1.45"/><circle cx="15.6" cy="18.2" r="1.45"/><circle cx="8.4" cy="18.2" r="1.45"/><circle cx="4.6" cy="13.4" r="1.45"/><circle cx="6.6" cy="7.6" r="1.45"/><path d="M12 19.8v2.4"/></symbol>
  <symbol id="i-reset" viewBox="0 0 24 24"><path d="M4.5 12a7.5 7.5 0 1 0 2.6-5.7"/><path d="M4.2 4.6v4.6h4.6"/></symbol>
  <symbol id="i-snd-on" viewBox="0 0 24 24"><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.2a9.5 9.5 0 0 1 0 13.6"/></symbol>
  <symbol id="i-snd-off" viewBox="0 0 24 24"><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M22 9l-6 6"/><path d="M16 9l6 6"/></symbol>
</defs></svg>
<div id="h57tas" data-mat="amber"><i class="frame"></i>
  <header class="hd">
    <button class="back" type="button" aria-label="رجوع"><svg><use href="#i-back"/></svg></button>
    <span class="sec">السبحة</span>
    <span class="hdsp"></span>
    <button class="tsnd" id="tsnd" type="button" aria-label="صوت التسبيح" aria-pressed="true"><svg><use href="#i-snd-on"/></svg></button>
  </header>

  <button class="dhikr-chip" id="dhikrBtn" type="button" aria-label="تغيير الذكر">
    <span id="dhikrTxt">سبحان الله</span>
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg>
  </button>

  <div class="stage">
    <div class="counter" id="counter" role="button" tabindex="0" aria-label="اضغط للتسبيح">
      <svg class="tas-svg" id="tasSvg" viewBox="0 0 320 398" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <!-- Ambient inner glow behind counter -->
          <radialGradient id="tasCenterGlow" cx="50%" cy="46%" r="50%">
            <stop offset="0%" stop-color="#f6d98a" stop-opacity=".18"/>
            <stop offset="65%" stop-color="#e8ba4b" stop-opacity=".04"/>
            <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
          </radialGradient>

          <!-- Gold metallic gradient for spacers, crown, collar -->
          <linearGradient id="tasGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fff6d4"/>
            <stop offset="30%" stop-color="#f3d277"/>
            <stop offset="65%" stop-color="#c39126"/>
            <stop offset="100%" stop-color="#6c4b10"/>
          </linearGradient>

          <!-- Tassel silk cord gradient -->
          <linearGradient id="tasSilkAmber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#7a4c0b"/><stop offset="45%" stop-color="#e0a93e"/><stop offset="100%" stop-color="#5e3706"/>
          </linearGradient>
          <linearGradient id="tasSilkEmerald" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#063d28"/><stop offset="45%" stop-color="#1ea870"/><stop offset="100%" stop-color="#04291b"/>
          </linearGradient>
          <linearGradient id="tasSilkOud" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#2b170b"/><stop offset="45%" stop-color="#9e6236"/><stop offset="100%" stop-color="#1e0f07"/>
          </linearGradient>
          <linearGradient id="tasSilkPearl" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#8b7a5a"/><stop offset="45%" stop-color="#f4ebd2"/><stop offset="100%" stop-color="#756547"/>
          </linearGradient>

          <!-- Bead materials: Uncounted (dim) & Counted (luminous) -->
          <radialGradient id="b-amber-off" cx="34%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#f7d586"/>
            <stop offset="28%" stop-color="#be7b1b"/>
            <stop offset="72%" stop-color="#6b3e06"/>
            <stop offset="100%" stop-color="#2e1802"/>
          </radialGradient>
          <radialGradient id="b-amber-on" cx="32%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#fffbe6"/>
            <stop offset="24%" stop-color="#ffe085"/>
            <stop offset="68%" stop-color="#d8921e"/>
            <stop offset="100%" stop-color="#7a4606"/>
          </radialGradient>

          <radialGradient id="b-emerald-off" cx="34%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#5fdba8"/>
            <stop offset="30%" stop-color="#117a51"/>
            <stop offset="74%" stop-color="#06402a"/>
            <stop offset="100%" stop-color="#021f14"/>
          </radialGradient>
          <radialGradient id="b-emerald-on" cx="32%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#eafff5"/>
            <stop offset="24%" stop-color="#58eba8"/>
            <stop offset="68%" stop-color="#149a64"/>
            <stop offset="100%" stop-color="#074d31"/>
          </radialGradient>

          <radialGradient id="b-oud-off" cx="34%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#c48a5b"/>
            <stop offset="30%" stop-color="#734120"/>
            <stop offset="74%" stop-color="#3e200d"/>
            <stop offset="100%" stop-color="#1b0c04"/>
          </radialGradient>
          <radialGradient id="b-oud-on" cx="32%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#ffe7c7"/>
            <stop offset="26%" stop-color="#d89554"/>
            <stop offset="70%" stop-color="#8b4f21"/>
            <stop offset="100%" stop-color="#45220a"/>
          </radialGradient>

          <radialGradient id="b-pearl-off" cx="34%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="34%" stop-color="#dfd3bc"/>
            <stop offset="75%" stop-color="#9c8d72"/>
            <stop offset="100%" stop-color="#594e3b"/>
          </radialGradient>
          <radialGradient id="b-pearl-on" cx="32%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="30%" stop-color="#fff8e3"/>
            <stop offset="70%" stop-color="#e5cd90"/>
            <stop offset="100%" stop-color="#a28342"/>
          </radialGradient>

          <!-- Soft drop shadow under each bead -->
          <filter id="tasBeadSh" x="-45%" y="-45%" width="190%" height="190%">
            <feDropShadow dx="0" dy="2.6" stdDeviation="2.2" flood-color="#000000" flood-opacity="0.52"/>
          </filter>
          <!-- Warm golden glow for active bead -->
          <filter id="tasActiveGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="3.4" result="b"/>
            <feFlood flood-color="#ffe9a3" flood-opacity="0.88" result="c"/>
            <feComposite in="c" in2="b" operator="in" result="g"/>
            <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        <!-- Soft aura behind loop -->
        <ellipse cx="160" cy="166" rx="116" ry="126" fill="url(#tasCenterGlow)"/>

        <!-- Silk cord connecting the 33 beads -->
        <path id="beadCord" class="tas-cord" fill="none" stroke="url(#tasGold)" stroke-width="2.1" stroke-opacity=".55"/>

        <!-- Tassel & Imam bead group (at bottom of the loop) -->
        <g id="tasImamWrap" transform="translate(160, 294)">
          <g id="tasTassel" class="tas-tassel">
            <!-- Hanging silk strands -->
            <path d="M-4,31 C-7,50 -11,64 -14,78 M-2,31 C-4,50 -6,66 -8,82 M0,31 L0,85 M2,31 C4,50 6,66 8,82 M4,31 C7,50 11,64 14,78"
              stroke-width="2.4" stroke-linecap="round" class="tassel-strands" fill="none"/>
            <path d="M-3,31 C-5,48 -7,64 -10,80 M-1,31 C-1,48 -2,65 -3,83 M1,31 C1,48 2,65 3,83 M3,31 C5,48 7,64 10,80"
              stroke-width="1.2" stroke-linecap="round" stroke="#fff2c2" stroke-opacity=".35" fill="none"/>
            <!-- Gold braided tassel collar -->
            <rect x="-7.5" y="25" width="15" height="8" rx="3" fill="url(#tasGold)" stroke="#5b3e0d" stroke-width=".6"/>
            <path d="M-7,28 H7 M-7,30.5 H7" stroke="#6c4b10" stroke-width=".6" stroke-opacity=".6"/>
            <!-- Mini gold knot bead above tassel -->
            <circle cx="0" cy="21" r="4.5" fill="url(#tasGold)"/>
          </g>
          <!-- Ornate Imam bead (المنارة) -->
          <path d="M-6,-2 C-9,4 -9,14 0,18 C9,14 9,4 6,-2 Z" class="imam-body" filter="url(#tasBeadSh)"/>
          <!-- Imam gold top & bottom crowns -->
          <ellipse cx="0" cy="-2" rx="6.2" ry="2.2" fill="url(#tasGold)"/>
          <ellipse cx="0" cy="17.5" rx="4.6" ry="1.8" fill="url(#tasGold)"/>
          <!-- Specular sheen on Imam -->
          <ellipse cx="-2.4" cy="4.5" rx="1.6" ry="4" fill="#ffffff" fill-opacity=".32" transform="rotate(-12 -2.4 4.5)"/>
        </g>

        <!-- Dynamic 33 beads + 2 gold spacers rendered by tasbih.js -->
        <g id="beads" filter="url(#tasBeadSh)"></g>
        <!-- Highlight halo on the active bead -->
        <circle id="beadRing" class="bead-ring" cx="160" cy="40" r="14" opacity="0"/>
      </svg>

      <span class="pulse" id="pulse" aria-hidden="true"></span>
      <div class="face">
        <span class="num" id="count">٠</span>
        <span class="of">من <bdi><b id="tgt">٣٣</b></bdi></span>
        <span class="lap" id="lapInfo" hidden></span>
        <span class="tap-hint" id="tapHint">اضغط للتسبيح</span>
        <span class="done-t" id="doneT">تمت الجولة</span>
      </div>
    </div>
  </div>

  <div class="mat-row" id="matRow" role="group" aria-label="خامة السبحة">
    <button type="button" data-m="amber" class="on" aria-label="كهرمان"><i class="sw sw-amber"></i><span>كهرمان</span></button>
    <button type="button" data-m="emerald" aria-label="زمرد"><i class="sw sw-emerald"></i><span>زمرد</span></button>
    <button type="button" data-m="oud" aria-label="عود"><i class="sw sw-oud"></i><span>عود</span></button>
    <button type="button" data-m="pearl" aria-label="لؤلؤ"><i class="sw sw-pearl"></i><span>لؤلؤ</span></button>
  </div>

  <div class="seg" id="seg" role="group" aria-label="عدد التسبيحات">
    <button type="button" data-t="33" class="on">٣٣</button>
    <button type="button" data-t="99">٩٩</button>
    <button type="button" data-t="100">١٠٠</button>
    <button type="button" data-t="custom" id="custBtn">مخصص</button>
  </div>

  <div class="row">
    <span class="rounds"><svg><use href="#i-beads"/></svg>الجولات <bdi><b id="rounds">١</b></bdi></span>
    <button type="button" class="reset" id="reset">
      <span class="fill" id="rfill"></span>
      <svg><use href="#i-reset"/></svg><span>تصفير</span>
    </button>
  </div>

  <nav class="tabs" aria-label="أقسام التطبيق">
    <button type="button" class="tab"><svg><use href="#i-home"/></svg><span>الرئيسية</span></button>
    <button type="button" class="tab"><svg><use href="#i-search"/></svg><span>بحث</span></button>
    <button type="button" class="tab"><svg><use href="#i-mark"/></svg><span>المحفوظ</span></button>
    <button type="button" class="tab"><svg><use href="#i-books"/></svg><span>الكتب</span></button>
    <button type="button" class="tab"><svg><use href="#i-gear"/></svg><span>الإعدادات</span></button>
  </nav>

  <i class="rake"></i>
</div>

<div class="sheet" id="tasSheet" hidden>
  <div class="shscrim" id="tasScrim"></div>
  <div class="panel" role="dialog" aria-modal="true" aria-label="عدد التسبيحات">
    <span class="sh-t">عدد التسبيحات</span>
    <div class="sh-v"><input id="tasCust" inputmode="numeric" value="٣٣" aria-label="العدد"></div>
    <div class="sh-b"><button type="button" class="ok" id="tasShOk">تم</button><button type="button" class="no" id="tasShNo">إلغاء</button></div>
  </div>
</div>`;
