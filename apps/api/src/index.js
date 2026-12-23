const CORS_ORIGINS = new Set([
  "https://6b2ba8f5b019f3d01327a7bc--watch-together-nl4j.netlify.app",
  "https://watch-together-nl4j.netlify.app",
  "http://localhost:5173",
  "http://127.0.0.1:5173"
]);
const SESSION_DAYS = 30;
const encoder = new TextEncoder();

function response(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers }
  });
}
function cors(request) {
  const origin = request.headers.get("Origin");
  if (!origin || !CORS_ORIGINS.has(origin)) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Credentials": "true",
    "Access-Control-Allow-Headers": "authorization, content-type",
    "Access-Control-Allow-Methods": "GET, POST, PATCH, OPTIONS",
    "Vary": "Origin"
  };
}
function randomHex(bytes = 32) {
  const values = crypto.getRandomValues(new Uint8Array(bytes));
  return [...values].map(v => v.toString(16).padStart(2, "0")).join("");
}
async function sha256(value) {
  const hash = await crypto.subtle.digest("SHA-256", encoder.encode(value));
  return [...new Uint8Array(hash)].map(v => v.toString(16).padStart(2, "0")).join("");
}
function toBase64(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}
function fromBase64(value) {
  return Uint8Array.from(atob(value), c => c.charCodeAt(0));
}
async function hashPassword(password, salt) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 120000, hash: "SHA-256" }, key, 256);
  return toBase64(new Uint8Array(bits));
}
async function newPasswordHash(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return { salt: toBase64(salt), hash: await hashPassword(password, salt) };
}
function bearer(request) {
  const value = request.headers.get("Authorization") || "";
  return value.startsWith("Bearer ") ? value.slice(7).trim() : "";
}
async function currentUser(request, env) {
  const token = bearer(request);
  if (!token || token.length < 40) return null;
  const digest = await sha256(token);
  const row = await env.DB.prepare(`
    SELECT u.id,u.email,p.username,p.friend_tag,p.display_name,p.bio,p.avatar_url,p.cover_url,
           p.presence,p.profile_visibility,p.history_visibility
    FROM sessions s
    JOIN users u ON u.id=s.user_id
    JOIN profiles p ON p.user_id=u.id
    WHERE s.token_hash=? AND unixepoch(s.expires_at)>unixepoch('now')
  `).bind(digest).first();
  return row || null;
}
async function issueSession(userId, env) {
  const token = randomHex(32);
  const expiry = new Date(Date.now() + SESSION_DAYS * 86400000).toISOString();
  await env.DB.prepare("INSERT INTO sessions(id,user_id,token_hash,expires_at) VALUES(?,?,?,?)")
    .bind(crypto.randomUUID(), userId, await sha256(token), expiry).run();
  return { token, expiresAt: expiry };
}
async function body(request) {
  try { return await request.json(); } catch { return null; }
}
function validEmail(value) {
  return typeof value === "string" && value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
function validUsername(value) {
  return typeof value === "string" && /^[a-zA-Z0-9_]{3,24}$/.test(value);
}
function cleanText(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}
function isSafeImageUrl(value) {
  if (!value) return true;
  try {
    const u = new URL(value);
    return (u.protocol === "https:" && ["images.unsplash.com","i.imgur.com","lh3.googleusercontent.com","avatars.githubusercontent.com","cdn.discordapp.com"].includes(u.hostname))
      || (u.protocol === "https:" && u.hostname.endsWith(".supabase.co"));
  } catch { return false; }
}
function parseYouTube(value) {
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, "").replace(/^m\./, "");
    if (!["youtube.com","youtu.be","youtube-nocookie.com"].includes(host)) return null;
    let id = "";
    if (host === "youtu.be") id = url.pathname.split("/").filter(Boolean)[0] || "";
    else if (url.searchParams.has("v")) id = url.searchParams.get("v") || "";
    else id = url.pathname.split("/").filter(Boolean).find((part, index, parts) => ["embed","live","shorts","v"].includes(parts[index-1])) || "";
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return null;
    return { id, kind: url.pathname.includes("/live/") ? "live" : "video", url: `https://www.youtube.com/watch?v=${id}` };
  } catch { return null; }
}
async function isFriend(env, a, b) {
  return !!(await env.DB.prepare("SELECT 1 FROM friendships WHERE user_id=? AND friend_id=?").bind(a,b).first());
}
async function roomMember(env, roomId, userId) {
  return env.DB.prepare("SELECT role FROM room_members WHERE room_id=? AND user_id=? AND left_at IS NULL").bind(roomId,userId).first();
}
function fail(message, status = 400) { return response({ error: message }, status); }

async function handle(request, env) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  if (request.method === "OPTIONS") {
    const headers = cors(request);
    if (!headers["Access-Control-Allow-Origin"]) return fail("Origin not allowed", 403);
    return new Response(null, { status: 204, headers });
  }
  if (path === "/api/health" && request.method === "GET") return response({ ok: true, service: "watch-together-api", database: "connected", version: 1 });
  
  if (path === "/api/auth/register" && request.method === "POST") {
    const data = await body(request);
    if (!data || !validEmail(data.email) || typeof data.password !== "string" || data.password.length < 10 || data.password.length > 128 || !validUsername(data.username)) {
      return fail("Isi email valid, username 3–24 karakter (huruf/angka/underscore), dan password 10–128 karakter.");
    }
    const email = data.email.trim().toLowerCase();
    const username = data.username.trim();
    if (await env.DB.prepare("SELECT 1 FROM users WHERE email=? OR id IN (SELECT user_id FROM profiles WHERE username=?)").bind(email,username).first()) return fail("Email atau username sudah digunakan.",409);
    const id = crypto.randomUUID();
    const credentials = await newPasswordHash(data.password);
    let tag = "";
    for (let i=0;i<5;i++) {
      const digits = (crypto.getRandomValues(new Uint16Array(1))[0] % 10000).toString().padStart(4,"0");
      tag = `${username}#${digits}`;
      try {
        await env.DB.prepare("INSERT INTO users(id,email,password_salt,password_hash) VALUES(?,?,?,?)").bind(id,email,credentials.salt,credentials.hash).run();
        await env.DB.prepare("INSERT INTO profiles(user_id,username,friend_tag,display_name) VALUES(?,?,?,?)").bind(id,username,tag,cleanText(data.displayName,40) || username).run();
        break;
      } catch (error) {
        await env.DB.prepare("DELETE FROM users WHERE id=?").bind(id).run();
        if (i === 4) throw error;
      }
    }
    const session = await issueSession(id,env);
    return response({ user: await env.DB.prepare("SELECT user_id,username,friend_tag,display_name,bio,avatar_url,cover_url,presence,profile_visibility,history_visibility FROM profiles WHERE user_id=?").bind(id).first(), ...session },201);
  }

  if (path === "/api/auth/login" && request.method === "POST") {
    const data = await body(request);
    if (!data || !validEmail(data.email) || typeof data.password !== "string") return fail("Email atau password tidak valid.");
    const user = await env.DB.prepare("SELECT id,password_salt,password_hash FROM users WHERE email=?").bind(data.email.trim().toLowerCase()).first();
    if (!user) return fail("Email atau password salah.",401);
    const candidate = await hashPassword(data.password,fromBase64(user.password_salt));
    if (candidate !== user.password_hash) return fail("Email atau password salah.",401);
    await env.DB.prepare("UPDATE profiles SET presence='online',updated_at=CURRENT_TIMESTAMP WHERE user_id=?").bind(user.id).run();
    const session = await issueSession(user.id,env);
    const profile = await env.DB.prepare("SELECT user_id,username,friend_tag,display_name,bio,avatar_url,cover_url,presence,profile_visibility,history_visibility FROM profiles WHERE user_id=?").bind(user.id).first();
    return response({ user: profile, ...session });
  }

  const user = await currentUser(request,env);
  if (!user) return fail("Silakan login terlebih dahulu.",401);

  if (path === "/api/auth/logout" && request.method === "POST") {
    const token = bearer(request);
    await env.DB.prepare("DELETE FROM sessions WHERE token_hash=?").bind(await sha256(token)).run();
    await env.DB.prepare("UPDATE profiles SET presence='offline',updated_at=CURRENT_TIMESTAMP WHERE user_id=?").bind(user.id).run();
    return response({ ok:true });
  }
  if (path === "/api/me" && request.method === "GET") return response({ user });
  
  if (path === "/api/profile" && request.method === "PATCH") {
    const data = await body(request) || {};
    const displayName = cleanText(data.displayName ?? user.display_name,40);
    const bio = cleanText(data.bio ?? user.bio,240);
    const avatarUrl = data.avatarUrl ?? user.avatar_url;
    const coverUrl = data.coverUrl ?? user.cover_url;
    const presence = data.presence ?? user.presence;
    const profileVisibility = data.profileVisibility ?? user.profile_visibility;
    const historyVisibility = data.historyVisibility ?? user.history_visibility;
    if (!displayName || !isSafeImageUrl(avatarUrl) || !isSafeImageUrl(coverUrl) ||
      !["online","away","offline"].includes(presence) ||
      !["public","friends","private"].includes(profileVisibility) ||
      !["public","friends","private"].includes(historyVisibility)) return fail("Data profil tidak valid. Gunakan URL HTTPS dari penyedia gambar yang didukung.");
    await env.DB.prepare(`UPDATE profiles SET display_name=?,bio=?,avatar_url=?,cover_url=?,presence=?,profile_visibility=?,history_visibility=?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?`)
      .bind(displayName,bio,avatarUrl,coverUrl,presence,profileVisibility,historyVisibility,user.id).run();
    const profile = await env.DB.prepare("SELECT user_id,username,friend_tag,display_name,bio,avatar_url,cover_url,presence,profile_visibility,history_visibility FROM profiles WHERE user_id=?").bind(user.id).first();
    return response({ user:profile });
  }

  if (path === "/api/users/search" && request.method === "GET") {
    const tag = cleanText(url.searchParams.get("tag"),40);
    if (tag.length < 3) return response({ users:[] });
    const rows = await env.DB.prepare(`SELECT user_id,username,friend_tag,display_name,bio,avatar_url,presence FROM profiles WHERE friend_tag=? COLLATE NOCASE AND user_id<>? LIMIT 5`).bind(tag,user.id).all();
    return response({ users:rows.results || [] });
  }
  if (path === "/api/friends" && request.method === "GET") {
    const rows = await env.DB.prepare(`SELECT p.user_id,p.username,p.friend_tag,p.display_name,p.bio,p.avatar_url,p.presence
      FROM friendships f JOIN profiles p ON p.user_id=f.friend_id WHERE f.user_id=? ORDER BY p.display_name COLLATE NOCASE`).bind(user.id).all();
    return response({ friends:rows.results || [] });
  }
  if (path === "/api/friend-requests" && request.method === "GET") {
    const rows = await env.DB.prepare(`SELECT r.id,r.status,r.created_at,p.user_id,p.username,p.friend_tag,p.display_name,p.avatar_url
      FROM friend_requests r JOIN profiles p ON p.user_id=r.requester_id
      WHERE r.addressee_id=? AND r.status='pending' ORDER BY r.created_at DESC`).bind(user.id).all();
    return response({ requests:rows.results || [] });
  }
  if (path === "/api/friend-requests" && request.method === "POST") {
    const data = await body(request);
    const tag = cleanText(data?.friendTag,40);
    const target = await env.DB.prepare("SELECT user_id FROM profiles WHERE friend_tag=? COLLATE NOCASE").bind(tag).first();
    if (!target || target.user_id === user.id) return fail("Friend Tag tidak ditemukan.");
    if (await isFriend(env,user.id,target.user_id)) return fail("Kalian sudah berteman.",409);
    const existing = await env.DB.prepare("SELECT id,status FROM friend_requests WHERE requester_id=? AND addressee_id=?").bind(user.id,target.user_id).first();
    if (existing?.status === "pending") return fail("Permintaan sudah dikirim.",409);
    if (existing) await env.DB.prepare("UPDATE friend_requests SET status='pending',created_at=CURRENT_TIMESTAMP WHERE id=?").bind(existing.id).run();
    else await env.DB.prepare("INSERT INTO friend_requests(id,requester_id,addressee_id) VALUES(?,?,?)").bind(crypto.randomUUID(),user.id,target.user_id).run();
    return response({ ok:true },201);
  }
  const requestMatch = path.match(/^\/api\/friend-requests\/([0-9a-f-]+)\/(accept|decline)$/);
  if (requestMatch && request.method === "POST") {
    const [,id,action] = requestMatch;
    const invite = await env.DB.prepare("SELECT requester_id,addressee_id FROM friend_requests WHERE id=? AND addressee_id=? AND status='pending'").bind(id,user.id).first();
    if (!invite) return fail("Permintaan pertemanan tidak ditemukan.",404);
    if (action === "accept") {
      await env.DB.batch([
        env.DB.prepare("UPDATE friend_requests SET status='accepted' WHERE id=?").bind(id),
        env.DB.prepare("INSERT OR IGNORE INTO friendships(user_id,friend_id) VALUES(?,?)").bind(user.id,invite.requester_id),
        env.DB.prepare("INSERT OR IGNORE INTO friendships(user_id,friend_id) VALUES(?,?)").bind(invite.requester_id,user.id)
      ]);
    } else await env.DB.prepare("UPDATE friend_requests SET status='declined' WHERE id=?").bind(id).run();
    return response({ok:true});
  }

  if (path === "/api/dm" && request.method === "GET") {
    const peerId = cleanText(url.searchParams.get("with"),80);
    if (!await isFriend(env,user.id,peerId)) return fail("Pesan privat hanya tersedia untuk teman.",403);
    const rows = await env.DB.prepare(`SELECT m.id,m.sender_id,m.recipient_id,m.body,m.created_at,
      p.display_name,p.friend_tag,p.avatar_url FROM dm_messages m
      JOIN profiles p ON p.user_id=m.sender_id
      WHERE (m.sender_id=? AND m.recipient_id=?) OR (m.sender_id=? AND m.recipient_id=?)
      ORDER BY m.created_at DESC LIMIT 100`).bind(user.id,peerId,peerId,user.id).all();
    return response({messages:(rows.results || []).reverse()});
  }
  if (path === "/api/dm" && request.method === "POST") {
    const data = await body(request);
    const peerId = cleanText(data?.to,80), text = cleanText(data?.body,2000);
    if (!text) return fail("Pesan tidak boleh kosong.");
    if (!await isFriend(env,user.id,peerId)) return fail("Pesan privat hanya tersedia untuk teman.",403);
    const id = crypto.randomUUID();
    await env.DB.prepare("INSERT INTO dm_messages(id,sender_id,recipient_id,body) VALUES(?,?,?,?)").bind(id,user.id,peerId,text).run();
    const msg = await env.DB.prepare("SELECT id,sender_id,recipient_id,body,created_at FROM dm_messages WHERE id=?").bind(id).first();
    return response({message:msg},201);
  }

  if (path === "/api/rooms" && request.method === "GET") {
    const publicRooms = await env.DB.prepare(`SELECT r.id,r.title,r.visibility,r.video_id,r.video_kind,r.created_at,p.display_name AS host_name,
      (SELECT COUNT(*) FROM room_members m WHERE m.room_id=r.id AND m.left_at IS NULL) AS participant_count
      FROM rooms r JOIN profiles p ON p.user_id=r.owner_id
      WHERE r.visibility='public' AND r.closed_at IS NULL ORDER BY r.created_at DESC LIMIT 30`).all();
    const mine = await env.DB.prepare(`SELECT r.id,r.title,r.visibility,r.video_id,r.video_kind,r.created_at,p.display_name AS host_name,
      (SELECT COUNT(*) FROM room_members m WHERE m.room_id=r.id AND m.left_at IS NULL) AS participant_count
      FROM room_members m JOIN rooms r ON r.id=m.room_id JOIN profiles p ON p.user_id=r.owner_id
      WHERE m.user_id=? AND m.left_at IS NULL AND r.closed_at IS NULL ORDER BY r.created_at DESC LIMIT 30`).bind(user.id).all();
    return response({ publicRooms:publicRooms.results || [], myRooms:mine.results || [] });
  }
  if (path === "/api/rooms" && request.method === "POST") {
    const data = await body(request);
    const parsed = parseYouTube(data?.videoUrl);
    const title = cleanText(data?.title,80) || "Watch party";
    const visibility = data?.visibility === "private" ? "private" : "public";
    if (!parsed) return fail("Masukkan tautan YouTube atau YouTube Live yang valid.");
    const id = crypto.randomUUID(), inviteToken = visibility === "private" ? randomHex(24) : "";
    await env.DB.prepare(`INSERT INTO rooms(id,title,owner_id,visibility,invite_token_hash,video_id,video_url,video_kind)
      VALUES(?,?,?,?,?,?,?,?)`).bind(id,title,user.id,visibility,inviteToken ? await sha256(inviteToken) : null,parsed.id,parsed.url,parsed.kind).run();
    await env.DB.prepare("INSERT INTO room_members(room_id,user_id,role) VALUES(?,?,'host')").bind(id,user.id).run();
    await env.DB.prepare("INSERT INTO room_events(room_id,user_id,event_type,payload) VALUES(?,?,'room.created',?)").bind(id,user.id,JSON.stringify({title})).run();
    await env.DB.prepare("INSERT INTO watch_sessions(id,room_id,user_id,video_id) VALUES(?,?,?,?)").bind(crypto.randomUUID(),id,user.id,parsed.id).run();
    return response({room:{id,title,visibility,videoId:parsed.id,videoKind:parsed.kind,videoUrl:parsed.url},inviteToken:inviteToken || null},201);
  }
  if (path === "/api/rooms/search" && request.method === "GET") {
    const q = cleanText(url.searchParams.get("q"),40);
    const rows = await env.DB.prepare(`SELECT id,title,video_id,video_kind FROM rooms WHERE visibility='public' AND closed_at IS NULL AND title LIKE ? ORDER BY created_at DESC LIMIT 20`).bind(`%${q.replace(/[%_]/g,"")}%`).all();
    return response({rooms:rows.results || []});
  }
  const roomMatch = path.match(/^\/api\/rooms\/([0-9a-f-]+)(?:\/(join|leave|close|messages|events|playback|state))?$/);
  if (roomMatch) {
    const [,roomId,action] = roomMatch;
    const room = await env.DB.prepare("SELECT * FROM rooms WHERE id=?").bind(roomId).first();
    if (!room) return fail("Room tidak ditemukan.",404);
    if (!action && request.method === "GET") {
      if (!await roomMember(env,roomId,user.id) && room.visibility === "public" && !room.closed_at) {
        await env.DB.prepare("INSERT OR IGNORE INTO room_members(room_id,user_id,role) VALUES(?,?,'viewer')").bind(roomId,user.id).run();
        await env.DB.prepare("INSERT INTO watch_sessions(id,room_id,user_id,video_id) VALUES(?,?,?,?)").bind(crypto.randomUUID(),roomId,user.id,room.video_id).run();
      }
      if (!await roomMember(env,roomId,user.id)) return fail("Kamu tidak memiliki akses ke room ini.",403);
      const memberRows = await env.DB.prepare(`SELECT p.user_id,p.username,p.friend_tag,p.display_name,p.avatar_url,p.presence,m.role
        FROM room_members m JOIN profiles p ON p.user_id=m.user_id
        WHERE m.room_id=? AND m.left_at IS NULL`).bind(roomId).all();
      const events = await env.DB.prepare("SELECT id,event_type,payload,created_at FROM room_events WHERE room_id=? ORDER BY id DESC LIMIT 50").bind(roomId).all();
      return response({room:{id:room.id,title:room.title,visibility:room.visibility,ownerId:room.owner_id,videoId:room.video_id,videoUrl:room.video_url,videoKind:room.video_kind,playbackState:room.playback_state,playbackSeconds:room.playback_seconds,playbackUpdatedAt:room.playback_updated_at,eventVersion:room.event_version,closed:!!room.closed_at},members:memberRows.results || [],events:(events.results || []).reverse()});
    }
    if (action === "join" && request.method === "POST") {
      if (room.closed_at) return fail("Room sudah ditutup.",410);
      const data = await body(request) || {};
      if (room.visibility === "private") {
        const token = cleanText(data.inviteToken,100);
        if (!token || await sha256(token) !== room.invite_token_hash) {
          if (room.owner_id !== user.id && !await roomMember(env,roomId,user.id)) return fail("Undangan room privat tidak valid.",403);
        }
      }
      await env.DB.prepare("INSERT INTO room_members(room_id,user_id,role) VALUES(?,?,'viewer') ON CONFLICT(room_id,user_id) DO UPDATE SET left_at=NULL").bind(roomId,user.id).run();
      const active = await env.DB.prepare("SELECT id FROM watch_sessions WHERE room_id=? AND user_id=? AND ended_at IS NULL").bind(roomId,user.id).first();
      if (!active) await env.DB.prepare("INSERT INTO watch_sessions(id,room_id,user_id,video_id) VALUES(?,?,?,?)").bind(crypto.randomUUID(),roomId,user.id,room.video_id).run();
      await env.DB.prepare("INSERT INTO room_events(room_id,user_id,event_type,payload) VALUES(?,?,'member.joined','{}')").bind(roomId,user.id).run();
      return response({ok:true});
    }
    const membership = await roomMember(env,roomId,user.id);
    if (!membership) return fail("Kamu tidak memiliki akses ke room ini.",403);
    if (action === "leave" && request.method === "POST") {
      await env.DB.prepare("UPDATE room_members SET left_at=CURRENT_TIMESTAMP WHERE room_id=? AND user_id=?").bind(roomId,user.id).run();
      await env.DB.prepare("UPDATE watch_sessions SET ended_at=CURRENT_TIMESTAMP,duration_seconds=MAX(0,CAST((julianday(CURRENT_TIMESTAMP)-julianday(started_at))*86400 AS INTEGER)) WHERE room_id=? AND user_id=? AND ended_at IS NULL").bind(roomId,user.id).run();
      await env.DB.prepare("INSERT INTO room_events(room_id,user_id,event_type,payload) VALUES(?,?,'member.left','{}')").bind(roomId,user.id).run();
      return response({ok:true});
    }
    if (action === "close" && request.method === "POST") {
      if (room.owner_id !== user.id) return fail("Hanya host yang dapat menutup room.",403);
      await env.DB.prepare("UPDATE rooms SET closed_at=CURRENT_TIMESTAMP WHERE id=?").bind(roomId).run();
      await env.DB.prepare("UPDATE watch_sessions SET ended_at=CURRENT_TIMESTAMP,duration_seconds=MAX(0,CAST((julianday(CURRENT_TIMESTAMP)-julianday(started_at))*86400 AS INTEGER)) WHERE room_id=? AND ended_at IS NULL").bind(roomId).run();
      await env.DB.prepare("INSERT INTO room_events(room_id,user_id,event_type,payload) VALUES(?,?,'room.closed','{}')").bind(roomId,user.id).run();
      return response({ok:true});
    }
    if (action === "messages" && request.method === "GET") {
      const rows = await env.DB.prepare(`SELECT m.id,m.user_id,m.body,m.created_at,p.display_name,p.friend_tag,p.avatar_url
        FROM room_messages m JOIN profiles p ON p.user_id=m.user_id WHERE m.room_id=? ORDER BY m.created_at DESC LIMIT 100`).bind(roomId).all();
      return response({messages:(rows.results || []).reverse()});
    }
    if (action === "messages" && request.method === "POST") {
      const data = await body(request);
      const text = cleanText(data?.body,1000);
      if (!text) return fail("Pesan tidak boleh kosong.");
      const id = crypto.randomUUID();
      await env.DB.prepare("INSERT INTO room_messages(id,room_id,user_id,body) VALUES(?,?,?,?)").bind(id,roomId,user.id,text).run();
      await env.DB.prepare("INSERT INTO room_events(room_id,user_id,event_type,payload) VALUES(?,?,'message.created',?)").bind(roomId,user.id,JSON.stringify({id,body:text})).run();
      return response({ok:true,id},201);
    }
    if (action === "playback" && request.method === "POST") {
      if (room.owner_id !== user.id && membership.role !== "moderator") return fail("Kontrol video hanya untuk host/moderator.",403);
      const data = await body(request);
      const state = data?.state;
      const seconds = Number(data?.seconds);
      if (!["playing","paused","buffering"].includes(state) || !Number.isFinite(seconds) || seconds < 0 || seconds > 86400) return fail("Status playback tidak valid.");
      await env.DB.prepare("UPDATE rooms SET playback_state=?,playback_seconds=?,playback_updated_at=CURRENT_TIMESTAMP,event_version=event_version+1 WHERE id=?").bind(state,seconds,roomId).run();
      const version = await env.DB.prepare("SELECT event_version FROM rooms WHERE id=?").bind(roomId).first();
      await env.DB.prepare("INSERT INTO room_events(room_id,user_id,event_type,payload) VALUES(?,?,'playback.changed',?)").bind(roomId,user.id,JSON.stringify({state,seconds,version:version.event_version})).run();
      return response({ok:true,version:version.event_version});
    }
    if (action === "events" && request.method === "GET") {
      const after = Math.max(0,Number(url.searchParams.get("after") || 0));
      const rows = await env.DB.prepare("SELECT id,event_type,payload,created_at FROM room_events WHERE room_id=? AND id>? ORDER BY id ASC LIMIT 100").bind(roomId,after).all();
      return response({events:rows.results || [],latestId:rows.results?.at(-1)?.id || after});
    }
    if (action === "state" && request.method === "GET") {
      const fresh = await env.DB.prepare("SELECT playback_state,playback_seconds,playback_updated_at,event_version,closed_at FROM rooms WHERE id=?").bind(roomId).first();
      const members = await env.DB.prepare(`SELECT p.user_id,p.display_name,p.friend_tag,p.avatar_url,p.presence,m.role
        FROM room_members m JOIN profiles p ON p.user_id=m.user_id WHERE m.room_id=? AND m.left_at IS NULL`).bind(roomId).all();
      return response({state:fresh,members:members.results || []});
    }
  }

  if (path === "/api/history" && request.method === "GET") {
    const rows = await env.DB.prepare(`SELECT w.id,w.room_id,w.video_id,w.video_title,w.started_at,w.ended_at,
      CASE WHEN w.ended_at IS NULL THEN MAX(0,CAST((julianday(CURRENT_TIMESTAMP)-julianday(w.started_at))*86400 AS INTEGER)) ELSE w.duration_seconds END AS duration_seconds,
      r.title AS room_title FROM watch_sessions w JOIN rooms r ON r.id=w.room_id
      WHERE w.user_id=? ORDER BY w.started_at DESC LIMIT 100`).bind(user.id).all();
    return response({sessions:rows.results || []});
  }
  if (path === "/api/stats" && request.method === "GET") {
    const stats = await env.DB.prepare(`SELECT COUNT(*) AS sessions,
      COALESCE(SUM(CASE WHEN ended_at IS NULL THEN MAX(0,CAST((julianday(CURRENT_TIMESTAMP)-julianday(started_at))*86400 AS INTEGER)) ELSE duration_seconds END),0) AS watch_seconds
      FROM watch_sessions WHERE user_id=?`).bind(user.id).first();
    const friends = await env.DB.prepare("SELECT COUNT(*) AS count FROM friendships WHERE user_id=?").bind(user.id).first();
    return response({sessions:stats?.sessions || 0,watchSeconds:stats?.watch_seconds || 0,friends:friends?.count || 0});
  }

  return fail("Endpoint tidak ditemukan.",404);
}

export default {
  async fetch(request, env) {
    const corsHeaders = cors(request);
    const origin = request.headers.get("Origin");
    if (origin && !corsHeaders["Access-Control-Allow-Origin"]) return fail("Origin not allowed",403);
    if (request.method === "OPTIONS") return new Response(null,{status:204,headers:corsHeaders});
    try {
      const result = await handle(request,env);
      const headers = new Headers(result.headers);
      for (const [key,value] of Object.entries(corsHeaders)) headers.set(key,value);
      return new Response(result.body,{status:result.status,headers});
    } catch (error) {
      console.error(JSON.stringify({event:"api_error",message:error instanceof Error ? error.message : "unknown"}));
      const out = response({error:"Terjadi kesalahan pada server. Coba lagi."},500,corsHeaders);
      return out;
    }
  }
};
