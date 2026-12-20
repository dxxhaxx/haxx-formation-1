import { getStore } from "@netlify/blobs";
import crypto from "node:crypto";

const SECRET = process.env.SESSION_SECRET;
const sign = (v) => crypto.createHmac("sha256", SECRET).update(v).digest("base64url");
const safeEq = (a, b) => a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
const cookie = (name, val, age) =>
  `${name}=${val}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${age}`;
const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json", ...headers } });

function readSession(req) {
  const m = (req.headers.get("cookie") || "").match(/session=([^;]+)/);
  if (!m) return null;
  const [p, s] = m[1].split(".");
  if (!p || !s || !safeEq(s, sign(p))) return null;
  const d = JSON.parse(Buffer.from(p, "base64url").toString());
  return d.exp > Date.now() ? d : null;
}

export default async (req) => {
  const url = new URL(req.url);
  const route = url.pathname.replace("/api/", "");
  const redirect = `${url.origin}/api/callback`;

  if (route === "login") {
    const state = crypto.randomBytes(16).toString("hex");
    const q = new URLSearchParams({
      client_id: process.env.DISCORD_CLIENT_ID, response_type: "code",
      redirect_uri: redirect, scope: "identify", state,
    });
    return new Response(null, { status: 302, headers: {
      location: `https://discord.com/oauth2/authorize?${q}`,
      "set-cookie": cookie("oauth_state", state, 600) } });
  }

  if (route === "callback") {
    const state = (req.headers.get("cookie") || "").match(/oauth_state=([^;]+)/)?.[1];
    if (!state || state !== url.searchParams.get("state") || !url.searchParams.get("code"))
      return new Response("Connexion invalide. Retourne à l'accueil et réessaie.", { status: 400 });
    const t = await fetch("https://discord.com/api/oauth2/token", {
      method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: process.env.DISCORD_CLIENT_ID, client_secret: process.env.DISCORD_CLIENT_SECRET,
        grant_type: "authorization_code", code: url.searchParams.get("code"), redirect_uri: redirect }) });
    if (!t.ok) return new Response("Discord a refusé la connexion.", { status: 400 });
    const { access_token } = await t.json();
    const u = await (await fetch("https://discord.com/api/users/@me",
      { headers: { authorization: `Bearer ${access_token}` } })).json();
    const p = Buffer.from(JSON.stringify({
      id: u.id, name: u.global_name || u.username, exp: Date.now() + 30 * 864e5 })).toString("base64url");
    return new Response(null, { status: 302, headers: new Headers([
      ["location", "/code.html"],
      ["set-cookie", cookie("session", `${p}.${sign(p)}`, 30 * 86400)],
      ["set-cookie", cookie("oauth_state", "", 0)] ]) });
  }

  if (route === "logout")
    return new Response(null, { status: 302, headers: { location: "/", "set-cookie": cookie("session", "", 0) } });

  const s = readSession(req);
  if (!s) return json({ error: "non connecté" }, 401);
  const store = getStore("users");
  const user = (await store.get(s.id, { type: "json" })) || { paid: false, level: null, done: [], last: null, tries: 0 };

  const level = user.paid ? "paid" : user.level || null;
  if (route === "me") return json({ name: s.name, level, done: user.done, last: user.last });

  if (route === "progress" && req.method === "POST") {
    const b = await req.json();
    user.done = Array.isArray(b.done) ? b.done.slice(0, 200).map(String) : user.done;
    user.last = b.last ? String(b.last) : user.last;
    await store.setJSON(s.id, user);
    return json({ ok: true });
  }

  if (route === "redeem" && req.method === "POST") {
    if (user.tries >= 10) return json({ error: "Trop d'essais. Contacte HAXX sur Discord." }, 429);
    const { code } = await req.json();
    const list = (v) => (v || "").split(",").map((c) => c.trim().toLowerCase()).filter(Boolean);
    const c = String(code || "").trim().toLowerCase();
    if (c && list(process.env.ACCESS_CODES).includes(c)) {
      user.paid = true; user.level = "paid"; user.tries = 0; await store.setJSON(s.id, user);
      return json({ ok: true, level: "paid" });
    }
    if (c && list(process.env.FREE_CODES || "HAXX-FREE").includes(c)) {
      if (!user.paid) user.level = "free";
      user.tries = 0; await store.setJSON(s.id, user);
      return json({ ok: true, level: user.paid ? "paid" : "free" });
    }
    user.tries += 1; await store.setJSON(s.id, user);
    return json({ error: "Code incorrect." }, 403);
  }
  return json({ error: "introuvable" }, 404);
};

export const config = { path: "/api/*" };
