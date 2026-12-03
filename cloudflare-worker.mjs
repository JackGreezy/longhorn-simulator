import { normalizeSchedule } from './campus-schedule.mjs';

const clubFeed = 'https://utexas.campuslabs.com/engage/events.ics';
const outbound = { redirect: 'manual', headers: { 'User-Agent': 'Longhorn-Simulator/1.0 (+https://longhornsimulator.com)' } };
const errors = {
  clubs: 'The HornsLink calendar is unavailable.',
  rooms: 'The Longhorn Rooms course snapshot is unavailable.',
};

function response(data, { status = 200, cache = 'no-store', method } = {}) {
  return new Response(method === 'HEAD' ? null : JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cache,
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

async function fetchClubs() {
  const result = await fetch(clubFeed, { ...outbound, signal: AbortSignal.timeout(10000) });
  if (!result.ok) throw new Error('Calendar HTTP ' + result.status);
  const ics = await result.text();
  if (!/^BEGIN:VCALENDAR(?:\r?\n)/.test(ics) || ics.length > 3_000_000) throw new Error('Invalid calendar');
  return { ics, at: Date.now() };
}

async function fetchRooms(url, env) {
  const source = env.PP_COURSE_SCHEDULE_URL ? new URL(env.PP_COURSE_SCHEDULE_URL) : null;
  if (!source) {
    const archive = await env.ASSETS.fetch(new Request(new URL('/rooms.json', url)));
    if (!archive.ok) throw new Error('Course archive unavailable');
    return archive.json();
  }
  if (source.protocol !== 'https:' || source.username || source.password) throw new Error('Invalid course source');
  const result = await fetch(source, { ...outbound, signal: AbortSignal.timeout(8000) });
  if (!result.ok) throw new Error('Course snapshot unavailable');
  return normalizeSchedule(await result.json());
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { method } = request;
    if (url.pathname === '/api/plays') {
      if (method !== 'GET' && method !== 'POST') {
        return new Response(null, { status: 405, headers: { Allow: 'GET, POST' } });
      }
      if (method === 'POST' && request.headers.get('Origin') !== url.origin) {
        return new Response(null, { status: 403 });
      }
      if (!env.CAMPUS_ROOM) return response({ error: 'Play counter is unavailable.' }, { status: 503 });
      return env.CAMPUS_ROOM.get(env.CAMPUS_ROOM.idFromName('lifetime-plays')).fetch(request);
    }
    if (url.pathname === '/api/online') {
      if (method !== 'GET') return new Response(null, { status: 405, headers: { Allow: 'GET' } });
      if (!env.CAMPUS_ROOM) return response({ error: 'Online campus is unavailable.' }, { status: 503 });
      const upgrade = request.headers.get('Upgrade')?.toLowerCase() === 'websocket';
      if (upgrade && request.headers.get('Origin') !== url.origin) return new Response(null, { status: 403 });
      return env.CAMPUS_ROOM.get(env.CAMPUS_ROOM.idFromName('live-austin')).fetch(request);
    }
    const route = /^\/api\/campus-sync\/(clubs|rooms)$/.exec(url.pathname)?.[1];
    if (!route) return env.ASSETS.fetch(request);
    if (method !== 'GET' && method !== 'HEAD') {
      return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    }
    try {
      if (route === 'rooms') {
        return response(await fetchRooms(url, env), { method, cache: 'public, max-age=300' });
      }
      const key = new Request(new URL(url.pathname, url));
      const cached = await caches.default.match(key);
      if (cached) return method === 'HEAD' ? new Response(null, { headers: cached.headers }) : cached;
      const fresh = response(await fetchClubs(), { cache: 'public, max-age=300' });
      ctx.waitUntil(caches.default.put(key, fresh.clone()).catch(() => {}));
      return method === 'HEAD' ? new Response(null, { headers: fresh.headers }) : fresh;
    } catch (error) {
      console.error('Campus sync ' + route + ':', error.message);
      return response({ error: errors[route] }, { status: 503, method });
    }
  },
};
