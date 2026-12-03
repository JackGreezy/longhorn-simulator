// The live room keeps positions and rate limits in memory. Hibernating
// sockets carry only their server-generated identifiers across wakeups.
const MAX_PLAYERS = 48;
const playSessionId = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const validNumber = (n, min, max) => typeof n === 'number' && Number.isFinite(n) && n >= min && n <= max;
const nickname = value => String(value ?? '').slice(0, 60).replace(/[^\p{L}\p{N} .'-]/gu, '').trim().slice(0, 18) || 'Student';

function position(value) {
  if (!value || typeof value !== 'object') return null;
  const { x, y, z, a, vx, vz, l, e, t } = value;
  const n = nickname(value.n);
  if (value.h === 1) return { h: 1, n };
  if (!validNumber(x, -1360, 1250) || !validNumber(y, -50, 350) || !validNumber(z, -1400, 1580) || !validNumber(a, -10000, 10000)) return null;
  // The visual client validates the avatar options against its own palette.
  const look = l && typeof l === 'object' && !Array.isArray(l)
    ? Object.fromEntries(Object.entries(l).filter(([key, v]) =>
      /^[a-z][a-z0-9]{0,12}$/i.test(key) && (typeof v === 'string' && v.length < 30 || validNumber(v, -100, 100) || typeof v === 'boolean')))
    : null;
  return { x, y, z, a, n, l: look, vx: validNumber(vx, -70, 70) ? vx : 0, vz: validNumber(vz, -70, 70) ? vz : 0,
    e: validNumber(e, 0, 16) ? e : 0, t: validNumber(t, 0, Number.MAX_SAFE_INTEGER) ? t : 0 };
}

export class CampusRoom {
  constructor(ctx) {
    this.ctx = ctx;
    this.players = new Map();
    for (const socket of ctx.getWebSockets()) {
      const id = socket.deserializeAttachment()?.id;
      if (id) this.players.set(socket, { id, p: null, moved: 0, spoken: 0 });
    }
  }

  fetch(request) {
    if (new URL(request.url).pathname === '/api/plays') return this.lifetimePlays(request);
    if (request.headers.get('Upgrade')?.toLowerCase() !== 'websocket') {
      return Response.json({ online: true, players: this.players.size }, { headers: {
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      } });
    }
    if (this.players.size >= MAX_PLAYERS) return new Response('Campus is full', { status: 503 });
    const { 0: client, 1: server } = new WebSocketPair();
    const id = crypto.randomUUID();
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ id });
    const peers = [...this.players.values()].filter(player => player.p).map(({ id, p }) => ({ id, p }));
    this.players.set(server, { id, p: null, moved: 0, spoken: 0 });
    const players = this.players.size;
    server.send(JSON.stringify({ type: 'hello', id, now: Date.now(), peers, players }));
    this.broadcast({ type: 'presence', players }, server);
    return new Response(null, { status: 101, webSocket: client });
  }

  lifetimePlays(request) {
    const sessionId = request.headers.get('X-Play-Session');
    if (request.method === 'POST' && !playSessionId.test(sessionId)) {
      return new Response(null, { status: 400 });
    }

    const { sql } = this.ctx.storage;
    if (!this.playsInitialized) {
      sql.exec(`CREATE TABLE IF NOT EXISTS play_sessions (id TEXT PRIMARY KEY NOT NULL);
        CREATE TABLE IF NOT EXISTS play_total (singleton INTEGER PRIMARY KEY, plays INTEGER NOT NULL);
        INSERT INTO play_total VALUES (1, 0) ON CONFLICT DO NOTHING;
        CREATE TRIGGER IF NOT EXISTS count_play AFTER INSERT ON play_sessions
          BEGIN UPDATE play_total SET plays = plays + 1 WHERE singleton = 1; END;`);
      this.playsInitialized = true;
    }
    if (request.method === 'POST') {
      sql.exec('INSERT INTO play_sessions (id) VALUES (?) ON CONFLICT DO NOTHING', sessionId);
    }
    return Response.json(sql.exec('SELECT plays FROM play_total WHERE singleton = 1').one(), {
      headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
    });
  }

  broadcast(event, except) {
    const message = JSON.stringify(event);
    for (const socket of this.players.keys()) {
      if (socket !== except) {
        try { socket.send(message); } catch { /* The close or error handler removes the player and notifies peers. */ }
      }
    }
  }

  webSocketMessage(socket, raw) {
    const player = this.players.get(socket);
    if (!player || typeof raw !== 'string' || raw.length > 1200) return;
    let msg;
    try { msg = JSON.parse(raw); } catch { return; }
    if (!msg || typeof msg !== 'object') return;
    const now = Date.now();
    if (msg.type === 'ping' && validNumber(msg.at, 0, 1e12)) {
      if (now - (player.pinged || 0) < 1000) return;
      player.pinged = now;
      socket.send(JSON.stringify({ type: 'pong', at: msg.at, now }));
      return;
    }
    if (msg.type === 'state' && now - player.moved >= 80) {
      const p = position(msg.p);
      if (!p) return;
      player.p = p;
      player.moved = now;
      this.broadcast({ type: 'state', id: player.id, p }, socket);
      return;
    }
    if (msg.type !== 'chat' || !player.p || now - player.spoken < 1350 || typeof msg.text !== 'string') return;
    const text = msg.text.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '').trim();
    if (!text || text.length > 120 || /(?:https?:|www\.|@|(?:\d[\s.()+-]*){7,})/i.test(text)) return;
    player.spoken = now;
    this.broadcast({ type: 'chat', id: player.id, name: player.p.n, text }, socket);
  }

  webSocketClose(socket) {
    const player = this.players.get(socket);
    this.players.delete(socket);
    if (player) this.broadcast({ type: 'leave', id: player.id, players: this.players.size });
  }

  webSocketError(socket) { this.webSocketClose(socket); }
}

// Keep the separate Worker available to the Pages binding only.
export default { fetch: () => new Response(null, { status: 404 }) };
