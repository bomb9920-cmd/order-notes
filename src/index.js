// Order & Meeting Notes — API for notes stored in D1. Static files come from public/.
// Every /api call needs the header "Authorization: Bearer <ADMIN_PASSWORD>" (a Worker secret).

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

async function sameSecret(a, b) {
  const enc = new TextEncoder();
  const [x, y] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(a)),
    crypto.subtle.digest('SHA-256', enc.encode(b)),
  ]);
  return crypto.subtle.timingSafeEqual(x, y);
}

const TYPES = ['order', 'meeting'];
const STATUSES = ['send', 'draft', 'sent'];
const str = (v, max) => String(v ?? '').slice(0, max);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request);

    if (!env.ADMIN_PASSWORD) return json({ error: 'not_configured' }, 500);
    const auth = request.headers.get('authorization') || '';
    const given = auth.startsWith('Bearer ') ? auth.slice(7) : '';
    const secret = String(env.ADMIN_PASSWORD).replace(/^﻿/, '').trim();
    if (!given || !(await sameSecret(given.trim(), secret))) {
      await new Promise((r) => setTimeout(r, 600)); // slow down guessing
      return json({ error: 'unauthorized' }, 401);
    }

    if (url.pathname === '/api/login' && request.method === 'POST') return json({ ok: true });

    if (url.pathname === '/api/notes' && request.method === 'GET') {
      const { results } = await env.DB.prepare('SELECT * FROM notes ORDER BY updated DESC').all();
      return json({ notes: results });
    }

    const m = url.pathname.match(/^\/api\/notes\/([A-Za-z0-9_-]{1,64})$/);
    if (m) {
      const id = m[1];
      if (request.method === 'PUT') {
        let n;
        try { n = await request.json(); } catch { return json({ error: 'bad_json' }, 400); }
        const title = str(n.title, 300).trim();
        if (!title) return json({ error: 'title_required' }, 400);
        const type = TYPES.includes(n.type) ? n.type : 'order';
        const status = STATUSES.includes(n.status) ? n.status : 'send';
        const isDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v || '');
        const date = isDate(n.date) ? n.date : '';
        const deadline = isDate(n.deadline) ? n.deadline : '';
        const dtime = /^\d{2}:\d{2}$/.test(n.dtime || '') ? n.dtime : '';
        const now = Date.now();
        const created = Number.isFinite(n.created) ? n.created : now;
        await env.DB.prepare(
          `INSERT INTO notes (id,type,title,who,date,body,status,created,updated,deadline,dtime,extra) VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12)
           ON CONFLICT(id) DO UPDATE SET type=?2,title=?3,who=?4,date=?5,body=?6,status=?7,updated=?9,deadline=?10,dtime=?11,extra=?12`
        ).bind(id, type, title, str(n.who, 200), date, str(n.body, 20000), status, created, now, deadline, dtime, str(n.extra, 20000)).run();
        return json({ ok: true, updated: now });
      }
      if (request.method === 'DELETE') {
        await env.DB.prepare('DELETE FROM notes WHERE id = ?1').bind(id).run();
        return json({ ok: true });
      }
    }
    return json({ error: 'not_found' }, 404);
  },
};
