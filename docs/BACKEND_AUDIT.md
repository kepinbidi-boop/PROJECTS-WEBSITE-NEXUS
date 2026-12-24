# Watch Together — Backend Audit

Audit date: 2026-12-23

## Deployed service

- Worker: `watch-together-api`
- Public service URL: `https://watch-together-api.nexus-tav-online.workers.dev`
- Health check: `GET /api/health`
- Observed live response: HTTP 200 with `ok: true` and `database: "connected"`.
- D1 binding: `DB`, connected to the dedicated Watch Together database.
- No Worker Durable Object namespaces were present at audit time. The current application still uses periodic polling for room events and messaging.

## Data model present

The dedicated D1 database contains tables for users, profiles, sessions, friend requests, friendships, direct messages, rooms, room members, room messages, room events, and watch sessions. A read-only row-count check found all these tables empty at audit time. There were no seeded/demo accounts or messages in this database.

## API capabilities found in the deployed Worker source

- Email/password registration, login, logout, and current-user lookup.
- Profile editing and Friend Tag profile lookup, including profile/history visibility controls.
- Friend Tag search, friend requests, and accept/decline actions.
- Direct messages restricted to users who are friends.
- Public/private room creation, room membership checks, invite-token validation, and host-only room closing.
- YouTube URL validation for standard videos and YouTube Live links.
- Room messages and room event history.
- Host/moderator playback state updates.
- Viewing history and aggregate session/friend statistics.

These are source-level findings. The health endpoint and homepage were verified after Worker version 7 deployment by a read-only live HTTP smoke test. Authentication, social, room, and playback flows still require end-to-end verification.

## Important gaps before production readiness

1. **Authentication lifecycle:** Google OAuth, email verification, password reset, and account recovery are not implemented in the inspected source.
2. **Abuse protection:** D1-backed login and registration throttling is implemented and deployed in Worker version 12. Live HTTP verification of HTTP 429/Retry-After behavior and operational monitoring is still pending.
3. **Realtime transport:** Room events, chat, and direct messages use periodic polling in the current frontend. No WebSocket/Durable Object room coordinator was configured at audit time. This is near-real-time polling, not server-pushed realtime.
4. **Watch-time accuracy:** Watch-session timers begin when a participant joins a room and end when they leave. They therefore measure time in a room, not verified playback time; paused/background time may be counted. Do not label this as exact video watch time until playback-aware accounting is implemented.
5. **Preview CORS:** The Worker currently has an explicit allowlist containing the canonical Netlify domain and the first known deploy-preview URL. Any new preview hostname must be checked and added before browser API integration tests.
6. **End-to-end QA:** Registration, login, profile updates, friend requests, DMs, private-room invitation enforcement, room chat, playback synchronization, and history still need browser-level tests using at least two test accounts.

## Product constraints

- YouTube and YouTube Live only.
- No leaderboard.
- No streak system.
- Watch Together must keep its own database and must not connect to Otaku Archive or Pembelajaran AI data stores.

## Release rule

Do not label the app production-ready until the authentication lifecycle, live abuse-control behavior, realtime transport, watch-time semantics, CORS for the active preview, and the end-to-end QA items above have been addressed and tested.

## Follow-up verification — 2026-12-23

- Added D1 migration `0002_auth_rate_limits.sql` and confirmed the table/index exist in the production database.
- Added atomic, D1-backed throttling in Worker source and deployed Worker version 7 at 100% traffic.
- GitHub Actions run #13 passed 19 static/syntax checks and 5 rate-limit behavior tests.
- Browser/API verification of 429 responses and retry timing remains outstanding. The unauthenticated landing-page check does not exercise the protected room or player paths.

## Live service smoke check — 2026-12-23
- GitHub Actions run #19 reached the deployed Cloudflare Worker from an external runner.
- Homepage: HTTP 200, HTML app shell detected.
- Health endpoint: HTTP 200, `ok: true`, service identified, database reported connected.
- No account creation or user-data mutation was performed by this smoke check.

- Worker version 8 now performs a D1 `SELECT 1` for `/api/health`; healthy response is conditional on a successful query, otherwise HTTP 503.

- Worker version 9 includes the YouTube player lifecycle fix: room polling no longer calls `stopRoom()` after rendering the new room. Two regression tests cover this order. Actual YouTube playback and multi-device synchronization still require browser QA.

- Worker version 10 hardens rate-limit SQL with explicit integer casts. Direct production-D1 tests confirmed the lockout, stable retry window, and expiry/reset behavior; the temporary bucket was removed.

- Worker version 12 adds timestamp-aware playback catch-up for guests and generation-ID guards for stale iframe API callbacks. CI run #46 passed 22 static/syntax checks and 13 behavior tests, with live HTTP smoke checks. Real browser playback remains unverified.

## Mobile watch-room and chat update — 2026-12-23
- Worker version 13 deploys a responsive single-column room layout up to 1200px, placing the full-width player above the chat instead of keeping a narrow side-by-side chat column.
- Chat messages now include timestamps; the chat feed uses an ARIA live region and retains the user's scroll position when older messages are being read.
- Existing room-event polling refreshes messages at approximately 1.6-second intervals.
- The project owner manually verified standard YouTube video and YouTube Live playback on a phone. This does not establish two-account synchronization.
- CI run #65 passed source/static checks, behavior tests, and live homepage/health smoke checks before Worker version 13 was uploaded.
- Automated YouTube two-browser attempts using generic sample videos encountered YouTube embed restriction error 150. No restriction was bypassed; the project owner's own manually tested playback remains a separate confirmation.

## Friend direct-message UI — 2026-12-23
- Worker version 14 contains a redesigned responsive DM interface inspired by WhatsApp-style message bubbles and conversation layout.
- The update is frontend-only; authentication, friend relationship validation, DM API endpoints, and D1 schema were not modified.
- CI run #74 passed 32 source/static checks, 18 behavior tests, and homepage/health smoke checks before deploy.
- The Cloudflare deployment API confirms version 14 is routed to 100% traffic and remains bound to the dedicated Watch Together D1 database.
- Two-account visual/functional verification remains pending because the current browser automation has no approved user test session; no user credentials were accessed.

## Live friend presence and room invitation audit — 2026-12-23
- Added and applied migration `0003_live_presence_room_invites.sql`. Existing account, session, friend, DM, room, history and watch-session tables were not replaced.
- Worker version 15 is routed to 100% traffic and retains the dedicated D1 binding.
- Presence no longer trusts the profile flag alone: the friends list derives Online from an unexpired session with a heartbeat within 120 seconds. Away/Offline remain respected. The app sends per-session heartbeats every 20 seconds. When users log out, only their current session is deleted; the profile becomes Offline only if no other fresh session remains.
- Room invitations are server-side records with recipient ownership, room ownership, accepted-friend validation, online-session validation, expiration, duplicate suppression, and an inviter rate limit. The invitee's acceptance creates room membership and a watch session for private rooms without requiring an invite URL.
- Invite inbox uses polling approximately every 3 seconds; heartbeat runs approximately every 20 seconds. This is near-real-time polling and must not be described as WebSocket/live push.
- Main CI run #93 passed 43 source/static/syntax checks and 26 behavior tests; live homepage and D1 health smoke tests passed.
- Dedicated live two-account E2E run #2 passed:
  1. Two accounts registered and became friends.
  2. Heartbeat made the guest appear Online to the host.
  3. A manually Offline friend was correctly rejected as an invite target.
  4. The guest received a pending in-app invitation.
  5. Duplicate pending invite creation was suppressed.
  6. The guest declined; the host saw the declined state.
  7. A second invite was accepted; the guest opened the private room successfully without using a share link.
- Temporary QA accounts, test rooms, invite records and login-rate-limit bucket were deleted; post-cleanup queries confirmed zero remaining users/rooms/invites for the run.
- Remaining limitations: notifications rely on polling, so mobile background suspension can delay updates; OAuth, password recovery and email verification remain unconfigured as previously documented. The broader product should not be called fully production-ready solely on this feature test.

## Room member invitations and mobile messaging redesign — 2026-12-23
- Invitation send and outgoing-status routes require current room membership, not room ownership. Outgoing rows are queried with the authenticated inviter ID, so non-host members can see only the invitations they sent.
- Invitation authorization still requires friendship, a fresh online session, an open room, non-membership of the invitee, a pending-invite duplicate check, a two-minute expiry, and the existing per-inviter rate limit.
- UI displays “Undang teman online” for every room participant. Host-only close behavior remains separate; link copying is a labelled fallback.
- Mobile DM changed to contact-list mode and selected-conversation mode. A back control returns to the list and stops the selected DM polling interval. Desktop keeps its split layout.
- A dedicated developer screen is linked in primary navigation and identifies Narevv with the supplied YouTube channel.
- Live three-account E2E passed: a guest joined a host's private room, then invited their own friend (not the host's friend) directly into that room; acceptance granted membership without a URL. Negative friendship authorization also passed.
- Temporary QA users, rooms, room_invites, memberships, watch_sessions and registration rate-limit bucket were removed and the post-cleanup query returned zero for every tested category.
- Main CI run #120 passed 47 static/source/syntax checks, 36 behavior tests and homepage/health smoke checks.
- Worker v17 is routed to 100% traffic and retains the dedicated Watch Together D1 binding.
- Remaining risk: invitation inbox is polling-based, and the newest mobile UI still needs physical-device visual sign-off.

## Final production state — 2026-12-23, Worker v18
- Version 18 is routed to 100% traffic with the unchanged dedicated D1 binding.
- All current room members can create in-app invitations for their own accepted friends with fresh online sessions. The API still rejects non-members, strangers, offline targets, closed rooms and duplicate pending invites. Outgoing invite visibility is scoped to the current inviter. Room closure stays host-only.
- The mobile DM navigation shows the contact list and the selected conversation as separate screens; desktop retains a two-pane layout. A “Tentang developer” page is now available from primary navigation.
- Final CI run #130: 48 source/static/syntax checks, 37 behavior tests and two live HTTP smoke checks passed.
- Three-account E2E passed for non-host member direct invitation into a private room without a share URL. Temporary QA accounts, rooms and related data were removed and verified absent.
- Remaining risks: invitation notification delivery is polling-based (~3 seconds), and latest screen geometry still deserves human visual inspection on target Android devices.

## 2026-12-24 UI and presence patch
- DM rendering now includes sender avatar, visible sender label, “Kamu · display name” for the current user, a sent tick and existing right/left bubble alignment. The web source was bundled byte-for-byte into the Worker.
- Friend list and user search presence checks expire last_seen freshness at 30 seconds; heartbeat remains 15 seconds. Presence is still based on a session heartbeat rather than socket presence.
- Worker version 20 is deployed at 100% traffic with D1 database binding preserved. Public homepage and health endpoint respond; health confirms database connected.
- The latest logged-in mobile DM visual test is not yet performed; automated source assertions were added.

## DM read receipts and Live recovery — 2026-12-24
- Added read_at to dm_messages with index idx_dm_unread_recipient; migration is additive and production D1 is applied.
- Existing 26 messages were backfilled as already read (read_at=created_at) to avoid false unread badges. Message bodies and original timestamps are unchanged.
- DM GET marks only incoming messages from the selected friend to the authenticated user. Friends query computes per-friend directional unread counts. Message SELECT returns read_at so senders can see read receipts.
- Browser presence refresh runs on visibility resume, focus, and network reconnection. The pagehide session disconnect and 30-second stale heartbeat threshold remain.
- YouTube Live ENDED and embed errors provide an in-room manual reconnect path, retain a direct YouTube fallback, and host-side errors publish a buffering event to other room members.
- Worker and frontend embedded HTML were verified byte-identical at the current branch head. Full CI snapshot is pending before production deploy.

## Production release — Worker v21 — 2026-12-24
- D1 migration 0005 adds read_at and idx_dm_unread_recipient. The 26 pre-existing messages were backfilled with their own created_at value so historical messages start in read state.
- GET /api/dm validates friendship, marks only sender=peer and recipient=current-user rows read, then returns read_at. Friends query returns a directional unread_count. The UI reflects ✓/✓✓ read status and per-friend unread badges.
- Browser focus/visibility/network-online hooks refresh the session heartbeat after mobile background timer throttling. Presence remains heartbeat-based with 30-second freshness.
- Live ended and embed error callbacks do not close the room. They show a manual reconnect control; host errors update shared playback to buffering and retain the direct YouTube fallback.
- CI #186 passed 58 static/source checks, 61 behavior tests and both live HTTP smoke checks. Public homepage and health endpoint are reachable; health shows D1 connected.
- Worker v21 is routed to 100% traffic and retains the dedicated D1 binding. Frontend and Worker APP_HTML were byte-identical before deployment.
- Remaining verification: authenticated two-account read-receipt E2E and physical Android screen review were not performed in this release.

## Room WebSocket hub — production v23 — 2026-12-24
- Cloudflare Worker now exports RoomHub and binds ROOM_HUB to a new SQLite-backed Durable Object namespace via migration v1. This is separate from D1.
- Authenticated room socket routing occurs after currentUser and roomMember checks. bearer() accepts a bearer.<hex> protocol only on Upgrade: websocket requests; no token query parameter is accepted or generated. The Worker returns the Durable Object's 101 response without reconstructing it, preserving the WebSocket endpoint.
- Internal notifyRoom sends only a small allowlisted set of persisted room events to the per-room Durable Object. RoomHub accepts WebSockets using the hibernation API and broadcasts to connected viewers. Client messages allow ping only; other commands close with 1008.
- Frontend event handler is shared by WebSocket and D1 polling. With socket open, polling backs off to 10 seconds (members 15 seconds); without it, polling returns to 1.6 seconds (members 5 seconds). Reconnect uses capped exponential backoff and room teardown closes socket/timers.
- D1 remains source of truth; Durable Object stores no message or user history. Existing user, message and room rows were not migrated or deleted for this feature.
- Worker v23 is deployed at 100% traffic. Binding diagram confirms both DB and ROOM_HUB. CI #203 passed 63 source/static checks, 67 behavior tests and 3 live smoke tests; anonymous socket access returns 401 and health confirms D1 connected.
- Remaining risk: no logged-in, two-device live WebSocket integration test yet. The client has a polling fallback to preserve room functionality if a browser/network cannot establish a socket.
