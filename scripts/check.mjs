import assert from "node:assert/strict";
import { readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const workerPath = "apps/api/src/index.js";
const htmlPath = "apps/web/index.html";
const worker = readFileSync(workerPath, "utf8");
const html = readFileSync(htmlPath, "utf8");
const embeddedHtmlMatch = worker.match(/const APP_HTML = ("(?:\\.|[^"])*");/s);
let embeddedHtmlMatches = false;
try {
  embeddedHtmlMatches = !!embeddedHtmlMatch && JSON.parse(embeddedHtmlMatch[1]) === html;
} catch {}

const checks = [
  ["dedicated D1 binding is documented", worker.includes('name:"DB"') || worker.includes('env.DB')],
  ["health endpoint exists", worker.includes('/api/health')],
  ["email/password registration exists", worker.includes('/api/auth/register')],
  ["email/password login exists", worker.includes('/api/auth/login')],
  ["profile update endpoint exists", worker.includes('/api/profile')],
  ["unique Friend Tag lookup exists", worker.includes('/api/users/search')],
  ["friend request endpoint exists", worker.includes('/api/friend-requests')],
  ["private DM endpoint exists", worker.includes('/api/dm')],
  ["room API and membership checks exist", worker.includes('/api/rooms/') && worker.includes('roomMember(env,roomId,user.id)')],
  ["private invite tokens are hashed", worker.includes('invite_token_hash') && worker.includes('await sha256(inviteToken)')],
  ["closed rooms reject further actions", worker.includes('room.closed_at && action !== "leave"')],
  ["room playback events are persisted", worker.includes('playback.changed')],
  ["profile editor exists in UI", html.includes('id="editProfile"') && html.includes('id="editForm"')],
  ["room rendering consumes nested room object", html.includes('renderRoom(S.room)')],
  ["YouTube fallback link exists", html.includes('id="ytFallback"')],
  ["host playback heartbeat exists", html.includes('S.hostBeat=setInterval')],
  ["leaderboard/streak UI is absent", !/leaderboard|streak/i.test(html)],
  ["Worker embedded UI matches apps/web/index.html", embeddedHtmlMatches],
  ["authentication routes use D1-backed throttling", worker.includes("consumeAuthLimit(env.DB") && worker.includes("auth_rate_limits")],
  ["health endpoint performs a real D1 probe", worker.includes("checkDatabase(env.DB)") && worker.includes("SELECT 1 AS healthy")],
  ["watch room uses a single column below 1200px", html.includes("@media(max-width:1200px){\n  .watch-grid{grid-template-columns:minmax(0,1fr)}")],
  ["room chat has a larger scrollable mobile area", html.includes(".room-chat{min-height:440px}") && html.includes(".room-chat .stream{max-height:360px;min-height:260px}")],
  ["room messages display timestamps and preserve reading position", html.includes("msg-meta") && html.includes("nearBottom") && html.includes('aria-live="polite"')],
  ["room chat advertises automatic refresh cadence", html.includes("Menghubungkan realtime") && html.includes("cadangan polling aktif")],
  ["friend DM has WhatsApp-style incoming/outgoing bubbles", html.includes("dm-bubble") && html.includes(".dm-bubble.mine") && html.includes("dm-bubble-meta")],
  ["friend DM includes contact search and selected profile header", html.includes('id="dmFilter"') && html.includes("dm-header-person")],
  ["friend DM has day separators and message timestamps", html.includes("dm-day") && html.includes("toLocaleTimeString")],
  ["friend DM mobile contacts and chat stack responsively", html.includes(".dm-friend-list{display:flex;flex:1;flex-direction:column;gap:2px;overflow-x:hidden") && html.includes(".dm-shell.is-chat-open .dm-window{display:flex;flex:1;height:min(70dvh,760px);min-height:62dvh}")],
  ["friend DM keeps reading position during polling", html.includes("if(nearBottom)stream.scrollTop=stream.scrollHeight")],
  ["friend DM composer has anti-double-submit protection", html.includes("send.disabled=true;") && html.includes("finally{if(send.isConnected)send.disabled=false;")],
  ["session heartbeat and room invite migrations are present", worker.includes("last_seen_at") && worker.includes("room_invites")],
  ["presence heartbeat endpoint authenticates the current session", worker.includes("/api/presence/heartbeat") && worker.includes("token_hash=? AND user_id=?")],
  ["friends list derives online state from a fresh heartbeat", worker.includes("last_seen_at>=datetime('now','-30 seconds')")],
  ["room invite send validates friendship, fresh presence and room membership", worker.includes("Hanya peserta room yang dapat mengundang teman.") && worker.includes("Teman ini sedang tidak online.") && worker.includes("await isFriend(env,user.id,inviteeId)")],
  ["room invite responses are private to the invited recipient", worker.includes("i.invitee_id=? AND i.status='pending'") && worker.includes("/respond$/")],
  ["room invite accept adds membership without requiring a share token", worker.includes("INSERT INTO room_members(room_id,user_id,role)") && worker.includes("via','room_invite")],
  ["incoming room invites are polled while authenticated", html.includes("setInterval(pollRoomInvites,3000)") && html.includes("/room-invites")],
  ["room member can open a friend picker and send invitations in-app", html.includes('id="inviteFriends"') && html.includes("openRoomInviteDialog") && html.includes("＋ Undang teman")],
  ["invitee has explicit accept and decline actions", html.includes("respondToRoomInvite(invite,\"accept\")") && html.includes("respondToRoomInvite(invite,\"decline\")")],
  ["online status is refreshed by the app heartbeat", html.includes("setInterval(()=>presenceHeartbeat().catch(()=>{}),15000)")],
  ["developer credit links to Narevv YouTube channel", html.includes("https://www.youtube.com/@narevvsky")],
  ["room invitation control is visible in every joined room", html.includes('id="inviteFriends" class="btn primary">＋ Undang teman online</button>')],
  ["room invitation endpoints require membership rather than room ownership", worker.includes('if (!(await roomMember(env,roomId,user.id))) return fail("Hanya peserta room yang dapat mengundang teman.",403)') && worker.includes('if (!(await roomMember(env,roomId,user.id))) return fail("Hanya peserta room yang dapat melihat undangan yang dikirimnya.",403)')],
  ["mobile message list and selected chat are separate views", html.includes('.dm-shell:not(.is-chat-open) .dm-window{display:none}') && html.includes('.dm-shell.is-chat-open .dm-sidebar{display:none}') && html.includes('id="dmBack"')],
  ["developer page is reachable from the main navigation", html.includes('data-screen="about"') && html.includes('if(S.screen==="about")about()') && html.includes("function about()")],
  ["room action controls wrap on mobile", html.includes(".room-actions{display:flex;align-items:center;justify-content:flex-end;gap:7px;flex-wrap:wrap;min-width:0}") && html.includes(".room-actions{width:100%;justify-content:flex-start}")],
  ["current user API exposes user_id for own-message alignment", worker.includes("u.id AS user_id")],
  ["DM bubbles display sender names and compare IDs consistently", html.includes("dm-bubble-sender") && html.includes("dm-sender-avatar") && html.includes("String(m.sender_id)===String(S.me.user_id||S.me.id)")],
  ["DM sticker catalogue, picker and typed sticker API are wired", html.includes("const DM_STICKERS=") && html.includes("dmStickerPanel") && html.includes('type:"sticker"') && worker.includes("DM_STICKERS") && worker.includes("sticker_id")],
  ["DM list shows latest message previews and timestamps", worker.includes("last_message_at") && html.includes("dm-preview") && html.includes("last_message_sender_id")],
  ["presence disconnect is sent on pagehide and freshness is bounded", worker.includes("/api/presence/disconnect") && html.includes('addEventListener("pagehide",disconnectPresence)') && worker.includes("-30 seconds")],
  ["DM read receipt schema and endpoints are wired", worker.includes("read_at") && worker.includes("unread_count") && worker.includes("markedReadCount")],
  ["DM renders unread badges and sent/read ticks", html.includes("dm-unread-count") && html.includes("Dibaca") && html.includes("Terkirim") && html.includes("✓✓")],
  ["presence refreshes when a tab resumes or reconnects", html.includes('document.addEventListener("visibilitychange"') && html.includes('window.addEventListener("online",resumePresence)') && html.includes("function resumePresence()")],
  ["Live has a manual in-room reconnect path for ended and error signals", html.includes("function retryLivePlayback()") && html.includes("showLiveReconnect") && html.includes("Coba sambungkan Live")],
  ["RoomHub Durable Object is exported with a constrained broadcast allowlist", worker.includes("export class RoomHub") && worker.includes("Unsupported room event") && worker.includes("this.ctx.getWebSockets()")],
  ["room WebSocket endpoint validates active membership and the wt.v1 protocol", worker.includes("action === \"socket\"") && worker.includes("if (!membership)") && worker.includes("protocols.includes(\"wt.v1\")")],
  ["room event writes are broadcast best-effort through ROOM_HUB", worker.includes("async function notifyRoom") && worker.includes("env.ROOM_HUB.idFromName(roomId)") && worker.includes("notifyRoom(env,roomId,\"message.created\"")],
  ["WebSocket upgrades pass through the Worker response wrapper", worker.includes("if (result.status === 101) return result")],
  ["room UI has reconnecting WebSocket and DB polling fallback", html.includes("function connectRoomSocket()") && html.includes("setRoomPollInterval(1600)") && html.includes("setRoomPollInterval(10000)")],
  ["live playback avoids absolute seeks and false ended transitions", html.includes('S.room?.videoKind==="live"') && html.includes("if(!isLive&&Math.abs") && html.includes("showLiveReconnect")],
  ["friend activity is served only by an authenticated friends endpoint", worker.includes('path === "/api/friends/activity"') && worker.includes("const user = await currentUser(request,env)")],
  ["friend activity SQL respects history privacy and excludes private rooms", worker.includes("FRIEND_ACTIVITY_SQL") && worker.includes("p.history_visibility IN ('public','friends')") && worker.includes("r.visibility='public'")],
  ["current watch activity requires active room membership and fresh session heartbeat", worker.includes("rm.left_at IS NULL") && worker.includes("s.last_seen_at>=datetime('now','-30 seconds')")],
  ["activity navigation, feed rendering and private-room notice are present", html.includes('data-screen="activity"') && html.includes("function friendActivity()") && html.includes("loadFriendActivity") && html.includes("room privat tidak pernah ditampilkan")],
  ["activity video links use the validated YouTube video ID", html.includes("activity-video") && html.includes("https://www.youtube.com/watch?v=") && html.includes("^[A-Za-z0-9_-]{11}$")],
  ["room chat retains the draft until API acceptance and prevents duplicate sends", html.includes("async function sendRoom(e)") && html.includes("send.disabled=true") && html.includes("input.value.trim()===body") && html.includes("send?.isConnected")],
  ["public room auto-join is idempotent and broadcasts a member.joined event", worker.includes("PUBLIC_ROOM_MEMBERSHIP_UPSERT_SQL") && worker.includes("if(newlyJoined)") && worker.includes('notifyRoom(env,roomId,"member.joined"')],
  ["Friend Tag search enforces profile visibility for non-friends", worker.includes("FRIEND_TAG_SEARCH_SQL") && worker.includes("p.profile_visibility='public'") && worker.includes("FROM friendships f WHERE f.user_id=? AND f.friend_id=p.user_id")],
  ["shared profile stats and history never expose private-room sessions", worker.includes("PROFILE_HISTORY_STATS_SQL") && worker.includes("PROFILE_HISTORY_SQL") && worker.includes("r.visibility='public'") && worker.includes("isOwnProfile?1:0")],
  ["stale watch sessions close only after ten minutes without any live account session", worker.includes("FINALIZE_STALE_WATCH_SESSIONS_SQL") && worker.includes("datetime('now','-10 minutes')")],
  ["room detail reload recreates a missing active watch session for authorized members", worker.includes("await finalizeStaleWatchSessions(env.DB,user.id)") && worker.includes("ENSURE_ACTIVE_WATCH_SESSION_SQL") && worker.includes("ensureActiveWatchSession(env.DB,roomId,user.id,room.video_id)") && worker.includes("INSERT INTO watch_sessions(id,room_id,user_id,video_id)")],

  ["global light/dark mode is persistent and accessible", html.includes('id="uiThemeToggle"') && html.includes("function applyUiTheme") && html.includes('localStorage.setItem("wt_ui_theme"') && html.includes(':root[data-ui-theme="dark"]')],
  ["DM header actions use visible SVG icons rather than text glyphs", html.includes('aria-label="Cari pesan"') && html.includes("<svg viewBox=") && html.includes("dm-header-actions svg")],
  ["Bingo Nobar has a 3x3 card, room-scoped persistence and share-to-chat action", html.includes("function openWatchBingo") && html.includes("wt_bingo_") && html.includes("watch-bingo-grid") && html.includes('id="shareBingo"') && html.includes('api("/rooms/"+S.room.id+"/messages"')],
  ["room theme colors cover the player caption and chat composer", html.includes(".player-caption{background:#fffaf2") && html.includes(".room-chat .compose{background:#f1e8da")],
  ["dashboard first room is highlighted as the featured room", html.includes(".dashboard-room-grid .card:first-child") && html.includes("ROOM PILIHAN")],
  ["new modern font families are loaded", html.includes("family=Manrope") && html.includes("Plus Jakarta Sans")],

  ["auth modal stays scrollable and avoids centering jumps on mobile", html.includes('#auth.auth-overlay{overflow-y:auto') && html.includes('place-items:safe center') && html.includes('max-height:560px')],
  ["Android keyboard resizes the viewport and auth inputs use a readable size", html.includes('interactive-widget=resizes-content') && html.includes('#auth .field input{min-height:47px;padding:12px;font-size:16px')],
  ["login does not enforce registration password minimum length", html.includes('password.minLength=reg?10:0') && html.includes('authMode(false);')],

  ["private DM messages never flex-shrink inside long scroll histories", html.includes(".dm-stream>.dm-bubble{flex:0 0 auto") && html.includes(".dm-stream>.dm-day{flex:0 0 auto") && html.includes("min-height:max-content")],

  ["Google OAuth endpoint validates ID tokens and one-time nonce", worker.includes('/api/auth/google/nonce') && worker.includes('claims.nonce!==expectedNonce') && worker.includes('crypto.subtle.verify') && worker.includes('/api/auth/config')],
  ["Google identity migration is additive and included in test D1 fixtures", readFileSync("apps/api/migrations/0007_google_oauth_accounts.sql","utf8").includes("CREATE TABLE IF NOT EXISTS oauth_accounts") && readFileSync("tests/helpers/in-memory-d1.mjs","utf8").includes("0007_google_oauth_accounts.sql")],
  ["Google Sign-In browser flow sends server nonce and calls secure backend", html.includes('api("/auth/google/nonce")') && html.includes('nonce:nonceData.nonce') && html.includes('api("/auth/google"')],
  ["Google sign-in never trusts browser-supplied identity fields", worker.includes('verifyGoogleIdToken(data.credential,clientId,expectedNonce)') && worker.includes('resolveGoogleUser(env,identity)')],
  ["Ending Prediction mini-game is interactive, room-scoped and shareable", html.includes("function openEndingPrediction") && html.includes("wt_ending_prediction_") && html.includes('id="roomPredictionToggle"') && html.includes('api("/rooms/"+S.room.id+"/messages"')],
  ["global typography uses Manrope body and Plus Jakarta Sans headings", html.includes('html,body{font-family:"Manrope"') && html.includes('h1,h2,h3,h4,.brand') && html.includes('"Plus Jakarta Sans"')],


  ["Manrope is the active body font and Plus Jakarta Sans is used for display headings", html.includes('html,body,button,input,textarea,select{font-family:"Manrope"') && html.includes('h1,h2,h3,.brand,.sidebar .brand')],
  ["private chat has six selectable bubble shapes", html.includes("const DM_BUBBLE_STYLES=[") && ["whatsapp","soft","cloud","comic","minimal","capsule"].every(id=>html.includes('id:"'+id+'"')) && html.includes("function applyChatBubbleStyle")],
  ["private chat icebreaker cards seed the draft without auto-sending", html.includes("function openDmIcebreakers") && html.includes("ANTI CHAT KAKU CLUB") && html.includes('input.value=DM_ICEBREAKER_PROMPTS[index]')],
  ["Google sign-in requests a server nonce before initializing GIS", html.includes('api("/auth/google/nonce")') && html.includes("nonce:nonceData.nonce") && html.includes("google.accounts.id.initialize")],
  ["Google login backend verifies RS256 signature, audience, issuer, expiry and nonce", worker.includes("crypto.subtle.verify") && worker.includes("Google token audience mismatch") && worker.includes("Google token issuer mismatch") && worker.includes("claims.nonce!==expectedNonce") && worker.includes("Google token expired")],
  ["Google login requires a verified email and uses stable provider subject", worker.includes("claims.email_verified") && worker.includes("provider_user_id") && worker.includes("oauth_accounts")],
  ["Google identity is protected against multiple accounts linking the same Google identity", worker.includes("idx_oauth_accounts_provider_user") || readFileSync("apps/api/migrations/0008_unique_oauth_account_per_user.sql","utf8").includes("UNIQUE INDEX")],
  ["Google OAuth account links are limited to one Google identity per Watch Together account", readFileSync("apps/api/migrations/0008_unique_oauth_account_per_user.sql","utf8").includes("UNIQUE INDEX IF NOT EXISTS idx_oauth_accounts_provider_user") && readFileSync("tests/helpers/in-memory-d1.mjs","utf8").includes("0008_unique_oauth_account_per_user.sql")],
  ["Metered TURN ICE endpoint is authenticated and rate-limited", worker.includes('path==="/api/rtc/ice-servers"') && worker.includes('env.METERED_TURN_API_KEY') && worker.includes('enforceUserActionLimit(env.DB,user.id,"rtc-ice-servers",12,600') && worker.includes('/api/v1/turn/credentials')],
  ["Room audio loads TURN ICE servers before creating room peers", html.includes("async function loadRoomRtcConfig()") && html.includes('api("/rtc/ice-servers")') && html.includes("await loadRoomRtcConfig();") && html.includes("new RTCPeerConnection(ROOM_RTC_CONFIG)")],
];

let failed = 0;
for (const [label, ok] of checks) {
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}`);
  if (!ok) failed++;
}

function syntaxCheck(source, label) {
  const file = join(tmpdir(), `watch-together-${process.pid}-${Math.random().toString(16).slice(2)}.mjs`);
  try {
    writeFileSync(file, source, "utf8");
    const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
    const ok = result.status === 0;
    console.log(`${ok ? "PASS" : "FAIL"}  JavaScript syntax: ${label}`);
    if (!ok) {
      if (result.stdout) process.stdout.write(result.stdout);
      if (result.stderr) process.stderr.write(result.stderr);
      failed++;
    }
  } finally {
    try { unlinkSync(file); } catch {}
  }
}

syntaxCheck(worker, "Cloudflare Worker");
const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
  .map(match => match[1])
  .filter(source => source.trim().length > 0);
assert.ok(scripts.length > 0, "No inline JavaScript found in web app");
scripts.forEach((source, index) => syntaxCheck(source, `web app inline script ${index + 1}`));

console.log(`\\n${checks.length + scripts.length + 1 - failed} passed, ${failed} failed.`);
if (failed) process.exit(1);
