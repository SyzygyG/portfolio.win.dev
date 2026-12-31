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
 *   3. To enable owner-only note featuring, add a secret named
 *      GUESTBOOK_ADMIN_TOKEN in Pages -> Settings -> Variables and Secrets.
 *   4. Redeploy. /api/notes and /api/visits use GUESTBOOK; /api/owner and
 *      /api/notes/feature also require GUESTBOOK_ADMIN_TOKEN.
 *
 * Endpoints:
 *   GET  /api/notes          -> featured notes first, then newest 100
 *   POST /api/notes          -> {name, txt}  (rate limit: 1 note / 30s / IP)
 *   GET  /api/owner          -> validate the owner token
 *   POST /api/notes/feature  -> {id, featured} (owner token required)
 *   GET  /api/visits         -> approximate page-visit count (increments on read)
 *   anything else            -> static assets (env.ASSETS)
 */

const LIMIT = 100;
const NOTE_PREFIX = "note:";
const RATE_KEY = "rate:";
const VISIT_KEY = "counter:visits";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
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
  const keys = [];
  let cursor;
  do {
    const page = await env.GUESTBOOK.list({ prefix: NOTE_PREFIX, limit: 1000, cursor });
    keys.push(...page.keys);
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);

  keys.sort((a, b) =>
    Number(Boolean(b.metadata && b.metadata.featured)) -
      Number(Boolean(a.metadata && a.metadata.featured)) ||
    noteTimestamp(b) - noteTimestamp(a) ||
    b.name.localeCompare(a.name)
  );
  const selected = keys.slice(0, LIMIT);
  const values = await Promise.all(selected.map(async (key) => {
    const note = await env.GUESTBOOK.get(key.name, "json");
    return note ? {
      ...note,
      id: key.name,
      featured: Boolean((key.metadata && key.metadata.featured) || note.featured),
    } : null;
  }));
  return values.filter(Boolean);
}

function noteTimestamp(key) {
  const metadataTime = Number(key.metadata && key.metadata.t);
  if (Number.isFinite(metadataTime) && metadataTime > 0) return metadataTime;
  const encodedTime = Number.parseInt(key.name.slice(NOTE_PREFIX.length).split("-")[0], 36);
  return Number.isFinite(encodedTime) ? encodedTime : 0;
}

function ownerAuthorized(request, env) {
  const token = env.GUESTBOOK_ADMIN_TOKEN;
  return Boolean(token) && request.headers.get("authorization") === "Bearer " + token;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/owner") {
      if (request.method !== "GET") return json({ ok: false, error: "method" }, 405);
      if (!env.GUESTBOOK || !env.GUESTBOOK_ADMIN_TOKEN) {
        return json({ ok: false, error: "owner-not-configured" }, 503);
      }
      if (!ownerAuthorized(request, env)) {
        return json({ ok: false, error: "unauthorized" }, 401);
      }
      return json({ ok: true });
    }

    if (url.pathname === "/api/visits") {
      if (request.method !== "GET") return json({ ok: false, error: "method" }, 405);
      if (!env.GUESTBOOK) {
        return json({ ok: false, error: "kv-missing",
          hint: "Bind a KV namespace called GUESTBOOK in Pages settings, then redeploy." }, 500);
      }
      try {
        /* KV read/modify/write is lightweight but simultaneous hits may be undercounted. */
        const stored = Number.parseInt(await env.GUESTBOOK.get(VISIT_KEY), 10);
        const visitorCount = (Number.isFinite(stored) ? stored : 0) + 1;
        await env.GUESTBOOK.put(VISIT_KEY, String(visitorCount));
        return json({ ok: true, visitorCount, approximate: true });
      } catch (e) {
        return json({ ok: false, error: "counter-failed" }, 500);
      }
    }

    if (url.pathname === "/api/notes/feature") {
      if (request.method !== "POST") return json({ ok: false, error: "method" }, 405);
      if (!env.GUESTBOOK || !env.GUESTBOOK_ADMIN_TOKEN) {
        return json({ ok: false, error: "owner-not-configured" }, 503);
      }
      if (!ownerAuthorized(request, env)) {
        return json({ ok: false, error: "unauthorized" }, 401);
      }
      let body;
      try { body = await request.json(); } catch (e) {
        return json({ ok: false, error: "invalid-json" }, 400);
      }
      if (!body || typeof body !== "object" || Array.isArray(body)) {
        return json({ ok: false, error: "invalid-note" }, 400);
      }
      const id = String(body.id || "");
      if (!id.startsWith(NOTE_PREFIX) || id.length > 180 || typeof body.featured !== "boolean") {
        return json({ ok: false, error: "invalid-note" }, 400);
      }
      try {
        const note = await env.GUESTBOOK.get(id, "json");
        if (!note) return json({ ok: false, error: "not-found" }, 404);
        await env.GUESTBOOK.put(id, JSON.stringify({ ...note, featured: body.featured }), {
          metadata: { featured: body.featured, t: note.t || noteTimestamp({ name: id }) },
        });
        return json({ ok: true, featured: body.featured });
      } catch (e) {
        return json({ ok: false, error: "update-failed" }, 500);
      }
    }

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
        let body;
        try { body = await request.json(); } catch (e) {
          return json({ ok: false, error: "invalid-json" }, 400);
        }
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
        const timestamp = Date.now();
        await env.GUESTBOOK.put(key, JSON.stringify({ t: timestamp, name, txt, featured: false }), {
          metadata: { featured: false, t: timestamp },
        });
        return json({ ok: true });
      }

      return json({ ok: false, error: "method" }, 405);
    }

    /* static site */
    return env.ASSETS.fetch(request);
  },
};
