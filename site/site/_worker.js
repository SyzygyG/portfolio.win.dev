/**
 * THE DESK OF ERWIN — guestbook worker (Cloudflare Pages advanced mode)
 *
 * Drop this file in the SAME folder you drag-and-drop to Cloudflare Pages
 * (next to index.html). Pages detects `_worker.js` automatically.
 *
 * One-time setup in the Cloudflare dashboard:
 *   1. Workers & Pages -> your project -> Settings -> Bindings
 *   2. Add a KV namespace binding:
 *        Variable name:  GUESTBOOK
 *        Namespace:      create one called e.g. "guestbook" first
 *         (Storage & Databases -> KV -> Create namespace)
 *   3. Redeploy. Done — /api/notes is live.
 *
 * Endpoints:
 *   GET  /api/notes          -> newest 100 notes  [{t, name, txt}]
 *   POST /api/notes          -> {name, txt}  (rate limit: 1 note / 30s / IP)
 *   anything else            -> static assets (env.ASSETS)
 */

const LIMIT = 100;
const NOTE_PREFIX = "note:";
const RATE_KEY = "rate:";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

function clean(s, max) {
  return String(s ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/[<>]/g, "") /* stored data stays harmless for any renderer */
    .trim()
    .slice(0, max);
}

async function getNotes(env) {
  const list = await env.GUESTBOOK.list({ prefix: NOTE_PREFIX, limit: LIMIT });
  const keys = list.keys.sort((a, b) => b.name.localeCompare(a.name)).slice(0, LIMIT);
  const values = await Promise.all(keys.map((k) => env.GUESTBOOK.get(k.name, "json")));
  return values.filter(Boolean);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/notes") {
      /* KV binding missing -> tell the truth instead of erroring silently */
      if (!env.GUESTBOOK) {
        return json(
          { ok: false, error: "kv-missing",
            hint: "Bind a KV namespace called GUESTBOOK in Pages settings, then redeploy." },
          500
        );
      }

      if (request.method === "GET") {
        try {
          const notes = await getNotes(env);
          return json({ ok: true, notes });
        } catch (e) {
          return json({ ok: false, error: "read-failed" }, 500);
        }
      }

      if (request.method === "POST") {
        let body = null;
        try { body = await request.json(); } catch (e) {}
        const txt = clean(body?.txt, 240);
        const name = clean(body?.name, 40) || "anonymous";
        if (!txt) return json({ ok: false, error: "empty" }, 400);

        /* one note per 30s per IP */
        const ip = request.headers.get("cf-connecting-ip") || "unknown";
        try {
          const exists = await env.GUESTBOOK.get(RATE_KEY + ip);
          if (exists) return json({ ok: false, error: "slow-down" }, 429);
          await env.GUESTBOOK.put(RATE_KEY + ip, "1", { expirationTtl: 30 });
        } catch (e) {}

        const key = NOTE_PREFIX + Date.now().toString(36) + "-" +
          Math.random().toString(36).slice(2, 8);
        await env.GUESTBOOK.put(key, JSON.stringify({ t: Date.now(), name, txt }));
        return json({ ok: true });
      }

      return json({ ok: false, error: "method" }, 405);
    }

    /* static site */
    return env.ASSETS.fetch(request);
  },
};
