# Watch Together — QA Checklist

Mark a check only after testing the deployed preview with real browser sessions. A static mockup or local fixture does not count as a pass.

## Build and deployment
- [ ] Production build completes without TypeScript or bundler errors.
- [x] Worker root URL and health endpoint load over HTTPS (HTTP 200).
- [ ] Refreshing a nested route does not return a 404.
- [ ] No uncaught console errors during primary flows.
- [ ] Mobile layout works at narrow viewport widths.

## Authentication
- [x] Register with a new email.
- [ ] Reject invalid email and weak/invalid credentials with useful feedback.
- [x] Log out and log back in.
- [ ] Password recovery flow works.
- [ ] Google OAuth is tested only after provider setup; otherwise clearly shown as not configured.

## Profiles and friends
- [ ] User can update display name, avatar, cover, and bio.
- [x] Friend Tag is generated uniquely for tested accounts and exact lookup works.
- [ ] Friend request can be sent, accepted, declined, and cancelled (send + accept tested; decline/cancel not yet tested).
- [ ] Private profile fields respect visibility settings.
- [ ] Profile avatar/cover upload validates file type and size.

## Private messages
- [x] Two different accounts can exchange private messages across logout/login sessions.
- [ ] A third account cannot read the conversation.
- [ ] New messages appear without manual reload when real-time is configured.
- [ ] Empty, loading, offline, and send-failure states are understandable.

## Rooms and chat
- [x] Create a private room and invite a second account.
- [x] A non-invited account cannot enter the private room; the valid invite token grants entry.
- [ ] Create and join a public room.
- [ ] Host can close room; participant can leave.
- [ ] Room chat updates across two accounts.
- [ ] A user who is not a room member cannot read or post in that room.
- [ ] Invite links can expire or be revoked if the product supports it.

## YouTube and YouTube Live
- [x] Valid standard YouTube URL is accepted and its video ID is recorded when creating a room.
- [ ] Invalid or unsupported URL is rejected safely.
- [ ] Embeddable video plays.
- [ ] Play/pause/seek state propagates between two accounts.
- [ ] Playback recovers from buffering and reconnect.
- [ ] YouTube Live embed works where the source permits embedding.
- [ ] Embed-disabled video shows a clear explanation and fallback link.
- [ ] Small drift under network latency is handled without seek loops.

## Watch history and profile statistics
- [ ] Session start/end are recorded.
- [ ] Join/leave durations are calculated plausibly.
- [ ] Reloading does not duplicate or fabricate history.
- [ ] Private history is not public by default.
- [ ] No leaderboard or streak UI exists.

## Release decision
- [ ] All critical authentication, authorization, room, and playback tests pass.
- [ ] No sample/demo data is presented as real account activity.
- [ ] Known limitations are documented in the UI or project docs.


---

## Verified status — 2026-12-23

This section records checks actually performed against `https://watch-together-api.nexus-tav-online.workers.dev/`. It does not imply the remaining unchecked features work.

### Confirmed
- [x] Worker health endpoint returned HTTP 200 and reported `database: connected`.
- [x] Root URL served the Watch Together HTML app over HTTPS.
- [x] Login/register overlay and registration fields rendered in a real browser.
- [x] A disposable QA account registered successfully after correcting the PBKDF2 iteration limit.
- [x] Dashboard loaded for the new account.
- [x] A unique Friend Tag was generated for the test account.
- [x] User profile bio could be edited and saved.
- [x] Profile bio persisted after page reload.
- [x] The disposable QA account and its profile/session rows were deleted from D1 after verification.
- [x] GitHub Actions static checks pass on branch `watch-together` (run #3, commit `8ff31b6`).

### Diagnosis fixed
- Registration initially returned HTTP 500 because the Worker Web Crypto implementation rejects PBKDF2 iteration counts above 100,000. The code now uses 100,000 iterations and this was verified by successful registration.

### Additional integration checks — 2026-12-23
- [x] Fresh email/password login after logout works; Friend Tag remained unchanged.
- [x] Two different accounts sent and accepted a friend request, and both appeared in the friends list.
- [x] Direct messages were exchanged in both directions and remained available after switching accounts.
- [x] Private room access was denied without an invite token and granted with the valid invite token.
- [x] The invited user appeared in the room participant list and could send a room chat message.
- [x] Room creation and navigation render correctly after fixing the nested API response handling.
- [x] QA accounts, QA rooms, QA messages, and QA watch sessions were deleted after testing; D1 checks returned zero QA rows.

### Not yet verified
- [ ] Friend-request decline and cancellation.
- [ ] Third-party attempt to read a DM conversation they are not part of.
- [ ] Simultaneous live DM / room-chat delivery in separate devices. Current DM refresh is polling; room events use short-interval polling.
- [ ] Public-room join/leave/rejoin and host close workflow.
- [ ] Room chat visibility across simultaneously connected users.
- [ ] Host-to-viewer playback synchronization on two simultaneously connected devices. Host sends playback state changes and a 10-second playback heartbeat, but this is not yet end-to-end verified.
- [x] Project owner manually confirmed normal YouTube video playback and YouTube Live playback on a phone (2026-12-23). This confirms playback on one device, not host-to-viewer synchronization.
- [x] YouTube Live playback manually confirmed by the project owner on a phone (2026-12-23).
- [ ] Invalid YouTube URL handling.
- [ ] Avatar/cover URL updates, upload behavior, and profile/history privacy enforcement. Direct file upload is not implemented.
- [ ] Statistics and history accuracy after real watch sessions.
- [ ] Mobile visual/interaction QA on real devices and cross-browser testing.
- [ ] Password recovery, email verification, Google OAuth.
- [ ] Full production-level security review, abuse controls, and rate-limit testing.

### Current release position
**NOT READY FOR PUBLIC RELEASE.** Email/password account flows, Friend Tag requests/acceptance, two-way DMs, room creation, private invite authorization, and a room chat send have passed sequential two-account browser QA. GitHub Actions syntax/static checks also pass. Manual YouTube video and YouTube Live playback both work on the project owner's phone. Simultaneous host-to-viewer sync, public-room lifecycle, full privacy boundaries, and production security hardening remain incomplete or unverified.

### Authentication throttling — implementation status
- [x] D1-backed atomic attempt buckets and retry-after responses are implemented in the branch source.
- [x] Apply migration `0002_auth_rate_limits.sql` to the dedicated D1 database.
- [ ] Verify login lockout, recovery after expiry, and registration cap with live HTTP requests.
- [ ] Verify successful login clears the per-account failure bucket without clearing the IP-wide bucket against the deployed Worker.

### Deployment confirmation — 2026-12-23
- [x] Worker version 12 was uploaded from branch `watch-together` and Cloudflare reports its deployment at 100% traffic.
- [x] The D1 binding still points to the dedicated `watch-together-db` database.
- [x] Five isolated behavior tests pass for authentication bucket limits, lockout expiry, independent buckets, status inspection, and clearing.
- [ ] Live HTTP rate-limit behavior is not yet exercised with browser/API requests.

### Live smoke CI — run #19
- [x] Live homepage responded HTTP 200 and included the authentication/app shell.
- [x] Live health endpoint responded HTTP 200 and reported the D1 binding as connected.
- [x] Five rate-limit behavior tests and 19 static/syntax checks passed in the same workflow.

- [x] Health endpoint executes a real `SELECT 1` against D1 and returns 503 if the database query fails (unit test + live smoke check after Worker v8 deployment).

### Player lifecycle regression fix — 2026-12-23
- [x] Polling a room no longer calls `stopRoom()` after the new player is created.
- [x] The previous room player is destroyed after the replacement room loads and before the replacement player is rendered.
- [x] Two source-level regression tests cover this order; full browser playback and two-device sync remain unverified.

### D1 throttle production SQL compatibility — 2026-12-23
- [x] The exact UPSERT was exercised against the production D1 endpoint using a temporary bucket key.
- [x] Lockout, non-extension during lockout, and expiry/reset behavior passed.
- [x] The temporary bucket was deleted after the test.
- [x] Worker version 10 is active at 100% traffic with explicit integer casts in the throttle SQL.

### Playback catch-up and stale iframe callback protection — 2026-12-23
- [x] Late playback events advance the viewer's target position using the server event timestamp.
- [x] A joining viewer uses the room's playback update timestamp for its initial sync.
- [x] Stale YouTube IFrame API callbacks and timeout handlers are ignored after the user leaves or replaces a room.
- [x] Runtime calculation tests cover playing, paused, and future timestamps.
- [x] Worker version 12 is active at 100% traffic.
- [ ] Actual YouTube playback and host-to-viewer synchronization across two simultaneously connected browsers remain unverified.

### Mobile watch-room and chat UI — 2026-12-23
- [x] At widths up to 1200px, video and chat stack vertically so the chat is not clipped beside the player.
- [x] Player area expands to the full available room width.
- [x] Room chat has a taller scrollable region on small screens.
- [x] Messages show sender and local display time.
- [x] Chat updates automatically through the existing 1.6-second room-event polling.
- [x] Refreshing chat preserves the reader's position when they have scrolled up to older messages.
- [x] The chat log uses an accessible polite live region; composer controls have labels.
- [x] Worker version 13 is active at 100% traffic; D1 binding unchanged.
- [ ] Two-person simultaneous playback, live chat delivery between separate devices, and host pause/play synchronization still need real-device verification.
- [ ] Mobile visual check of the new stacked layout on the project owner's phone after deployment.

### Friend direct-message redesign — 2026-12-23
- [x] New WhatsApp-inspired conversation surface with incoming/outgoing bubbles and dark chat background.
- [x] Outgoing messages use a green bubble; incoming messages use a dark neutral bubble.
- [x] Contact list shows avatar, display name and Friend Tag.
- [x] Contact filter searches display name and Friend Tag.
- [x] Conversation header shows selected friend's avatar, name and Friend Tag, with profile shortcut.
- [x] Messages have date separators and local send times.
- [x] Polling retains scroll position if the user has scrolled up to older messages.
- [x] Send button prevents duplicate submissions while a message is pending.
- [x] Message draft is only cleared after the API accepts the message.
- [x] Mobile view displays a horizontal contact list and full-width conversation pane.
- [x] Worker version 14 is active at 100% traffic; the dedicated D1 binding is unchanged.
- [x] CI run #74: 32 source/static checks, 18 behavior tests, and live homepage/health smoke checks passed before deployment.
- [ ] Real multi-account DM delivery/read experience still needs a two-account browser test. Existing API endpoints and D1 message schema were not changed in this UI update.

### In-app room invitations and fresh online presence — 2026-12-23
- [x] Additive migration `0003_live_presence_room_invites.sql` applied to production D1.
- [x] Per-session `last_seen_at` heartbeat updates only the authenticated, unexpired session.
- [x] Client sends heartbeat immediately on boot and then every 20 seconds.
- [x] Friend presence is calculated from at least one fresh session (120-second freshness window) and respects manual Away/Offline.
- [x] Host-only picker displays friends, online state, name and Friend Tag; supports searching.
- [x] Only accepted friends with fresh Online status can be invited.
- [x] Duplicate pending invites are idempotent; host invite creation is limited to 20 per minute.
- [x] Incoming invitations appear in the in-app inbox/overlay and offer **Terima & masuk** and **Tolak**.
- [x] Invitations expire after 2 minutes; closed rooms cancel outstanding invitations.
- [x] Acceptance inserts room membership, watch session and member-joined event; private-room acceptance does not require a share URL.
- [x] Unauthorized users cannot view or respond to another user's invite; only the host can view outgoing invitation state.
- [x] Main CI run #93: 43 static/source/syntax checks, 26 behavior tests and live homepage/health smoke checks passed.
- [x] Live two-account E2E run #2 passed: friendship setup, live presence, offline target rejected, in-app invite received, duplicate invite protection, decline reflected to host, accept, private-room access without link.
- [x] QA test accounts, test rooms, invites, and temporary rate-limit bucket removed from production D1; verification counts returned zero.
- [x] Cloudflare Worker version 15 active on 100% traffic; D1 binding unchanged.
- [ ] Actual notification delivery is polling-based (~3 seconds), not instant WebSocket push. Browser wake/background throttling can delay presence/invite delivery; freshness window is 120 seconds.
- [ ] User-side mobile visual check of the new incoming-invite overlay and host picker remains recommended on two phones.

### Developer credit
- [x] Footer credit identifies Narevv and links to `https://www.youtube.com/@narevvsky`.

### Member invitations, DM mobile navigation and developer page — 2026-12-23
- [x] Any active room member can open the direct invite picker.
- [x] Host-only room-close action remains restricted to the host.
- [x] Any current member can invite their own accepted friends with a fresh online heartbeat.
- [x] Outgoing invite list is scoped to the current inviter, not the host.
- [x] Main action says “Undang teman online”; link sharing is clearly a secondary alternative.
- [x] Non-host guest invited a third account who was the guest's friend but not the host's friend.
- [x] Third account received the in-app invitation, accepted it, and entered the private room without a share URL.
- [x] Host was denied when attempting to invite a user who was not their friend.
- [x] Mobile DM uses separate list and conversation screens, with a visible back control and a vertical contact list.
- [x] Desktop retains its two-pane DM layout.
- [x] “Tentang developer” is reachable from the main navigation and links to the supplied YouTube channel.
- [x] Room action controls wrap on narrow screens.
- [x] Live three-account E2E passed and QA data was cleaned; post-cleanup counts verified zero.
- [x] Main CI run #120 passed 47 static/source/syntax checks, 36 behavior tests, and live HTTP smoke checks.
- [x] Worker v17 is active at 100% traffic; D1 binding unchanged.
- [ ] Physical-device visual verification of the newest DM and room action layout remains recommended.
- [ ] Invitation delivery still uses 3-second polling; not native push/WebSocket.

### Final production verification — Worker v18
- [x] Worker v18 is deployed at 100% traffic.
- [x] D1 binding remains the dedicated Watch Together database.
- [x] Final CI: 48 static/source/syntax checks, 37 behavior tests, and two live HTTP smoke checks passed.
- [x] Three-account E2E passed for member-to-own-friend invite and private-room acceptance without a link.
- [x] QA users, rooms, invites, room memberships, watch sessions and temporary rate-limit bucket removed; zero counts verified.
- [ ] Final visual inspection on physical Android phones is still recommended; the automated live checks do not substitute for a human layout review.

### 2026-12-24 follow-up
- [x] Sender avatar and name markup added to every DM bubble.
- [x] Own messages labeled “Kamu · display name” and right aligned; peer messages left aligned.
- [x] Sent tick shown with message time.
- [x] Presence freshness window reduced to 30 seconds, heartbeat remains 15 seconds.
- [x] Worker v20 is active at 100% traffic; dedicated D1 binding unchanged.
- [x] Frontend source and Worker embedded HTML are byte-identical.
- [x] Public homepage and health fetched; health reports DB connected.
- [ ] Logged-in mobile DM visual smoke test is still pending.

### DM read receipts, presence resume and Live recovery — 2026-12-24
- [x] Additive migration 0005 adds dm_messages.read_at and unread lookup index.
- [x] Historical messages are backfilled as read using their original created_at; 26 existing messages were retained.
- [x] Opening a conversation marks only messages from that friend to the current account as read.
- [x] DM friend list displays directional unread count; sent messages show ✓ and read messages show ✓✓.
- [x] Presence refreshes on visibility resume, browser focus and network online events; existing pagehide disconnect remains.
- [x] YouTube Live ended/error state shows an in-room reconnect action and YouTube fallback link; host errors broadcast buffering state.
- [x] Production D1 migration verified; final Worker deployment waits for full CI on a byte-identical web/Worker source snapshot.
- [ ] Live two-account read-receipt interaction has not yet been exercised with dedicated temporary accounts; schema and query behavior are covered by local automated tests.

### Production release — Worker v21 — 2026-12-24
- [x] D1 migration 0005 applied; read_at column and unread index verified.
- [x] Existing 26 messages backfilled as read using original created_at; no message rows were deleted.
- [x] Unread counts are directional and visible per friend.
- [x] Opening a DM marks only messages received from the selected friend as read.
- [x] Sender ticks are ✓ while unread and ✓✓ after read_at is set.
- [x] Presence refreshes on tab visibility resume, focus and network-online events.
- [x] Live ended/embed errors offer reconnect and YouTube fallback; host errors broadcast buffering.
- [x] CI #186: 58 source/static checks, 61 behavior tests, 2 live HTTP smoke checks passed.
- [x] Worker v21 active at 100% traffic; dedicated D1 binding unchanged.
- [x] Public homepage and health verified; health reports database connected.
- [ ] Dedicated authenticated two-user live read-receipt E2E remains unrun; physical-device UI inspection remains recommended.

### Room realtime release — Worker v23 — 2026-12-24
- [x] Durable Object RoomHub exported and provisioned with SQLite migration tag v1.
- [x] ROOM_HUB binding present on active Worker; D1 binding unchanged.
- [x] Room socket endpoint requires session authentication and active membership.
- [x] WebSocket subprotocol uses wt.v1 plus bearer token; token is not embedded in URL.
- [x] RoomHub allowlists message, playback, member and room-close events; client commands are read-only ping/pong.
- [x] Client backs off polling while socket is open and restores fast polling on disconnect.
- [x] Bounded reconnect with cleanup when leaving a room.
- [x] CI #203: 63 source/static checks, 67 behavior tests, 3 live HTTP smoke checks passed.
- [x] Worker v23 active at 100% traffic; D1 health connected.
- [x] Anonymous room socket request returns HTTP 401.
- [ ] Authenticated two-device browser E2E has not yet been run; verify socket status changes to “Terhubung realtime” and messages/playback appear on a second logged-in device.

### Privacy-aware friend watch activity — watch-together
- [x] Authenticated endpoint limits the response to the current user's accepted friends.
- [x] Friends with history_visibility=private are omitted; public and friends settings are eligible.
- [x] Activity from private rooms is excluded even when the friend shares history with friends.
- [x] Current activity requires an unended watch session, active room membership, and a heartbeat no older than 30 seconds.
- [x] The feed is limited to one latest eligible activity per friend and a seven-day window.
- [x] API response omits room IDs, tokens, emails, and private message content.
- [x] Automated SQLite fixtures cover visible activity, hidden history, private rooms, stale active sessions, and non-friends.
- [ ] Authenticated two-account live API privacy E2E remains pending.
- [ ] Physical Android/mobile visual QA remains pending.
- [ ] Do not deploy until authenticated multi-account privacy E2E and physical Android QA are completed.

### Additional privacy and session lifecycle regression fixes — watch-together
- [x] Friend Tag search respects public/friends/private profile visibility.
- [x] Private/friends-only profiles remain discoverable to their accepted friends.
- [x] Public/shared profile history and statistics exclude private-room sessions.
- [x] Profile owner can still view their own private-room history.
- [x] Room detail reload restores an active watch session for a current authorized member.
- [x] Stale watch sessions are finalized after ten minutes with no valid recent account heartbeat.
- [x] Regression tests cover privacy query behavior and stale-session cleanup.
- [ ] Multi-account authenticated browser E2E and physical-device UI QA remain release gates.

- [x] Repeated room-detail requests do not duplicate active watch sessions.

### Room chat send reliability — watch-together
- [x] Room message draft is kept until the API accepts the message.
- [x] Duplicate room message submissions are blocked while one send is pending.
- [x] A new draft typed while a previous send is pending is not cleared by the previous request.
- [ ] Live two-account chat delivery and mobile interaction remain release gates.

### Public room auto-join realtime event — watch-together
- [x] Public room detail auto-join emits one member.joined event and broadcasts it to RoomHub.
- [x] Repeated detail requests do not duplicate the membership event when membership is already active.
- [x] Rejoining after leaving restores membership and emits a new event.
- [ ] Authenticated simultaneous two-device delivery remains a live E2E release gate.


### Authenticated write-action abuse throttling — watch-together
- [x] DM sends are limited to 30 per account per 60 seconds.
- [x] Room chat sends are limited to 20 per account per 60 seconds.
- [x] Friend requests are limited to 10 per account per 60 minutes.
- [x] Room creation is limited to 5 per account per 60 minutes.
- [x] Playback updates are limited to 60 per account per 60 seconds.
- [x] Limits reuse the existing D1 rate-limit table; no new schema migration is needed.
- [x] Rate-limit bucket keys are SHA-256 hashes and blocked actions return HTTP 429 with Retry-After.
- [x] SQLite regression tests cover threshold, reset, account/action isolation, and write ordering.
- [x] GitHub Actions run #248 on `watch-together` passed on 2026-12-25: project/static checks, JavaScript syntax, 100/100 Node tests, and live homepage/health/socket smoke checks.
- [ ] Validate legitimate playback heartbeat and high-frequency room chat in an authenticated two-account browser test.
- [ ] Physical Android/mobile QA remains pending; do not deploy based on unit tests alone.


### DM message search and persistent emoji reactions — watch-together
- [x] Authenticated search is limited to the selected accepted-friend conversation.
- [x] Search uses literal substring matching; wildcard characters are not interpreted as SQL patterns.
- [x] Search results are capped at 50 and open a bounded history window around the selected message.
- [x] The anchored older-message window continues the normal DM refresh cycle.
- [x] Reactions are allowlisted, persistent, unique per message/user/emoji and cascade with deleted messages.
- [x] Conversation responses return reaction counts and the current user's selection state.
- [x] UI includes message search, result navigation, reaction picker and selected-state styling.
- [ ] Apply migration 0006 to the dedicated D1 database during controlled release before deploying the Worker.
- [ ] Run authenticated two-account E2E for search, reactions, read receipts and continued message polling.
- [ ] Physical Android/mobile visual QA remains a release gate.


### Worker-level multi-account integration — watch-together
- [x] The test suite invokes the actual exported Worker `fetch` handler rather than testing only extracted SQL or regexes.
- [x] Each scenario uses a fresh in-memory SQLite database and applies migrations 0001–0006; production D1 is not touched.
- [x] Registration, login, identity, logout, friend request/acceptance and authorization are covered through HTTP routes.
- [x] Two-account DM send/receive, read receipts, search, emoji reaction aggregation/toggle and non-friend denial are covered.
- [x] Public room auto-join idempotency, private-room access, chat messages, playback events and member event persistence are covered.
- [x] DM rate-limit threshold is verified end-to-end: the 31st send is HTTP 429 and is not stored.
- [x] Profile visibility, friend activity and exclusion of private-room history are covered through authenticated API routes.
- [x] Private-room invitations are delivered and accepted through the Worker API by two test accounts.
- [x] GitHub Actions run #267 on 2026-12-25: 100/100 tests passed, 0 failed; JavaScript/source checks and live homepage/health smoke checks passed.
- [x] Local two-browser UI E2E passed on 2026-12-25 (run #6): both accounts registered in the UI; friend request/acceptance; DM delivery, search and emoji reaction; public room creation/auto-join; bidirectional room chat through polling fallback; 390px mobile DM and room layouts without horizontal overflow.
- [ ] Actual Durable Object WebSocket delivery and synchronized YouTube player playback across two browsers remain unverified; the local room chat test explicitly exercised the polling fallback.
- [ ] Physical Android QA (small-screen layout, keyboard, scrolling, playback and reconnect) remains pending.
- [ ] Production D1 read-only schema check on 2026-12-25: table `dm_message_reactions` is absent. Apply migration 0006 in a controlled release and verify it before deploying the reaction endpoint.
- [ ] Do not deploy until migration 0006, two-browser playback/chat E2E and physical Android QA are complete.


### Local two-browser UI E2E — watch-together
- [x] Workflow runs against the actual Worker HTTP handler on localhost with a fresh in-memory SQLite database.
- [x] Separate desktop host and 390px mobile guest contexts register through the UI.
- [x] Friend search/request/accept flows work across the two sessions.
- [x] DM send/receive, older message search navigation and emoji reaction are visible in the receiving browser.
- [x] Host creates a public room through the UI; mobile guest joins via the room URL.
- [x] Room chat delivers host-to-guest and guest-to-host using the persisted event/polling fallback.
- [x] No horizontal overflow on mobile DM and room pages (390px viewport).
- [x] GitHub Actions local UI E2E run #6 passed on 2026-12-25.
- [ ] Physical Android QA is still required for browser keyboard behavior, touch interactions, real-device scrolling, YouTube playback and reconnect.
- [ ] Real Durable Object WebSocket delivery and cross-device YouTube playback synchronization need a separate authenticated device/browser test.
- [ ] Migration 0006 remains absent in production D1. Apply and verify it before deploying the Worker version with DM reactions.


### Physical Android QA procedure — pending device execution

Do this only after a controlled preview/release candidate has the 0006 D1 migration applied. Do not use the old production Worker for testing the new emoji-reaction UI.

Test setup:
- [ ] Use one Android phone with Chrome or the target browser, portrait and landscape, and two separate test accounts.
- [ ] Record device model, Android version, browser version, network type and build/commit tested.
- [ ] Use a public test room and a separate private test room; avoid personal watch history or private links.

Interaction checks:
- [ ] Registration and login: keyboard does not cover the submit control; validation errors are readable; reload preserves the session.
- [ ] Friend flow: search Friend Tag, send request, accept from the second account, refresh both accounts and verify both friend lists.
- [ ] DM: incoming/outgoing alignment, sender names, timestamps, read receipts, multiline messages, long-message wrapping and scroll position.
- [ ] DM search: search a phrase from older history, open the result, confirm the target remains visible during the 3.5-second refresh, then switch contacts and confirm latest-message view returns.
- [ ] Emoji reactions: open the picker, add/remove a reaction, verify counts on the other account and confirm controls remain reachable with the keyboard open.
- [ ] Room: create public room on account A, enter with account B, confirm participant list, exchange chat messages in both directions, leave and rejoin.
- [ ] Private room: accept an in-app invitation from the invited account; confirm an unrelated account is denied.
- [ ] Playback: host starts/pauses/seeks a permitted YouTube video; guest follows; record observed drift and whether YouTube allows embedding. Repeat with a live stream only when one is available and authorized.
- [ ] Resilience: switch Wi-Fi/mobile data, background and resume the browser, rotate the device, open/close the keyboard, and confirm chat, room membership and playback status recover.
- [ ] Layout: check no horizontal overflow, no clipped primary buttons, no text hidden behind the status/navigation bars, and no keyboard overlap on DM and room pages.

Evidence to attach to the release record:
- [ ] Screenshot or short screen recording for the DM page and room page in portrait.
- [ ] Screenshot or short screen recording in landscape.
- [ ] Two-account evidence of DM send/receive and room chat.
- [ ] Result log with pass/fail per item and any reproduction steps.

This procedure has not been executed on a physical Android device yet. The local Playwright mobile viewport test (390px) is automated browser emulation and must not be reported as physical-device QA.

- [ ] Android login keyboard: focus email/password, open/close Gboard, scroll form, switch Masuk/Buat akun; confirm card does not jump out of view and existing shorter passwords can submit in login mode.

- [ ] Google Sign-In: configure a Web OAuth Client ID, add the exact app origin to Authorized JavaScript origins, sign in with an existing email and confirm it links to the existing Watch Together account without replacing its password.
- [ ] Google Sign-In rejects a missing, expired, invalid-signature or wrong-nonce ID token; new verified Google emails create a unique profile and Friend Tag.
- [ ] Room mini-game: open Ramalan Ending on mobile, select a theory, change confidence, shuffle, share to room chat, and confirm the chat message appears for another member.
- [ ] Typography/UI: verify Manrope body text, Plus Jakarta Sans headings, dashboard layout, auth form and room controls at 390px and desktop widths in light and dark themes.

- [ ] Private-message bubble presets: select each of the six styles, reload the conversation, and confirm the chosen style is retained without changing message data.
- [ ] DM icebreakers: select a prompt and verify it fills the draft only; it must not send until the user presses Send.
- [ ] Google OAuth configuration: once the real Web Client ID is configured, confirm `/api/auth/config` reports `googleEnabled=true`, the Google button renders, and an authenticated session is created after the nonce/ID-token flow.
