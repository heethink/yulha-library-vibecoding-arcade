(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SAMPLE_GAMES = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  const cosmicShooterHtml = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>코스믹 슈터</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; -webkit-tap-highlight-color: transparent; }
  body { background: #0d0d19; color: #f7f5ff; font-family: 'Noto Sans KR', -apple-system, sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100dvh; padding: 8px 10px; overflow-x: hidden; overscroll-behavior: none; }
  .hud { width: min(92vw, 520px); display: flex; justify-content: space-between; align-items: center; background: #151526; border: 1px solid #2a2940; border-radius: 10px; padding: 9px 14px; margin-bottom: 8px; font-size: 13.5px; font-weight: 700; }
  .mint { color: #b5fa78; } .lav { color: #ad97ff; }
  .wrap { position: relative; width: min(92vw, 520px); aspect-ratio: 520 / 420; }
  canvas { width: 100%; height: 100%; display: block; background: radial-gradient(circle at 50% 35%, #1d1538, #0b0b16 80%); border: 1px solid #4a3b69; border-radius: 12px; touch-action: none; }
  .pad { width: min(92vw, 520px); display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-top: 10px; touch-action: none; }
  .pad-move { display: flex; gap: 8px; touch-action: none; }
  .pad button { min-width: 68px; min-height: 54px; padding: 0 18px; border-radius: 14px; background: #1c1934; color: #f7f5ff; border: 1.5px solid #ad97ff; font-size: 18px; font-weight: 900; cursor: pointer; touch-action: none; }
  .pad button:active, .pad button.is-pressed { background: #ad97ff; color: #0d0d19; transform: scale(0.96); }
  .pad .fire-btn { background: #b5fa78; color: #192310; border-color: #9ae85b; min-width: 98px; font-size: 16px; }
  .overlay { position: absolute; inset: 0; border-radius: 12px; background: rgba(13, 13, 25, 0.88); backdrop-filter: blur(4px); display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 20px; gap: 12px; }
  .overlay.hidden { display: none; }
  h1 { font-size: 24px; color: #ad97ff; font-weight: 900; }
  p { font-size: 13.5px; color: #b8b6cd; max-width: 330px; line-height: 1.5; }
  button { background: #b5fa78; color: #192310; border: none; padding: 11px 26px; border-radius: 8px; font-size: 15px; font-weight: 800; cursor: pointer; touch-action: manipulation; }
  @media (hover: hover) and (pointer: fine) and (min-width: 769px) {
    .hud, .wrap, .vibe-pc-keys { width: min(92vw, 680px, calc((100dvh - 135px) * 520 / 420)); max-width: none !important; }
  }
</style>
<script src="__ASSET_BASE__/games/game-audio.js?v=2"></script>
</head>
<body>
  <div class="hud"><div>SCORE <span id="score" class="mint">0</span></div><div>WAVE <span id="wave" class="lav">1</span></div><div id="lives" class="lav">♥♥♥</div></div>
  <div class="wrap"><canvas id="c" width="520" height="420"></canvas>
    <div class="overlay" id="ov"><h1>COSMIC SHOOTER</h1><p>◀ ▶ 방향키, 화면 터치 드래그, 또는 아래 버튼으로 우주선을 움직여 운석을 격추하세요!</p><div id="res" style="display:none; color:#b5fa78; font-weight:800;"></div><button id="btn">출격하기</button></div>
  </div>
  <div class="pad" aria-label="터치 조작">
    <div class="pad-move">
      <button type="button" id="bl" aria-label="왼쪽">◀</button>
      <button type="button" id="br" aria-label="오른쪽">▶</button>
    </div>
    <button type="button" class="fire-btn" id="bf">🚀 발사</button>
  </div>
<script>
window.VibeAudio?.init({ bgmUrl: '__ASSET_BASE__/assets/audio/bgm-cosmic-shooter.mp3', volume: 0.24, mountSelector: '.hud', pcKeys: [['◀▶ / A D / 마우스', '우주선 이동'], ['Space', '레이저 발사'], ['Enter', '출격']] });
const bgImg = new Image(); bgImg.src = '__ASSET_BASE__/assets/games/cosmic-bg.jpg';
const shipImg = new Image(); shipImg.src = '__ASSET_BASE__/assets/games/space-ship.svg';
const c = document.getElementById('c'), ctx = c.getContext('2d'), ov = document.getElementById('ov'), btn = document.getElementById('btn');
const scoreEl = document.getElementById('score'), waveEl = document.getElementById('wave'), livesEl = document.getElementById('lives'), resEl = document.getElementById('res');
let run = false, score = 0, lives = 3, wave = 1, frame = 0, keys = {}, ship = { x: 260, y: 370 }, bullets = [], rocks = [], stars = Array.from({length: 40}, () => ({x: Math.random()*520, y: Math.random()*420, s: Math.random()*1.4+0.5}));
function hud() { scoreEl.textContent = score; waveEl.textContent = wave; livesEl.textContent = '♥'.repeat(Math.max(0, lives)) + '♡'.repeat(Math.max(0, 3 - lives)); }
function reset() { score = 0; lives = 3; wave = 1; frame = 0; ship.x = 260; bullets = []; rocks = []; hud(); }
function fire() { bullets.push({ x: ship.x, y: ship.y - 18 }); window.VibeAudio?.sfx('laser'); }
function loop() {
  if (!run) return; frame++;
  if (keys['ArrowLeft'] || keys['a']) ship.x -= 6; if (keys['ArrowRight'] || keys['d']) ship.x += 6;
  ship.x = Math.max(24, Math.min(496, ship.x));
  if (frame % 14 === 0) fire();
  if (frame % Math.max(16, 36 - wave * 3) === 0) rocks.push({ x: 24 + Math.random()*472, y: -20, r: 14 + Math.random()*10, sp: 2.2 + wave * 0.45 + Math.random() });
  ctx.clearRect(0, 0, 520, 420);
  if (bgImg.complete && bgImg.naturalWidth > 0) {
    const sy = (frame * 0.8) % 420;
    ctx.save(); ctx.globalAlpha = 0.82;
    ctx.drawImage(bgImg, 0, sy, 520, 420);
    ctx.drawImage(bgImg, 0, sy - 420, 520, 420);
    ctx.restore();
  }
  ctx.fillStyle = 'rgba(173,151,255,0.45)'; stars.forEach(st => { st.y += st.s; if (st.y > 420) { st.y = 0; st.x = Math.random()*520; } ctx.fillRect(st.x, st.y, 2, 2); });
  if (shipImg.complete && shipImg.naturalWidth > 0) {
    ctx.drawImage(shipImg, ship.x - 24, ship.y - 24, 48, 48);
  } else {
    ctx.fillStyle = '#b5fa78'; ctx.fillRect(ship.x - 4, ship.y - 16, 8, 8); ctx.fillRect(ship.x - 12, ship.y - 8, 24, 8);
    ctx.fillStyle = '#ad97ff'; ctx.fillRect(ship.x - 18, ship.y, 36, 8);
  }
  ctx.fillStyle = '#b5fa78'; for (let i = bullets.length - 1; i >= 0; i--) { bullets[i].y -= 9; ctx.fillRect(bullets[i].x - 2, bullets[i].y - 8, 4, 12); if (bullets[i].y < -20) bullets.splice(i, 1); }
  for (let i = rocks.length - 1; i >= 0; i--) {
    const rk = rocks[i]; rk.y += rk.sp;
    const rg = ctx.createRadialGradient(rk.x - rk.r * 0.3, rk.y - rk.r * 0.3, 2, rk.x, rk.y, rk.r);
    rg.addColorStop(0, '#e9d5ff'); rg.addColorStop(0.55, '#9333ea'); rg.addColorStop(1, '#3b0764');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(rk.x, rk.y, rk.r, 0, Math.PI*2); ctx.fill();
    let hit = false;
    for (let j = bullets.length - 1; j >= 0; j--) {
      if (Math.hypot(bullets[j].x - rk.x, bullets[j].y - rk.y) < rk.r + 6) { bullets.splice(j, 1); rocks.splice(i, 1); score += 10; wave = 1 + Math.floor(score / 100); hud(); window.VibeAudio?.sfx('boom'); hit = true; break; }
    }
    if (hit) continue;
    if (Math.hypot(rk.x - ship.x, rk.y - ship.y) < rk.r + 14) {
      rocks.splice(i, 1); lives--; hud(); window.VibeAudio?.sfx('hit');
      if (lives <= 0) { window.VibeAudio?.sfx('lose'); run = false; resEl.style.display = 'block'; resEl.textContent = '최종 점수: ' + score + '점'; btn.textContent = '다시 출격하기'; ov.classList.remove('hidden'); return; }
      continue;
    }
    if (rk.y > 445) rocks.splice(i, 1);
  }
  requestAnimationFrame(loop);
}
window.addEventListener('keydown', e => { const k = window.VibeAudio ? window.VibeAudio.normKey(e) : e.key; if (['ArrowLeft','ArrowRight',' '].includes(k)) e.preventDefault(); keys[k] = true; if (k === ' ' && run) fire(); });
window.addEventListener('keyup', e => { const k = window.VibeAudio ? window.VibeAudio.normKey(e) : e.key; keys[k] = false; });
let dragShip = false;
function moveShipTo(clientX) { const r = c.getBoundingClientRect(); ship.x = Math.max(24, Math.min(496, ((clientX - r.left)/r.width)*520)); }
c.addEventListener('mousemove', e => { if (run) moveShipTo(e.clientX); });
c.addEventListener('pointerdown', e => { if (!run) return; e.preventDefault(); dragShip = true; moveShipTo(e.clientX); });
c.addEventListener('pointermove', e => { if (run && dragShip) { e.preventDefault(); moveShipTo(e.clientX); } });
window.addEventListener('pointerup', () => { dragShip = false; });
window.addEventListener('pointercancel', () => { dragShip = false; });
const moveEl = document.querySelector('.pad-move'), bl = document.getElementById('bl'), br = document.getElementById('br');
function syncLR(touches) { let l = false, r = false; for (let i = 0; i < touches.length; i++) { const h = document.elementFromPoint(touches[i].clientX, touches[i].clientY); if (h === bl) l = true; if (h === br) r = true; } keys.ArrowLeft = l; keys.ArrowRight = r; bl.classList.toggle('is-pressed', l); br.classList.toggle('is-pressed', r); }
moveEl.addEventListener('touchstart', e => { e.preventDefault(); syncLR(e.touches); }, { passive: false });
moveEl.addEventListener('touchmove', e => { e.preventDefault(); syncLR(e.touches); }, { passive: false });
moveEl.addEventListener('touchend', e => { e.preventDefault(); syncLR(e.touches); }, { passive: false });
moveEl.addEventListener('touchcancel', e => { e.preventDefault(); syncLR(e.touches); }, { passive: false });
function holdKey(id, k) { const el = document.getElementById(id); el.onpointerdown = e => { if (e.pointerType === 'touch') return; e.preventDefault(); keys[k] = true; el.classList.add('is-pressed'); }; el.onpointerup = el.onpointerleave = el.onpointercancel = e => { if (e.pointerType === 'touch') return; keys[k] = false; el.classList.remove('is-pressed'); }; }
holdKey('bl', 'ArrowLeft'); holdKey('br', 'ArrowRight');
document.getElementById('bf').onpointerdown = e => { e.preventDefault(); if (run) fire(); };
btn.addEventListener('click', () => { reset(); ov.classList.add('hidden'); run = true; loop(); });
</script>
</body>
</html>`;

  const mintJumpHtml = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>민트 점프</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; -webkit-tap-highlight-color: transparent; }
  body { background: #0d0d19; color: #f7f5ff; font-family: 'Noto Sans KR', -apple-system, sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100dvh; padding: 8px 10px; overflow-x: hidden; overscroll-behavior: none; }
  .hud { width: min(92vw, 520px); display: flex; justify-content: space-between; background: #151526; border: 1px solid #2a2940; border-radius: 10px; padding: 9px 14px; margin-bottom: 8px; font-weight: 700; font-size: 13.5px; }
  .wrap { position: relative; width: min(92vw, 520px); aspect-ratio: 520 / 420; }
  canvas { width: 100%; height: 100%; display: block; border-radius: 12px; border: 1px solid #3f5441; background: linear-gradient(180deg, #10201d 0%, #0d1616 100%); touch-action: none; }
  .pad { width: min(92vw, 520px); display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px; touch-action: none; }
  .pad button { min-height: 56px; padding: 0 16px; border-radius: 14px; background: #162a25; color: #b5fa78; border: 1.5px solid #3f5441; font-size: 17px; font-weight: 900; cursor: pointer; touch-action: none; }
  .pad button:active, .pad button.is-pressed { background: #b5fa78; color: #192310; transform: scale(0.97); }
  .overlay { position: absolute; inset: 0; border-radius: 12px; background: rgba(13, 13, 25, 0.88); backdrop-filter: blur(4px); display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 20px; gap: 12px; }
  .overlay.hidden { display: none; }
  h1 { font-size: 24px; color: #b5fa78; font-weight: 900; } p { font-size: 13.5px; color: #b8b6cd; max-width: 320px; line-height: 1.5; }
  button { background: #b5fa78; color: #192310; border: none; padding: 11px 26px; border-radius: 8px; font-size: 15px; font-weight: 800; cursor: pointer; touch-action: manipulation; }
  @media (hover: hover) and (pointer: fine) and (min-width: 769px) {
    .hud, .wrap, .vibe-pc-keys { width: min(92vw, 680px, calc((100dvh - 135px) * 520 / 420)); max-width: none !important; }
  }
</style>
<script src="__ASSET_BASE__/games/game-audio.js?v=2"></script>
</head>
<body>
  <div class="hud"><div>점수 <span id="sc" style="color:#b5fa78;">0</span></div><div>최고 기록 <span id="best" style="color:#ad97ff;">0</span></div></div>
  <div class="wrap"><canvas id="c" width="520" height="420"></canvas>
    <div class="overlay" id="ov"><h1>MINT JUMP</h1><p>◀ ▶ 방향키, 화면 드래그, 또는 아래 좌우 버튼으로 민트 발판을 밟고 올라가세요!</p><div id="msg" style="display:none; color:#ad97ff; font-weight:800;"></div><button id="btn">점프 시작하기</button></div>
  </div>
  <div class="pad" aria-label="터치 조작">
    <button type="button" id="bl">◀ 왼쪽</button>
    <button type="button" id="br">오른쪽 ▶</button>
  </div>
<script>
window.VibeAudio?.init({ bgmUrl: '__ASSET_BASE__/assets/audio/bgm-mint-jump.mp3', volume: 0.24, mountSelector: '.hud', pcKeys: [['◀▶ / A D / 마우스', '좌우 이동'], ['Enter', '시작']] });
const bgImg = new Image(); bgImg.src = '__ASSET_BASE__/assets/games/mint-bg.jpg';
const c = document.getElementById('c'), ctx = c.getContext('2d'), ov = document.getElementById('ov'), btn = document.getElementById('btn');
const scEl = document.getElementById('sc'), bestEl = document.getElementById('best'), msgEl = document.getElementById('msg');
let best = 0, run = false, score = 0, keys = {}, p = {}, plats = [];
function init() { score = 0; scEl.textContent = '0'; p = { x: 260, y: 320, vx: 0, vy: -11 }; plats = [{ x: 210, y: 380, w: 100 }]; for (let i = 1; i < 8; i++) plats.push({ x: Math.random() * 410 + 15, y: 380 - i * 52, w: 86 }); }
function loop() {
  if (!run) return;
  if (keys['ArrowLeft'] || keys['a']) p.vx = -5.5; else if (keys['ArrowRight'] || keys['d']) p.vx = 5.5; else p.vx *= 0.85;
  p.x += p.vx; if (p.x < -14) p.x = 534; if (p.x > 534) p.x = -14;
  p.vy += 0.38; p.y += p.vy;
  if (p.vy > 0) for (const pl of plats) if (p.x + 12 > pl.x && p.x - 12 < pl.x + pl.w && p.y + 16 >= pl.y && p.y + 16 <= pl.y + 14) { p.vy = -10.8; window.VibeAudio?.sfx('jump'); }
  if (p.y < 180) { const diff = 180 - p.y; p.y = 180; score += Math.floor(diff); scEl.textContent = score; for (const pl of plats) { pl.y += diff; if (pl.y > 425) { pl.y = -10; pl.x = Math.random() * 410 + 15; } } }
  if (p.y > 445) { window.VibeAudio?.sfx('lose'); run = false; if (score > best) { best = score; bestEl.textContent = best; } msgEl.style.display = 'block'; msgEl.textContent = '달성 높이: ' + score + 'm'; btn.textContent = '다시 점프하기'; ov.classList.remove('hidden'); return; }
  ctx.clearRect(0, 0, 520, 420);
  if (bgImg.complete && bgImg.naturalWidth > 0) {
    ctx.save(); ctx.globalAlpha = 0.72;
    ctx.drawImage(bgImg, 0, 0, 520, 420);
    ctx.restore();
  }
  plats.forEach(pl => { ctx.fillStyle = '#1b3b31'; ctx.fillRect(pl.x, pl.y, pl.w, 12); ctx.fillStyle = '#b5fa78'; ctx.fillRect(pl.x, pl.y, pl.w, 5); });
  ctx.fillStyle = '#b5fa78'; ctx.beginPath(); ctx.roundRect(p.x - 13, p.y - 13, 26, 26, 7); ctx.fill();
  ctx.fillStyle = '#192310'; ctx.fillRect(p.x - 6, p.y - 5, 4, 5); ctx.fillRect(p.x + 2, p.y - 5, 4, 5);
  ctx.fillStyle = '#f472b6'; ctx.fillRect(p.x - 9, p.y + 1, 3, 2); ctx.fillRect(p.x + 6, p.y + 1, 3, 2);
  requestAnimationFrame(loop);
}
window.addEventListener('keydown', e => { const k = window.VibeAudio ? window.VibeAudio.normKey(e) : e.key; if (['ArrowLeft','ArrowRight',' '].includes(k)) e.preventDefault(); keys[k] = true; });
window.addEventListener('keyup', e => { const k = window.VibeAudio ? window.VibeAudio.normKey(e) : e.key; keys[k] = false; });
let dragJump = false;
function steerTo(clientX) { const r = c.getBoundingClientRect(); p.vx = (((clientX - r.left)/r.width)*520 - p.x) * 0.14; }
c.addEventListener('mousemove', e => { if (run) steerTo(e.clientX); });
c.addEventListener('pointerdown', e => { if (!run) return; e.preventDefault(); dragJump = true; steerTo(e.clientX); });
c.addEventListener('pointermove', e => { if (run && dragJump) { e.preventDefault(); steerTo(e.clientX); } });
window.addEventListener('pointerup', () => { dragJump = false; });
window.addEventListener('pointercancel', () => { dragJump = false; });
const padEl = document.querySelector('.pad'), bl = document.getElementById('bl'), br = document.getElementById('br');
function syncLR(touches) { let l = false, r = false; for (let i = 0; i < touches.length; i++) { const h = document.elementFromPoint(touches[i].clientX, touches[i].clientY); if (h === bl) l = true; if (h === br) r = true; } keys.ArrowLeft = l; keys.ArrowRight = r; bl.classList.toggle('is-pressed', l); br.classList.toggle('is-pressed', r); }
padEl.addEventListener('touchstart', e => { e.preventDefault(); syncLR(e.touches); }, { passive: false });
padEl.addEventListener('touchmove', e => { e.preventDefault(); syncLR(e.touches); }, { passive: false });
padEl.addEventListener('touchend', e => { e.preventDefault(); syncLR(e.touches); }, { passive: false });
padEl.addEventListener('touchcancel', e => { e.preventDefault(); syncLR(e.touches); }, { passive: false });
function holdKey(id, k) { const el = document.getElementById(id); el.onpointerdown = e => { if (e.pointerType === 'touch') return; e.preventDefault(); keys[k] = true; el.classList.add('is-pressed'); }; el.onpointerup = el.onpointerleave = el.onpointercancel = e => { if (e.pointerType === 'touch') return; keys[k] = false; el.classList.remove('is-pressed'); }; }
holdKey('bl', 'ArrowLeft'); holdKey('br', 'ArrowRight');
btn.addEventListener('click', () => { init(); ov.classList.add('hidden'); run = true; loop(); });
</script>
</body>
</html>`;

  const neonMazeHtml = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>네온 미로</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; -webkit-tap-highlight-color: transparent; }
  body { background: #0d0d19; color: #f7f5ff; font-family: 'Noto Sans KR', -apple-system, sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100dvh; padding: 8px 10px; overflow-x: hidden; overscroll-behavior: none; }
  .hud { width: min(92vw, 440px); display: flex; justify-content: space-between; background: #151526; border: 1px solid #2a2940; border-radius: 10px; padding: 9px 14px; margin-bottom: 8px; font-weight: 700; font-size: 13.5px; }
  .wrap { position: relative; width: min(92vw, 440px); aspect-ratio: 440 / 396; }
  canvas { width: 100%; height: 100%; display: block; background: #140f24; border: 1px solid #6b3b75; border-radius: 12px; touch-action: none; }
  .dpad { display: grid; grid-template-columns: repeat(3, 56px); grid-template-rows: repeat(2, 50px); gap: 7px; margin-top: 10px; touch-action: none; }
  .dpad button { background: #1b1530; color: #f7f5ff; border: 1.5px solid #ad97ff; border-radius: 12px; padding: 0; font-size: 19px; font-weight: 900; cursor: pointer; touch-action: none; display: inline-flex; align-items: center; justify-content: center; }
  .dpad button:active { background: #ad97ff; color: #0d0d19; transform: scale(0.95); }
  .du { grid-column: 2; grid-row: 1; } .dl { grid-column: 1; grid-row: 2; } .dd { grid-column: 2; grid-row: 2; } .dr { grid-column: 3; grid-row: 2; }
  .overlay { position: absolute; inset: 0; border-radius: 12px; background: rgba(13, 13, 25, 0.9); backdrop-filter: blur(4px); display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 20px; gap: 12px; }
  .overlay.hidden { display: none; }
  h1 { font-size: 24px; color: #f472b6; font-weight: 900; } p { font-size: 13.5px; color: #b8b6cd; max-width: 310px; line-height: 1.5; }
  button { background: #b5fa78; color: #192310; border: none; padding: 11px 26px; border-radius: 8px; font-size: 15px; font-weight: 800; cursor: pointer; touch-action: manipulation; }
  @media (hover: hover) and (pointer: fine) and (min-width: 769px) {
    .hud, .wrap, .vibe-pc-keys { width: min(92vw, 600px, calc((100dvh - 135px) * 440 / 396)); max-width: none !important; }
  }
</style>
<script src="__ASSET_BASE__/games/game-audio.js?v=2"></script>
</head>
<body>
  <div class="hud"><div>STAGE <span id="st" style="color:#ad97ff;">1 / 2</span></div><div>TIME <span id="tm" style="color:#b5fa78;">0.0s</span></div></div>
  <div class="wrap"><canvas id="c" width="440" height="396"></canvas>
    <div class="overlay" id="ov"><h1>NEON MAZE</h1><p>방향키, 화면 스와이프, 또는 아래 버튼으로 구슬을 움직여 민트색 출구(EXIT)까지 탈출하세요!</p><div id="res" style="display:none; color:#b5fa78; font-weight:800;"></div><button id="btn">미로 탐색 시작</button></div>
  </div>
  <div class="dpad" aria-label="미로 이동 패드">
    <button type="button" class="du" data-dx="0" data-dy="-1" aria-label="위">▲</button>
    <button type="button" class="dl" data-dx="-1" data-dy="0" aria-label="왼쪽">◀</button>
    <button type="button" class="dd" data-dx="0" data-dy="1" aria-label="아래">▼</button>
    <button type="button" class="dr" data-dx="1" data-dy="0" aria-label="오른쪽">▶</button>
  </div>
<script>
window.VibeAudio?.init({ bgmUrl: '__ASSET_BASE__/assets/audio/bgm-neon-maze.mp3', volume: 0.24, mountSelector: '.hud', pcKeys: [['◀▶▲▼ / WASD', '구슬 이동'], ['Enter', '시작']] });
const bgImg = new Image(); bgImg.onload = () => draw(); bgImg.src = '__ASSET_BASE__/assets/games/maze-bg.jpg';
const maps = [['###########','#S..#.....#','###.#.###.#','#...#...#.#','#.#####.#.#','#.....#...#','#.###.###.#','#.#.......#','#.#.#####E#','###########'],['###########','#S#...#...#','#.#.#.#.#.#','#...#...#.#','###.#####.#','#...#.....#','#.###.###.#','#...#.#...#','###...#..E#','###########']];
const c = document.getElementById('c'), ctx = c.getContext('2d'), ov = document.getElementById('ov'), btn = document.getElementById('btn');
const stEl = document.getElementById('st'), tmEl = document.getElementById('tm'), resEl = document.getElementById('res');
let stage = 0, player = { x: 1, y: 1 }, startTs = 0, timerId = null, run = false, T = 40;
function loadStage(idx) { stage = idx; stEl.textContent = (stage + 1) + ' / ' + maps.length; const m = maps[stage]; for (let y = 0; y < m.length; y++) for (let x = 0; x < m[y].length; x++) if (m[y][x] === 'S') player = { x, y }; draw(); }
function draw() {
  const m = maps[stage]; ctx.clearRect(0, 0, 440, 396);
  if (bgImg.complete && bgImg.naturalWidth > 0) {
    ctx.save(); ctx.globalAlpha = 0.52;
    ctx.drawImage(bgImg, 0, 0, 440, 396);
    ctx.restore();
  }
  for (let y = 0; y < m.length; y++) for (let x = 0; x < m[y].length; x++) {
    const ch = m[y][x];
    if (ch === '#') { ctx.fillStyle = 'rgba(45,28,60,0.92)'; ctx.fillRect(x*T+2, y*T+2, T-4, T-4); ctx.strokeStyle = '#f472b6'; ctx.strokeRect(x*T+2, y*T+2, T-4, T-4); }
    else if (ch === 'E') { ctx.fillStyle = '#b5fa78'; ctx.fillRect(x*T+8, y*T+8, T-16, T-16); }
  }
  ctx.fillStyle = 'rgba(173,151,255,0.28)'; ctx.beginPath(); ctx.arc(player.x*T + T/2, player.y*T + T/2, 16, 0, Math.PI*2); ctx.fill();
  ctx.fillStyle = '#ad97ff'; ctx.beginPath(); ctx.arc(player.x*T + T/2, player.y*T + T/2, 11, 0, Math.PI*2); ctx.fill();
}
function move(dx, dy) {
  if (!run) return; const m = maps[stage], nx = player.x + dx, ny = player.y + dy;
  if (m[ny] && m[ny][nx] && m[ny][nx] !== '#') {
    player.x = nx; player.y = ny; draw();
    if (m[ny][nx] === 'E') {
      if (stage + 1 < maps.length) { window.VibeAudio?.sfx('levelUp'); loadStage(stage + 1); }
      else { window.VibeAudio?.sfx('win'); run = false; clearInterval(timerId); resEl.style.display = 'block'; resEl.textContent = '탈출 완료! (' + ((Date.now() - startTs)/1000).toFixed(1) + '초)'; btn.textContent = '다시 도전하기'; ov.classList.remove('hidden'); }
    } else {
      window.VibeAudio?.sfx('click');
    }
  }
}
window.addEventListener('keydown', e => { const k = window.VibeAudio ? window.VibeAudio.normKey(e) : e.key; if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k)) e.preventDefault(); if (k === 'ArrowUp' || k === 'w') move(0, -1); if (k === 'ArrowDown' || k === 's') move(0, 1); if (k === 'ArrowLeft' || k === 'a') move(-1, 0); if (k === 'ArrowRight' || k === 'd') move(1, 0); });
document.querySelectorAll('.dpad button').forEach(el => {
  el.addEventListener('pointerdown', e => { e.preventDefault(); move(Number(el.dataset.dx), Number(el.dataset.dy)); });
});
let swStart = null;
c.addEventListener('pointerdown', e => { if (!run) return; e.preventDefault(); swStart = { x: e.clientX, y: e.clientY }; });
c.addEventListener('pointerup', e => {
  if (!swStart || !run) { swStart = null; return; }
  const dx = e.clientX - swStart.x, dy = e.clientY - swStart.y;
  swStart = null;
  if (Math.hypot(dx, dy) < 16) return;
  if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 1 : -1, 0);
  else move(0, dy > 0 ? 1 : -1);
});
btn.addEventListener('click', () => { ov.classList.add('hidden'); run = true; startTs = Date.now(); loadStage(0); clearInterval(timerId); timerId = setInterval(() => { tmEl.textContent = ((Date.now() - startTs)/1000).toFixed(1) + 's'; }, 100); });
</script>
</body>
</html>`;

  return [
    {
      id: 'ex-animal-crossing',
      title: '동물의 숲',
      author: '미니게임 01',
      grade: '',
      genre: '힐링',
      englishTag: 'ISLAND LIFE',
      artBg: '#132a24',
      artAccent: '#4ade80',
      artIcon: '🏝️',
      description: '섬을 산책하며 나무에서 사과를 따고, 바닷가에서 물고기를 낚아 벨을 모아요.',
      controls: 'PC: 방향키/WASD 이동 · Space/클릭 채집·낚시 (모바일: 패드)',
      promptNote: '바닷가와 나무가 있는 아기자기한 섬에서 사과를 따고 물고기를 낚는 힐링 게임 만들어줘!',
      type: 'url',
      url: '/games/animal-crossing.html',
      isSample: true,
      likes: 0,
      plays: 0,
      comments: [],
      createdAt: '2026-12-12T08:01:00+09:00'
    },
    {
      id: 'ex-crazy-arcade',
      title: '크레이지아케이드',
      author: '미니게임 02',
      grade: '',
      genre: '아케이드',
      englishTag: 'BUBBLE POP',
      artBg: '#11223b',
      artAccent: '#38bdf8',
      artIcon: '💦',
      description: '물풍선을 놓아 상자를 부수고 물줄기 파워업을 먹어 상대 로봇을 가두세요.',
      controls: 'PC: 방향키/WASD 이동 · Space 물풍선 놓기 (모바일: 패드)',
      promptNote: '물풍선을 놓고 십자 물줄기로 상자와 AI 로봇을 터트리는 탑뷰 액션 게임 만들어줘!',
      type: 'url',
      url: '/games/crazy-arcade.html',
      isSample: true,
      likes: 0,
      plays: 0,
      comments: [],
      createdAt: '2026-12-12T08:02:00+09:00'
    },
    {
      id: 'ex-kartrider',
      title: '카트라이더',
      author: '미니게임 03',
      grade: '',
      genre: '레이싱',
      englishTag: 'KART RUSH',
      artBg: '#1d1636',
      artAccent: '#b5fa78',
      artIcon: '🏎️',
      description: '코너를 돌며 부스터를 채우고 N2O 급가속으로 3바퀴를 먼저 완주하세요.',
      controls: 'PC: 방향키/WASD 주행 · Space/Shift 부스터 (모바일: 터치 버튼)',
      promptNote: '탑뷰 트랙을 3바퀴 돌고 코너에서 게이지를 모아 스페이스바로 부스터를 쓰는 카트 레이싱 만들어줘!',
      type: 'url',
      url: '/games/kartrider.html',
      isSample: true,
      likes: 0,
      plays: 0,
      comments: [],
      createdAt: '2026-12-12T08:03:00+09:00'
    },
    {
      id: 'ex-maplestory',
      title: '메이플스토리',
      author: '미니게임 04',
      grade: '',
      genre: 'RPG',
      englishTag: 'SLIME HUNT',
      artBg: '#16243b',
      artAccent: '#fde047',
      artIcon: '🍁',
      description: '발판을 오르내리며 통통 튀는 슬라임을 사냥하고 경험치를 모아 레벨업하세요.',
      controls: 'PC: ◀▶/AD 이동 · ▲/W 점프 · Space/Z 공격 (모바일: 터치)',
      promptNote: '2단 발판 맵에서 슬라임을 검으로 사냥해 경험치와 메소를 얻고 레벨업하는 RPG 게임 만들어줘!',
      type: 'url',
      url: '/games/maplestory.html',
      isSample: true,
      likes: 0,
      plays: 0,
      comments: [],
      createdAt: '2026-12-12T08:04:00+09:00'
    },
    {
      id: 'ex-minecraft',
      title: '마인크래프트',
      author: '미니게임 05',
      grade: '',
      genre: '샌드박스',
      englishTag: 'BLOCK CRAFT',
      artBg: '#18242e',
      artAccent: '#38bdf8',
      artIcon: '⛏️',
      description: '땅속 다이아몬드를 캐고 잔디·나무·벽돌 블록으로 나만의 건축물을 쌓아보세요.',
      controls: 'PC: ◀▶/AD 이동 · Space/W 점프 · 숫자 1~5 도구 · 클릭 채굴/설치',
      promptNote: '블록을 클릭해서 캐고 흙·나무·벽돌 블록을 골라 자유롭게 쌓을 수 있는 2D 블록 게임 만들어줘!',
      type: 'url',
      url: '/games/minecraft.html',
      isSample: true,
      likes: 0,
      plays: 0,
      comments: [],
      createdAt: '2026-12-12T08:05:00+09:00'
    },
    {
      id: 'ex-roblox-obby',
      title: '로블록스',
      author: '미니게임 06',
      grade: '',
      genre: '점프맵',
      englishTag: 'TOWER OBBY',
      artBg: '#1e193d',
      artAccent: '#ad97ff',
      artIcon: '🧱',
      description: '용암과 움직이는 발판을 넘어 초록 체크포인트를 지나 트로피에 도달하세요.',
      controls: 'PC: ◀▶/AD 이동 · Space/▲/W 점프 (모바일: 터치 패드)',
      promptNote: '용암 장애물과 움직이는 발판, 체크포인트 깃발이 있는 횡스크롤 오비 점프맵 게임 만들어줘!',
      type: 'url',
      url: '/games/roblox-obby.html',
      isSample: true,
      likes: 0,
      plays: 0,
      comments: [],
      createdAt: '2026-12-12T08:06:00+09:00'
    },
    {
      id: 'ex-pokemon',
      title: '포켓몬',
      author: '미니게임 07',
      grade: '',
      genre: '배틀',
      englishTag: 'MONSTER BATTLE',
      artBg: '#27172b',
      artAccent: '#f43f5e',
      artIcon: '🔴',
      description: '야생 몬스터의 체력을 깎은 뒤 몬스터볼을 던져 도감을 채워보세요.',
      controls: 'PC: 숫자키 1~4 기술 · Space/Enter 다음 배틀 · 마우스 클릭',
      promptNote: '공격·속성스킬·회복·몬스터볼 포획 버튼이 있는 턴제 몬스터 배틀 게임 만들어줘!',
      type: 'url',
      url: '/games/pokemon-battle.html',
      isSample: true,
      likes: 0,
      plays: 0,
      comments: [],
      createdAt: '2026-12-12T08:07:00+09:00'
    },
    {
      id: 'ex-cookie-run',
      title: '쿠키런',
      author: '미니게임 08',
      grade: '',
      genre: '러닝',
      englishTag: 'COOKIE RUNNER',
      artBg: '#2d1a14',
      artAccent: '#f59e0b',
      artIcon: '🍪',
      description: '2단 점프와 슬라이드로 장애물을 피하며 젤리를 먹고 끝까지 달려보세요.',
      controls: 'PC: Space/▲/W 2단 점프 · ▼/S 슬라이드 (모바일: 터치 버튼)',
      promptNote: '2단 점프와 슬라이드 버튼으로 낮고 높은 장애물을 피하며 젤리를 먹는 쿠키 러너 게임 만들어줘!',
      type: 'url',
      url: '/games/cookie-run.html',
      isSample: true,
      likes: 0,
      plays: 0,
      comments: [],
      createdAt: '2026-12-12T08:08:00+09:00'
    },
    {
      id: 'ex-anipang',
      title: '애니팡',
      author: '미니게임 09',
      grade: '',
      genre: '퍼즐',
      englishTag: 'ANIMAL MATCH',
      artBg: '#291536',
      artAccent: '#f472b6',
      artIcon: '🐶',
      description: '60초 동안 귀여운 동물 블록 3개 이상을 연결해 연쇄 콤보 점수를 터트리세요.',
      controls: '마우스 클릭(터치)으로 이웃한 두 블록 교환 · Space/Enter 다음',
      promptNote: '7x7 격자에서 동물 이모지 블록을 바꿔 3개 이상 맞추고 60초 안에 고득점을 노리는 3매치 퍼즐 만들어줘!',
      type: 'url',
      url: '/games/anipang.html',
      isSample: true,
      likes: 0,
      plays: 0,
      comments: [],
      createdAt: '2026-12-12T08:09:00+09:00'
    },
    {
      id: 'ex-super-mario',
      title: '슈퍼마리오',
      author: '미니게임 10',
      grade: '',
      genre: '플랫포머',
      englishTag: 'SUPER JUMP',
      artBg: '#172540',
      artAccent: '#ef4444',
      artIcon: '🍄',
      description: '? 블록에서 코인과 버섯을 먹고 적을 밟으며 결승 깃발까지 모험하세요.',
      controls: 'PC: ◀▶/AD 이동 · Space/▲/W 점프 (모바일: 터치 패드)',
      promptNote: '물음표 블록을 쳐서 코인과 커지는 버섯을 얻고 적을 밟아 깃발에 도달하는 횡스크롤 점프 게임 만들어줘!',
      type: 'url',
      url: '/games/super-mario.html',
      isSample: true,
      likes: 0,
      plays: 0,
      comments: [],
      createdAt: '2026-12-12T08:10:00+09:00'
    },
    {
      id: 'ex-soccer',
      title: '축구',
      author: '미니게임 11',
      grade: '',
      genre: '스포츠',
      englishTag: 'SOCCER KICK',
      artBg: '#12291c',
      artAccent: '#4ade80',
      artIcon: '⚽',
      description: '골키퍼의 움직임을 피해 골대 구석을 겨냥해 짜릿한 승부차기 골을 넣으세요.',
      controls: 'PC: ◀▲▶/AWD/1~3 슛 · 클릭 조준 슛 · Space/Enter 다음',
      promptNote: '골대 안을 클릭해 슛을 차고 AI 골키퍼와 5라운드 승부차기를 펼치는 축구 게임 만들어줘!',
      type: 'url',
      url: '/games/soccer.html',
      isSample: true,
      likes: 0,
      plays: 0,
      comments: [],
      createdAt: '2026-12-12T08:11:00+09:00'
    },
    {
      id: 'ex-basketball',
      title: '농구게임',
      author: '미니게임 12',
      grade: '',
      genre: '스포츠',
      englishTag: 'HOOP SHOT',
      artBg: '#27191a',
      artAccent: '#f97316',
      artIcon: '🏀',
      description: '60초 동안 움직이는 농구 골대를 향해 공을 던져 연속 클린샷에 도전하세요.',
      controls: 'PC: 마우스 드래그 또는 ◀▶▲▼/WASD 조준 + Space 슛',
      promptNote: '포물선 물리 엔진으로 농구공을 드래그해 움직이는 골대에 넣는 60초 농구 슈팅 게임 만들어줘!',
      type: 'url',
      url: '/games/basketball.html',
      isSample: true,
      likes: 0,
      plays: 0,
      comments: [],
      createdAt: '2026-12-12T08:12:00+09:00'
    },
    {
      id: 'ex-1942',
      title: '1942',
      author: '미니게임 13',
      grade: '',
      genre: '슈팅',
      englishTag: '1942 SKY',
      artBg: '#0e2438',
      artAccent: '#fde047',
      artIcon: '✈️',
      description: '바다 위를 날며 적 전투기 편대를 격추하고 P 파워업 아이템을 획득하세요.',
      controls: 'PC: 방향키/WASD/마우스 조종 (자동 발사, 모바일: 드래그/패드)',
      promptNote: '바다와 섬 위를 날며 적 전투기를 격추하고 P 아이템으로 3방향 샷을 쏘는 1942 스타일 비행 슈팅 만들어줘!',
      type: 'url',
      url: '/games/1942.html',
      isSample: true,
      likes: 0,
      plays: 0,
      comments: [],
      createdAt: '2026-12-12T08:13:00+09:00'
    },
    {
      id: 'sample-cosmic-shooter',
      title: '코스믹 슈터',
      author: '미니게임 14',
      grade: '',
      genre: '슈팅',
      englishTag: 'COSMIC SHOOTER',
      description: '우주선을 타고 날아오는 운석을 격추해 보세요.',
      controls: 'PC: ◀▶/AD/마우스 이동 · Space 레이저 발사 (자동 발사)',
      promptNote: '어두운 우주 배경에서 우주선을 조종해 날아오는 운석을 격추하는 슈팅 게임 만들어줘.',
      type: 'html',
      isSample: true,
      htmlCode: cosmicShooterHtml,
      url: '',
      likes: 0,
      plays: 0,
      comments: [],
      createdAt: '2026-12-12T09:30:00+09:00'
    },
    {
      id: 'sample-mint-jump',
      title: '민트 점프',
      author: '미니게임 15',
      grade: '',
      genre: '액션',
      englishTag: 'MINT JUMP',
      description: '발판을 기억하고 순서대로 점프해 정상에 도착하세요.',
      controls: 'PC: ◀▶/AD/마우스 좌우 이동 (모바일: 드래그/패드)',
      promptNote: '민트색 발판을 밟고 위로 계속 올라가는 점프 액션 게임 만들어줘.',
      type: 'html',
      isSample: true,
      htmlCode: mintJumpHtml,
      url: '',
      likes: 0,
      plays: 0,
      comments: [],
      createdAt: '2026-12-12T09:35:00+09:00'
    },
    {
      id: 'sample-neon-maze',
      title: '네온 미로',
      author: '미니게임 16',
      grade: '',
      genre: '퍼즐',
      englishTag: 'NEON MAZE',
      description: '빛나는 네온 미로를 탐색해 출구를 찾으세요.',
      controls: 'PC: 방향키/WASD 이동 (모바일: 스와이프/패드)',
      promptNote: '네온 핑크 벽으로 이루어진 2단계 미로 탈출 퍼즐 게임 만들어줘.',
      type: 'html',
      isSample: true,
      htmlCode: neonMazeHtml,
      url: '',
      likes: 0,
      plays: 0,
      comments: [],
      createdAt: '2026-12-12T09:40:00+09:00'
    }
  ];
});
