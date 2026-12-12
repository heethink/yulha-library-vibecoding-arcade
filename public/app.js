(() => {
  const LOCAL_KEY = 'yulha_vibecoding_games_v2';
  const STEPS_KEY = 'yulha_vibecoding_steps_v1';
  const THEME_KEY = 'yulha_theme_v1';

  const EXAMPLE_ART = {
    'sample-cosmic-shooter': `
      <svg viewBox="0 0 360 162" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="360" height="162" fill="#211638"/>
        <circle cx="180" cy="81" r="56" fill="#2c1d4c"/>
        <circle cx="180" cy="81" r="78" stroke="#45326d" stroke-dasharray="4 4"/>
        <text x="58" y="64" fill="#b5fa78" font-family="Space Mono, monospace" font-size="14">+</text>
        <text x="292" y="54" fill="#ad97ff" font-family="Space Mono, monospace" font-size="14">+</text>
        <text x="278" y="106" fill="#ad97ff" font-family="Space Mono, monospace" font-size="10">+</text>
        <!-- Pixel invaders -->
        <rect x="96" y="72" width="16" height="10" fill="#ad97ff"/>
        <rect x="92" y="76" width="24" height="6" fill="#ad97ff"/>
        <rect x="99" y="74" width="3" height="3" fill="#211638"/>
        <rect x="106" y="74" width="3" height="3" fill="#211638"/>
        <rect x="246" y="72" width="16" height="10" fill="#ad97ff"/>
        <rect x="242" y="76" width="24" height="6" fill="#ad97ff"/>
        <rect x="249" y="74" width="3" height="3" fill="#211638"/>
        <rect x="256" y="74" width="3" height="3" fill="#211638"/>
        <!-- Center ship -->
        <rect x="176" y="44" width="8" height="12" fill="#f7f5ff"/>
        <rect x="168" y="56" width="24" height="16" fill="#f7f5ff"/>
        <rect x="158" y="68" width="44" height="14" fill="#ad97ff"/>
        <rect x="174" y="82" width="12" height="10" fill="#b5fa78"/>
        <rect x="178" y="92" width="4" height="8" fill="#f472b6"/>
      </svg>
    `,
    'sample-mint-jump': `
      <svg viewBox="0 0 360 162" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="360" height="162" fill="#13251f"/>
        <rect x="0" y="114" width="108" height="48" fill="#183329"/>
        <rect x="108" y="96" width="120" height="66" fill="#1b3a2e"/>
        <rect x="228" y="110" width="132" height="52" fill="#183329"/>
        <rect x="38" y="128" width="56" height="8" fill="#b5fa78"/>
        <rect x="150" y="92" width="58" height="10" fill="#b5fa78"/>
        <rect x="150" y="102" width="58" height="4" fill="#5da65e"/>
        <rect x="262" y="76" width="66" height="9" fill="#b5fa78"/>
        <rect x="262" y="85" width="66" height="4" fill="#5da65e"/>
        <!-- Jump arc -->
        <path d="M68 122 C100 60, 140 58, 166 72" stroke="#5da65e" stroke-dasharray="4 4" stroke-width="1.5"/>
        <path d="M196 68 C228 42, 260 44, 286 68" stroke="#5da65e" stroke-dasharray="4 4" stroke-width="1.5"/>
        <text x="116" y="54" fill="#b5fa78" font-family="Space Mono, monospace" font-size="14">+</text>
        <text x="234" y="34" fill="#b5fa78" font-family="Space Mono, monospace" font-size="14">+</text>
        <!-- Pixel jumper -->
        <rect x="169" y="42" width="20" height="12" fill="#b5fa78"/>
        <rect x="164" y="54" width="30" height="18" fill="#b5fa78"/>
        <rect x="171" y="59" width="4" height="4" fill="#13251f"/>
        <rect x="183" y="59" width="4" height="4" fill="#13251f"/>
        <rect x="168" y="72" width="8" height="12" fill="#b5fa78"/>
        <rect x="182" y="72" width="8" height="12" fill="#b5fa78"/>
      </svg>
    `,
    'sample-neon-maze': `
      <svg viewBox="0 0 360 162" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="360" height="162" fill="#231227"/>
        <g stroke="#e879c5" stroke-width="4" stroke-linecap="square" opacity="0.9">
          <path d="M48 20H312V140H192"/>
          <path d="M48 20V140H148"/>
          <path d="M96 20V104H148V56H246V104H200"/>
          <path d="M196 20V56"/>
          <path d="M276 56V140"/>
          <path d="M148 104V140"/>
        </g>
        <g stroke="#f9a8d4" stroke-width="1.5" opacity="0.5">
          <path d="M48 20H312V140H192"/>
          <path d="M48 20V140H148"/>
        </g>
        <rect x="67" y="52" width="10" height="10" transform="rotate(45 72 57)" fill="#f9a8d4"/>
        <rect x="169" y="128" width="10" height="10" transform="rotate(45 174 133)" fill="#f9a8d4"/>
        <text x="29" y="102" fill="#f9a8d4" font-family="Space Mono, monospace" font-size="13">+</text>
        <text x="322" y="88" fill="#f9a8d4" font-family="Space Mono, monospace" font-size="12">+</text>
      </svg>
    `
  };

  const RESOURCE_GUIDES = {
    template: {
      tag: 'TEMPLATE',
      title: '게임 기획 · 주문 템플릿',
      sections: [
        {
          heading: '0. 공통 필수 프롬프트 (처음 만들 때 & 기능 추가 시 꼭 기입)',
          desc: 'AI가 미리보기 창만 열거나 기존 기능을 지우지 않도록, 요청할 때마다 아래 공통 문장을 먼저 적어 주세요.',
          code: `[공통]
지금부터 몇 가지 요청을 할 건데 반드시 다음 사항을 모두 적용해 줘.
1. 인터랙티브 화면 말고 반드시 HTML 텍스트 코드로만 만들어줘. 꼭 텍스트 코드로만 만들어줘야 해.
2. 코드가 길어져도 만든 이전 코드의 일부 기능을 삭제하지 말고 기능을 추가로 만들어 줘.`
        },
        {
          heading: '1. 내 게임 아이디어 빈칸 채우기',
          desc: '공통 규칙 아래에 6가지 기획 내용을 채운 뒤 Gemini나 ChatGPT에 그대로 붙여넣어 보세요.',
          code: `[나만의 게임 주문 템플릿]
지금부터 몇 가지 요청을 할 건데 반드시 다음 사항을 모두 적용해 줘.
1. 인터랙티브 화면 말고 반드시 HTML 텍스트 코드로만 만들어줘. 꼭 텍스트 코드로만 만들어줘야 해.
2. 코드가 길어져도 만든 이전 코드의 일부 기능을 삭제하지 말고 기능을 추가로 만들어 줘.
3. 외부 링크 없이 HTML/CSS/JavaScript 단일 HTML 파일 하나로 동작하는 미니게임을 만들어 줘.

1) 게임 제목: [예: 별빛 펭귄 모험]
2) 주인공 캐릭터 & 적: [예: 빨간 목도리를 멘 펭귄, 눈덩이 몬스터]
3) 배경과 스토리: [예: 남극 빙하를 건너 물고기를 모으는 3단계 모험]
4) 조작법: [예: 방향키(◀▶) 이동, 스페이스바 점프]
5) 스테이지 전개: [예: 1단계 눈밭 → 2단계 얼음 동굴 → 3단계 대왕 물개 보스]
6) 필수 기능:
   - 시작 화면, 현재 단계, 점수/체력 표시, 다시하기 버튼
   - 방향키/스페이스바를 눌러도 화면이 스크롤되지 않도록 처리
   - Web Audio API로 점프·점수·클리어 효과음 추가`
        },
        {
          heading: '2. 완성된 주문 예시 (따라 해 보기)',
          desc: '어떻게 적어야 할지 막막하다면 아래 예시처럼 공통 규칙과 게임 내용을 함께 적어 보세요.',
          code: `"지금부터 몇 가지 요청을 할 건데 반드시 다음 사항을 모두 적용해 줘.
1. 인터랙티브 화면 말고 반드시 HTML 텍스트 코드로만 만들어줘. 꼭 텍스트 코드로만 만들어줘야 해.
2. 코드가 길어져도 만든 이전 코드의 일부 기능을 삭제하지 말고 기능을 추가로 만들어 줘.

단일 HTML 파일로 '율하 도서관 책 정리 대작전' 게임을 만들어 줘.
초록 모자를 쓴 사서 캐릭터를 방향키로 움직여 하늘에서 떨어지는 그림책을 바구니에 담고,
먼지 몬스터는 피하는 게임이야.
1단계(동화 코너) → 2단계(과학 코너) → 3단계(비밀 서고)까지 단계별로 진행되고,
120Hz 화면에서도 속도가 너무 빠르지 않게 delta-time(dt)으로 부드럽게 움직이게 해 줘."`
        }
      ],
      copyText: `지금부터 몇 가지 요청을 할 건데 반드시 다음 사항을 모두 적용해 줘.
1. 인터랙티브 화면 말고 반드시 HTML 텍스트 코드로만 만들어줘. 꼭 텍스트 코드로만 만들어줘야 해.
2. 코드가 길어져도 만든 이전 코드의 일부 기능을 삭제하지 말고 기능을 추가로 만들어 줘.
3. 외부 링크 없이 HTML/CSS/JavaScript 단일 HTML 파일 하나로 동작하는 미니게임을 만들어 줘.

1) 게임 제목: [여기에 입력]
2) 주인공 캐릭터 & 적: [여기에 입력]
3) 배경과 스토리: [여기에 입력]
4) 조작법: [예: 방향키(◀▶) 이동, 스페이스바 점프]
5) 스테이지 전개: [예: 1단계 → 2단계 → 3단계 보스]
6) 필수 기능:
   - 시작 화면, 단계 표시, 점수/체력, 다시하기 버튼 포함
   - 방향키/스페이스바 기본 스크롤 방지 및 delta-time(dt) 속도 조절
   - Web Audio API 효과음 추가`
    },
    prompts: {
      tag: 'GUIDE',
      title: '바이브 코딩 프롬프트 가이드',
      sections: [
        {
          heading: '1단계 · 공통 규칙 + 첫 버전 주문 공식',
          desc: 'AI가 인터랙티브 화면이 아닌 복사 가능한 HTML 텍스트 코드 전체를 주도록 꼭 조건을 넣어 주세요.',
          code: `• 공통 규칙(필수): "인터랙티브 화면 말고 반드시 HTML 텍스트 코드로만 만들어줘. 코드가 길어져도 이전 코드의 일부 기능을 삭제하지 말고 기능을 추가로 만들어 줘."
• 장르와 목표: "별을 모으며 장애물을 피하는 횡스크롤 점프 게임 만들어 줘"
• 파일 형식: "외부 이미지/사운드 링크 없이 단일 HTML 파일 하나로 작성해 줘"
• 화면 구성: "시작 화면, 단계/점수 HUD, 게임 오버 후 다시하기 버튼을 넣어 줘"`
        },
        {
          heading: '2단계 · 기존 기능 유지하며 업그레이드',
          desc: '새 기능을 추가할 때 기존 코드가 사라지지 않게 "삭제하지 말고 추가" 문장을 함께 써 주세요.',
          code: `• 기능 보존 약속: "코드가 길어져도 만든 이전 코드의 일부 기능을 삭제하지 말고 그대로 유지한 채 아래 기능을 추가로 만들어 줘."
• 캐릭터 그리기: "단순한 네모 대신 모자, 눈, 걷는 다리가 있는 귀여운 캐릭터로 그려 줘."
• 스토리와 NPC: "화면 아래에 캐릭터 대사창을 만들고, 1~3단계 미션 안내를 띄워 줘."
• 단계 전개: "10점마다 2단계, 3단계로 배경색과 적이 바뀌고 마지막엔 보스가 나오게 해 줘."`
        },
        {
          heading: '3단계 · 조작감 다듬기 & 오류 고치기',
          desc: '수정 요청 시에도 "HTML 텍스트 코드 전체 출력 + 기존 기능 유지" 원칙을 함께 적으면 안전해요.',
          code: `• 속도 보정: "이전 기능을 삭제하지 말고, requestAnimationFrame 경과 시간(dt) 기준으로 속도를 안정화해서 전체 HTML 텍스트 코드로 다시 줘."
• 효과음: "mp3 파일 없이 Web Audio API로 점프·점수·승리 효과음을 추가로 넣어 줘."
• 초기화 오류: "다시하기를 눌렀을 때 이전 장애물과 점수가 완전히 초기화되게 수정해 줘."`
        }
      ],
      copyText: `[바이브 코딩 공통 & 업그레이드 요청 문장]
지금부터 몇 가지 요청을 할 건데 반드시 다음 사항을 모두 적용해 줘.
1. 인터랙티브 화면 말고 반드시 HTML 텍스트 코드로만 만들어줘. 꼭 텍스트 코드로만 만들어줘야 해.
2. 코드가 길어져도 만든 이전 코드의 일부 기능을 삭제하지 말고 기능을 추가로 만들어 줘.

[추가 요청 예시]
1. 캐릭터 표현: "단순 도형 대신 눈·모자·움직임이 있는 캐릭터로 그려 줘."
2. 스토리·단계: "캐릭터 대사창을 추가하고 1단계 → 2단계 → 3단계(보스)로 이어지게 해 줘."
3. 속도 안정화: "requestAnimationFrame 경과 시간(dt)으로 속도를 일정하고 편하게 조절해 줘."
4. 효과음·초기화: "Web Audio API 효과음을 넣고, 다시하기 시 점수와 상태가 완전히 초기화되게 해 줘."`
    },
    checklist: {
      tag: 'CHECKLIST',
      title: '작품 공유 체크리스트',
      desc: '친구들에게 게임을 공유하기 전에 아래 항목을 하나씩 클릭해 확인해 보세요.',
      checks: [
        '1. 시작 화면에 게임 제목과 간단한 조작 설명이 보이나요?',
        '2. 방향키(◀▶▲▼)나 스페이스바, 마우스가 적당한 속도로 잘 움직이나요?',
        '3. 점수가 오르거나 체력이 줄어들고 다음 단계로 넘어가는 규칙이 잘 작동하나요?',
        '4. 게임 오버나 클리어 후 다시하기를 눌렀을 때 점수·위치·단계가 깔끔하게 초기화되나요?',
        '5. 방향키나 스페이스바를 눌렀을 때 웹페이지가 위아래로 흔들리지 않나요?',
        '6. 작품 올리기에서 내 이름과 게임 제목을 적고 실행이 잘 되는지 확인했나요?'
      ],
      copyText: `[작품 공유 체크리스트]
[ ] 1. 시작 화면에 게임 제목과 간단한 조작 설명이 보이나요?
[ ] 2. 방향키/스페이스바/마우스가 적당한 속도로 잘 움직이나요?
[ ] 3. 점수·체력 및 단계 진행 규칙이 잘 작동하나요?
[ ] 4. 다시하기를 눌렀을 때 점수·위치·단계가 깔끔하게 초기화되나요?
[ ] 5. 방향키를 눌러도 브라우저 화면이 흔들리지 않나요?
[ ] 6. 작품 올리기에 이름과 제목을 적고 정상 실행을 확인했나요?`
    }
  };

  const ICONS = {
    play: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    heart: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
    comment: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>'
  };

  const state = {
    games: [],
    serverMode: false,
    firebaseMode: false,
    fbDisabled: false,
    lastStudentSig: '',
    lastExampleSig: '',
    currentGameId: null,
    submitMode: 'html',
    pendingThumbnail: '',
    manualThumbnail: false,
    pendingUrlPreviewReq: 0,
    pendingFile: { name: '', code: '', size: 0, keepExisting: false },
    readingFilePromise: null
  };
  const htmlCache = new Map();
  const htmlPromiseCache = new Map();

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  function injectStorageShim(rawHtml) {
    rawHtml = String(rawHtml || '').replace(/__ASSET_BASE__/g, window.location.origin);
    const shim = `<script>(function(){window.__vibeKeyShim=true;try{var t=window.localStorage;t.getItem('__test');}catch(e){var mem=function(){var d={};return{getItem:function(k){return k in d?d[k]:null;},setItem:function(k,v){d[k]=String(v);},removeItem:function(k){delete d[k];},clear:function(){d={};}};};try{Object.defineProperty(window,'localStorage',{value:mem(),configurable:true});}catch(_){}try{Object.defineProperty(window,'sessionStorage',{value:mem(),configurable:true});}catch(_){}}window.addEventListener('message',function(e){var d=e&&e.data;if(!d||!d.__vibeKey)return;try{var ev=new KeyboardEvent(d.eventType,{key:d.key,code:d.code,keyCode:d.keyCode,which:d.keyCode,bubbles:true,cancelable:true});try{Object.defineProperty(ev,'keyCode',{get:function(){return d.keyCode;}});Object.defineProperty(ev,'which',{get:function(){return d.keyCode;}});}catch(_){}window.dispatchEvent(ev);}catch(_){}});})();<\/script>`;
    const headChunk = rawHtml.slice(0, 8192);
    const m = /<head[^>]*>/i.exec(headChunk);
    if (m) {
      const idx = m.index + m[0].length;
      return rawHtml.slice(0, idx) + shim + rawHtml.slice(idx);
    }
    return shim + rawHtml;
  }

  function isTouchOrMobileViewport() {
    return window.innerWidth <= 900 || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  }

  function setTouchPadVisible(visible) {
    const pad = $('#mobileTouchPad');
    const btn = $('#toggleTouchPadBtn');
    const dialog = $('#playerDialog');
    if (!pad || !btn || !dialog) return;
    pad.classList.toggle('hidden', !visible);
    dialog.classList.toggle('has-touch-pad', Boolean(visible));
    btn.classList.toggle('is-active', Boolean(visible));
    btn.setAttribute('aria-pressed', visible ? 'true' : 'false');
  }

  function dispatchVirtualKey(eventType, key, code, keyCode) {
    const frame = $('#gameFrame');
    if (!frame || !frame.contentWindow) return;
    try {
      frame.contentWindow.postMessage({ __vibeKey: true, eventType, key, code, keyCode }, '*');
    } catch {}
    try {
      const doc = frame.contentDocument || frame.contentWindow.document;
      if (doc) {
        const ev = new KeyboardEvent(eventType, { key, code, keyCode, which: keyCode, bubbles: true, cancelable: true });
        doc.dispatchEvent(ev);
        frame.contentWindow.dispatchEvent(ev);
      }
    } catch {}
  }

  function getScratchProjectId(rawUrl) {
    const m = String(rawUrl || '').match(/scratch\.mit\.edu\/projects\/(\d+)/i);
    return m ? m[1] : '';
  }

  function getUrlHostLabel(rawUrl) {
    try {
      const u = new URL(rawUrl, window.location.origin);
      return u.hostname.replace(/^www\./i, '');
    } catch {
      return 'WEB LINK';
    }
  }

  function getUrlPreviewCandidates(rawUrl) {
    const clean = String(rawUrl || '').trim();
    if (!/^https?:\/\//i.test(clean)) return [];
    const list = [];
    const scratchId = getScratchProjectId(clean);
    if (scratchId) {
      list.push(`https://cdn2.scratch.mit.edu/get_image/project/${scratchId}_480x360.png`);
    }
    list.push(`https://image.thum.io/get/width/640/crop/750/noanimate/${clean}`);
    list.push(`https://s0.wp.com/mshots/v1/${encodeURIComponent(clean)}?w=640`);
    return list;
  }

  function normalizeEmbedGameUrl(rawUrl) {
    const clean = String(rawUrl || '').trim();
    if (!clean || clean.startsWith('/games/')) return clean;
    try {
      const u = new URL(clean);
      const host = u.hostname.toLowerCase();
      const path = u.pathname;
      const scratchId = getScratchProjectId(clean);
      if (scratchId) {
        return `https://scratch.mit.edu/projects/${scratchId}/embed`;
      }
      const entryMatch = host.includes('playentry.org') && path.match(/\/project\/([^/?#]+)/i);
      if (entryMatch) {
        return `https://playentry.org/iframe/${entryMatch[1]}`;
      }
      const makeMatch = host === 'arcade.makecode.com' && path.match(/^\/([A-Za-z0-9_-]{6,})\/?$/);
      if (makeMatch && !path.startsWith('/---')) {
        return `https://arcade.makecode.com/---run?id=${encodeURIComponent(makeMatch[1])}`;
      }
      const codepenMatch = host.includes('codepen.io') && path.match(/^\/([^/]+)\/pen\/([^/?#]+)/i);
      if (codepenMatch) {
        return `https://codepen.io/${codepenMatch[1]}/embed/${codepenMatch[2]}?default-tab=result`;
      }
      const canvaMatch = host.includes('canva.com') && path.match(/^(\/design\/[^/]+(?:\/[^/]+)?)\/(?:edit|view|watch)\b/i);
      if (canvaMatch) {
        return `https://www.canva.com${canvaMatch[1]}/view?embed`;
      }
    } catch {}
    return clean;
  }

  function isLikelyFrameBlockedUrl(rawUrl) {
    try {
      const host = new URL(rawUrl).hostname.toLowerCase();
      return /(^|\.)(my\.canva\.site|canva\.site|canva\.link|canva\.com|gemini\.google\.com|chatgpt\.com|chat\.openai\.com|claude\.ai|sites\.google\.com|notion\.site|g\.co)$/.test(host);
    } catch {
      return false;
    }
  }

  function getCanvaUrlNotice(rawUrl) {
    try {
      const u = new URL(String(rawUrl || '').trim());
      const host = u.hostname.toLowerCase();
      const path = u.pathname.toLowerCase();
      if (host.includes('canva.com') && (path.includes('/signup') || path.includes('/brand/join') || path.includes('/login'))) {
        return { level: 'block', msg: 'Canva 가입/초대 링크가 입력되었어요. 게임 화면에서 [웹사이트 게시(*.my.canva.site)] 주소를 넣거나 HTML 코드로 올려 주세요.' };
      }
      if (host === 'canva.link' || host.endsWith('.canva.link')) {
        return { level: 'warn', msg: 'canva.link 단축 주소는 Canva 로그인이 필요할 수 있어요. 로그인 없이 실행하려면 [웹사이트 게시(*.my.canva.site)] 또는 HTML 코드를 권장해요.' };
      }
      if (host.includes('canva.com') && /\/design\/[^/]+(?:\/[^/]+)?\/edit\b/i.test(u.pathname)) {
        return { level: 'edit', msg: '편집 링크(/edit)는 로그인이 필요해 보기(/view) 주소로 자동 변환했어요. 누구나 실행하려면 *.my.canva.site 또는 HTML 코드로 올려 주세요.' };
      }
    } catch {}
    return null;
  }

  function normalizePublicCanvaUrl(rawUrl) {
    const clean = String(rawUrl || '').trim();
    try {
      const u = new URL(clean);
      if (u.hostname.toLowerCase().includes('canva.com') && /\/design\/[^/]+(?:\/[^/]+)?\/edit\b/i.test(u.pathname)) {
        u.pathname = u.pathname.replace(/\/edit\b/i, '/view');
        return u.toString();
      }
    } catch {}
    return clean;
  }

  function compressImageUrlToDataUrl(imageUrl) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const maxW = 720;
          const scale = Math.min(1, maxW / (img.naturalWidth || 720));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round((img.naturalWidth || 720) * scale));
          canvas.height = Math.max(1, Math.round((img.naturalHeight || 450) * scale));
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.8));
        } catch (err) {
          reject(err);
        }
      };
      img.onerror = () => reject(new Error('이미지 로드 실패'));
      img.src = imageUrl;
    });
  }

  async function resolveAutoUrlPreview(rawUrl) {
    const clean = String(rawUrl || '').trim();
    const candidates = getUrlPreviewCandidates(clean);
    if (!candidates.length) return '';
    const scratchId = getScratchProjectId(clean);
    if (scratchId) return candidates[0];

    try {
      const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), 4500) : null;
      const res = await fetch(`https://api.microlink.io/?url=${encodeURIComponent(clean)}&screenshot=true`, ctrl ? { signal: ctrl.signal } : {});
      if (timer) clearTimeout(timer);
      if (res.ok) {
        const json = await res.json();
        const remoteImg = json?.data?.screenshot?.url || json?.data?.image?.url || '';
        if (remoteImg && /^https?:\/\//i.test(remoteImg)) {
          try {
            const dataUrl = await compressImageUrlToDataUrl(remoteImg);
            if (dataUrl && dataUrl.length <= 380000) return dataUrl;
          } catch {}
          if (remoteImg.length <= 490) return remoteImg;
        }
      }
    } catch {}

    return candidates[0];
  }

  function compressThumbnailFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('이미지 파일을 읽지 못했습니다.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('올바른 이미지 파일이 아닙니다.'));
        img.onload = () => {
          const maxW = 720;
          const scale = Math.min(1, maxW / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    });
  }

  function loadLocalGames() {
    try {
      const saved = localStorage.getItem(LOCAL_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    const initial = (window.SAMPLE_GAMES || []).map((g) => ({ ...g }));
    saveLocalGames(initial);
    return initial;
  }

  function saveLocalGames(games) {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(games));
    } catch {}
  }

  async function apiRequest(url, options = {}) {
    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || '요청 처리에 실패했습니다.');
    }
    return data;
  }

  const FIREBASE_SDK_VER = '11.6.0';
  const ADMIN_PIN_HASH = '158a323a7ba44870f23d96f1516dd70aa48e9a72db4ebb026b0a89e212a208ab';
  const INLINE_HTML_LIMIT = 150000;
  const CHUNK_CHAR_SIZE = 650000;
  const MAX_CHUNKS = 300;
  let fbReadyPromise = null;

  function canUseFirestore() {
    return !state.serverMode && !state.fbDisabled && Boolean(window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.projectId);
  }

  function formatBytes(bytes) {
    const n = Number(bytes || 0);
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
    return `${(n / (1024 * 1024)).toFixed(2)} MB`;
  }

  function uint8ToBase64(u8) {
    let bin = '';
    const step = 0x8000;
    for (let i = 0; i < u8.length; i += step) {
      bin += String.fromCharCode.apply(null, u8.subarray(i, i + step));
    }
    return btoa(bin);
  }

  function base64ToUint8(b64) {
    const bin = atob(b64);
    const u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return u8;
  }

  async function encodeHtmlForStorage(htmlStr) {
    const raw = String(htmlStr || '');
    const rawBytes = new TextEncoder().encode(raw);
    if (rawBytes.length <= INLINE_HTML_LIMIT) {
      return { htmlCode: raw, encoding: 'plain', chunkList: [] };
    }
    let bytesOut = rawBytes;
    let encoding = 'plain-chunks';
    if (typeof CompressionStream === 'function') {
      try {
        const compressedStream = new Blob([rawBytes]).stream().pipeThrough(new CompressionStream('gzip'));
        const ab = await new Response(compressedStream).arrayBuffer();
        bytesOut = new Uint8Array(ab);
        encoding = 'gzip-chunks';
      } catch {}
    }
    const b64 = uint8ToBase64(bytesOut);
    const chunkList = [];
    for (let i = 0; i < b64.length; i += CHUNK_CHAR_SIZE) {
      chunkList.push(b64.slice(i, i + CHUNK_CHAR_SIZE));
    }
    if (chunkList.length > MAX_CHUNKS) {
      throw new Error('파일 크기가 너무 커서 업로드할 수 없습니다. (압축 후 약 145MB 이하 가능)');
    }
    return { htmlCode: '', encoding, chunkList };
  }

  async function decodeChunksToHtml(encoding, chunkDocs) {
    const joined = chunkDocs.sort((a, b) => a.index - b.index).map((c) => c.data || '').join('');
    if (!joined) return '';
    const bytes = base64ToUint8(joined);
    if (encoding === 'gzip-chunks' && typeof DecompressionStream === 'function') {
      const decompressedStream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
      const ab = await new Response(decompressedStream).arrayBuffer();
      return new TextDecoder().decode(ab);
    }
    return new TextDecoder().decode(bytes);
  }

  async function ensureGameHtml(game) {
    if (!game || game.type === 'url') return '';
    if (game.htmlCode && game.htmlCode.trim()) {
      htmlCache.set(game.id, game.htmlCode);
      return game.htmlCode;
    }
    if (htmlCache.has(game.id)) {
      const cached = htmlCache.get(game.id);
      game.htmlCode = cached;
      return cached;
    }
    if (state.firebaseMode && Number(game.chunkCount || 0) > 0) {
      if (htmlPromiseCache.has(game.id)) return htmlPromiseCache.get(game.id);
      const p = (async () => {
        const { db, fs } = await getFbClient();
        const q = fs.query(fs.collection(db, 'games', game.id, 'chunks'), fs.orderBy('index', 'asc'));
        const snap = await fs.getDocs(q);
        const chunks = snap.docs.map((d) => d.data() || {});
        const html = await decodeChunksToHtml(game.encoding || 'gzip-chunks', chunks);
        if (html) {
          game.htmlCode = html;
          htmlCache.set(game.id, html);
        }
        return html;
      })().finally(() => {
        htmlPromiseCache.delete(game.id);
      });
      htmlPromiseCache.set(game.id, p);
      return p;
    }
    return '';
  }

  async function isAdminPin(pin) {
    const val = String(pin || '').trim();
    if (!val) return false;
    return (await sha256Hex(val)) === ADMIN_PIN_HASH;
  }

  async function sha256Hex(text) {
    const val = String(text || '');
    if (!val) return '';
    if (window.crypto && window.crypto.subtle) {
      const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(val));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 2166136261;
    for (let i = 0; i < val.length; i++) {
      h ^= val.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return `fallback-${(h >>> 0).toString(16)}`;
  }

  async function getFbClient() {
    if (!window.FIREBASE_CONFIG || !window.FIREBASE_CONFIG.projectId) {
      throw new Error('Firebase 설정을 찾을 수 없습니다.');
    }
    if (!fbReadyPromise) {
      fbReadyPromise = (async () => {
        const [{ initializeApp, getApps }, fs] = await Promise.all([
          import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VER}/firebase-app.js`),
          import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VER}/firebase-firestore.js`)
        ]);
        const app = getApps().length ? getApps()[0] : initializeApp(window.FIREBASE_CONFIG);
        const db = fs.getFirestore(app);
        return { db, fs };
      })();
    }
    return fbReadyPromise;
  }

  function validateClientGameInput(payload) {
    const rawTitle = String(payload.title || '').trim().slice(0, 80);
    const rawAuthor = String(payload.author || '').trim().slice(0, 40);
    const description = String(payload.description || '').trim().slice(0, 500);
    const controls = String(payload.controls || '').trim().slice(0, 150);
    const thumbnail = String(payload.thumbnail || '');
    const type = payload.type === 'url' ? 'url' : 'html';
    const htmlCode = type === 'html' ? String(payload.htmlCode || '') : '';
    const url = type === 'url' ? String(payload.url || '').trim() : '';

    if (!rawTitle && !rawAuthor && !description && !thumbnail && !htmlCode.trim() && !url && !payload.keepExistingFile) {
      throw new Error('게임 코드, 파일, 링크, 또는 제목 중 하나 이상을 입력해 주세요.');
    }
    if (type === 'url' && url && !/^(https?:\/\/|\/games\/)/i.test(url)) {
      throw new Error('http:// 또는 https:// 주소를 입력해 주세요.');
    }
    if (type === 'url' && url) {
      const canvaNotice = getCanvaUrlNotice(url);
      if (canvaNotice && canvaNotice.level === 'block') {
        throw new Error(canvaNotice.msg);
      }
    }
    if (thumbnail.length > 390000) {
      throw new Error('대표 이미지 용량이 너무 큽니다. 더 작은 이미지를 선택해 주세요.');
    }
    const author = rawAuthor || '익명';
    const title = rawTitle || (rawAuthor ? `${rawAuthor}의 미니게임` : '나만의 미니게임');
    return {
      title,
      author,
      description: description || `${author === '익명' ? '참가자' : author}님이 만든 미니게임이에요.`,
      controls: controls || '마우스 또는 키보드로 플레이해 보세요.',
      thumbnail,
      type,
      htmlCode,
      fileName: type === 'html' ? String(payload.fileName || '').trim().slice(0, 120) : '',
      url
    };
  }

  async function fbLoadComments(gameId) {
    const { db, fs } = await getFbClient();
    const q = fs.query(fs.collection(db, 'games', gameId, 'comments'), fs.orderBy('createdAt', 'asc'));
    const snap = await fs.getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  }

  async function fbFetchGames() {
    const { db, fs } = await getFbClient();
    const gamesQuery = fs.query(fs.collection(db, 'games'), fs.orderBy('createdAt', 'desc'));
    const [gamesSnap, statsSnap] = await Promise.all([
      fs.getDocs(gamesQuery),
      fs.getDocs(fs.collection(db, 'stats')).catch(() => null)
    ]);
    const statsMap = new Map();
    if (statsSnap) {
      statsSnap.forEach((d) => statsMap.set(d.id, d.data() || {}));
    }

    const uploaded = await Promise.all(
      gamesSnap.docs.map(async (d) => {
        const data = d.data() || {};
        let comments = [];
        try {
          comments = await fbLoadComments(d.id);
        } catch {}
        const cachedHtml = !data.htmlCode && htmlCache.has(d.id) ? htmlCache.get(d.id) : data.htmlCode;
        return { id: d.id, ...data, htmlCode: cachedHtml || '', comments };
      })
    );
    const uploadedIds = new Set(uploaded.map((g) => g.id));
    const samples = (window.SAMPLE_GAMES || [])
      .filter((g) => !uploadedIds.has(g.id))
      .map((g) => {
        const st = statsMap.get(g.id);
        return {
          ...g,
          likes: st && typeof st.likes === 'number' ? st.likes : (g.likes || 0),
          plays: st && typeof st.plays === 'number' ? st.plays : (g.plays || 0),
          comments: []
        };
      });
    return [...uploaded, ...samples];
  }

  async function fbDeleteChunks(db, fs, gameId) {
    try {
      const snap = await fs.getDocs(fs.collection(db, 'games', gameId, 'chunks'));
      await Promise.all(snap.docs.map((d) => fs.deleteDoc(d.ref)));
    } catch {}
  }

  async function fbWriteChunks(db, fs, gameId, chunkList, onProgress) {
    const BATCH = 6;
    for (let i = 0; i < chunkList.length; i += BATCH) {
      const slice = chunkList.slice(i, i + BATCH);
      await Promise.all(
        slice.map((data, offset) => {
          const idx = i + offset;
          const id = String(idx).padStart(4, '0');
          return fs.setDoc(fs.doc(db, 'games', gameId, 'chunks', id), { index: idx, data });
        })
      );
      if (typeof onProgress === 'function') {
        onProgress(Math.min(chunkList.length, i + slice.length), chunkList.length);
      }
    }
  }

  async function fbCreateGame(payload, onProgress) {
    const { db, fs } = await getFbClient();
    const clean = validateClientGameInput(payload);
    const rawPin = String(payload.pin || '').trim().slice(0, 20);
    const pinHash = rawPin ? await sha256Hex(rawPin) : '';
    const encoded = clean.type === 'html'
      ? await encodeHtmlForStorage(clean.htmlCode)
      : { htmlCode: '', encoding: 'plain', chunkList: [] };

    const docData = {
      ...clean,
      htmlCode: encoded.htmlCode,
      encoding: encoded.encoding,
      chunkCount: encoded.chunkList.length,
      grade: '',
      genre: '기타',
      emoji: '🎮',
      promptNote: '',
      pinHash,
      hasPin: Boolean(rawPin),
      isSample: false,
      likes: 0,
      plays: 0,
      createdAt: new Date().toISOString()
    };
    const ref = await fs.addDoc(fs.collection(db, 'games'), docData);
    try {
      if (encoded.chunkList.length > 0) {
        await fbWriteChunks(db, fs, ref.id, encoded.chunkList, onProgress);
      }
    } catch (err) {
      await fbDeleteChunks(db, fs, ref.id).catch(() => {});
      await fs.deleteDoc(ref).catch(() => {});
      throw err;
    }
    if (clean.htmlCode) htmlCache.set(ref.id, clean.htmlCode);
    return { id: ref.id, ...docData, htmlCode: clean.htmlCode, comments: [] };
  }

  async function fbUpdateGame(editId, payload, onProgress) {
    const { db, fs } = await getFbClient();
    const existing = state.games.find((g) => g.id === editId);
    if (!existing || existing.isSample) throw new Error('수정할 수 없는 작품입니다.');
    const rawPin = String(payload.pin || '').trim();
    const adminOk = await isAdminPin(rawPin);
    if (existing.hasPin && !adminOk) {
      if (!rawPin) throw new Error('등록 시 설정한 비밀번호(PIN)를 입력해 주세요.');
      const inputHash = await sha256Hex(rawPin);
      if (inputHash !== existing.pinHash) throw new Error('비밀번호(PIN)가 일치하지 않습니다.');
    }
    const clean = validateClientGameInput(payload);
    const updateData = {
      title: clean.title,
      author: clean.author,
      description: clean.description,
      controls: clean.controls,
      thumbnail: clean.thumbnail,
      type: clean.type,
      url: clean.url,
      fileName: clean.fileName,
      updatedAt: new Date().toISOString()
    };

    if (clean.type === 'url') {
      htmlCache.delete(editId);
      await fbDeleteChunks(db, fs, editId);
      updateData.htmlCode = '';
      updateData.encoding = 'plain';
      updateData.chunkCount = 0;
    } else if (payload.keepExistingFile && Number(existing.chunkCount || 0) > 0) {
      updateData.fileName = existing.fileName || '';
    } else {
      htmlCache.delete(editId);
      await fbDeleteChunks(db, fs, editId);
      const encoded = await encodeHtmlForStorage(clean.htmlCode);
      updateData.htmlCode = encoded.htmlCode;
      updateData.encoding = encoded.encoding;
      updateData.chunkCount = encoded.chunkList.length;
      await fs.updateDoc(fs.doc(db, 'games', editId), updateData);
      if (encoded.chunkList.length > 0) {
        await fbWriteChunks(db, fs, editId, encoded.chunkList, onProgress);
      }
      if (clean.htmlCode) htmlCache.set(editId, clean.htmlCode);
      return;
    }
    await fs.updateDoc(fs.doc(db, 'games', editId), updateData);
  }

  async function fbDeleteGame(editId, pin) {
    const { db, fs } = await getFbClient();
    const existing = state.games.find((g) => g.id === editId);
    if (!existing || existing.isSample) throw new Error('삭제할 수 없는 작품입니다.');
    const rawPin = String(pin || '').trim();
    const adminOk = await isAdminPin(rawPin);
    if (existing.hasPin && !adminOk) {
      if (!rawPin) throw new Error('등록 시 설정한 암호 또는 관리자 암호를 입력해 주세요.');
      const inputHash = await sha256Hex(rawPin);
      if (inputHash !== existing.pinHash) throw new Error('삭제 암호가 일치하지 않습니다.');
    }
    htmlCache.delete(editId);
    await fbDeleteChunks(db, fs, editId);
    await fs.deleteDoc(fs.doc(db, 'games', editId));
  }

  async function fbDeleteAllGames(pin) {
    const adminOk = await isAdminPin(pin);
    if (!adminOk) throw new Error('전체 삭제 암호(2026)가 일치하지 않습니다.');
    const { db, fs } = await getFbClient();
    const studentItems = state.games.filter((g) => !g.isSample);
    await Promise.all(studentItems.map(async (g) => {
      htmlCache.delete(g.id);
      await fbDeleteChunks(db, fs, g.id);
      await fs.deleteDoc(fs.doc(db, 'games', g.id));
    }));
    return studentItems.length;
  }

  async function fbIncrementStat(game, field) {
    const { db, fs } = await getFbClient();
    const col = game.isSample ? 'stats' : 'games';
    const ref = fs.doc(db, col, game.id);
    return fs.runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) {
        if (!game.isSample) return game[field] || 0;
        const init = { likes: field === 'likes' ? 1 : 0, plays: field === 'plays' ? 1 : 0 };
        tx.set(ref, init);
        return init[field];
      }
      const cur = Number(snap.data()[field] || 0);
      const next = cur + 1;
      tx.update(ref, { [field]: next });
      return next;
    });
  }

  async function fbAddComment(gameId, author, text) {
    const { db, fs } = await getFbClient();
    const cleanAuthor = String(author || '').trim().slice(0, 30);
    const cleanText = String(text || '').trim().slice(0, 240);
    if (!cleanAuthor || !cleanText) throw new Error('닉네임과 응원 댓글을 모두 입력해 주세요.');
    await fs.addDoc(fs.collection(db, 'games', gameId, 'comments'), {
      author: cleanAuthor,
      text: cleanText,
      createdAt: new Date().toISOString()
    });
    return fbLoadComments(gameId);
  }

  async function fetchGames(silent = false) {
    const isFirebaseHost = window.location.hostname.endsWith('.web.app') || window.location.hostname.endsWith('.firebaseapp.com');
    if (!isFirebaseHost && !state.firebaseMode) {
      try {
        const gamesData = await apiRequest('/api/games');
        state.serverMode = true;
        state.firebaseMode = false;
        state.games = gamesData.games || [];
        renderShowcase();
        return;
      } catch {}
    }

    if (window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.projectId && !state.fbDisabled) {
      try {
        state.games = await fbFetchGames();
        state.serverMode = false;
        state.firebaseMode = true;
        renderShowcase();
        return;
      } catch (err) {
        console.warn('Firestore 연결 실패, 로컬 모드로 전환합니다:', err);
      }
    }

    state.serverMode = false;
    state.firebaseMode = false;
    state.games = loadLocalGames();
    if (!silent) showToast('서버 미연결 상태라 현재 브라우저에만 저장됩니다.');
    renderShowcase();
  }

  function buildStudentPreview(game) {
    let mediaHtml = '';
    const hasHtmlPreview = game.type !== 'url' && (Boolean(game.htmlCode && game.htmlCode.trim()) || Number(game.chunkCount || 0) > 0);
    const urlHost = game.type === 'url' && game.url ? getUrlHostLabel(game.url) : '';
    const fallbackCover = `
      <div class="preview-url-cover">
        <span>${escapeHtml(game.type === 'url' ? (urlHost || 'WEB LINK') : (game.fileName ? `📄 ${game.fileName}` : 'HTML GAME'))}</span>
        <strong>${escapeHtml(game.title)}</strong>
      </div>
    `;
    if (game.thumbnail) {
      const urlCands = game.type === 'url' && game.url ? getUrlPreviewCandidates(game.url) : [];
      const fallbackSrc = urlCands.find((u) => u !== game.thumbnail) || '';
      mediaHtml = `${fallbackCover}<img class="preview-img js-preview-img" src="${escapeHtml(game.thumbnail)}" ${fallbackSrc ? `data-fallback-src="${escapeHtml(fallbackSrc)}"` : ''} ${game.url ? `data-raw-url="${escapeHtml(game.url)}"` : ''} alt="${escapeHtml(game.title)} 대표 이미지" />`;
    } else if (game.type === 'url' && game.url) {
      const cands = getUrlPreviewCandidates(game.url);
      const preferMicro = /(^|\.)(canva\.link|canva\.com)$/i.test(urlHost) ? '1' : '';
      if (cands.length > 0) {
        mediaHtml = `${fallbackCover}<img class="preview-img js-preview-img" src="${escapeHtml(cands[0])}" ${cands[1] ? `data-fallback-src="${escapeHtml(cands[1])}"` : ''} data-raw-url="${escapeHtml(game.url)}" ${preferMicro ? 'data-prefer-micro="1"' : ''} alt="${escapeHtml(game.title)} 미리보기 이미지" />`;
      } else {
        mediaHtml = fallbackCover;
      }
    } else if (hasHtmlPreview) {
      const loadingPlaceholder = (!game.htmlCode && Number(game.chunkCount || 0) > 0)
        ? `<div class="preview-url-cover preview-loading-layer"><span>미리보기 불러오는 중...</span><strong>${escapeHtml(game.title)}</strong></div>`
        : '';
      mediaHtml = `${loadingPlaceholder}<iframe class="preview-frame" data-preview-id="${escapeHtml(game.id)}" title="${escapeHtml(game.title)} 미리보기" sandbox="allow-scripts" tabindex="-1"></iframe>`;
    } else {
      mediaHtml = fallbackCover;
    }

    const canvaIssue = game.type === 'url' && game.url ? getCanvaUrlNotice(game.url) : null;
    return `
      <div class="card-preview" data-play="${escapeHtml(game.id)}">
        ${mediaHtml}
        <div class="preview-badges">
          <span class="tag tag-student">${escapeHtml(game.grade || (game.type === 'url' ? urlHost : '학생 작품'))}</span>
          ${canvaIssue ? '<span class="tag tag-warn">로그인 필요 링크</span>' : ''}
        </div>
        <div class="preview-hover">
          <span class="play-pill">${ICONS.play} 플레이하기</span>
        </div>
      </div>
    `;
  }

  function buildExampleCard(game) {
    const svgArt = EXAMPLE_ART[game.id];
    const eng = game.englishTag || 'MINI GAME';
    let visualHtml = '';
    if (svgArt) {
      visualHtml = svgArt;
    } else if (game.url && game.url.startsWith('/games/')) {
      visualHtml = `<iframe class="preview-frame" src="${escapeHtml(game.url)}" title="${escapeHtml(game.title)} 미리보기" sandbox="allow-scripts" tabindex="-1" loading="lazy"></iframe>`;
    } else {
      visualHtml = `<div class="preview-url-cover"><strong>${escapeHtml(game.title)}</strong></div>`;
    }
    return `
      <article class="game-card">
        <div class="example-art" data-play="${escapeHtml(game.id)}">
          ${visualHtml}
          <span class="art-eng-tag">${escapeHtml(eng)}</span>
        </div>
        <div class="card-body">
          <div>
            <p class="card-author">${escapeHtml(game.author)}</p>
            <h3 class="card-title">${escapeHtml(game.title)}</h3>
          </div>
          <p class="card-desc">${escapeHtml(game.description)}</p>
          <div class="card-actions">
            <button class="btn btn-purple btn-sm btn-play-full" data-play="${escapeHtml(game.id)}">▷ 플레이하기 →</button>
          </div>
        </div>
      </article>
    `;
  }

  function hydratePreviewFrames(container) {
    container.querySelectorAll('img.js-preview-img').forEach((img) => {
      if (img.dataset.preferMicro === '1' && img.dataset.rawUrl && !img.dataset.triedMicro) {
        img.dataset.triedMicro = '1';
        fetch(`https://api.microlink.io/?url=${encodeURIComponent(img.dataset.rawUrl)}&screenshot=true`)
          .then((r) => (r.ok ? r.json() : null))
          .then((j) => {
            const og = j?.data?.image?.url || j?.data?.screenshot?.url || '';
            if (og && img.isConnected) img.src = og;
          })
          .catch(() => {});
      }
      if (img.dataset.boundErr) return;
      img.dataset.boundErr = '1';
      img.addEventListener('error', async () => {
        const nextSrc = img.dataset.fallbackSrc || '';
        if (nextSrc && img.getAttribute('src') !== nextSrc) {
          img.dataset.fallbackSrc = '';
          img.src = nextSrc;
          return;
        }
        const rawUrl = img.dataset.rawUrl || '';
        if (rawUrl && !img.dataset.triedMicro) {
          img.dataset.triedMicro = '1';
          try {
            const r = await fetch(`https://api.microlink.io/?url=${encodeURIComponent(rawUrl)}&screenshot=true`);
            if (r.ok) {
              const j = await r.json();
              const shot = j?.data?.screenshot?.url || j?.data?.image?.url || '';
              if (shot && img.isConnected) {
                img.src = shot;
                return;
              }
            }
          } catch {}
        }
        img.style.display = 'none';
      });
    });
    container.querySelectorAll('iframe[data-preview-id]').forEach((frame) => {
      const game = state.games.find((g) => g.id === frame.dataset.previewId);
      if (!game || game.type === 'url') return;
      const mountHtml = (html) => {
        if (!html || !frame.isConnected) return;
        const placeholder = frame.parentElement?.querySelector('.preview-loading-layer');
        if (placeholder) placeholder.remove();
        frame.srcdoc = injectStorageShim(html);
      };
      if (game.htmlCode && game.htmlCode.trim()) {
        mountHtml(game.htmlCode);
      } else if (Number(game.chunkCount || 0) > 0) {
        ensureGameHtml(game).then(mountHtml).catch(() => {});
      }
    });
  }

  function renderShowcase() {
    const studentGrid = $('#studentGamesGrid');
    const studentEmpty = $('#studentEmptyBox');
    const exampleGrid = $('#exampleGamesGrid');

    const studentItems = state.games.filter((g) => !g.isSample);
    const exampleItems = state.games
      .filter((g) => g.isSample)
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

    const deleteAllBtn = $('#bannerDeleteAllBtn');
    if (deleteAllBtn) {
      deleteAllBtn.classList.toggle('hidden', studentItems.length === 0);
    }

    const studentSig = studentItems.map((g) => `${g.id}:${g.updatedAt || ''}:${g.likes || 0}:${g.plays || 0}:${Array.isArray(g.comments) ? g.comments.length : 0}:${g.thumbnail ? 1 : 0}:${g.title}`).join('|');

    if (studentItems.length === 0) {
      studentGrid.innerHTML = '';
      studentGrid.classList.add('hidden');
      studentEmpty.classList.remove('hidden');
      state.lastStudentSig = '';
    } else if (state.lastStudentSig !== studentSig) {
      studentEmpty.classList.add('hidden');
      studentGrid.classList.remove('hidden');
      studentGrid.innerHTML = studentItems.map((g) => {
        const commentLen = Array.isArray(g.comments) ? g.comments.length : 0;
        return `
          <article class="game-card">
            ${buildStudentPreview(g)}
            <div class="card-body">
              <div>
                <p class="card-author">${escapeHtml(g.author)}${g.grade ? ` · ${escapeHtml(g.grade)}` : ''}</p>
                <h3 class="card-title">${escapeHtml(g.title)}</h3>
              </div>
              <p class="card-desc">${escapeHtml(g.description)}</p>
              <div class="card-stats">
                <span class="card-stat-item">${ICONS.play} ${g.plays || 0}</span>
                <span class="card-stat-item">${ICONS.heart} ${g.likes || 0}</span>
                <span class="card-stat-item">${ICONS.comment} ${commentLen}</span>
              </div>
              <div class="card-actions">
                <button class="btn btn-purple btn-sm" data-edit="${escapeHtml(g.id)}">수정</button>
                <button class="btn btn-danger btn-sm" data-delete="${escapeHtml(g.id)}">삭제</button>
                ${g.type === 'url' && g.url && isLikelyFrameBlockedUrl(g.url) ? `<button class="btn btn-purple btn-sm" data-info="${escapeHtml(g.id)}" title="소개 · 댓글">💬</button>` : ''}
                <button class="btn btn-purple btn-sm btn-play-full" data-play="${escapeHtml(g.id)}">▷ 플레이하기 →</button>
              </div>
            </div>
          </article>
        `;
      }).join('');
      state.lastStudentSig = studentSig;
      hydratePreviewFrames(studentGrid);
    }

    const exampleSig = exampleItems.map((g) => g.id).join('|');
    if (exampleItems.length === 0) {
      exampleGrid.innerHTML = '<div class="empty-box" style="grid-column:1/-1;">표시할 미니게임이 없습니다.</div>';
      state.lastExampleSig = '';
    } else if (state.lastExampleSig !== exampleSig) {
      exampleGrid.innerHTML = exampleItems.map(buildExampleCard).join('');
      state.lastExampleSig = exampleSig;
    }
  }

  function openModal(id) {
    $(`#${id}`).classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    $(`#${id}`).classList.add('hidden');
    if (id === 'playerModal') {
      $('#gameFrame').srcdoc = '';
      $('#gameFrame').removeAttribute('src');
      $('#playerDialog').classList.remove('is-fullscreen');
      $('#fullscreenBtn').textContent = '전체화면';
      setTouchPadVisible(false);
      state.currentGameId = null;
    }
    if ($$('.modal:not(.hidden)').length === 0) {
      document.body.style.overflow = '';
    }
  }

  function loadGameIntoFrame(game, options = {}) {
    const frame = $('#gameFrame');
    const urlNotice = $('#urlNotice');
    const urlNoticeSelfBtn = $('#urlNoticeSelfBtn');
    const urlNoticeOpenBtn = $('#urlNoticeOpenBtn');
    const urlExternalLaunch = $('#urlExternalLaunch');
    const extBtn = $('#openExternalBtn');
    const forceEmbed = Boolean(options.forceEmbed);

    if (urlExternalLaunch) urlExternalLaunch.classList.add('hidden');

    if (game.type === 'url' && game.url) {
      const isLocal = game.url.startsWith('/games/');
      const embedUrl = isLocal ? game.url : normalizeEmbedGameUrl(game.url);
      frame.setAttribute(
        'sandbox',
        'allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-pointer-lock allow-presentation'
      );
      frame.setAttribute('allow', 'autoplay; fullscreen; gamepad; clipboard-write');
      extBtn.href = game.url;
      extBtn.onclick = null;
      if (urlNoticeSelfBtn) urlNoticeSelfBtn.href = game.url;
      if (urlNoticeOpenBtn) urlNoticeOpenBtn.href = game.url;

      if (!isLocal && !forceEmbed && isLikelyFrameBlockedUrl(game.url)) {
        frame.removeAttribute('srcdoc');
        frame.src = 'about:blank';
        urlNotice.classList.add('hidden');
        if (urlExternalLaunch) {
          const thumbEl = $('#urlLaunchThumb');
          const thumbSrc = game.thumbnail || getUrlPreviewCandidates(game.url)[0] || '';
          if (thumbEl) {
            if (thumbSrc) {
              thumbEl.src = thumbSrc;
              thumbEl.classList.remove('hidden');
            } else {
              thumbEl.removeAttribute('src');
              thumbEl.classList.add('hidden');
            }
          }
          $('#urlLaunchHost').textContent = getUrlHostLabel(game.url).toUpperCase();
          $('#urlLaunchTitle').textContent = game.title || '외부 링크 게임';
          const launchSelfBtn = $('#urlLaunchSelfBtn');
          if (launchSelfBtn) launchSelfBtn.href = game.url;
          $('#urlLaunchBtn').href = game.url;
          const tryBtn = $('#tryEmbedUrlBtn');
          if (tryBtn) {
            tryBtn.onclick = () => loadGameIntoFrame(game, { forceEmbed: true });
          }
          urlExternalLaunch.classList.remove('hidden');
        }
        return;
      }

      frame.removeAttribute('srcdoc');
      frame.src = embedUrl;
      urlNotice.classList.toggle('hidden', isLocal);
    } else if (game.htmlCode && game.htmlCode.trim()) {
      frame.setAttribute('sandbox', 'allow-scripts allow-forms allow-modals allow-popups allow-pointer-lock');
      frame.removeAttribute('src');
      frame.srcdoc = injectStorageShim(game.htmlCode);
      urlNotice.classList.add('hidden');
      extBtn.href = state.serverMode ? `/play/${encodeURIComponent(game.id)}` : '#';
      if (!state.serverMode) {
        extBtn.onclick = (e) => {
          e.preventDefault();
          const blob = new Blob([game.htmlCode || ''], { type: 'text/html;charset=utf-8' });
          window.open(URL.createObjectURL(blob), '_blank');
        };
      } else {
        extBtn.onclick = null;
      }
    } else {
      frame.setAttribute('sandbox', 'allow-scripts allow-forms allow-modals allow-popups allow-pointer-lock');
      frame.removeAttribute('src');
      frame.srcdoc = '<!DOCTYPE html><html lang="ko"><body style="margin:0;background:#0d0d19;color:#b8b6cd;font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;text-align:center;padding:24px;"><div><p style="font-size:16px;color:#f7f5ff;font-weight:700;margin-bottom:8px;">아직 게임 코드나 링크가 등록되지 않았습니다.</p><p style="font-size:13px;">수정 버튼을 눌러 HTML 코드나 링크를 추가해 보세요.</p></div></body></html>';
      urlNotice.classList.add('hidden');
      extBtn.removeAttribute('href');
      extBtn.onclick = null;
    }
    function focusGameFrame() {
      setTimeout(() => {
        try { frame.focus(); } catch {}
      }, 60);
    }
    if (!frame.dataset.vibeLoadBound) {
      frame.dataset.vibeLoadBound = '1';
      frame.addEventListener('load', focusGameFrame);
    }
    focusGameFrame();
  }

  function renderComments(game) {
    const comments = Array.isArray(game.comments) ? game.comments : [];
    $('#commentCount').textContent = comments.length;
    const list = $('#commentsList');
    if (comments.length === 0) {
      list.innerHTML = '<div class="hint-text">첫 번째 응원 댓글을 남겨보세요.</div>';
      return;
    }
    list.innerHTML = comments.map((c) => `
      <div class="comment-item">
        <strong>${escapeHtml(c.author)}</strong>
        <p>${escapeHtml(c.text)}</p>
      </div>
    `).join('');
    list.scrollTop = list.scrollHeight;
  }

  async function openPlayer(gameId, options = {}) {
    const game = state.games.find((g) => g.id === gameId);
    if (!game) return;
    if (!options.infoOnly && game.type === 'url' && game.url && isLikelyFrameBlockedUrl(game.url)) {
      const bump = (async () => {
        try {
          if (state.serverMode) {
            await apiRequest(`/api/games/${encodeURIComponent(gameId)}/play`, { method: 'POST' });
          } else if (canUseFirestore()) {
            state.firebaseMode = true;
            await fbIncrementStat(game, 'plays');
          } else {
            game.plays = (game.plays || 0) + 1;
            saveLocalGames(state.games);
          }
        } catch {}
      })();
      await Promise.race([bump, new Promise((r) => setTimeout(r, 250))]);
      window.location.assign(game.url);
      return;
    }
    state.currentGameId = gameId;

    $('#playerTitle').textContent = game.title;
    $('#playerMeta').textContent = `${game.author}${game.grade ? ` (${game.grade})` : ''}`;
    $('#playerLikes').textContent = game.likes || 0;
    $('#playerPlays').textContent = (game.plays || 0) + 1;
    $('#playerControls').textContent = game.controls || '마우스 또는 키보드로 플레이하세요.';
    $('#playerDescription').textContent = game.description || '-';

    if (game.promptNote) {
      $('#playerPromptWrap').classList.remove('hidden');
      $('#playerPromptNote').textContent = game.promptNote;
    } else {
      $('#playerPromptWrap').classList.add('hidden');
    }

    const shouldAutoPad = Boolean(!game.isSample && game.type !== 'url' && isTouchOrMobileViewport());
    setTouchPadVisible(shouldAutoPad);

    renderComments(game);
    if (game.type !== 'url' && !game.htmlCode && Number(game.chunkCount || 0) > 0) {
      $('#gameFrame').removeAttribute('src');
      $('#gameFrame').srcdoc = '<!DOCTYPE html><html lang="ko"><body style="margin:0;background:#0d0d19;color:#e2e8f0;font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;"><div>게임을 불러오는 중입니다...</div></body></html>';
      openModal('playerModal');
      try {
        await ensureGameHtml(game);
        if (state.currentGameId === gameId) loadGameIntoFrame(game);
      } catch {
        showToast('게임 파일을 불러오지 못했습니다.');
      }
    } else {
      loadGameIntoFrame(game);
      openModal('playerModal');
    }

    if (state.serverMode) {
      try {
        const res = await apiRequest(`/api/games/${encodeURIComponent(gameId)}/play`, { method: 'POST' });
        game.plays = res.plays;
        $('#playerPlays').textContent = game.plays;
        renderShowcase();
      } catch {}
    } else if (canUseFirestore()) {
      try {
        state.firebaseMode = true;
        const [plays, comments] = await Promise.all([
          fbIncrementStat(game, 'plays'),
          fbLoadComments(gameId)
        ]);
        if (state.currentGameId === gameId) {
          game.plays = plays;
          game.comments = comments;
          $('#playerPlays').textContent = game.plays;
          renderComments(game);
          renderShowcase();
        }
      } catch {}
    } else {
      game.plays = (game.plays || 0) + 1;
      saveLocalGames(state.games);
      renderShowcase();
    }
  }

  function setSubmitMode(mode) {
    state.submitMode = mode;
    $$('.mode-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === mode);
    });
    $('#htmlInputWrap').classList.toggle('hidden', mode !== 'html');
    $('#fileInputWrap').classList.toggle('hidden', mode !== 'file');
    $('#urlInputWrap').classList.toggle('hidden', mode !== 'url');
  }

  function updateSelectedFileUI() {
    const f = state.pendingFile;
    const badge = $('#selectedFileBadge');
    if (f && (f.name || f.keepExisting)) {
      $('#selectedFileName').textContent = f.name ? `📄 ${f.name}` : '📄 업로드된 HTML 파일';
      $('#selectedFileMeta').textContent = f.size
        ? `${formatBytes(f.size)} · 코드 붙여넣기 없이 자동 업로드 준비 완료`
        : '기존 업로드된 게임 파일이 유지됩니다 (새 파일을 선택해 교체 가능)';
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }

  function updateThumbPreviewUI(dataUrl) {
    state.pendingThumbnail = dataUrl || '';
    if (state.pendingThumbnail) {
      $('#pubThumbPreviewImg').src = state.pendingThumbnail;
      $('#pubThumbPreviewWrap').classList.remove('hidden');
      $('#clearThumbBtn').classList.remove('hidden');
    } else {
      $('#pubThumbPreviewImg').removeAttribute('src');
      $('#pubThumbPreviewWrap').classList.add('hidden');
      $('#clearThumbBtn').classList.add('hidden');
    }
  }

  const QR_ENCODER = (() => {
    const EXP = new Uint8Array(512);
    const LOG = new Uint8Array(256);
    for (let i = 0, v = 1; i < 255; i++) {
      EXP[i] = EXP[i + 255] = v;
      LOG[v] = i;
      v = (v << 1) ^ (v & 128 ? 285 : 0);
    }
    const gfMul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);
    const polyMul = (p, q) => {
      const r = new Uint8Array(p.length + q.length - 1);
      for (let i = 0; i < p.length; i++) {
        for (let j = 0; j < q.length; j++) r[i + j] ^= gfMul(p[i], q[j]);
      }
      return r;
    };
    const rsEncode = (data, ecLen) => {
      let gen = new Uint8Array([1]);
      for (let i = 0; i < ecLen; i++) gen = polyMul(gen, new Uint8Array([1, EXP[i]]));
      const buf = new Uint8Array(data.length + ecLen);
      buf.set(data);
      for (let i = 0; i < data.length; i++) {
        const f = buf[i];
        if (f) for (let j = 0; j < gen.length; j++) buf[i + j] ^= gfMul(gen[j], f);
      }
      return buf.slice(data.length);
    };
    const SPECS = [
      null,
      [16, 10, 1, 16, []],
      [28, 16, 1, 28, [6, 18]],
      [44, 26, 1, 44, [6, 22]],
      [64, 18, 2, 32, [6, 26]],
      [86, 24, 2, 43, [6, 30]],
      [108, 16, 4, 27, [6, 34]]
    ];
    function encode(text) {
      const bytes = new TextEncoder().encode(text);
      let ver = 1;
      while (ver < SPECS.length && bytes.length + 2 > SPECS[ver][0]) ver++;
      if (ver >= SPECS.length) throw new Error('URL이 너무 깁니다.');
      const [totalData, ecLen, b1, d1, aligns] = SPECS[ver];
      const bits = [];
      const pushBits = (val, len) => {
        for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
      };
      pushBits(4, 4);
      pushBits(bytes.length, 8);
      bytes.forEach((b) => pushBits(b, 8));
      pushBits(0, Math.min(4, totalData * 8 - bits.length));
      while (bits.length % 8) bits.push(0);
      const data = new Uint8Array(totalData);
      for (let i = 0; i < bits.length / 8; i++) {
        let v = 0;
        for (let k = 0; k < 8; k++) v = (v << 1) | bits[i * 8 + k];
        data[i] = v;
      }
      for (let i = bits.length / 8, p = 0; i < totalData; i++, p ^= 1) data[i] = p ? 0x11 : 0xec;

      const dBlocks = [];
      const eBlocks = [];
      for (let i = 0; i < b1; i++) {
        const blk = data.slice(i * d1, (i + 1) * d1);
        dBlocks.push(blk);
        eBlocks.push(rsEncode(blk, ecLen));
      }
      const stream = [];
      for (let c = 0; c < d1; c++) for (let b = 0; b < b1; b++) stream.push(dBlocks[b][c]);
      for (let c = 0; c < ecLen; c++) for (let b = 0; b < b1; b++) stream.push(eBlocks[b][c]);

      const size = ver * 4 + 17;
      const isFunc = Array.from({ length: size }, () => new Uint8Array(size));
      const grid = Array.from({ length: size }, () => new Uint8Array(size));
      const setMod = (r, c, v, fn) => {
        grid[r][c] = v ? 1 : 0;
        if (fn) isFunc[r][c] = 1;
      };
      const drawFinder = (r0, c0) => {
        for (let dr = -1; dr <= 7; dr++) {
          for (let dc = -1; dc <= 7; dc++) {
            const r = r0 + dr;
            const c = c0 + dc;
            if (r < 0 || c < 0 || r >= size || c >= size) continue;
            const on = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6 && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
            setMod(r, c, on, true);
          }
        }
      };
      drawFinder(0, 0);
      drawFinder(0, size - 7);
      drawFinder(size - 7, 0);
      for (let i = 8; i < size - 8; i++) {
        setMod(6, i, i % 2 === 0, true);
        setMod(i, 6, i % 2 === 0, true);
      }
      for (const r of aligns) {
        for (const c of aligns) {
          if ((r === 6 && c === 6) || (r === 6 && c === size - 7) || (r === size - 7 && c === 6)) continue;
          for (let dr = -2; dr <= 2; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
              setMod(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1, true);
            }
          }
        }
      }
      setMod(size - 8, 8, 1, true);
      for (let i = 0; i < 9; i++) {
        if (i !== 6) {
          isFunc[8][i] = 1;
          isFunc[i][8] = 1;
        }
      }
      for (let i = 0; i < 8; i++) {
        isFunc[8][size - 1 - i] = 1;
        isFunc[size - 1 - i][8] = 1;
      }

      const msgBits = [];
      stream.forEach((b) => {
        for (let k = 7; k >= 0; k--) msgBits.push((b >> k) & 1);
      });
      let bi = 0;
      for (let col = size - 1; col >= 1; col -= 2) {
        if (col === 6) col--;
        for (let step = 0; step < size; step++) {
          const up = ((col + 1) & 2) === 0;
          const r = up ? size - 1 - step : step;
          for (let dc = 0; dc < 2; dc++) {
            const c = col - dc;
            if (!isFunc[r][c]) grid[r][c] = bi < msgBits.length ? msgBits[bi++] : 0;
          }
        }
      }

      const maskFn = [
        (r, c) => (r + c) % 2 === 0,
        (r, c) => r % 2 === 0,
        (r, c) => c % 3 === 0,
        (r, c) => (r + c) % 3 === 0,
        (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
        (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
        (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
        (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
      ];
      let bestPen = 1e9;
      let bestGrid = null;
      for (let m = 0; m < 8; m++) {
        const g = grid.map((row, r) => Array.from(row, (v, c) => (isFunc[r][c] ? v : v ^ (maskFn[m](r, c) ? 1 : 0))));
        let fmt = m << 10;
        for (let i = 14; i >= 10; i--) if ((fmt >> i) & 1) fmt ^= 0x537 << (i - 10);
        fmt = ((m << 10) | fmt) ^ 0x5412;
        for (let i = 0; i <= 5; i++) g[8][i] = (fmt >> (14 - i)) & 1;
        g[8][7] = (fmt >> 8) & 1;
        g[8][8] = (fmt >> 7) & 1;
        g[7][8] = (fmt >> 6) & 1;
        for (let i = 9; i < 15; i++) g[14 - i][8] = (fmt >> (14 - i)) & 1;
        for (let i = 0; i < 8; i++) g[8][size - 1 - i] = (fmt >> i) & 1;
        for (let i = 0; i < 7; i++) g[size - 1 - i][8] = (fmt >> (14 - i)) & 1;
        let pen = 0;
        let dark = 0;
        for (let r = 0; r < size; r++) {
          let run = 1;
          for (let c = 0; c < size; c++) {
            dark += g[r][c];
            if (c > 0 && g[r][c] === g[r][c - 1]) {
              run++;
              if (run === 5) pen += 3;
              else if (run > 5) pen++;
            } else run = 1;
          }
        }
        for (let c = 0; c < size; c++) {
          let run = 1;
          for (let r = 1; r < size; r++) {
            if (g[r][c] === g[r - 1][c]) {
              run++;
              if (run === 5) pen += 3;
              else if (run > 5) pen++;
            } else run = 1;
          }
        }
        pen += Math.abs(Math.round((dark * 100) / (size * size) - 50) / 5) * 10;
        if (pen < bestPen) {
          bestPen = pen;
          bestGrid = g;
        }
      }
      return bestGrid;
    }
    return { encode };
  })();

  function getShareUrl() {
    if (window.location.protocol.startsWith('http')) {
      return window.location.origin;
    }
    return 'https://yulha.web.app';
  }

  function renderQrSvg(url) {
    const matrix = QR_ENCODER.encode(url);
    const size = matrix.length;
    const pad = 2;
    const vb = size + pad * 2;
    let rects = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (matrix[r][c]) {
          rects += `<rect x="${c + pad}" y="${r + pad}" width="1" height="1" />`;
        }
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vb} ${vb}" shape-rendering="crispEdges"><rect width="${vb}" height="${vb}" fill="#ffffff"/><g fill="#11111d">${rects}</g></svg>`;
  }

  function openQrModal() {
    const url = getShareUrl();
    $('#qrUrlDisplay').textContent = url;
    $('#qrCodeWrap').innerHTML = renderQrSvg(url);
    openModal('qrModal');
  }

  function openDeleteModal(mode, game = null) {
    $('#deleteForm').reset();
    $('#deleteModalError').classList.add('hidden');
    $('#deleteMode').value = mode;
    if (mode === 'all') {
      const count = state.games.filter((g) => !g.isSample).length;
      $('#deleteHeading').textContent = '모든 학생 작품 삭제';
      $('#deleteTargetId').value = '';
      $('#deleteTargetText').textContent = `올라온 학생 작품 ${count}개를 모두 삭제합니다. 관리자 암호를 입력해 주세요.`;
      $('#deleteModalPin').placeholder = '관리자 암호 입력';
      $('#confirmDeleteBtn').textContent = '모든 파일 삭제';
    } else if (game) {
      $('#deleteHeading').textContent = '작품 삭제';
      $('#deleteTargetId').value = game.id;
      $('#deleteTargetText').textContent = game.hasPin
        ? `"${game.title}" 작품을 삭제하려면 등록 암호 또는 관리자 암호를 입력하세요.`
        : `"${game.title}" 작품을 삭제할까요? (등록 암호가 없어 바로 삭제하거나 관리자 암호로 삭제할 수 있습니다)`;
      $('#deleteModalPin').placeholder = game.hasPin ? '등록 암호 또는 관리자 암호' : '바로 삭제하거나 관리자 암호 입력';
      $('#confirmDeleteBtn').textContent = '삭제하기';
    }
    openModal('deleteModal');
    setTimeout(() => {
      try { $('#deleteModalPin').focus(); } catch {}
    }, 60);
  }

  function openPublishModal(editGame = null) {
    const form = $('#publishForm');
    form.reset();
    $('#publishError').classList.add('hidden');
    const details = form.querySelector('.optional-details');
    if (details) details.open = false;
    state.pendingFile = { name: '', code: '', size: 0, keepExisting: false };
    updateSelectedFileUI();

    state.manualThumbnail = Boolean(editGame?.thumbnail);
    state.pendingUrlPreviewReq = 0;
    $('#urlAutoPreviewBox')?.classList.add('hidden');
    if (editGame) {
      $('#publishHeading').textContent = '작품 수정 / 업데이트';
      $('#editGameId').value = editGame.id;
      $('#pubTitle').value = editGame.title || '';
      $('#pubAuthor').value = editGame.author || '';
      $('#pubControls').value = editGame.controls || '';
      $('#pubDescription').value = editGame.description || '';
      $('#pubPin').value = '';
      $('#pubPin').placeholder = editGame.hasPin ? '등록 시 입력한 PIN (또는 강사 PIN)' : '비밀번호 없음 (바로 수정 가능)';
      updateThumbPreviewUI(editGame.thumbnail || '');
      if (editGame.type === 'url') {
        setSubmitMode('url');
        $('#pubUrl').value = editGame.url || '';
      } else if (editGame.fileName || Number(editGame.chunkCount || 0) > 0) {
        setSubmitMode('file');
        state.pendingFile = {
          name: editGame.fileName || `${editGame.title}.html`,
          code: editGame.htmlCode || '',
          size: editGame.htmlCode ? editGame.htmlCode.length : 0,
          keepExisting: true
        };
        updateSelectedFileUI();
      } else {
        setSubmitMode('html');
        $('#pubHtmlCode').value = editGame.htmlCode || '';
      }
      $('#deleteGameBtn').classList.remove('hidden');
      $('#submitPublishBtn').textContent = '수정 내용 저장하기';
    } else {
      $('#publishHeading').textContent = '작품 올리기';
      $('#editGameId').value = '';
      $('#pubPin').placeholder = '비워두면 누구나 수정 가능';
      updateThumbPreviewUI('');
      setSubmitMode('html');
      $('#deleteGameBtn').classList.add('hidden');
      $('#submitPublishBtn').textContent = '작품 올리기';
    }
    openModal('publishModal');
  }

  function initSteps() {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(STEPS_KEY) || '{}'); } catch {}
    $$('.step-row').forEach((row) => {
      const key = row.dataset.step;
      if (saved[key]) row.classList.add('is-done');
      const toggle = () => {
        row.classList.toggle('is-done');
        saved[key] = row.classList.contains('is-done');
        localStorage.setItem(STEPS_KEY, JSON.stringify(saved));
      };
      row.addEventListener('click', toggle);
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      });
    });
  }

  function initScrollSpy() {
    const sections = ['class', 'showcase', 'tools', 'resources']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const links = $$('.nav-link');

    function syncActiveNav() {
      const y = window.scrollY + 130;
      let activeId = sections[0]?.id || 'class';
      for (const sec of sections) {
        if (sec.offsetTop <= y) activeId = sec.id;
      }
      links.forEach((link) => {
        link.classList.toggle('active', link.dataset.section === activeId);
      });
    }

    window.addEventListener('scroll', syncActiveNav, { passive: true });
    syncActiveNav();
  }

  let activeGuideKey = null;

  async function copyTextWithFeedback(text, btn = null, toastMsg = '복사되었습니다. AI 대화창에 붙여넣어 보세요!') {
    try {
      await navigator.clipboard.writeText(String(text || ''));
      if (btn) {
        const prev = btn.dataset.origLabel || btn.textContent;
        btn.dataset.origLabel = prev;
        btn.textContent = '복사됨 ✓';
        btn.classList.add('is-copied');
        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(() => {
          btn.textContent = btn.dataset.origLabel || '복사';
          btn.classList.remove('is-copied');
        }, 1600);
      }
      showToast(toastMsg);
    } catch {
      showToast('복사에 실패했습니다. 텍스트를 직접 선택해 복사해 주세요.');
    }
  }

  function syncGuideCardButtons() {
    $$('[data-guide]').forEach((btn) => {
      const isCurrent = Boolean(activeGuideKey && btn.dataset.guide === activeGuideKey);
      btn.textContent = isCurrent ? '닫기 ↑' : '바로 보기 →';
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-expanded', isCurrent ? 'true' : 'false');
      const card = btn.closest('.resource-card');
      if (card) card.classList.toggle('is-active', isCurrent);
    });
  }

  function closeInlineGuide() {
    const viewer = $('#inlineGuideViewer');
    if (viewer) viewer.classList.add('hidden');
    activeGuideKey = null;
    syncGuideCardButtons();
  }

  function openGuideModal(key) {
    const guide = RESOURCE_GUIDES[key];
    if (!guide) return;
    if (activeGuideKey === key && !$('#inlineGuideViewer')?.classList.contains('hidden')) {
      closeInlineGuide();
      return;
    }
    activeGuideKey = key;
    $('#guideModalTag').textContent = guide.tag;
    $('#guideHeading').textContent = guide.title;
    const bodyEl = $('#guideModalBody');

    if (Array.isArray(guide.checks)) {
      bodyEl.innerHTML = `
        <div class="guide-section-card">
          <div class="guide-section-head">
            <h3>공유 전 확인 항목</h3>
            <button type="button" class="btn btn-purple btn-copy-inline" data-copy-checklist="1">복사</button>
          </div>
          <p>${escapeHtml(guide.desc)}</p>
          <div class="guide-checklist">
            ${guide.checks.map((item) => `
              <label class="guide-check-item">
                <input type="checkbox" />
                <span>${escapeHtml(item)}</span>
              </label>
            `).join('')}
          </div>
        </div>
      `;
      bodyEl.querySelectorAll('.guide-check-item input').forEach((chk) => {
        chk.addEventListener('change', () => {
          chk.closest('.guide-check-item').classList.toggle('is-checked', chk.checked);
        });
      });
    } else {
      bodyEl.innerHTML = (guide.sections || []).map((sec, idx) => `
        <section class="guide-section-card">
          <h3>${escapeHtml(sec.heading)}</h3>
          <p>${escapeHtml(sec.desc)}</p>
          <div class="guide-code-box">
            <div class="guide-code-bar">
              <span class="guide-code-label">PROMPT</span>
              <button type="button" class="btn btn-purple btn-copy-inline" data-copy-section="${idx}">복사</button>
            </div>
            <pre class="guide-pre">${escapeHtml(sec.code)}</pre>
          </div>
        </section>
      `).join('');
    }
    const viewer = $('#inlineGuideViewer');
    if (viewer) {
      viewer.classList.remove('hidden');
      syncGuideCardButtons();
      viewer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function bindEvents() {
    document.addEventListener('click', (e) => {
      const editBtn = e.target.closest('[data-edit]');
      if (editBtn) {
        const game = state.games.find((g) => g.id === editBtn.dataset.edit);
        if (game) openPublishModal(game);
        return;
      }
      const delBtn = e.target.closest('[data-delete]');
      if (delBtn) {
        const game = state.games.find((g) => g.id === delBtn.dataset.delete);
        if (game) openDeleteModal('single', game);
        return;
      }
      const infoBtn = e.target.closest('[data-info]');
      if (infoBtn) {
        openPlayer(infoBtn.dataset.info, { infoOnly: true });
        return;
      }
      const playBtn = e.target.closest('[data-play]');
      if (playBtn) {
        openPlayer(playBtn.dataset.play);
        return;
      }
      const closeTarget = e.target.closest('[data-close]');
      if (closeTarget) {
        closeModal(closeTarget.dataset.close);
        return;
      }
      const guideBtn = e.target.closest('[data-guide]');
      if (guideBtn) {
        openGuideModal(guideBtn.dataset.guide);
        return;
      }
      const secCopyBtn = e.target.closest('[data-copy-section]');
      if (secCopyBtn) {
        const guide = RESOURCE_GUIDES[activeGuideKey];
        const sec = guide?.sections?.[Number(secCopyBtn.dataset.copySection)];
        if (sec && sec.code) {
          copyTextWithFeedback(sec.code, secCopyBtn, '프롬프트가 복사되었습니다.');
        }
        return;
      }
      const chkCopyBtn = e.target.closest('[data-copy-checklist]');
      if (chkCopyBtn) {
        const guide = RESOURCE_GUIDES[activeGuideKey];
        if (guide && guide.copyText) {
          copyTextWithFeedback(guide.copyText, chkCopyBtn, '체크리스트가 복사되었습니다.');
        }
      }
    });

    $('#copyGuideBtn').addEventListener('click', () => {
      const guide = RESOURCE_GUIDES[activeGuideKey];
      if (!guide || !guide.copyText) return;
      copyTextWithFeedback(guide.copyText, $('#copyGuideBtn'), '전체 내용이 복사되었습니다.');
    });

    $('#closeInlineGuideBtn')?.addEventListener('click', closeInlineGuide);

    $('#copyPlayerPromptBtn').addEventListener('click', () => {
      const text = $('#playerPromptNote').textContent.trim();
      if (!text || text === '-') return;
      copyTextWithFeedback(text, $('#copyPlayerPromptBtn'), '제작자 프롬프트가 복사되었습니다.');
    });

    $('#qrOpenBtn').addEventListener('click', openQrModal);
    $('#copyQrUrlBtn').addEventListener('click', async () => {
      const url = getShareUrl();
      try {
        await navigator.clipboard.writeText(url);
        showToast('접속 주소가 복사되었습니다.');
      } catch {
        showToast(url);
      }
    });
    $('#downloadQrBtn').addEventListener('click', () => {
      const url = getShareUrl();
      const matrix = QR_ENCODER.encode(url);
      const size = matrix.length;
      const scale = 12;
      const pad = 4;
      const dim = (size + pad * 2) * scale;
      const canvas = document.createElement('canvas');
      canvas.width = dim;
      canvas.height = dim + 48;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#11111d';
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (matrix[r][c]) {
            ctx.fillRect((c + pad) * scale, (r + pad) * scale, scale, scale);
          }
        }
      }
      ctx.font = 'bold 20px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(url.replace(/^https?:\/\//, ''), canvas.width / 2, dim + 26);
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = 'yulha-vibe-qr.png';
      a.click();
      showToast('QR 이미지를 저장했습니다.');
    });

    $('#bannerPublishBtn').addEventListener('click', () => openPublishModal(null));
    $('#bannerDeleteAllBtn').addEventListener('click', () => {
      const studentCount = state.games.filter((g) => !g.isSample).length;
      if (studentCount === 0) {
        showToast('삭제할 학생 작품이 없습니다.');
        return;
      }
      openDeleteModal('all', null);
    });

    $('#deleteForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const errBox = $('#deleteModalError');
      errBox.classList.add('hidden');
      const mode = $('#deleteMode').value;
      const targetId = $('#deleteTargetId').value.trim();
      const pin = $('#deleteModalPin').value.trim();

      try {
        if (mode === 'all') {
          if (state.serverMode) {
            await apiRequest('/api/games', {
              method: 'DELETE',
              body: JSON.stringify({ pin })
            });
            await fetchGames(true);
          } else if (canUseFirestore()) {
            state.firebaseMode = true;
            await fbDeleteAllGames(pin);
            await fetchGames(true);
          } else {
            if (!(await isAdminPin(pin))) {
              throw new Error('전체 삭제 암호가 일치하지 않습니다.');
            }
            state.games = state.games.filter((g) => g.isSample);
            saveLocalGames(state.games);
            renderShowcase();
          }
          closeModal('deleteModal');
          showToast('모든 학생 작품이 삭제되었습니다.');
          return;
        }

        if (!targetId) return;
        const game = state.games.find((g) => g.id === targetId);
        if (!game) return;

        if (state.serverMode) {
          await apiRequest(`/api/games/${encodeURIComponent(targetId)}`, {
            method: 'DELETE',
            body: JSON.stringify({ pin })
          });
          await fetchGames(true);
        } else if (canUseFirestore()) {
          state.firebaseMode = true;
          await fbDeleteGame(targetId, pin);
          await fetchGames(true);
        } else {
          if (game.hasPin && !(await isAdminPin(pin)) && (await sha256Hex(pin)) !== game.pinHash) {
            throw new Error('삭제 암호가 일치하지 않습니다.');
          }
          state.games = state.games.filter((g) => g.id !== targetId);
          saveLocalGames(state.games);
          renderShowcase();
        }
        closeModal('deleteModal');
        showToast('작품이 삭제되었습니다.');
      } catch (err) {
        errBox.textContent = err.message;
        errBox.classList.remove('hidden');
      }
    });

    $('#reloadGameBtn').addEventListener('click', () => {
      const game = state.games.find((g) => g.id === state.currentGameId);
      if (game) loadGameIntoFrame(game);
      $('#reloadGameBtn').blur();
    });
    $('#gameFrame')?.addEventListener('pointerdown', () => {
      try { $('#gameFrame').focus(); } catch {}
    });
    const isForwardableGameKey = (e) => (
      ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Enter'].includes(e.key) ||
      ['Space', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyZ', 'KeyX', 'ShiftLeft', 'ShiftRight', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'].includes(e.code)
    );
    const forwardModalKey = (eventType) => (e) => {
      const modal = $('#playerModal');
      if (!modal || modal.classList.contains('hidden')) return;
      const ae = document.activeElement;
      if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.tagName === 'SELECT' || ae.isContentEditable)) return;
      if (!isForwardableGameKey(e)) return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key) || e.code === 'Space') {
        e.preventDefault();
      }
      dispatchVirtualKey(eventType, e.key, e.code, e.keyCode || e.which || 0);
    };
    window.addEventListener('keydown', forwardModalKey('keydown'));
    window.addEventListener('keyup', forwardModalKey('keyup'));
    $('#toggleTouchPadBtn').addEventListener('click', () => {
      const pad = $('#mobileTouchPad');
      setTouchPadVisible(pad.classList.contains('hidden'));
    });
    const vpadEl = $('#mobileTouchPad');
    const vpadBtns = $$('#mobileTouchPad [data-vkey]');
    const activeVpadKeys = new Map();
    const setVpadState = (btn, shouldPress) => {
      const key = btn.dataset.vkey;
      const code = btn.dataset.vcode;
      const keyCode = Number(btn.dataset.vkc || 0);
      const wasPressed = Boolean(activeVpadKeys.get(btn));
      if (shouldPress && !wasPressed) {
        activeVpadKeys.set(btn, true);
        btn.classList.add('is-pressed');
        dispatchVirtualKey('keydown', key, code, keyCode);
      } else if (!shouldPress && wasPressed) {
        activeVpadKeys.set(btn, false);
        btn.classList.remove('is-pressed');
        dispatchVirtualKey('keyup', key, code, keyCode);
      }
    };
    const syncVpadTouches = (touches) => {
      const hitBtns = new Set();
      for (let i = 0; i < touches.length; i++) {
        const hit = document.elementFromPoint(touches[i].clientX, touches[i].clientY)?.closest('#mobileTouchPad [data-vkey]');
        if (hit) hitBtns.add(hit);
      }
      vpadBtns.forEach((btn) => setVpadState(btn, hitBtns.has(btn)));
    };
    if (vpadEl) {
      vpadEl.addEventListener('touchstart', (e) => {
        if (!e.target.closest('[data-vkey]')) return;
        e.preventDefault();
        syncVpadTouches(e.touches);
      }, { passive: false });
      vpadEl.addEventListener('touchmove', (e) => {
        e.preventDefault();
        syncVpadTouches(e.touches);
      }, { passive: false });
      vpadEl.addEventListener('touchend', (e) => {
        e.preventDefault();
        syncVpadTouches(e.touches);
      }, { passive: false });
      vpadEl.addEventListener('touchcancel', (e) => {
        e.preventDefault();
        syncVpadTouches(e.touches);
      }, { passive: false });
    }
    vpadBtns.forEach((btn) => {
      btn.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'touch') return;
        e.preventDefault();
        setVpadState(btn, true);
      });
      const release = (e) => {
        if (e && e.pointerType === 'touch') return;
        setVpadState(btn, false);
      };
      btn.addEventListener('pointerup', release);
      btn.addEventListener('pointercancel', release);
      btn.addEventListener('pointerleave', release);
    });
    $('#fullscreenBtn').addEventListener('click', () => {
      const dlg = $('#playerDialog');
      dlg.classList.toggle('is-fullscreen');
      $('#fullscreenBtn').textContent = dlg.classList.contains('is-fullscreen') ? '기본 화면' : '전체화면';
      $('#fullscreenBtn').blur();
      try { $('#gameFrame')?.focus(); } catch {}
    });

    $('#likeGameBtn').addEventListener('click', async () => {
      const game = state.games.find((g) => g.id === state.currentGameId);
      if (!game) return;
      if (state.serverMode) {
        try {
          const res = await apiRequest(`/api/games/${encodeURIComponent(game.id)}/like`, { method: 'POST' });
          game.likes = res.likes;
        } catch (err) {
          showToast(err.message);
          return;
        }
      } else if (canUseFirestore()) {
        try {
          state.firebaseMode = true;
          game.likes = await fbIncrementStat(game, 'likes');
        } catch (err) {
          showToast(err.message || '좋아요 처리에 실패했습니다.');
          return;
        }
      } else {
        game.likes = (game.likes || 0) + 1;
        saveLocalGames(state.games);
      }
      $('#playerLikes').textContent = game.likes;
      renderShowcase();
      showToast('좋아요를 보냈어요!');
      $('#likeGameBtn').blur();
      try { $('#gameFrame')?.focus(); } catch {}
    });

    $$('.cheer-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        $('#commentText').value = chip.dataset.text;
        $('#commentText').focus();
      });
    });

    $('#commentForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const game = state.games.find((g) => g.id === state.currentGameId);
      if (!game) return;
      const author = $('#commentAuthor').value.trim();
      const text = $('#commentText').value.trim();
      if (!author || !text) return;

      if (state.serverMode) {
        try {
          const res = await apiRequest(`/api/games/${encodeURIComponent(game.id)}/comments`, {
            method: 'POST',
            body: JSON.stringify({ author, text })
          });
          game.comments = res.comments;
        } catch (err) {
          showToast(err.message);
          return;
        }
      } else if (canUseFirestore()) {
        try {
          state.firebaseMode = true;
          game.comments = await fbAddComment(game.id, author, text);
        } catch (err) {
          showToast(err.message || '댓글 등록에 실패했습니다.');
          return;
        }
      } else {
        if (!Array.isArray(game.comments)) game.comments = [];
        game.comments.push({ id: `c-${Date.now()}`, author, text, createdAt: new Date().toISOString() });
        saveLocalGames(state.games);
      }

      $('#commentText').value = '';
      renderComments(game);
      renderShowcase();
      showToast('응원 댓글이 등록되었습니다.');
    });

    $$('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => setSubmitMode(btn.dataset.mode));
    });
    $('#pubFileInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      state.readingFilePromise = (async () => {
        try {
          const text = await file.text();
          state.pendingFile = { name: file.name, code: text, size: file.size, keepExisting: false };
          updateSelectedFileUI();
          if (!$('#pubTitle').value.trim()) {
            $('#pubTitle').value = file.name.replace(/\.html?$/i, '');
          }
          showToast(`${file.name} 파일이 선택되었습니다.`);
        } catch {
          showToast('HTML 파일을 읽지 못했습니다.');
        } finally {
          state.readingFilePromise = null;
        }
      })();
    });
    $('#clearHtmlFileBtn').addEventListener('click', () => {
      $('#pubFileInput').value = '';
      state.pendingFile = { name: '', code: '', size: 0, keepExisting: false };
      updateSelectedFileUI();
    });

    $('#pubThumbInput').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const dataUrl = await compressThumbnailFile(file);
        state.manualThumbnail = true;
        updateThumbPreviewUI(dataUrl);
        showToast('대표 이미지가 적용되었습니다.');
      } catch (err) {
        showToast(err.message);
      }
    });
    $('#clearThumbBtn').addEventListener('click', () => {
      $('#pubThumbInput').value = '';
      state.manualThumbnail = false;
      updateThumbPreviewUI('');
    });

    const triggerUrlAutoPreview = async (forceToast = false) => {
      const rawUrl = $('#pubUrl').value.trim();
      const box = $('#urlAutoPreviewBox');
      if (!/^https?:\/\//i.test(rawUrl)) {
        if (box) box.classList.add('hidden');
        if (forceToast) showToast('http:// 또는 https:// 주소를 먼저 입력해 주세요.');
        return;
      }
      const reqId = ++state.pendingUrlPreviewReq;
      const cands = getUrlPreviewCandidates(rawUrl);
      const previewImg = $('#urlAutoPreviewImg');
      if (box && previewImg && cands[0]) {
        const canvaNotice = getCanvaUrlNotice(rawUrl);
        $('#urlAutoPreviewHost').textContent = getUrlHostLabel(rawUrl).toUpperCase();
        $('#urlAutoPreviewText').textContent = canvaNotice
          ? `⚠️ ${canvaNotice.msg}`
          : '링크 화면 미리보기를 불러오는 중이에요...';
        previewImg.src = cands[0];
        box.classList.remove('hidden');
      }
      const resolved = await resolveAutoUrlPreview(rawUrl);
      if (reqId !== state.pendingUrlPreviewReq) return;
      if (resolved) {
        if (!state.manualThumbnail) {
          updateThumbPreviewUI(resolved);
        }
        if (previewImg) previewImg.src = resolved;
        const canvaNotice = getCanvaUrlNotice(rawUrl);
        if (!canvaNotice) {
          $('#urlAutoPreviewText').textContent = '미리보기 이미지가 자동으로 준비되었어요!';
        }
        if (forceToast) showToast('링크 미리보기 이미지를 불러왔습니다.');
      }
    };
    let urlPreviewTimer = null;
    $('#pubUrl').addEventListener('input', () => {
      clearTimeout(urlPreviewTimer);
      urlPreviewTimer = setTimeout(() => triggerUrlAutoPreview(false), 650);
    });
    $('#pubUrl').addEventListener('blur', () => {
      clearTimeout(urlPreviewTimer);
      triggerUrlAutoPreview(false);
    });
    $('#fetchUrlPreviewBtn')?.addEventListener('click', () => triggerUrlAutoPreview(true));

    $('#publishForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const errBox = $('#publishError');
      errBox.classList.add('hidden');

      if (state.readingFilePromise) {
        await state.readingFilePromise;
      }
      const editId = $('#editGameId').value.trim();
      const type = state.submitMode === 'url' ? 'url' : 'html';
      const isFileMode = state.submitMode === 'file';
      const rawTitle = $('#pubTitle').value.trim();
      const rawAuthor = $('#pubAuthor').value.trim();
      const htmlCode = isFileMode
        ? state.pendingFile.code
        : (type === 'html' ? $('#pubHtmlCode').value : '');
      let finalThumbnail = state.pendingThumbnail;
      const rawSubmittedUrl = type === 'url' ? $('#pubUrl').value.trim() : '';
      const submittedUrl = type === 'url' ? normalizePublicCanvaUrl(rawSubmittedUrl) : '';
      if (type === 'url' && submittedUrl) {
        const canvaNotice = getCanvaUrlNotice(submittedUrl);
        if (canvaNotice && canvaNotice.level === 'block') {
          errBox.textContent = canvaNotice.msg;
          errBox.classList.remove('hidden');
          return;
        }
        if (!finalThumbnail) {
          finalThumbnail = getUrlPreviewCandidates(submittedUrl)[0] || '';
        }
      }
      const payload = {
        title: rawTitle,
        author: rawAuthor,
        controls: $('#pubControls').value.trim(),
        description: $('#pubDescription').value.trim(),
        thumbnail: finalThumbnail,
        pin: $('#pubPin').value.trim(),
        type,
        htmlCode,
        fileName: isFileMode ? state.pendingFile.name : '',
        keepExistingFile: Boolean(editId && isFileMode && state.pendingFile.keepExisting),
        url: submittedUrl
      };

      const submitBtn = $('#submitPublishBtn');
      const prevBtnText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = '업로드 중...';

      try {
        if (state.serverMode) {
          if (editId) {
            await apiRequest(`/api/games/${encodeURIComponent(editId)}`, {
              method: 'PUT',
              body: JSON.stringify(payload)
            });
            showToast('작품이 업데이트되었습니다.');
          } else {
            await apiRequest('/api/games', {
              method: 'POST',
              body: JSON.stringify(payload)
            });
            showToast('학생 작품이 등록되었습니다.');
          }
          await fetchGames(true);
        } else if (canUseFirestore()) {
          state.firebaseMode = true;
          const onProgress = (done, total) => {
            submitBtn.textContent = `업로드 중... (${Math.round((done / total) * 100)}%)`;
          };
          if (editId) {
            await fbUpdateGame(editId, payload, onProgress);
            showToast('작품이 업데이트되었습니다.');
          } else {
            const created = await fbCreateGame(payload, onProgress);
            state.games = [created, ...state.games.filter((g) => g.id !== created.id)];
            renderShowcase();
            showToast('학생 작품이 실시간 갤러리에 등록되었습니다.');
          }
          await fetchGames(true);
        } else {
          if (!rawTitle && !rawAuthor && !payload.description && !payload.thumbnail && !payload.htmlCode.trim() && !payload.url && !payload.keepExistingFile) {
            throw new Error('게임 코드, 파일, 링크, 또는 제목 중 하나 이상을 입력해 주세요.');
          }
          if (type === 'url' && payload.url && !/^https?:\/\//i.test(payload.url)) {
            throw new Error('http:// 또는 https:// 주소를 입력해 주세요.');
          }
          const author = rawAuthor || '익명';
          const title = rawTitle || (rawAuthor ? `${rawAuthor}의 미니게임` : '나만의 미니게임');
          const normalized = {
            ...payload,
            author,
            title,
            description: payload.description || `${author === '익명' ? '참가자' : author}님이 만든 미니게임이에요.`
          };
          if (editId) {
            const idx = state.games.findIndex((g) => g.id === editId);
            if (idx >= 0) state.games[idx] = { ...state.games[idx], ...normalized };
          } else {
            state.games.unshift({
              ...normalized,
              id: `local-${Date.now()}`,
              isSample: false,
              likes: 0,
              plays: 0,
              comments: [],
              createdAt: new Date().toISOString()
            });
          }
          saveLocalGames(state.games);
          renderShowcase();
          showToast('로컬 브라우저에 게시되었습니다.');
        }
        closeModal('publishModal');
      } catch (err) {
        errBox.textContent = err.message;
        errBox.classList.remove('hidden');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = prevBtnText;
      }
    });

    $('#deleteGameBtn').addEventListener('click', async () => {
      const editId = $('#editGameId').value.trim();
      if (!editId) return;
      const pin = $('#pubPin').value.trim();
      const errBox = $('#publishError');
      errBox.classList.add('hidden');

      if (!confirm('정말 이 작품을 삭제할까요?')) return;

      try {
        if (state.serverMode) {
          await apiRequest(`/api/games/${encodeURIComponent(editId)}`, {
            method: 'DELETE',
            body: JSON.stringify({ pin })
          });
          await fetchGames(true);
        } else if (canUseFirestore()) {
          state.firebaseMode = true;
          await fbDeleteGame(editId, pin);
          await fetchGames(true);
        } else {
          state.games = state.games.filter((g) => g.id !== editId);
          saveLocalGames(state.games);
          renderShowcase();
        }
        closeModal('publishModal');
        showToast('작품이 삭제되었습니다.');
      } catch (err) {
        errBox.textContent = err.message;
        errBox.classList.remove('hidden');
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const openModals = $$('.modal:not(.hidden)');
        if (openModals.length > 0) {
          closeModal(openModals[openModals.length - 1].id);
        }
      }
    });
  }

  function applyTheme(theme) {
    const mode = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', mode);
    const btn = $('#themeToggleBtn');
    if (btn) {
      btn.textContent = mode === 'dark' ? '☀️ 라이트 모드' : '🌙 다크 모드';
    }
    try { localStorage.setItem(THEME_KEY, mode); } catch {}
  }

  function initTheme() {
    let saved = 'light';
    try { saved = localStorage.getItem(THEME_KEY) || 'light'; } catch {}
    applyTheme(saved);
    const btn = $('#themeToggleBtn');
    if (btn) {
      btn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme') || 'light';
        applyTheme(cur === 'light' ? 'dark' : 'light');
      });
    }
  }

  initTheme();
  initSteps();
  initScrollSpy();
  bindEvents();
  fetchGames(true);

  setInterval(() => {
    if ((state.serverMode || state.firebaseMode) && $$('.modal:not(.hidden)').length === 0) {
      fetchGames(true);
    }
  }, 20000);
})();
