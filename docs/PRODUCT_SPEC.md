# Watch Together — Product Specification

## 1. Product goal
Build a standalone web application where friends can watch YouTube videos and YouTube Live streams together, communicate in a shared room, and maintain private conversations outside rooms.

## 2. Design direction
- Dark cinematic interface inspired by the information hierarchy of Discord and the content presentation of Netflix.
- Navy/charcoal foundation with restrained purple/blue accents.
- Desktop: social navigation on the left, primary viewing/work area in the center, contextual chat/participants on the right.
- Mobile: compact navigation and stacked or tabbed room panels; avoid shrinking the player and chat into unusable columns.
- Strong typography, comfortable spacing, readable contrast, clear loading/error/empty states.
- Profile pages should feel personal and polished, not like a plain settings form.

## 3. User identity and profile
Each account should have:
- Unique immutable internal user ID.
- Display name and unique Friend Tag.
- Avatar and optional cover/banner.
- Short bio and optional presence status.
- Editable profile settings and privacy controls.
- Watch statistics calculated from completed/recorded sessions, such as total shared sessions and time watched together.
- A watch history view with clear privacy boundaries.
- Friend, message, and invite actions when viewing another user's profile.

Never derive identity or authorization from a client-supplied Friend Tag alone. Resolve it server-side to an account ID and enforce access rules.

## 4. Authentication
- Email/password registration, login, logout, and password recovery.
- Google OAuth only after client/provider credentials and redirect URLs are configured.
- Do not simulate a successful Google login when OAuth is not configured.
- Protect authenticated screens and validate sessions server-side.

## 5. Friends and direct messages
- Search accounts by exact Friend Tag.
- Send, accept, decline, and cancel friend requests.
- Friend list with presence where supported.
- One-to-one conversations with message history.
- Only conversation members may read or send messages.
- Provide loading, empty, error, and blocked/removed friend states.

## 6. Watch rooms
Room visibility:
- Private: accessible only to invited users or authorized members.
- Public: discoverable and joinable under room rules.

Room features:
- Create room, edit basic room metadata, join, leave, and close (host).
- Shareable invite link with secure, revocable invite token.
- Host/moderator controls and participant list.
- Room chat with safe length limits and server-side membership checks.
- YouTube URL input with validation and clear unsupported-link feedback.

## 7. YouTube playback
- Support standard YouTube video links and YouTube Live links through the official embedded player/API.
- Parse supported URL formats safely; do not accept arbitrary iframe HTML from users.
- Sync desired player state (video ID, playing/paused, seek position, event timestamp, host/sequence version) through real-time room events.
- Clients should reconcile drift conservatively; avoid endless seek loops.
- Handle buffering, autoplay restrictions, player errors, unavailable videos, and videos with embedding disabled.
- Explain that network latency and independent buffering can cause small playback offsets.
- Do not conceal YouTube controls/branding or circumvent platform restrictions.

## 8. Session history and analytics
- Record room session start/end and participant join/leave events.
- Calculate user watch duration from server-validated session events, not a client-only timer.
- Do not expose private viewing history by default.
- No leaderboard and no streak features.

## 9. Non-functional requirements
- Responsive mobile-first behavior and keyboard accessibility.
- Useful error messages and retry states.
- Avoid exposing secrets in client bundles or repository history.
- Authorization enforced at the backend for rooms, direct messages, friend actions, and profile privacy.
- Database indexes for Friend Tag lookup, room membership, and conversation history.
- Logging without passwords, tokens, or private message bodies.
- Clearly label any sample/demo fixtures.

## 10. Release gates
A release is not ready until the checks in `QA_CHECKLIST.md` pass on the deployed preview using at least two independent browser sessions/accounts.
