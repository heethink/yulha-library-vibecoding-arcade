const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');

const PORT = Number(process.env.PORT) || 3000;
const MASTER_PIN = process.env.MASTER_PIN || 'yulha1212';
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'games.json');
const MAX_BODY_BYTES = 150 * 1024 * 1024; // 150MB per request

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    const sampleGames = require('./public/sample-games.js').map((g) => ({
      ...g,
      pin: MASTER_PIN
    }));
    fs.writeFileSync(DATA_FILE, JSON.stringify(sampleGames, null, 2), 'utf8');
  }
}

function readGames() {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error('Failed to read games.json:', err);
    return [];
  }
}

function writeGames(games) {
  ensureDataFile();
  const tmpFile = `${DATA_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(games, null, 2), 'utf8');
  fs.renameSync(tmpFile, DATA_FILE);
}

function sanitizeGame(game) {
  const { pin, ...rest } = game;
  return {
    ...rest,
    hasPin: Boolean(pin)
  };
}

function getLocalIPs() {
  const interfaces = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name] || []) {
      if (iface.family === 'IPv4' && !iface.internal) {
        ips.push(iface.address);
      }
    }
  }
  return ips;
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? JSON.parse(text) : {});
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

function isValidHttpUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function isAuthorized(game, inputPin) {
  if (game.isSample) return false;
  const pin = String(inputPin || '').trim();
  if (pin === '2026' || pin === MASTER_PIN) return true;
  if (!game.pin) return true;
  if (!pin) return false;
  return pin === String(game.pin);
}

function sanitizeThumbnail(value) {
  const str = String(value || '').trim();
  if (!str || str.length > 400000) return '';
  if (str.startsWith('data:image/') || isValidHttpUrl(str)) return str;
  return '';
}

function handleApiError(res, err) {
  if (err && err.message === 'PAYLOAD_TOO_LARGE') {
    return sendJson(res, 413, { error: '업로드 용량이 2MB를 초과했습니다.' });
  }
  if (err && err.message === 'INVALID_JSON') {
    return sendJson(res, 400, { error: '잘못된 요청 형식입니다.' });
  }
  console.error(err);
  return sendJson(res, 500, { error: '서버 오류가 발생했습니다.' });
}

async function handleApi(req, res, pathname) {
  // GET /api/info
  if (req.method === 'GET' && pathname === '/api/info') {
    const ips = getLocalIPs();
    return sendJson(res, 200, {
      port: PORT,
      urls: ips.map((ip) => `http://${ip}:${PORT}`),
      localUrl: `http://localhost:${PORT}`
    });
  }

  // GET /api/games
  if (req.method === 'GET' && pathname === '/api/games') {
    const games = readGames()
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .map(sanitizeGame);
    return sendJson(res, 200, { games });
  }

  // POST /api/games
  if (req.method === 'POST' && pathname === '/api/games') {
    try {
      const body = await parseJsonBody(req);
      const rawTitle = String(body.title || '').trim().slice(0, 60);
      const rawAuthor = String(body.author || '').trim().slice(0, 30);
      const author = rawAuthor || '익명';
      const title = rawTitle || (rawAuthor ? `${rawAuthor}의 미니게임` : '나만의 미니게임');
      const grade = String(body.grade || '').trim().slice(0, 20);
      const genre = String(body.genre || '기타').trim().slice(0, 30) || '기타';
      const emoji = String(body.emoji || '🎮').trim().slice(0, 8) || '🎮';
      const description = String(body.description || '').trim().slice(0, 400);
      const controls = String(body.controls || '').trim().slice(0, 120);
      const promptNote = String(body.promptNote || '').trim().slice(0, 600);
      const thumbnail = sanitizeThumbnail(body.thumbnail);
      const type = body.type === 'url' ? 'url' : 'html';
      const htmlCode = type === 'html' ? String(body.htmlCode || '') : '';
      const fileName = type === 'html' ? String(body.fileName || '').trim().slice(0, 120) : '';
      const url = type === 'url' ? String(body.url || '').trim() : '';
      const pin = String(body.pin || '').trim().slice(0, 20);

      if (!rawTitle && !rawAuthor && !description && !thumbnail && !htmlCode.trim() && !url) {
        return sendJson(res, 400, { error: '게임 코드, 파일, 링크, 또는 제목 중 하나 이상을 입력해 주세요.' });
      }
      if (type === 'url' && url && !isValidHttpUrl(url)) {
        return sendJson(res, 400, { error: 'http:// 또는 https:// 로 시작하는 올바른 링크를 입력해 주세요.' });
      }

      const newGame = {
        id: `game-${crypto.randomUUID().slice(0, 8)}`,
        title,
        author,
        grade,
        genre,
        emoji,
        description: description || `${author === '익명' ? '참가자' : author}님이 만든 미니게임이에요.`,
        controls: controls || '마우스 또는 키보드로 플레이해 보세요.',
        promptNote,
        thumbnail,
        type,
        isSample: false,
        htmlCode,
        fileName,
        url,
        pin,
        likes: 0,
        plays: 0,
        comments: [],
        createdAt: new Date().toISOString()
      };

      const games = readGames();
      games.unshift(newGame);
      writeGames(games);
      return sendJson(res, 201, { game: sanitizeGame(newGame) });
    } catch (err) {
      return handleApiError(res, err);
    }
  }

  // DELETE /api/games (delete all student games with master PIN)
  if (req.method === 'DELETE' && pathname === '/api/games') {
    try {
      const body = await parseJsonBody(req);
      const pin = String(body.pin || '').trim();
      if (pin !== '2026' && pin !== MASTER_PIN) {
        return sendJson(res, 403, { error: '관리자 암호가 일치하지 않습니다.' });
      }
      const games = readGames();
      const kept = games.filter((g) => g.isSample);
      const deleted = games.length - kept.length;
      writeGames(kept);
      return sendJson(res, 200, { ok: true, deleted });
    } catch (err) {
      return handleApiError(res, err);
    }
  }

  // Match /api/games/:id or sub-actions
  const match = pathname.match(/^\/api\/games\/([a-zA-Z0-9_-]+)(?:\/(like|play|comments))?$/);
  if (!match) {
    return sendJson(res, 404, { error: 'API 경로를 찾을 수 없습니다.' });
  }

  const gameId = match[1];
  const action = match[2] || null;
  const games = readGames();
  const idx = games.findIndex((g) => g.id === gameId);
  if (idx === -1) {
    return sendJson(res, 404, { error: '해당 작품을 찾을 수 없습니다.' });
  }

  if (req.method === 'POST' && action === 'like') {
    games[idx].likes = (games[idx].likes || 0) + 1;
    writeGames(games);
    return sendJson(res, 200, { likes: games[idx].likes });
  }

  if (req.method === 'POST' && action === 'play') {
    games[idx].plays = (games[idx].plays || 0) + 1;
    writeGames(games);
    return sendJson(res, 200, { plays: games[idx].plays });
  }

  if (req.method === 'POST' && action === 'comments') {
    try {
      const body = await parseJsonBody(req);
      const author = String(body.author || '').trim().slice(0, 24);
      const text = String(body.text || '').trim().slice(0, 200);
      if (!author || !text) {
        return sendJson(res, 400, { error: '닉네임과 응원 댓글을 모두 입력해 주세요.' });
      }
      const comment = {
        id: `c-${crypto.randomUUID().slice(0, 8)}`,
        author,
        text,
        createdAt: new Date().toISOString()
      };
      if (!Array.isArray(games[idx].comments)) games[idx].comments = [];
      games[idx].comments.push(comment);
      writeGames(games);
      return sendJson(res, 201, { comment, comments: games[idx].comments });
    } catch (err) {
      return handleApiError(res, err);
    }
  }

  if (req.method === 'PUT' && !action) {
    try {
      const body = await parseJsonBody(req);
      if (!isAuthorized(games[idx], body.pin)) {
        return sendJson(res, 403, { error: '비밀번호(PIN)가 일치하지 않습니다.' });
      }
      const type = body.type === 'url' ? 'url' : 'html';
      const title = String(body.title || games[idx].title).trim().slice(0, 60) || games[idx].title;
      const author = String(body.author || games[idx].author).trim().slice(0, 30) || games[idx].author;
      const genre = String(body.genre || games[idx].genre).trim().slice(0, 30) || games[idx].genre;
      const emoji = String(body.emoji || games[idx].emoji).trim().slice(0, 8) || '🎮';
      const description = String(body.description || '').trim().slice(0, 400);
      const controls = String(body.controls || '').trim().slice(0, 120);
      const promptNote = String(body.promptNote || '').trim().slice(0, 600);
      const thumbnail = body.thumbnail === '' ? '' : (sanitizeThumbnail(body.thumbnail) || games[idx].thumbnail || '');
      const htmlCode = type === 'html' ? String(body.htmlCode || '') : '';
      const fileName = type === 'html' ? String(body.fileName || games[idx].fileName || '').trim().slice(0, 120) : '';
      const url = type === 'url' ? String(body.url || '').trim() : '';

      if (type === 'url' && url && !isValidHttpUrl(url)) {
        return sendJson(res, 400, { error: '올바른 URL을 입력해 주세요.' });
      }

      games[idx] = {
        ...games[idx],
        title,
        author,
        genre,
        emoji,
        description: description || games[idx].description,
        controls: controls || games[idx].controls,
        promptNote,
        thumbnail,
        type,
        htmlCode,
        fileName,
        url,
        updatedAt: new Date().toISOString()
      };
      writeGames(games);
      return sendJson(res, 200, { game: sanitizeGame(games[idx]) });
    } catch (err) {
      return handleApiError(res, err);
    }
  }

  if (req.method === 'DELETE' && !action) {
    try {
      const body = await parseJsonBody(req);
      if (!isAuthorized(games[idx], body.pin)) {
        return sendJson(res, 403, { error: '비밀번호(PIN)가 일치하지 않습니다.' });
      }
      games.splice(idx, 1);
      writeGames(games);
      return sendJson(res, 200, { ok: true });
    } catch (err) {
      return handleApiError(res, err);
    }
  }

  return sendJson(res, 405, { error: '지원하지 않는 요청 방식입니다.' });
}

function serveStatic(res, pathname) {
  let relPath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  relPath = path.normalize(relPath).replace(/^(\.\.(\/|\\|$))+/, '');
  const fullPath = path.join(PUBLIC_DIR, relPath);

  if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.readFile(fullPath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not Found');
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    res.end(content);
  });
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = reqUrl.pathname;

  if (pathname.startsWith('/api/')) {
    return handleApi(req, res, pathname);
  }

  // Standalone game player route (for opening HTML games in a dedicated tab)
  const playMatch = pathname.match(/^\/play\/([a-zA-Z0-9_-]+)$/);
  if (req.method === 'GET' && playMatch) {
    const games = readGames();
    const game = games.find((g) => g.id === playMatch[1]);
    if (!game) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('작품을 찾을 수 없습니다.');
    }
    if (game.type === 'url' && isValidHttpUrl(game.url)) {
      res.writeHead(302, { Location: game.url });
      return res.end();
    }
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': "default-src * 'unsafe-inline' 'unsafe-eval' data: blob:;"
    });
    return res.end(game.htmlCode || '<h1>코드가 없습니다.</h1>');
  }

  return serveStatic(res, pathname);
});

ensureDataFile();
server.listen(PORT, '0.0.0.0', () => {
  const ips = getLocalIPs();
  console.log('\n======================================================');
  console.log('🎮 김해 율하 도서관 - 바이브 코딩 미니게임 쇼케이스 서버');
  console.log('======================================================');
  console.log(`▶ 내 컴퓨터 접속:  http://localhost:${PORT}`);
  if (ips.length > 0) {
    ips.forEach((ip) => console.log(`▶ 학생 공유 접속:  http://${ip}:${PORT}`));
  }
  console.log('▶ 강사 마스터 PIN: ' + MASTER_PIN);
  console.log('======================================================\n');
});
