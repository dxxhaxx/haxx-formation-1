import { getStore } from "@netlify/blobs";
import crypto from "node:crypto";
import { MODULES } from "../lib/lessons.mjs";

const SECRET = process.env.SESSION_SECRET;
const sign = (v) => crypto.createHmac("sha256", SECRET).update(v).digest("base64url");
const safeEq = (a, b) => a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
const cookie = (n, v, age) => `${n}=${v}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${age}`;
const json = (d, status = 200) => new Response(JSON.stringify(d), { status, headers: { "content-type": "application/json" } });
const list = (v) => (v || "").split(",").map((c) => c.trim()).filter(Boolean);
const fresh = () => ({ level: null, paid: false, done: [], last: null, tries: 0, createdAt: Date.now() });

function readSession(req) {
  const m = (req.headers.get("cookie") || "").match(/session=([^;]+)/);
  if (!m) return null;
  const [p, s] = m[1].split(".");
  if (!p || !s || !safeEq(s, sign(p))) return null;
  const d = JSON.parse(Buffer.from(p, "base64url").toString());
  return d.exp > Date.now() ? d : null;
}
function newCode() {
  const A = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  return "HAXX-" + Array.from(crypto.randomBytes(8), (b) => A[b % A.length]).join("");
}
const applyLevel = (u, level) => { u.level = level; u.paid = level === "paid"; return u; };

export default async (req) => {
  const url = new URL(req.url);
  const route = url.pathname.replace(/^\/api\//, "");
  const redirect = `${url.origin}/api/callback`;
  const users = getStore("users"), codes = getStore("codes");

  if (route === "login") {
    const state = crypto.randomBytes(16).toString("hex");
    const q = new URLSearchParams({ client_id: process.env.DISCORD_CLIENT_ID, response_type: "code",
      redirect_uri: redirect, scope: "identify", state });
    return new Response(null, { status: 302, headers: {
      location: `https://discord.com/oauth2/authorize?${q}`, "set-cookie": cookie("oauth_state", state, 600) } });
  }
  if (route === "callback") {
    const state = (req.headers.get("cookie") || "").match(/oauth_state=([^;]+)/)?.[1];
    if (!state || state !== url.searchParams.get("state") || !url.searchParams.get("code"))
      return new Response("Connexion invalide. Retourne à l'accueil et réessaie.", { status: 400 });
    const t = await fetch("https://discord.com/api/oauth2/token", { method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ client_id: process.env.DISCORD_CLIENT_ID, client_secret: process.env.DISCORD_CLIENT_SECRET,
        grant_type: "authorization_code", code: url.searchParams.get("code"), redirect_uri: redirect }) });
    if (!t.ok) return new Response("Discord a refusé la connexion.", { status: 400 });
    const { access_token } = await t.json();
    const u = await (await fetch("https://discord.com/api/users/@me", { headers: { authorization: `Bearer ${access_token}` } })).json();
    const name = u.global_name || u.username;
    const rec = (await users.get(u.id, { type: "json" })) || fresh();
    rec.name = name; rec.lastSeen = Date.now(); await users.setJSON(u.id, rec);
    const p = Buffer.from(JSON.stringify({ id: u.id, name, exp: Date.now() + 30 * 864e5 })).toString("base64url");
    return new Response(null, { status: 302, headers: new Headers([["location", "/formation.html"],
      ["set-cookie", cookie("session", `${p}.${sign(p)}`, 30 * 86400)], ["set-cookie", cookie("oauth_state", "", 0)]]) });
  }
  if (route === "logout")
    return new Response(null, { status: 302, headers: { location: "/", "set-cookie": cookie("session", "", 0) } });

  const s = readSession(req);
  if (!s) return json({ error: "non connecté" }, 401);
  const user = (await users.get(s.id, { type: "json" })) || fresh();
  const level = user.paid ? "paid" : user.level || null;
  const isAdmin = list(process.env.ADMIN_IDS).includes(s.id);
  const canSee = (m) => level === "paid" || (level === "free" && !m.premium);
  const allowed = new Set(MODULES.filter(canSee).flatMap((m) => m.lessons.map((l) => l.id)));
  const body = req.method === "POST" ? await req.json().catch(() => ({})) : {};
  const save = () => users.setJSON(s.id, user);

  if (route === "me") return json({ id: s.id, name: s.name, level, isAdmin,
    done: user.done.filter((i) => allowed.has(i)), last: allowed.has(user.last) ? user.last : null });

  if (route === "lessons") return json(MODULES.map((m) => ({ id: m.id, title: m.title, premium: m.premium, locked: !canSee(m),
    lessons: m.lessons.map((l) => ({ id: l.id, title: l.title })) })));

  if (route === "lesson") {
    const id = url.searchParams.get("id");
    const l = MODULES.flatMap((m) => m.lessons).find((x) => x.id === id);
    if (!l) return json({ error: "introuvable" }, 404);
    if (!allowed.has(id)) return json({ error: "Licence complète requise." }, 403);
    return json(l);
  }

  if (route === "progress" && req.method === "POST") {
    if (Array.isArray(body.done)) user.done = [...new Set(body.done.map(String).filter((i) => allowed.has(i)))];
    if (allowed.has(body.last)) user.last = body.last;
    await save(); return json({ ok: true });
  }

  if (route === "redeem" && req.method === "POST") {
    if (user.tries >= 10) return json({ error: "Trop d'essais. Contacte HAXX sur Discord." }, 429);
    const c = String(body.code || "").trim().toUpperCase();
    const fail = async () => { user.tries += 1; await save(); return json({ error: "Code incorrect ou déjà utilisé." }, 403); };
    if (!c) return fail();
    if (list(process.env.FREE_CODES || "HAXX-FREE").map((x) => x.toUpperCase()).includes(c)) {
      if (!user.paid) applyLevel(user, "free");
      user.tries = 0; await save(); return json({ ok: true, level: user.paid ? "paid" : "free" });
    }
    const rec = await codes.get(c, { type: "json" });
    if (!rec || (rec.usedBy && rec.usedBy !== s.id)) return fail();
    if (!rec.usedBy) { rec.usedBy = s.id; rec.usedByName = s.name; rec.usedAt = Date.now(); await codes.setJSON(c, rec); }
    if (!(rec.level === "free" && user.paid)) applyLevel(user, rec.level);
    user.tries = 0; await save(); return json({ ok: true, level: user.paid ? "paid" : "free" });
  }


  // ---------- Ressources et support ----------
  const resMeta = getStore("resources"), resFiles = getStore("resourcefiles"), threads = getStore("threads");
  const mayLevel = (lv) => isAdmin || level === "paid" || (level === "free" && lv === "free");
  const okId = (v) => /^[a-z0-9]{6,24}$/.test(String(v || ""));
  const newId = () => Date.now().toString(36) + crypto.randomBytes(3).toString("hex");
  const mayUse = !!level || isAdmin;
  const visible = (t) => isAdmin || !t.private || t.authorId === s.id;
  const readAll = async (st) => (await Promise.all((await st.list()).blobs.map((b) => st.get(b.key, { type: "json" })))).filter(Boolean);

  if (route === "resources") {
    if (!mayUse) return json({ error: "Accès requis." }, 403);
    return json((await readAll(resMeta)).sort((a, b) => b.createdAt - a.createdAt).map((r) => ({
      id: r.id, title: r.title, level: r.level, type: r.type, filename: r.filename || null, locked: !mayLevel(r.level) })));
  }
  if (route === "resource") {
    const id = url.searchParams.get("id");
    const r = okId(id) && (await resMeta.get(id, { type: "json" }));
    if (!r) return json({ error: "introuvable" }, 404);
    if (!mayLevel(r.level)) return json({ error: "Licence complète requise." }, 403);
    if (r.type === "link") return new Response(null, { status: 302, headers: { location: r.url } });
    const buf = await resFiles.get(id, { type: "arrayBuffer" });
    if (!buf) return json({ error: "Fichier manquant." }, 404);
    return new Response(buf, { headers: { "content-type": r.mime || "application/octet-stream", "x-content-type-options": "nosniff",
      "content-disposition": `attachment; filename*=UTF-8''${encodeURIComponent(r.filename || "fichier")}` } });
  }

  if (route === "threads") {
    if (!mayUse) return json({ error: "Accès requis." }, 403);
    return json((await readAll(threads)).filter(visible).sort((a, b) => b.updatedAt - a.updatedAt).map((t) => ({
      id: t.id, title: t.title, authorName: t.authorName, status: t.status, private: t.private, replies: t.replies.length,
      updatedAt: t.updatedAt, mine: t.authorId === s.id, answered: t.replies.some((r) => r.isAdmin) })));
  }
  if (route === "thread") {
    const t = mayUse && okId(url.searchParams.get("id")) && (await threads.get(url.searchParams.get("id"), { type: "json" }));
    if (!t || !visible(t)) return json({ error: "introuvable" }, 404);
    return json({ ...t, authorId: undefined, mine: t.authorId === s.id, replies: t.replies.map((r) => ({ ...r, authorId: undefined })) });
  }
  if (route === "thread-new" && req.method === "POST") {
    if (!mayUse) return json({ error: "Accès requis." }, 403);
    if (Date.now() - (user.lastPost || 0) < 15000) return json({ error: "Attends quelques secondes avant de reposter." }, 429);
    const title = String(body.title || "").trim().slice(0, 120), text = String(body.body || "").trim().slice(0, 2000);
    if (!title || !text) return json({ error: "Le titre et le message sont obligatoires." }, 400);
    const t = { id: newId(), authorId: s.id, authorName: s.name, title, body: text, private: !!body.private,
      status: "open", createdAt: Date.now(), updatedAt: Date.now(), replies: [] };
    await threads.setJSON(t.id, t); user.lastPost = Date.now(); await save();
    if (process.env.DISCORD_WEBHOOK_URL) fetch(process.env.DISCORD_WEBHOOK_URL, { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ content: `Nouvelle question de ${s.name} : ${title.slice(0, 100)}\n${url.origin}/support.html`, allowed_mentions: { parse: [] } }) }).catch(() => {});
    return json({ id: t.id });
  }
  if (["thread-reply", "thread-status", "thread-delete"].includes(route) && req.method === "POST") {
    const t = mayUse && okId(body.id) && (await threads.get(body.id, { type: "json" }));
    if (!t || !visible(t)) return json({ error: "introuvable" }, 404);
    if (route === "thread-delete") {
      if (!isAdmin) return json({ error: "Accès refusé." }, 403);
      await threads.delete(t.id); return json({ ok: true });
    }
    if (route === "thread-status") {
      if (!isAdmin && t.authorId !== s.id) return json({ error: "Accès refusé." }, 403);
      t.status = body.status === "resolved" ? "resolved" : "open";
    } else {
      const text = String(body.body || "").trim().slice(0, 2000);
      if (!text || t.replies.length >= 200) return json({ error: "Message vide ou fil complet." }, 400);
      t.replies.push({ id: newId(), authorName: isAdmin ? "HAXX" : s.name, isAdmin, body: text, createdAt: Date.now() });
      if (!isAdmin) t.status = "open";
    }
    t.updatedAt = Date.now(); await threads.setJSON(t.id, t); return json({ ok: true });
  }

  if (route.startsWith("admin/")) {
    if (!isAdmin) return json({ error: "Accès refusé." }, 403);
    const all = async (store) => Promise.all((await store.list()).blobs.map(async (b) => ({ key: b.key, ...(await store.get(b.key, { type: "json" })) })));
    if (route === "admin/users") return json((await all(users)).map((u) => ({ id: u.key, name: u.name || "—",
      level: u.paid ? "paid" : u.level || null, done: (u.done || []).length, lastSeen: u.lastSeen || null })));
    if (route === "admin/codes" && req.method === "GET") return json((await all(codes)).sort((a, b) => b.createdAt - a.createdAt));
    if (route === "admin/codes") {
      const n = Math.min(Math.max(parseInt(body.count) || 1, 1), 50);
      const lvl = body.level === "free" ? "free" : "paid", made = [];
      for (let i = 0; i < n; i++) { const code = newCode(); await codes.setJSON(code, { level: lvl, createdAt: Date.now(), usedBy: null }); made.push(code); }
      return json({ codes: made });
    }
    if (route === "admin/resource-add") {
      const title = String(body.title || "").trim().slice(0, 100);
      if (!title) return json({ error: "Titre obligatoire." }, 400);
      const id = newId(), meta = { id, title, level: body.level === "free" ? "free" : "paid", createdAt: Date.now() };
      if (body.type === "link") {
        if (!/^https:\/\//.test(String(body.url || ""))) return json({ error: "Le lien doit commencer par https://" }, 400);
        Object.assign(meta, { type: "link", url: String(body.url) });
      } else {
        const buf = Buffer.from(String(body.data || ""), "base64");
        if (!buf.length || buf.length > 4 * 1024 * 1024) return json({ error: "Fichier vide ou trop lourd (4 Mo max)." }, 400);
        await resFiles.set(id, buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
        Object.assign(meta, { type: "file", filename: String(body.name || "fichier").replace(/[\r\n"]/g, "").slice(0, 150),
          mime: String(body.mime || "application/octet-stream").slice(0, 100) });
      }
      await resMeta.setJSON(id, meta); return json({ ok: true });
    }
    if (route === "admin/resource-delete") {
      if (!okId(body.id)) return json({ error: "introuvable" }, 404);
      await resMeta.delete(body.id); await resFiles.delete(body.id); return json({ ok: true });
    }
    if (route === "admin/code-delete") { await codes.delete(String(body.code || "").toUpperCase()); return json({ ok: true }); }
    if (route === "admin/set-level") {
      const id = String(body.id || "");
      if (!/^\d{5,25}$/.test(id)) return json({ error: "Identifiant Discord invalide." }, 400);
      const u = (await users.get(id, { type: "json" })) || fresh();
      applyLevel(u, ["free", "paid"].includes(body.level) ? body.level : null);
      await users.setJSON(id, u); return json({ ok: true });
    }
  }
  return json({ error: "introuvable" }, 404);
};
export const config = { path: "/api/*" };
