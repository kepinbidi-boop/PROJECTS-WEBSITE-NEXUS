# Watch Together

Watch Together adalah aplikasi watch-party sosial untuk menonton video YouTube dan siaran YouTube Live bersama teman dalam room yang sama.

## Status
- Tahap: beta online; backend API dasar dan perlindungan percobaan autentikasi dan health probe D1 sudah diterapkan, tetapi belum siap rilis publik.
- Branch kerja: `watch-together` pada repository ini.
- Aplikasi dan API saat ini dihidangkan dari Cloudflare Worker: `https://watch-together-api.nexus-tav-online.workers.dev/`.
- Database terpisah: Cloudflare D1 `watch-together-db` (APAC).
- Netlify `watch-together-nl4j` masih menyimpan prototipe awal dan belum tersambung langsung ke branch GitHub ini.
- Registrasi/login/logout, penyimpanan bio profil, permintaan teman + penerimaan, DM dua arah, pembuatan room privat, penolakan akses tanpa token, dan masuk memakai token undangan telah diuji secara berurutan dengan akun QA.
- GitHub Actions checks, 5 tes perilaku pembatas autentikasi, dan 2 live HTTP smoke checks lulus (run #19, commit `4a4645c`).
- D1 migration `0002_auth_rate_limits.sql` sudah diterapkan; Worker versi 12 aktif pada 100% traffic. Uji browser untuk lockout autentikasi, playback YouTube dan sinkronisasi dua perangkat tetap dibutuhkan.

## Arah produk
Antarmuka menggabungkan pola navigasi sosial ala Discord dengan pengalaman menonton sinematik ala Netflix. Prioritasnya adalah video, teman, room, dan percakapan; bukan gamifikasi.

## Fitur sasaran
- Akun email/password serta Google sign-in setelah konfigurasi OAuth tersedia.
- Profil personal: avatar, cover, bio, Friend Tag, status, pengaturan privasi.
- Friend Tag, permintaan pertemanan, daftar teman, dan profil teman.
- Pesan pribadi satu lawan satu.
- Public room dan private room dengan undangan.
- YouTube dan YouTube Live melalui embedded player.
- Sinkronisasi play, pause, dan seek sejauh diizinkan oleh YouTube Player API dan kondisi jaringan.
- Chat room, daftar peserta, serta riwayat dan statistik sesi nobar yang berasal dari aktivitas nyata.
- Tanpa leaderboard dan streak.

## Batas integrasi YouTube
Tidak semua video mengizinkan pemutaran melalui embed. Ketersediaan playback juga dapat dipengaruhi pembatasan pemilik video, usia, wilayah, status login, atau kebijakan YouTube. Sinkronisasi mengirimkan status/perintah pemutar, bukan menjamin setiap perangkat memiliki posisi playback identik pada setiap saat.

## Live endpoints
- App: `https://watch-together-api.nexus-tav-online.workers.dev/`
- Health check: `https://watch-together-api.nexus-tav-online.workers.dev/api/health`

## Source layout
- `apps/web/index.html`: responsive Watch Together UI.
- `apps/api/src/index.js`: Cloudflare Worker API and UI entrypoint.
- `apps/api/migrations/0001_initial.sql`: schema D1.
- `apps/api/README.md`: backend setup and known limitations.

## Continuous integration
- GitHub Actions: [Watch Together checks](https://github.com/kepinbidi-boop/PROJECTS-WEBSITE-NEXUS/actions/workflows/watch-together-checks.yml).
- Latest verified result: run #3 passed on commit `8ff31b6`.

## Struktur dokumentasi
- `docs/PRODUCT_SPEC.md`: spesifikasi produk, UI, dan perilaku fitur.
- `docs/QA_CHECKLIST.md`: checklist penerimaan dan hasil pengujian aktual.

## Prinsip keamanan
Jangan commit API key, token, password, atau credential. OAuth, database, dan layanan real-time harus menggunakan konfigurasi server/environment yang benar. Jangan tampilkan data demo seolah-olah berasal dari pengguna nyata.

## Latest security update — 2026-12-23
- Authentication throttling is deployed in Worker version 7 (100% traffic).
- D1 table `auth_rate_limits` and its index were created without modifying existing account or session data.
- CI run #13 passed: 19 static/syntax checks and 5 behavior tests.
- Remaining verification: exercise HTTP 429 and Retry-After on the live service, then run multi-device YouTube playback QA.

- Live smoke test dari GitHub runner mengonfirmasi halaman utama HTTP 200 dan `/api/health` HTTP 200 dengan `database: connected` setelah deployment Worker versi 7.

- Health endpoint versi 2 menjalankan `SELECT 1` ke D1 dan baru melaporkan `database: connected` bila query berhasil; kegagalan query menghasilkan HTTP 503.

- Perbaikan lifecycle room/player sudah diterapkan: polling room tidak lagi menghancurkan player yang baru dibuat, dan player lama dibersihkan sebelum room baru dirender.
- CI run #32: 22 static/syntax checks dan 8 behavior tests lulus; live HTTP smoke checks juga lulus sebelum deployment versi 9.

- Worker versi 10 juga memuat hardening tipe parameter D1 dengan CAST eksplisit pada SQL rate-limit. Uji D1 langsung dengan bucket sementara lulus dan bucket dibersihkan setelah pengujian.

## Playback synchronization update — 2026-12-23
- Guests joining while a host is already playing now estimate the current position using the room's server playback timestamp.
- Playback events use their server-created timestamp to compensate for polling/network delay.
- Player load callbacks carry a generation ID; callbacks and fallback timers from a previous room are ignored after room teardown.
- Worker version 12 is active at 100% traffic. GitHub Actions run #46 passed 22 static/syntax checks and 13 behavior tests, plus the two live HTTP smoke checks.
- This is not yet proof of actual YouTube playback or simultaneous two-device synchronization; those still need browser-level E2E verification.

## Mobile watch-room update — 2026-12-23
- Worker version 13 is active at 100% traffic.
- At widths up to 1200px, the watch room uses a single-column layout: full-width video first, room chat below it. This prevents the chat column from being clipped on phones and small tablets.
- Room chat now shows message timestamps, uses a polite live region, and preserves the reader's scroll position when they are browsing older messages.
- The chat refresh cadence is approximately 1.6 seconds through the existing room-event polling.
- GitHub Actions run #65 passed the static/syntax, behavior, and live HTTP checks before deployment.
- The project owner manually confirmed that standard YouTube videos and YouTube Live play on their phone. Watching together with another account/device still needs a real two-person test.

## Direct messages redesign — 2026-12-23
- Friend-to-friend DM now uses a WhatsApp-inspired dark conversation layout with incoming/outgoing bubbles, green outgoing messages, contact avatars, and a dedicated conversation header.
- Contacts can be filtered by display name or Friend Tag.
- Messages are grouped by day and show local send time.
- The message pane preserves the reader's scroll position while polling for new messages.
- The composer prevents duplicate submissions and keeps the draft if sending fails.
- Mobile layout places a horizontal contact strip above a full-width conversation pane.
- Worker version 14 is active at 100% traffic with the same dedicated D1 binding.
- CI run #74 passed 32 static/source checks, 18 behavior tests, and live HTTP smoke checks before the Worker upload.
- The DM UI's actual multi-account send/receive flow has not yet been independently browser-tested; the API and message storage path were left unchanged.

## Live social invitations — 2026-12-23
- Worker version 15 is deployed at 100% traffic. The dedicated Watch Together D1 binding is unchanged.
- Friend presence is now based on a per-session heartbeat every 20 seconds. A session is considered freshly online for up to 120 seconds after its last heartbeat; users can still manually set Away or Offline.
- The host can open **Undang teman online**, filter friends by name/Friend Tag, and send an in-app room invitation without sharing a link.
- The invitee receives a website overlay with **Terima & masuk** or **Tolak**. Accepting adds the invitee to the room and creates their watch session, including for private rooms, without a share URL.
- Invitations expire after 2 minutes; duplicate pending invites are not re-sent; only the room host can invite accepted friends who are currently online; each host is limited to 20 invites/minute.
- The online inbox is near-real-time through 3-second polling, not WebSocket push. Presence heartbeat is sent every 20 seconds.
- GitHub Actions run #93 passed 43 source/static/syntax checks, 26 behavior tests, and live homepage/health smoke checks.
- A separate live two-account E2E run passed friend setup, online detection, offline-invite rejection, pending invite receipt, decline, accept, and entry into a private room without a link.
- E2E temporary accounts, rooms, invitations, and the temporary login-rate-limit bucket were deleted and verified absent after the run.

## Developer
Watch Together is developed under the **Narevv** name. The in-app footer includes a message of appreciation and a link to the developer's YouTube channel: https://www.youtube.com/@narevvsky.

## Member invitations, mobile messaging and developer page — 2026-12-23
- Cloudflare Worker version 17 is deployed at 100% traffic on the dedicated Watch Together D1 database.
- Invitation creation and sent-invite status lookup are now scoped to any current room member, not only the room owner. Each member may invite their own accepted friends who are currently Online; sent-invite status is scoped to the requesting inviter.
- Only the room host retains the room-close action. All room participants see the explicit primary action “Undang teman online”; share-link copying is labelled as an alternative.
- Live three-account E2E passed: the host invited a guest; the guest accepted and joined a private room; a third account became the guest's friend but not the host's friend; the guest (non-host room member) sent an in-app invite to the third account; the third account accepted and opened the same private room without a URL. The host was correctly blocked from inviting a stranger.
- Mobile DM now uses two WhatsApp-style screens: a full-width vertical contact list, then a full conversation with a back-to-list control. The desktop two-pane layout remains.
- A first-class “Tentang developer” navigation page identifies Narevv and links to https://www.youtube.com/@narevvsky.
- Room actions now wrap on narrow screens rather than compressing or overflowing.
- Main CI run #120 passed 47 source/static/syntax checks, 36 behavior tests, and live homepage/health smoke tests. A separate live three-account invitation E2E run passed.
- QA users, rooms, invite rows, memberships, watch sessions, and the temporary registration rate-limit bucket were deleted and verified at zero after the E2E test.
- Invitation delivery remains near-real-time polling (~3 seconds), not WebSocket push. Manual visual verification of the latest mobile layout on physical phones is still recommended.

## Final update — 2026-12-23, Worker v18
- Worker v18 is now the 100% production deployment, with the dedicated Watch Together D1 binding unchanged.
- The room header has an explicit primary “Undang teman online” action for all room members; “Salin link alternatif” is secondary. Room action buttons have a responsive flex-wrap layout.
- The member-scoped direct invite API, WhatsApp-style mobile DM list/chat navigation, and Narevv developer page are included in this deployment.
- Final CI run #130: 48 static/source/syntax checks passed, 37 behavior tests passed, and the live homepage + health endpoint smoke tests passed.
- Separate three-account E2E passed, including a non-host member inviting their own friend to a private room without a share URL. QA data and the test registration rate-limit bucket were removed and verified absent.

## Follow-up UX and presence — 2026-12-24
- DM bubble sender identity is now stronger: avatar + sender label on every message, current-user label “Kamu · [display name]”, other participant display name, sent tick, and WhatsApp-like right/left alignment.
- Presence online freshness was tightened from 60 to 30 seconds in friend search/list queries; heartbeat remains 15 seconds. This shortens stale-online display after a tab is closed or connection drops.
- The updated web HTML is verified byte-for-byte identical to the Worker APP_HTML bundle.
- Cloudflare Worker version 20 is active at 100% traffic with the dedicated D1 binding unchanged.
- Public homepage and health endpoint were fetched successfully; health reports database connected. A browser-authenticated visual check of DM bubbles on a logged-in account is still pending.
- Existing built-in sticker picker and YouTube Live ENDED guard remain in source.

## Messaging reliability and Live recovery — 2026-12-24
- Added nullable `dm_messages.read_at` plus an unread lookup index. Existing messages were backfilled with `read_at=created_at` so historical chat does not appear as new/unread; all 26 existing messages were preserved.
- Opening a DM marks only incoming messages from that selected friend as read. Sender sees ✓ while sent and ✓✓ once the recipient opens that conversation. Friend list shows unread message counts.
- Presence is refreshed immediately when the browser tab becomes visible, regains focus, or network connectivity returns; the existing pagehide disconnect and 30-second freshness window remain.
- YouTube Live errors/ENDED signals offer an in-room reconnect control and a YouTube fallback link. Host-side Live embed errors publish buffering state to all room participants; the room itself remains active.
- D1 migration 0005 has been applied and verified. The updated Worker bundle includes the matching web HTML; production deployment is being held for the final passing CI snapshot.

## Production release — Worker v21 — 2026-12-24
- DM read receipts are live: opening a conversation marks only received messages from that friend as read; outgoing messages display ✓ until read and ✓✓ after the recipient opens the conversation.
- Friend conversations display per-friend unread counts. The count is directional (messages from that friend to the current user), and clears on opening the conversation.
- Read receipt migration 0005 is deployed. Existing 26 messages were marked as historical/read using their original created_at timestamp; no body or original timestamp was changed. Production query confirms 26 messages remain and zero pre-existing unread rows were created.
- Presence heartbeat is refreshed on tab visibility resume, focus and network reconnection; the 30-second freshness rule remains.
- YouTube Live ended/embed errors keep the room open, show an in-room reconnect button and preserve a YouTube fallback. Host-side Live errors publish buffering to the room.
- CI run #186 passed 58 static/source checks, 61 behavior tests, and both live HTTP smoke checks. The public homepage returns HTTP 200; health returns HTTP 200 with database connected.
- Worker v21 is deployed at 100% traffic with the dedicated Watch Together D1 binding unchanged. Frontend and embedded Worker HTML were verified byte-identical before upload.
- A dedicated authenticated two-user live read-receipt test was not run; interaction coverage is from the isolated SQLite/API source tests plus production health verification.

## Room realtime release — Worker v23 — 2026-12-24
- Added a SQLite-backed Durable Object class RoomHub with the ROOM_HUB binding and migration tag v1. The binding is dedicated to Watch Together and leaves the existing D1 database binding unchanged.
- Authenticated room members can open /api/rooms/:id/socket. Session bearer tokens are passed only via the WebSocket subprotocol; the token is never placed in the URL. The API validates the current session and active room membership before proxying the upgrade.
- RoomHub broadcasts persisted room events to connected viewers: message.created, playback.changed, member.joined, member.left and room.closed. Client-to-server messages are limited to ping/pong; arbitrary client commands close with policy code 1008.
- When WebSocket is open, event polling becomes a slower safety check (10 seconds) and member polling backs off to 15 seconds. When disconnected, the client restores 1.6-second event polling and 5-second member polling, then retries the socket with bounded exponential backoff.
- D1 remains the source of truth for messages, playback state, room membership and event history. Durable Object state is used for live connections only.
- Worker v23 is deployed at 100% traffic with D1 and ROOM_HUB bindings. The latest web HTML was verified byte-identical to the APP_HTML embedded in the Worker.
- CI run #203 passed 63 source/static checks, 67 behavior tests and three live smoke checks: homepage HTTP 200, anonymous room-socket request HTTP 401, and health HTTP 200 with D1 connected.
- Limitation: an authenticated, two-device browser WebSocket E2E was not run in this release. Live socket handshake and cross-client delivery still require a logged-in room test; polling fallback remains active meanwhile.
- Next planned social upgrade: private-message search and emoji reactions, followed by a privacy-aware friend watch-activity panel.

## Friend watch activity — watch-together
- Added a dedicated **Aktivitas teman** screen with one latest eligible activity per friend, limited to the last seven days.
- The API only reads friends connected to the authenticated user and whose history_visibility is public or friends.
- Activities from private rooms are excluded regardless of a user's history setting. A currently watching row also requires an unended watch session, active room membership, and a fresh session heartbeat (30 seconds).
- The endpoint returns a bounded result set (1–30 rows) and does not expose room IDs, invite tokens, session tokens, email addresses, or private messages.
- No database migration is required. The branch keeps the editable web source and Worker-embedded HTML byte-identical.
- Release gate: run automated CI, authenticated multi-account privacy tests, and physical mobile QA before deployment. Production Worker and D1 were not changed by the development branch.

## Additional audit fixes — watch-together
- Friend Tag lookup now follows profile visibility: non-friends cannot retrieve bio/avatar from friends-only or private profiles.
- Shared profile statistics and history now exclude sessions from private rooms; account owners still see their complete personal history.
- Room detail reloads create a fresh watch session for an existing authorized member when no active session remains.
- Stale open watch sessions are finalized before personal history/stat queries after ten minutes without any valid recent account-session heartbeat. This prevents abandoned sessions from increasing watch-time indefinitely while allowing multi-session accounts to remain active.

- Room-session restoration uses a single conditional INSERT so repeated room-detail requests do not create duplicate active watch sessions.


## Direct-message search and emoji reactions

The `watch-together` development branch now includes:
- Friend-scoped direct-message search using literal text matching, capped at 50 results.
- Older search-result navigation with a bounded message-history window and continued polling.
- Persistent allowlisted emoji reactions for text messages and stickers.
- Reaction counts and the current user's reaction state in the conversation response.
- Regression coverage for SQL migration, privacy checks, bounded history, reaction aggregation and mobile UI hooks.

The additive migration is `apps/api/migrations/0006_dm_message_reactions.sql`. It must be applied to the dedicated `watch-together-db` before any Worker deployment that uses reactions. No production migration or Worker deployment has been performed.


## Worker API integration tests — watch-together

The CI suite now imports the actual Cloudflare Worker entrypoint and sends HTTP requests to it using an isolated in-memory SQLite database with migrations 0001–0006 applied. It does not contact or write to production D1.

The six integration scenarios cover:
- Registration, login, authenticated identity and logout.
- Two-account friend requests, DM send/receive, read receipts, bounded search and allowlisted emoji reactions, including non-friend access denial.
- Public-room auto-join idempotency, room chat persistence, playback event delivery, and private-room access control.
- Per-account DM throttling: 30 writes pass, the 31st receives HTTP 429 and is not persisted.
- Profile visibility, shared history privacy and the friend activity feed's private-room exclusion.
- In-app invitation delivery and acceptance for a private room.

GitHub Actions run #248 passed on 2026-12-25 with 100/100 Node tests, zero failures, and live homepage/health/socket smoke checks. These are real Worker API integration tests, but they are not a substitute for two physical browsers, real WebSocket delivery, YouTube playback synchronization, or Android device QA.


## Local browser UI verification — watch-together

A separate GitHub Actions workflow starts the actual Worker locally with a fresh in-memory SQLite D1 database, then opens two independent Chromium browser contexts: a desktop host and a mobile guest (390 × 844).

Run #6 passed on 2026-12-25. It drove the real UI through:
- Registration for both accounts using the browser forms.
- Friend search, request and acceptance across the two sessions.
- DM send/receive, search-result navigation and persistent emoji reaction.
- Public watch-room creation through the UI and auto-join from the mobile browser.
- Room chat in both directions through the database polling fallback.
- No horizontal overflow on the 390px mobile DM and room layouts.

This is automated local browser QA; it does not prove physical Android rendering, real Durable Object WebSocket delivery, or YouTube player playback synchronization. No production test accounts, rooms or messages are created by this workflow.
