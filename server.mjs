import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, 'dist');
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';

const ALLOWED_UNIVERSES = new Set(['brawl', 'marvel', 'dc', 'harry-potter', 'minecraft', 'star-wars']);
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CODE_LENGTH = 4;
const ROOM_TTL_MS = 12 * 60 * 60 * 1000;
const EMPTY_ROOM_TTL_MS = 15 * 60 * 1000;

/** @type {Map<string, any>} */
const rooms = new Map();

/* ------------------------------ Комнаты ---------------------------------- */

function generateCode() {
  for (let attempt = 0; attempt < 500; attempt += 1) {
    let code = '';
    for (let i = 0; i < CODE_LENGTH; i += 1) {
      code += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
    }
    if (!rooms.has(code)) return code;
  }
  throw new Error('Не удалось сгенерировать код комнаты');
}

function makePlayer(id, name, clientId, ws) {
  return {
    id,
    name,
    clientId,
    ws,
    connected: true,
    ready: false,
    secretId: null,
    secretReady: false,
  };
}

function getRoom(code) {
  return rooms.get(String(code ?? '').trim().toUpperCase()) ?? null;
}

function findPlayerByClientId(room, clientId) {
  for (const id of ['p1', 'p2']) {
    const p = room.players[id];
    if (p && p.clientId === clientId) return { playerId: id, player: p };
  }
  return null;
}

function findSeatBySocket(ws) {
  if (!ws.meta) return null;
  const room = rooms.get(ws.meta.code);
  if (!room) return null;
  const player = room.players[ws.meta.playerId];
  if (!player) return null;
  return { room, playerId: ws.meta.playerId, player };
}

/** Публичное состояние комнаты. Секреты раскрываются только в фазе finished. */
function publicRoom(room) {
  const players = {};
  for (const id of ['p1', 'p2']) {
    const p = room.players[id];
    if (!p) continue;
    players[id] = {
      id: p.id,
      name: p.name,
      connected: p.connected,
      ready: p.ready,
      secretReady: p.secretReady,
      secretId: room.phase === 'finished' ? p.secretId : null,
    };
  }
  return {
    code: room.code,
    universeId: room.universeId,
    phase: room.phase,
    round: room.round,
    scores: { ...room.scores },
    winnerId: room.winnerId,
    hostId: 'p1',
    players,
  };
}

function stateMessage(room, playerId) {
  const player = room.players[playerId];
  return {
    type: 'state',
    room: publicRoom(room),
    you: {
      playerId,
      secretId: player?.secretId ?? null,
    },
  };
}

function send(ws, payload) {
  if (!ws) return;
  if (ws.readyState === 1) {
    ws.send(JSON.stringify(payload));
  }
}

function sendError(ws, message, code = 'ERROR') {
  send(ws, { type: 'error', message, code });
}

function broadcastState(room) {
  room.updatedAt = Date.now();
  for (const id of ['p1', 'p2']) {
    const p = room.players[id];
    if (p && p.ws) send(p.ws, stateMessage(room, id));
  }
}

function roomHasBothPlayers(room) {
  return Boolean(room.players.p1 && room.players.p2);
}

/* ------------------------------ Обработчики ------------------------------ */

function handleCreateRoom(ws, msg) {
  const { clientId, universeId } = msg;
  if (typeof clientId !== 'string' || clientId.length < 6) return sendError(ws, 'Некорректный идентификатор клиента.', 'BAD_CLIENT');
  if (ws.meta) return sendError(ws, 'Ты уже находишься в комнате. Сначала выйди из неё.', 'ALREADY_IN_ROOM');
  if (!ALLOWED_UNIVERSES.has(universeId)) return sendError(ws, 'Неизвестная вселенная.', 'BAD_UNIVERSE');

  const code = generateCode();
  const room = {
    code,
    universeId,
    phase: 'lobby',
    round: 1,
    scores: { p1: 0, p2: 0 },
    winnerId: null,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    players: { p1: makePlayer('p1', 'Игрок 1', clientId, ws), p2: null },
  };
  rooms.set(code, room);
  ws.meta = { code, playerId: 'p1' };
  broadcastState(room);
}

function joinOrRejoin(ws, msg, isRejoin = false) {
  const code = String(msg.code ?? '').trim().toUpperCase();
  const clientId = msg.clientId;
  if (typeof clientId !== 'string' || clientId.length < 6) return sendError(ws, 'Некорректный идентификатор клиента.', 'BAD_CLIENT');
  if (!code) return sendError(ws, 'Введи код комнаты.', 'BAD_CODE');
  const room = rooms.get(code);
  if (!room) {
    return sendError(ws, 'Комната с таким кодом не найдена. Проверь код и попробуй снова.', 'ROOM_NOT_FOUND');
  }

  const existing = findPlayerByClientId(room, clientId);
  if (existing) {
    // Возврат игрока (перезагрузка страницы или обрыв связи).
    if (ws.meta && (ws.meta.code !== code || ws.meta.playerId !== existing.playerId)) {
      return sendError(ws, 'Ты уже находишься в другой комнате.', 'ALREADY_IN_ROOM');
    }
    existing.player.ws = ws;
    existing.player.connected = true;
    ws.meta = { code, playerId: existing.playerId };
    broadcastState(room);
    return;
  }

  if (isRejoin) {
    return sendError(ws, 'Не удалось вернуться в комнату. Возможно, она уже закрыта.', 'ROOM_NOT_FOUND');
  }
  if (ws.meta) return sendError(ws, 'Ты уже находишься в комнате.', 'ALREADY_IN_ROOM');
  if (room.players.p2) return sendError(ws, 'В этой комнате уже два игрока.', 'ROOM_FULL');
  if (room.phase !== 'lobby') return sendError(ws, 'Игра в этой комнате уже началась.', 'ROOM_FULL');

  room.players.p2 = makePlayer('p2', 'Игрок 2', clientId, ws);
  ws.meta = { code, playerId: 'p2' };
  broadcastState(room);
}

function handleSetUniverse(ws, msg) {
  const seat = findSeatBySocket(ws);
  if (!seat) return sendError(ws, 'Ты не в комнате.', 'NOT_IN_ROOM');
  const { room, playerId } = seat;
  if (room.phase !== 'lobby') return sendError(ws, 'Вселенную можно менять только в лобби.', 'BAD_PHASE');
  if (playerId !== 'p1') return sendError(ws, 'Вселенную выбирает создатель комнаты — Игрок 1.', 'FORBIDDEN');
  if (!ALLOWED_UNIVERSES.has(msg.universeId)) return sendError(ws, 'Неизвестная вселенная.', 'BAD_UNIVERSE');
  if (room.universeId === msg.universeId) return;
  room.universeId = msg.universeId;
  for (const id of ['p1', 'p2']) {
    if (room.players[id]) room.players[id].ready = false;
  }
  broadcastState(room);
}

function handleToggleReady(ws, msg) {
  const seat = findSeatBySocket(ws);
  if (!seat) return sendError(ws, 'Ты не в комнате.', 'NOT_IN_ROOM');
  const { room, player } = seat;
  if (room.phase !== 'lobby') return sendError(ws, 'Сейчас не фаза лобби.', 'BAD_PHASE');
  player.ready = Boolean(msg.ready);
  if (roomHasBothPlayers(room) && room.players.p1.ready && room.players.p2.ready) {
    room.phase = 'pick';
    for (const id of ['p1', 'p2']) {
      room.players[id].secretId = null;
      room.players[id].secretReady = false;
    }
  }
  broadcastState(room);
}

function handlePickSecret(ws, msg) {
  const seat = findSeatBySocket(ws);
  if (!seat) return sendError(ws, 'Ты не в комнате.', 'NOT_IN_ROOM');
  const { room, playerId, player } = seat;
  if (room.phase !== 'pick') return sendError(ws, 'Сейчас нельзя выбирать секрет.', 'BAD_PHASE');
  const secretId = String(msg.secretId ?? '').trim();
  if (!secretId || secretId.length > 80) return sendError(ws, 'Некорректный персонаж.', 'BAD_SECRET');
  player.secretId = secretId;
  player.secretReady = true;
  if (roomHasBothPlayers(room) && room.players.p1.secretReady && room.players.p2.secretReady) {
    room.phase = 'play';
    room.winnerId = null;
  }
  broadcastState(room);
}

function handleDeclareWin(ws) {
  const seat = findSeatBySocket(ws);
  if (!seat) return sendError(ws, 'Ты не в комнате.', 'NOT_IN_ROOM');
  const { room, playerId } = seat;
  if (room.phase !== 'play') return sendError(ws, 'Раунд сейчас не идёт.', 'BAD_PHASE');
  room.phase = 'finished';
  room.winnerId = playerId;
  room.scores[playerId] = (room.scores[playerId] ?? 0) + 1;
  broadcastState(room);
}

function handleRematch(ws) {
  const seat = findSeatBySocket(ws);
  if (!seat) return sendError(ws, 'Ты не в комнате.', 'NOT_IN_ROOM');
  const { room } = seat;
  if (room.phase !== 'finished') return sendError(ws, 'Реванш доступен только после завершения раунда.', 'BAD_PHASE');
  room.phase = 'pick';
  room.round += 1;
  room.winnerId = null;
  for (const id of ['p1', 'p2']) {
    const p = room.players[id];
    if (!p) continue;
    p.ready = false;
    p.secretId = null;
    p.secretReady = false;
  }
  broadcastState(room);
}

function handleLeaveRoom(ws) {
  if (!ws.meta) return;
  const room = rooms.get(ws.meta.code);
  const leaverId = ws.meta.playerId;
  ws.meta = null;
  if (!room) return;

  const otherId = leaverId === 'p1' ? 'p2' : 'p1';
  const other = room.players[otherId];
  rooms.delete(room.code);
  if (other) {
    if (other.ws) {
      other.ws.meta = null;
      send(other.ws, {
        type: 'roomClosed',
        message: `${room.players[leaverId]?.name ?? 'Соперник'} покинул комнату.`,
      });
    }
  }
}

function handleSocketClose(ws) {
  const meta = ws.meta;
  ws.meta = null;
  if (!meta) return;
  const room = rooms.get(meta.code);
  if (!room) return;
  const player = room.players[meta.playerId];
  if (!player) return;
  // Старый сокет не должен «отключать» игрока, который уже переподключился с новым сокетом.
  if (player.ws !== ws) return;
  player.ws = null;
  player.connected = false;
  room.updatedAt = Date.now();
  broadcastState(room);
}

function handleMessage(ws, raw) {
  let msg;
  try {
    msg = JSON.parse(String(raw));
  } catch {
    return sendError(ws, 'Некорректное сообщение.', 'BAD_JSON');
  }
  if (!msg || typeof msg !== 'object' || typeof msg.type !== 'string') {
    return sendError(ws, 'Некорректное сообщение.', 'BAD_MESSAGE');
  }
  switch (msg.type) {
    case 'createRoom':
      return handleCreateRoom(ws, msg);
    case 'joinRoom':
      return joinOrRejoin(ws, msg, false);
    case 'rejoinRoom':
      return joinOrRejoin(ws, msg, true);
    case 'setUniverse':
      return handleSetUniverse(ws, msg);
    case 'toggleReady':
      return handleToggleReady(ws, msg);
    case 'pickSecret':
      return handlePickSecret(ws, msg);
    case 'declareWin':
      return handleDeclareWin(ws);
    case 'rematch':
      return handleRematch(ws);
    case 'leaveRoom':
      return handleLeaveRoom(ws);
    case 'ping':
      return send(ws, { type: 'pong' });
    default:
      return sendError(ws, 'Неизвестное действие.', 'UNKNOWN_ACTION');
  }
}

/* ------------------------------- HTTP + WS -------------------------------- */

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
};

function serveFile(res, filePath, statusCode = 200) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const headers = { 'Content-Type': MIME[ext] ?? 'application/octet-stream' };
    if (filePath.includes(`${path.sep}assets${path.sep}`)) {
      headers['Cache-Control'] = 'public, max-age=31536000, immutable';
    } else if (filePath.includes(`${path.sep}images${path.sep}`)) {
      headers['Cache-Control'] = 'public, max-age=86400';
    } else {
      headers['Cache-Control'] = 'no-cache';
    }
    res.writeHead(statusCode, headers);
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);
  if (url.pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, rooms: rooms.size }));
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad request');
    return;
  }

  const indexFile = path.join(DIST_DIR, 'index.html');
  if (pathname === '/' || pathname === '') {
    serveFile(res, indexFile);
    return;
  }

  const resolved = path.resolve(DIST_DIR, `.${pathname}`);
  if (!resolved.startsWith(DIST_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }
  fs.stat(resolved, (err, stat) => {
    if (!err && stat.isFile()) {
      serveFile(res, resolved);
    } else if (path.extname(pathname)) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
    } else {
      // SPA-фолбэк для любых путей без расширения.
      serveFile(res, indexFile);
    }
  });
});

const wss = new WebSocketServer({ server, path: '/ws' });
wss.on('connection', (ws) => {
  ws.meta = null;
  ws.isAlive = true;
  ws.on('pong', () => {
    ws.isAlive = true;
  });
  ws.on('message', (raw) => handleMessage(ws, raw));
  ws.on('close', () => handleSocketClose(ws));
  ws.on('error', () => {});
});

// Держим соединения живыми и убираем старые/опустевшие комнаты.
setInterval(() => {
  const now = Date.now();
  for (const ws of wss.clients) {
    if (ws.isAlive === false) {
      ws.terminate();
      continue;
    }
    ws.isAlive = false;
    try {
      ws.ping();
    } catch {
      // ignore
    }
  }
  for (const [code, room] of rooms) {
    const bothOffline = ['p1', 'p2'].every((id) => !room.players[id] || !room.players[id].connected);
    if (now - room.createdAt > ROOM_TTL_MS || (bothOffline && now - room.updatedAt > EMPTY_ROOM_TTL_MS)) {
      rooms.delete(code);
    }
  }
}, 30_000).unref();

function getLanAddresses() {
  const list = [];
  for (const entries of Object.values(os.networkInterfaces())) {
    for (const entry of entries ?? []) {
      if (entry.family === 'IPv4' && !entry.internal) list.push(entry.address);
    }
  }
  return list;
}

if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
  console.error('\n[Кто я?] Папка dist не найдена. Сначала выполни: npm run build\n');
  process.exit(1);
}

server.listen(PORT, HOST, () => {
  console.log('\n  Кто я? — сервер для игры на двух устройствах');
  console.log(`  Локально:   http://localhost:${PORT}`);
  for (const ip of getLanAddresses()) {
    console.log(`  По сети:    http://${ip}:${PORT}`);
  }
  console.log('\n  Открой игру на двух устройствах в одной сети (или на двух вкладках) и создай комнату.\n');
});
