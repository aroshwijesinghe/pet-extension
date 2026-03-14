(() => {
  if (window.__whalePetLoaded) return;
  window.__whalePetLoaded = true;

  const FOLLOW_SPEED = 0.055;
  const DEADZONE = 1.2;
  const HIDE_DURATION = 3200;
  const W = 200;
  const H = 140;

  let cx = window.innerWidth / 2;
  let cy = window.innerHeight / 2;
  let tx = cx;
  let ty = cy;
  let state = 'follow';
  let hideTimer = null;
  let facingRight = true;
  let isHovering = false;
  let interactionLockUntil = 0;

  const wrap = document.createElement('div');
  wrap.id = 'whale-pet';
  wrap.innerHTML = `
    <div class="whale-inner">
      <svg class="whale-svg" viewBox="0 0 200 135" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="wbg" cx="68%" cy="28%" r="62%">
            <stop offset="0%" stop-color="#82dff8"/>
            <stop offset="50%" stop-color="#2a92cc"/>
            <stop offset="100%" stop-color="#094d80"/>
          </radialGradient>
          <radialGradient id="wbly" cx="50%" cy="28%" r="58%">
            <stop offset="0%" stop-color="#f2fbff"/>
            <stop offset="100%" stop-color="#a6dff5"/>
          </radialGradient>
          <radialGradient id="whd" cx="60%" cy="28%" r="56%">
            <stop offset="0%" stop-color="#90e3fc"/>
            <stop offset="55%" stop-color="#3aaedd"/>
            <stop offset="100%" stop-color="#0c5e9c"/>
          </radialGradient>
          <radialGradient id="wfin" cx="35%" cy="25%" r="65%">
            <stop offset="0%" stop-color="#2f96c8"/>
            <stop offset="100%" stop-color="#083d66"/>
          </radialGradient>
          <radialGradient id="wdors" cx="40%" cy="20%" r="70%">
            <stop offset="0%" stop-color="#3aabe0"/>
            <stop offset="100%" stop-color="#063358"/>
          </radialGradient>
          <radialGradient id="weye" cx="38%" cy="35%" r="55%">
            <stop offset="0%" stop-color="#183e6e"/>
            <stop offset="100%" stop-color="#040d1a"/>
          </radialGradient>
        </defs>

        <ellipse cx="92" cy="128" rx="70" ry="9" fill="rgba(0,30,80,0.18)"/>

        <g class="whale-tail">
          <path d="M27 51 C5 26 0 10 18 34 Q24 51 27 51 Q24 65 18 82 C0 106 5 88 27 65 Q29 58 27 51Z"
                fill="url(#wfin)" stroke="#063860" stroke-width="0.8"/>
        </g>

        <path d="M74 83 Q52 108 36 98 Q56 90 70 75Z" fill="url(#wfin)" stroke="#063860" stroke-width="0.6"/>
        <ellipse cx="92" cy="66" rx="72" ry="43" fill="url(#wbg)" stroke="#0b3e66" stroke-width="0.5"/>
        <ellipse cx="98" cy="80" rx="52" ry="22" fill="url(#wbly)"/>
        <path d="M100 25 Q116 8 128 23 Q118 24 100 25Z" fill="url(#wdors)" stroke="#063860" stroke-width="0.6"/>
        <ellipse cx="148" cy="59" rx="33" ry="31" fill="url(#whd)" stroke="#0b3e66" stroke-width="0.5"/>
        <ellipse cx="115" cy="40" rx="14" ry="7" fill="white" opacity="0.18" transform="rotate(-20,115,40)"/>
        <ellipse cx="158" cy="43" rx="9" ry="5" fill="white" opacity="0.22" transform="rotate(-25,158,43)"/>
        <circle cx="153" cy="51" r="9" fill="white" stroke="#ddf6ff" stroke-width="0.5"/>
        <circle cx="154" cy="51" r="6.5" fill="url(#weye)"/>
        <circle cx="156.5" cy="48.5" r="2.2" fill="white" opacity="0.9"/>
        <circle cx="153.5" cy="53.5" r="1" fill="white" opacity="0.5"/>
        <ellipse class="blowhole" cx="128" cy="28" rx="6.5" ry="3.5" fill="#0c4a74" stroke="#07304e" stroke-width="0.5"/>
        <path d="M140 74 Q150 82 162 74" stroke="#1060a0" stroke-width="2.8" fill="none" stroke-linecap="round"/>
        <ellipse cx="52" cy="74" rx="14" ry="28" fill="none" stroke="#5eceff" stroke-width="1.2" opacity="0.25" transform="rotate(-12,52,74)"/>
      </svg>

      <div class="spray">
        <span class="s1"></span><span class="s2"></span><span class="s3"></span>
        <span class="s4"></span><span class="s5"></span><span class="s6"></span>
        <span class="s7"></span><span class="s8"></span><span class="s9"></span>
        <span class="s10"></span>
      </div>
    </div>`;

  document.body.appendChild(wrap);

  function setPos(x, y) {
    wrap.style.left = x + 'px';
    wrap.style.top = y + 'px';
  }

  setPos(cx - W / 2, cy - H / 2);

  document.addEventListener('mousemove', (e) => {
    tx = e.clientX;
    ty = e.clientY;
  });

  wrap.addEventListener('mouseenter', () => {
    isHovering = true;
  });

  wrap.addEventListener('mouseleave', () => {
    isHovering = false;
  });

  wrap.addEventListener('click', (e) => {
    e.stopPropagation();
    if (state !== 'follow') return;
    interactionLockUntil = Date.now() + 800;
    wrap.classList.add('jumping');
    setTimeout(() => wrap.classList.remove('jumping'), 750);
  });

  wrap.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (state === 'hidden') return;

    state = 'hidden';
    interactionLockUntil = Date.now() + HIDE_DURATION;
    wrap.classList.add('breathing');
    clearTimeout(hideTimer);

    setTimeout(() => {
      wrap.classList.remove('breathing');
      wrap.classList.add('hidden');
    }, 1000);

    hideTimer = setTimeout(() => {
      wrap.classList.remove('hidden');
      state = 'follow';
    }, HIDE_DURATION);
  });

  function tick() {
    if (state === 'follow' && !isHovering && Date.now() >= interactionLockUntil) {
      const tgtX = tx + 32;
      const tgtY = ty - H * 0.58;
      const dx = tgtX - cx;
      const dy = tgtY - cy;

      if (Math.abs(dx) > DEADZONE) cx += dx * FOLLOW_SPEED;
      if (Math.abs(dy) > DEADZONE) cy += dy * FOLLOW_SPEED;

      const shouldFaceRight = tx >= cx + 20;
      if (shouldFaceRight !== facingRight) {
        facingRight = shouldFaceRight;
        wrap.querySelector('.whale-inner').style.transform = facingRight ? 'scaleX(1)' : 'scaleX(-1)';
      }

      cx = Math.max(0, Math.min(window.innerWidth - W, cx));
      cy = Math.max(0, Math.min(window.innerHeight - H, cy));
      setPos(cx, cy);
    }

    requestAnimationFrame(tick);
  }

  tick();
})();
