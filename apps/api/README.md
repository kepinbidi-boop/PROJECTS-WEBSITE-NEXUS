# Watch Together API

Cloudflare Worker API backed by the dedicated D1 database `watch-together-db`.

## Current binding
- D1 database ID: `f1a22376-c200-4f68-975b-c5e16c87fa3e`
- Binding name: `DB`
- Expected Worker: `watch-together-api`
- Worker origin: `https://watch-together-api.nexus-tav-online.workers.dev`

## Auth
Email/password with PBKDF2-HMAC-SHA-256 (100,000 iterations). Cloudflare Workers Web Crypto rejects iteration counts above 100,000; this value follows the runtime's current supported ceiling. The API returns a random opaque bearer token; store it only in session storage in the frontend, never localStorage. Tokens are hashed before storage in D1 and expire after 30 days. Password reset and Google OAuth are not implemented.

## Realtime model
Room chat and playback updates are persisted as ordered room events. The Worker supports a RoomHub WebSocket connection for active members and retains database polling as a fallback. The host sends a playback-position heartbeat every 10 seconds while playing. Delivery is near-real-time when the socket is healthy, but synchronized playback across two simultaneously connected devices still requires authenticated E2E verification.

## CORS
The Worker currently allowlists the first Netlify preview origin, the stable site origin, and localhost for development. Add any new preview origin deliberately before testing it.

## Limitations
- Avatar and cover accept safe HTTPS image URLs from a small allowlist; upload storage is not implemented.
- Google OAuth/password reset are not implemented.
- Moderation/reporting and account email verification are not implemented.
- YouTube embed may fail for owner restrictions, age/region restrictions, or sign-in requirements.
- Watch duration finalizes on leave/room close. A user who force-closes the browser may leave an active session; future cleanup should expire stale sessions.

## Live deployment
The Worker is deployed at:
- `https://watch-together-api.nexus-tav-online.workers.dev`
- Health check: `/api/health`
- Web app: `/`
- API endpoints: `/api/*`

The root page is served by the same Worker as the API, so normal browser requests are same-origin. The Netlify preview origin remains allowlisted for controlled integration/testing.

The app UI is stored at `apps/web/index.html` and embedded into `apps/api/src/index.js` for the current Worker upload. Keep these files in sync when editing the frontend.


## Current QA notes (2026-12-23)
- Registration, logout/login, profile bio persistence, friend request/acceptance, two-way direct messages across account switching, private-room token enforcement, and room message submission passed sequential browser QA.
- The room UI bug caused by passing the outer API response instead of its nested `room` property has been fixed.
- The YouTube player did not reach its ready state in the browser QA environment. The UI now has a 15-second API/player timeout and a direct YouTube fallback link; actual playback and YouTube Live remain unverified.
- QA accounts and their dependent room/message/session data were removed from D1 after testing.
- No production readiness claim: simultaneous realtime delivery, playback synchronization, live multi-account privacy checks, broader WAF/bot protection and abuse monitoring, password recovery, email verification, and Google OAuth remain unverified or unimplemented. Authenticated write-action throttling is implemented on the dedicated development branch and still requires CI plus controlled release verification.

## Authentication throttling

Migration `0002_auth_rate_limits.sql` adds an additive D1 table for server-side authentication throttling. Apply this migration before deploying a Worker build that uses the new helpers; it does not modify existing users or sessions.

- Registration: maximum 5 attempts per Cloudflare client IP in a one-hour window.
- Login failures: maximum 8 attempts for an IP + normalized email pair in 15 minutes, plus 30 failures per IP in 15 minutes.
- Successful login clears the matching IP/email failure bucket. IP-wide failures remain until their window expires.
- Blocked responses return HTTP 429 with a `Retry-After` header.
- Bucket identifiers are SHA-256 hashes; raw IP addresses and email addresses are not written to this table.
- Authenticated action throttling uses one stable hash bucket per account/action pair, so the limiter updates one row per action instead of inserting a row for every message.

This is baseline abuse protection, not a substitute for Cloudflare WAF/bot controls or monitoring under distributed attacks.

## Friend watch activity
GET /api/friends/activity?limit=20 is authenticated and returns at most 30 recent activity rows from accepted friends over the last seven days. The query respects each friend's history_visibility setting and always excludes private-room sessions. A session is labelled as currently watching only when it is still unended, the room membership is active, and at least one unexpired account session has a heartbeat within 30 seconds. The response deliberately omits room IDs and all invitation/session credentials.


## Privacy and session lifecycle hardening
- Friend Tag search returns public profiles to non-friends; friends-only/private profiles are only returned to accepted friends.
- Shared profile statistics/history include public-room sessions only. The profile owner retains access to their own private-room history.
- Opening an authorized room detail recreates a watch session if none is active.
- Personal history/stat endpoints finalize abandoned sessions when no unexpired account session has sent a heartbeat in the previous 10 minutes. This is account-level cleanup because the current schema does not bind an individual watch session to a specific browser session.

- Room detail and join flows use a conditional single-statement session insert, keeping repeated requests idempotent and avoiding duplicate active watch records.


## Authenticated write-action throttling — watch-together

The `watch-together` development branch reuses the existing `auth_rate_limits` D1 table. It introduces no new migration and does not alter production data.

| Action | Per-account limit |
| --- | ---: |
| Direct messages | 30 per 60 seconds |
| Room chat messages | 20 per 60 seconds |
| Friend requests | 10 per 60 minutes |
| Room creation | 5 per 60 minutes |
| Playback updates | 60 per 60 seconds |

- Buckets use a SHA-256 hash of the user ID and server-defined action key; raw identifiers are not stored in the rate-limit table.
- Invalid or unauthorized requests are rejected before consuming the write-action allowance.
- Blocked writes return HTTP 429 and a `Retry-After` header.
- Limits are account-scoped, not a replacement for IP/WAF/bot protections or distributed-abuse monitoring.
- Automated SQLite tests cover threshold behavior, window reset, per-user/per-action isolation, and placement before the database write.
- This development change has not been deployed; production Worker and D1 remain unchanged.


## Direct-message search and emoji reactions — on watch-together

- `GET /api/dm/search?with=<friend-user-id>&q=<text>` searches text messages inside one accepted-friend conversation. Queries shorter than two characters are rejected; results are capped at 50 and wildcard characters are treated literally.
- `POST /api/dm/:messageId/reactions` toggles one allowlisted emoji reaction. The caller must be a conversation participant and the pair must still be accepted friends.
- `GET /api/dm?with=<friend-user-id>` returns grouped reaction counts and the current account's selected state. Optional `around=<message-id>` opens a bounded history window around an older message.
- Apply `apps/api/migrations/0006_dm_message_reactions.sql` to the dedicated `watch-together-db` before deploying the updated Worker. The migration is additive and does not rewrite existing messages.
- The DM search panel and reactions are included in `apps/web/index.html`; the Worker `APP_HTML` is kept byte-identical to this file.
- Local two-browser UI E2E for search/reactions passed on 2026-12-25 (run #6). Physical Android visual QA remains pending. The changes are on `watch-together`, not yet deployed.


## Isolated Worker API integration suite

`tests/worker-two-account-integration.test.mjs` imports the production Worker entrypoint and exercises its HTTP fetch handler with a D1-compatible adapter backed by Node's built-in SQLite. Each test gets a fresh in-memory database and applies migrations 0001–0006. This validates route behavior and SQL integration without touching the production database.

CI run #248 (2026-12-25) passed all 100 Node tests and the live smoke checks. The suite covers authentication, friend relationships, direct messages, search, reactions, read receipts, friend activity privacy, public/private room access, chat/playback events, invitation acceptance and rate limiting.

**Release blocker — migration 0006:** a read-only production D1 schema check on 2026-12-25 confirmed that `dm_message_reactions` does not yet exist in `watch-together-db`. Do not deploy the new DM reaction API/Worker bundle until the additive migration `apps/api/migrations/0006_dm_message_reactions.sql` has been applied and verified. No D1 write or Worker deployment was performed during this audit.


## Browser UI E2E

GitHub Actions workflow `.github/workflows/watch-together-local-ui-e2e.yml` runs the production Worker handler locally against an isolated in-memory SQLite D1 adapter and opens separate desktop-host and mobile-guest Chromium contexts.

Run #6 passed on 2026-12-25:
- Registration, friend requests and acceptance through the UI.
- Direct messages, message search, and emoji reactions across two browser contexts.
- Public-room creation, second-browser auto-join, and bidirectional room chat through the polling fallback.
- Mobile viewport at 390px with no horizontal overflow on DM and room views.

The test intentionally uses local SQLite and no production credentials. It is not a physical Android test and does not validate YouTube player synchronization or real Durable Object WebSocket delivery.


## UI refresh — 2026-12-26
- The web app now has a persistent light/dark switch shared across the dashboard, room, messages, profiles and dialogs. It is a device preference, stored under `wt_ui_theme`.
- The room player caption, participant panel, chat surface, composer and sticker picker use the same surface palette in light and dark mode; the YouTube video frame itself remains owned by the embedded YouTube player.
- The first real public/owned room is presented as a featured card in the dashboard. Room and participant data are still sourced from the API; no fictional rooms are inserted.
- Added **Bingo Nobar**, a 3×3 local mini-game for room members. A card is saved on the current device per room; users can shuffle it and post their progress or bingo result to the actual room chat.
- Private-message image upload is not enabled yet. The Cloudflare account currently returns error 10042 when listing R2 buckets and requires R2 to be enabled from the Cloudflare Dashboard first. Do not store image base64 in D1 message rows as a workaround.
- Google OAuth is not active: the Worker has no Google OAuth client ID or corresponding configuration. The Google sign-in flow must only be enabled after a Google OAuth Web client ID and authorized origins are configured and verified.


## Android login form fix — 2026-12-26
- The login overlay now uses safe vertical alignment and its own scrolling region on narrow displays. The viewport declares `interactive-widget=resizes-content` so modern Android Chromium resizes the layout viewport when the keyboard opens.
- Authentication inputs use a 16px font on phones to avoid unwanted focus zoom and have explicit email/current-password autocomplete hints.
- Password length 10–128 remains enforced by the registration API. The client only applies the 10-character minimum in registration mode; login validates an existing account's password on the server without a client-side minimum.
- This fixes the recorded mobile auth layout jump/clip. Physical Android verification remains required.


## DM header script parse fix — 2026-12-26
- Fixed a malformed inline-JavaScript string in the private-message header template. The SVG action buttons are now kept on a single JavaScript string line so the browser can parse the entire application script and run login/boot handlers.
- The Worker-embedded `APP_HTML` was synchronized with the corrected standalone web app. CI must pass the inline-script syntax check before treating this update as verified.


## DM bubble collapse fix — 2026-12-26
- Fixed the private-message history flex layout. Long conversations could cause flex items to shrink vertically because the bubble cards used `overflow:hidden` while remaining shrinkable. The message stream now owns vertical scrolling; date separators and message bubbles use `flex: 0 0 auto`, message cards keep their content height, and only the stream scrolls.
- Added a regression check for message-card and date-separator flex sizing. Confirm the Worker bundle remains byte-for-byte synchronized before deployment.


## UI refresh and chat personalization — 2026-12-26
- Body typography uses Manrope; display headings use Plus Jakarta Sans.
- Private chat includes eight color palettes and six locally persisted bubble shapes (WhatsApp, Soft Cloud, Cloud Pop, Comic Pop, Minimal, Capsule). These settings are local to each browser/device.
- Added a private-DM icebreaker deck. Selecting a card only fills the draft; it does not send a message automatically.
- The existing chat message schema and history are unchanged.

## Google Sign-In — 2026-12-26
- Migration `0007_google_oauth_accounts.sql` stores a provider identity mapping in `oauth_accounts` without rewriting users, passwords, sessions, or messages.
- Migration `0008_unique_oauth_account_per_user.sql` enforces at most one Google identity per Watch Together account. The additive unique index was applied to the dedicated D1 database; the table currently contains no linked Google identities.
- Worker endpoints: `GET /api/auth/config`, `GET /api/auth/google/nonce`, and `POST /api/auth/google`.
- The browser requests a one-time nonce, Google Identity Services embeds that nonce in the ID token, and the Worker validates the RS256 signature using Google's published JWKS. The Worker checks audience, issuer, expiry, nonce, subject, and verified email before creating a session. Account linking uses the stable Google `sub`, never a client-supplied email-only identity assertion.
- Existing Watch Together accounts with the same verified email are linked to the Google subject after the server verifies Google's signature and email_verified claim. New Google users receive a normal profile and Friend Tag.
- To enable the real button, add a Cloudflare Worker **plain-text variable** named `GOOGLE_CLIENT_ID` with the Google OAuth **Web application** Client ID ending in `.apps.googleusercontent.com`. Do not add a client secret; this GIS ID-token flow does not use one. Configure the exact production origin (for the current app host, `https://av-online.workers.dev`) under Authorized JavaScript origins in Google Cloud Console. Add any preview domain separately only when needed.
- Until `GOOGLE_CLIENT_ID` is set and the origin is authorized in Google Cloud, the app intentionally shows a disabled placeholder instead of a fake active login button.
- Automated Google OAuth tests use a local RSA test key/JWKS and never access real Google accounts or production user data.


## Google Sign-In and visual refresh — 2026-12-26
- Google Sign-In uses Google Identity Services with a Web OAuth Client ID. The Worker exposes a configuration endpoint and a one-time nonce endpoint; the nonce is bound to a Secure, HttpOnly, SameSite cookie and compared with the nonce claim in the signed ID token.
- The Worker verifies the RS256 signature using Google's cached signing keys and checks audience, authorized party, issuer, expiry, issue time, verified email, subject and nonce before trusting any identity data.
- Google identities are stored in the additive `oauth_accounts` table (migration `0007_google_oauth_accounts.sql`). Verified email can link to an existing Watch Together account; new Google identities receive a generated username and Friend Tag. Existing password credentials and sessions are not overwritten.
- Configure the Worker variable `GOOGLE_CLIENT_ID` with an actual Google OAuth **Web application** Client ID and register the exact site origin in Authorized JavaScript origins. Do not place a Google Client Secret in frontend code. Google Login remains disabled until the real Client ID is supplied and verified.
- The login form integrates the official Google Identity Services button when configuration is valid; otherwise the normal email/password form remains usable and the UI explains that Google setup is pending.
- Typography now uses Manrope for body text and Plus Jakarta Sans for headings. Dashboard panels and room surfaces have stronger hierarchy, color rhythm and responsive spacing.
- Added the **Ramalan Ending** mini-game in room chat: viewers pick one of six story outcomes, set their confidence, shuffle to a random theory and share the prediction in the actual room chat. Draft state is saved per room on the local device.
- The isolated D1 fixture applies migration 0007, and CI includes a signed-token test for Google verification, nonce rejection and safe linking to an existing account.


## Final release notes — 2026-12-26
- Migration `0008_unique_oauth_account_per_user.sql` adds a unique index so one Watch Together account cannot link multiple Google identities. The index is present in the live D1 database.
- The private-message UI includes six bubble styles and an icebreaker prompt panel. Icebreakers only populate the message draft; they do not send until the user explicitly submits.
- The **Ramalan Ending** mini-game is available from the room chat toolbar in addition to Bingo Nobar.
- Release verification: 98 static checks passed, 104 Node tests passed, and the live Cloudflare Worker smoke test passed. The current Worker release is version 31.
- Google Login is wired end-to-end but remains disabled until the operator configures the real Google OAuth Web Client ID as the Worker variable `GOOGLE_CLIENT_ID`.
