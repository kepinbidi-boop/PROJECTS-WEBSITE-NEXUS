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
Room chat and playback updates are persisted as ordered room events. Clients poll `GET /api/rooms/:id/events?after=<id>` about every 1.6 seconds while viewing a room. The host sends a playback-position heartbeat every 10 seconds while playing. This is near-real-time polling, not a WebSocket connection, and synchronized playback has not yet been verified on two simultaneously connected devices. It must not be labelled WebSocket/instant realtime.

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
- No production readiness claim: simultaneous realtime delivery, playback synchronization, full privacy checks, abuse/rate limiting, password recovery, email verification, and Google OAuth remain unverified or unimplemented.

## Authentication throttling

Migration `0002_auth_rate_limits.sql` adds an additive D1 table for server-side authentication throttling. Apply this migration before deploying a Worker build that uses the new helpers; it does not modify existing users or sessions.

- Registration: maximum 5 attempts per Cloudflare client IP in a one-hour window.
- Login failures: maximum 8 attempts for an IP + normalized email pair in 15 minutes, plus 30 failures per IP in 15 minutes.
- Successful login clears the matching IP/email failure bucket. IP-wide failures remain until their window expires.
- Blocked responses return HTTP 429 with a `Retry-After` header.
- Bucket identifiers are SHA-256 hashes; raw IP addresses and email addresses are not written to this table.

This is baseline abuse protection, not a substitute for Cloudflare WAF/bot controls or monitoring under distributed attacks.


## Private message search and emoji reactions — pending deployment
- `GET /api/dm/search?with=<friend-user-id>&q=<text>` searches text messages in one accepted-friend conversation. Queries shorter than 2 characters are rejected; results are capped at 50 and wildcard characters are treated literally.
- `POST /api/dm/:messageId/reactions` toggles one allowlisted emoji reaction. The caller must be the sender or recipient, and the pair must still be friends.
- `GET /api/dm?with=<friend-user-id>` includes grouped reaction counts and a `reacted` flag. Optional `around=<message-id>` loads a bounded history window around a search match.
- Apply `apps/api/migrations/0006_dm_message_reactions.sql` to the dedicated `watch-together-db` before deploying this code. The migration is additive and does not rewrite existing messages.
- These changes are on a review branch and are not live until merged, migrated, deployed, and verified with two authenticated accounts.

- Fixed a conversation reliability issue: opening a search result now keeps the message-history window anchored while the normal 3.5-second DM refresh continues. Switching contacts or sending a new message returns the view to the latest conversation window.
