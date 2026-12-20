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
