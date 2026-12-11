(function (global) {
  const MUTE_KEY = 'yulha_arcade_muted_v1';
  let ac = null;
  let bgmEl = null;
  let muted = false;
  let bgmVolume = 0.26;
  let noiseBuf = null;
  let unlocked = false;
  let muteBtn = null;

  try {
    muted = localStorage.getItem(MUTE_KEY) === '1';
  } catch {}

  function ensureAudioContext() {
    if (!ac) {
      const Ctx = global.AudioContext || global.webkitAudioContext;
      if (Ctx) ac = new Ctx();
    }
    if (ac && ac.state === 'suspended') {
      ac.resume().catch(() => {});
    }
    return ac;
  }

  function getNoiseBuffer(ctx) {
    if (noiseBuf && noiseBuf.sampleRate === ctx.sampleRate) return noiseBuf;
    const len = Math.floor(ctx.sampleRate * 0.45);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    noiseBuf = buf;
    return buf;
  }

  function tone(fStart, fEnd, dur, type = 'sine', gain = 0.12, delay = 0) {
    if (muted) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, fStart), now);
    if (fEnd && fEnd !== fStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, fEnd), now + dur);
    }
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gain, now + Math.min(0.014, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function noise(dur, filterFreq = 1200, filterType = 'bandpass', gain = 0.12, delay = 0) {
    if (muted) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = getNoiseBuffer(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, now);
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    src.start(now);
    src.stop(now + dur + 0.02);
  }

  function playSfx(name) {
    if (muted) return;
    try {
      switch (name) {
        case 'jump':
          tone(260, 560, 0.12, 'triangle', 0.14);
          break;
        case 'doubleJump':
          tone(420, 880, 0.13, 'sine', 0.14);
          tone(660, 1080, 0.09, 'triangle', 0.08, 0.03);
          break;
        case 'coin':
        case 'jelly':
        case 'apple':
          tone(988, 988, 0.06, 'sine', 0.12);
          tone(1318, 1318, 0.14, 'triangle', 0.13, 0.055);
          break;
        case 'pop':
          tone(360, 740, 0.08, 'sine', 0.14);
          break;
        case 'splash':
        case 'boom':
          tone(170, 44, 0.24, 'sawtooth', 0.16);
          noise(0.24, 720, 'lowpass', 0.18);
          break;
        case 'hit':
          tone(210, 68, 0.16, 'sawtooth', 0.14);
          noise(0.11, 950, 'bandpass', 0.12);
          break;
        case 'shoot':
        case 'laser':
          tone(860, 220, 0.08, 'triangle', 0.09);
          break;
        case 'slash':
          noise(0.09, 2400, 'highpass', 0.13);
          tone(520, 240, 0.08, 'triangle', 0.09);
          break;
        case 'boost':
          tone(300, 920, 0.24, 'sawtooth', 0.10);
          noise(0.22, 1800, 'bandpass', 0.10);
          break;
        case 'kick':
          tone(150, 48, 0.13, 'sine', 0.20);
          noise(0.06, 800, 'lowpass', 0.10);
          break;
        case 'swish':
          noise(0.14, 2600, 'highpass', 0.14);
          tone(780, 1040, 0.10, 'sine', 0.10, 0.04);
          break;
        case 'whistle':
          tone(2450, 2580, 0.16, 'sine', 0.08);
          tone(2580, 2400, 0.14, 'sine', 0.07, 0.12);
          break;
        case 'catch':
          noise(0.10, 1400, 'bandpass', 0.11);
          tone(660, 660, 0.08, 'sine', 0.12, 0.04);
          tone(880, 1174, 0.15, 'triangle', 0.12, 0.11);
          break;
        case 'mine':
          tone(240, 95, 0.07, 'square', 0.08);
          noise(0.05, 900, 'bandpass', 0.08);
          break;
        case 'place':
          tone(440, 620, 0.06, 'triangle', 0.09);
          break;
        case 'levelUp':
          [523, 659, 784, 1046].forEach((f, idx) => tone(f, f, 0.11, 'triangle', 0.13, idx * 0.07));
          break;
        case 'win':
          [523, 659, 784, 1046, 784, 1046].forEach((f, idx) => tone(f, f, idx === 5 ? 0.28 : 0.10, 'triangle', 0.14, idx * 0.085));
          break;
        case 'lose':
          [392, 349, 330, 262].forEach((f, idx) => tone(f, f * 0.96, 0.15, 'sawtooth', 0.10, idx * 0.11));
          break;
        case 'click':
        default:
          tone(620, 720, 0.045, 'sine', 0.07);
          break;
      }
    } catch {}
  }

  function syncMuteUI() {
    if (!muteBtn) return;
    muteBtn.textContent = muted ? '🔇 음소거' : '🔊 음악';
    muteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
    muteBtn.style.opacity = muted ? '0.72' : '1';
  }

  function syncBgmState() {
    if (!bgmEl) return;
    bgmEl.volume = bgmVolume;
    bgmEl.muted = muted;
    if (muted) {
      try { bgmEl.pause(); } catch {}
    } else if (unlocked && !document.hidden) {
      bgmEl.play().catch(() => {});
    }
  }

  function unlock() {
    unlocked = true;
    ensureAudioContext();
    syncBgmState();
  }

  function mountToggleButton(mountSelector) {
    if (muteBtn || !document.body) return;
    muteBtn = document.createElement('button');
    muteBtn.type = 'button';
    muteBtn.id = 'vibeAudioToggle';
    muteBtn.setAttribute('aria-label', '배경음악 및 효과음 켜기/끄기');
    Object.assign(muteBtn.style, {
      border: '1px solid rgba(255,255,255,0.28)',
      background: 'rgba(15,23,42,0.72)',
      color: '#f8fafc',
      borderRadius: '999px',
      padding: '4px 10px',
      minHeight: '28px',
      fontSize: '11.5px',
      fontWeight: '800',
      fontFamily: 'inherit',
      cursor: 'pointer',
      touchAction: 'manipulation',
      flexShrink: '0'
    });
    muteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      muteBtn.blur();
      try { global.focus(); } catch {}
      muted = !muted;
      try { localStorage.setItem(MUTE_KEY, muted ? '1' : '0'); } catch {}
      syncMuteUI();
      if (!muted) unlock();
      else syncBgmState();
      if (!muted) playSfx('click');
    });
    syncMuteUI();

    const host = (mountSelector && document.querySelector(mountSelector)) ||
      document.querySelector('.hud, .top, .hotbar');
    if (host) {
      host.appendChild(muteBtn);
    } else {
      Object.assign(muteBtn.style, {
        position: 'fixed',
        top: '8px',
        right: '8px',
        zIndex: '40'
      });
      document.body.appendChild(muteBtn);
    }
  }

  let pcInstalled = false;

  function normKey(e) {
    const codeMap = {
      KeyW: 'w', KeyA: 'a', KeyS: 's', KeyD: 'd',
      KeyZ: 'z', KeyX: 'x', Space: ' ',
      Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Digit5: '5',
      Numpad1: '1', Numpad2: '2', Numpad3: '3', Numpad4: '4', Numpad5: '5'
    };
    return codeMap[e.code] || e.key;
  }

  function installPcSupport(pcKeys) {
    if (!pcInstalled) {
      pcInstalled = true;
      if (!document.getElementById('vibePcStyle') && document.head) {
        const st = document.createElement('style');
        st.id = 'vibePcStyle';
        st.textContent = `
          .vibe-pc-keys {
            display: none;
            width: 100%;
            max-width: 780px;
            margin-top: 8px;
            padding: 7px 12px;
            border-radius: 10px;
            background: rgba(15, 23, 42, 0.72);
            border: 1px solid rgba(148, 163, 184, 0.28);
            color: #e2e8f0;
            font-size: 12px;
            font-weight: 700;
            gap: 8px 14px;
            flex-wrap: wrap;
            align-items: center;
            justify-content: center;
          }
          .vibe-pc-item { display: inline-flex; align-items: center; gap: 5px; }
          .vibe-pc-keys kbd {
            background: rgba(255, 255, 255, 0.14);
            border: 1px solid rgba(255, 255, 255, 0.28);
            border-bottom-width: 2px;
            border-radius: 6px;
            padding: 2px 7px;
            font-family: inherit;
            font-size: 11px;
            font-weight: 800;
            color: #f8fafc;
          }
          .pc-key-hint { display: none; }
          @media (hover: hover) and (pointer: fine) and (min-width: 769px) {
            body > .pad, body > .dpad, body > .controls, body > .ctrl { display: none !important; }
            .vibe-pc-keys { display: flex; }
            .pc-key-hint {
              display: inline-block;
              margin-right: 5px;
              padding: 1px 6px;
              border-radius: 5px;
              background: rgba(15, 23, 42, 0.22);
              border: 1px solid currentColor;
              font-size: 11px;
              font-weight: 900;
              opacity: 0.88;
            }
          }
        `;
        document.head.appendChild(st);
      }

      if (!global.__vibeKeyShim) {
        global.addEventListener('message', (e) => {
          const d = e && e.data;
          if (!d || !d.__vibeKey) return;
          try {
            const ev = new KeyboardEvent(d.eventType, {
              key: d.key,
              code: d.code,
              keyCode: d.keyCode,
              which: d.keyCode,
              bubbles: true,
              cancelable: true
            });
            try {
              Object.defineProperty(ev, 'keyCode', { get: () => d.keyCode });
              Object.defineProperty(ev, 'which', { get: () => d.keyCode });
            } catch {}
            global.dispatchEvent(ev);
          } catch {}
        });
      }

      document.addEventListener('click', (e) => {
        const b = e.target && e.target.closest ? e.target.closest('button') : null;
        if (b) setTimeout(() => { try { b.blur(); } catch {} }, 0);
      }, true);

      global.addEventListener('keydown', (e) => {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key) || e.code === 'Space') {
          e.preventDefault();
        }
        if (e.key === 'Enter' || e.code === 'Space' || e.key === ' ') {
          const ov = document.getElementById('ov') || document.querySelector('.overlay');
          if (ov && getComputedStyle(ov).display !== 'none') {
            const ovBtn = ov.querySelector('button');
            if (ovBtn && !ovBtn.disabled) {
              e.preventDefault();
              e.stopImmediatePropagation();
              ovBtn.click();
              return;
            }
          }
          if (e.key === 'Enter') {
            const nextBtn = document.getElementById('nextBtn');
            if (nextBtn && getComputedStyle(nextBtn).display !== 'none' && !nextBtn.disabled) {
              e.preventDefault();
              e.stopImmediatePropagation();
              nextBtn.click();
            }
          }
        }
      }, true);
    }

    if (Array.isArray(pcKeys) && pcKeys.length && document.body && !document.getElementById('vibePcKeysBar')) {
      const bar = document.createElement('div');
      bar.id = 'vibePcKeysBar';
      bar.className = 'vibe-pc-keys';
      bar.setAttribute('aria-label', 'PC 키보드 조작 안내');
      bar.innerHTML = pcKeys.map(([k, desc]) => {
        const safeK = String(k).replace(/&/g, '&amp;').replace(/</g, '&lt;');
        const safeD = String(desc).replace(/&/g, '&amp;').replace(/</g, '&lt;');
        return `<span class="vibe-pc-item"><kbd>${safeK}</kbd><span>${safeD}</span></span>`;
      }).join('');
      document.body.appendChild(bar);
    }
  }

  function init(opts = {}) {
    if (typeof opts.volume === 'number') bgmVolume = opts.volume;
    if (opts.bgmUrl) {
      if (!bgmEl) {
        bgmEl = new Audio(opts.bgmUrl);
        bgmEl.loop = true;
        bgmEl.preload = 'auto';
      } else if (bgmEl.src !== opts.bgmUrl) {
        bgmEl.src = opts.bgmUrl;
      }
      syncBgmState();
    }
    const attach = () => {
      mountToggleButton(opts.mountSelector);
      installPcSupport(opts.pcKeys);
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', attach, { once: true });
    } else {
      attach();
    }
    ['pointerdown', 'touchstart', 'keydown'].forEach((evt) => {
      global.addEventListener(evt, unlock, { capture: true, passive: true, once: true });
    });
    document.addEventListener('visibilitychange', () => {
      if (!bgmEl) return;
      if (document.hidden) {
        try { bgmEl.pause(); } catch {}
      } else {
        syncBgmState();
      }
    });
  }

  global.VibeAudio = {
    init,
    sfx: playSfx,
    tone,
    unlock,
    normKey,
    isMuted: () => muted
  };
})(window);
