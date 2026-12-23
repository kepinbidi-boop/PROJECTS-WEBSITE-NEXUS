# Watch Together — QA Checklist

Mark a check only after testing the deployed preview with real browser sessions. A static mockup or local fixture does not count as a pass.

## Build and deployment
- [ ] Production build completes without TypeScript or bundler errors.
- [ ] Preview URL loads over HTTPS.
- [ ] Refreshing a nested route does not return a 404.
- [ ] No uncaught console errors during primary flows.
- [ ] Mobile layout works at narrow viewport widths.

## Authentication
- [ ] Register with a new email.
- [ ] Reject invalid email and weak/invalid credentials with useful feedback.
- [ ] Log out and log back in.
- [ ] Password recovery flow works.
- [ ] Google OAuth is tested only after provider setup; otherwise clearly shown as not configured.

## Profiles and friends
- [ ] User can update display name, avatar, cover, and bio.
- [ ] Friend Tag is unique and lookup is exact.
- [ ] Friend request can be sent, accepted, declined, and cancelled.
- [ ] Private profile fields respect visibility settings.
- [ ] Profile avatar/cover upload validates file type and size.

## Private messages
- [ ] Two different accounts can exchange messages.
- [ ] A third account cannot read the conversation.
- [ ] New messages appear without manual reload when real-time is configured.
- [ ] Empty, loading, offline, and send-failure states are understandable.

## Rooms and chat
- [ ] Create a private room and invite a second account.
- [ ] A non-invited account cannot enter the private room.
- [ ] Create and join a public room.
- [ ] Host can close room; participant can leave.
- [ ] Room chat updates across two accounts.
- [ ] A user who is not a room member cannot read or post in that room.
- [ ] Invite links can expire or be revoked if the product supports it.

## YouTube and YouTube Live
- [ ] Valid standard YouTube URL is parsed to the correct video ID.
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

### Diagnosis fixed
- Registration initially returned HTTP 500 because the Worker Web Crypto implementation rejects PBKDF2 iteration counts above 100,000. The code now uses 100,000 iterations and this was verified by successful registration.

### Not yet verified
- [ ] Email/password login after logout (registration auto-created a session; fresh login still needs a separate test).
- [ ] Two-account friend request and acceptance.
- [ ] Private direct messages across two authenticated users.
- [ ] Private-room invitation and rejection of non-invited users.
- [ ] Public-room join/leave and rejoin.
- [ ] Room chat across users.
- [ ] Host-to-viewer YouTube playback synchronization.
- [ ] Actual YouTube playback and YouTube Live embed.
- [ ] Avatar/cover URL updates and privacy enforcement.
- [ ] Statistics and history accuracy after real multi-user sessions.
- [ ] Mobile visual/interaction QA on real devices.
- [ ] Full production-level security review and rate-limit testing.

### Current release position
**NOT READY FOR PUBLIC RELEASE.** The initial auth/profile registration path and app delivery are verified; core social, room access, and playback integration still require multi-user verification. The browser QA runner currently supports one browser page context per run, so it could not execute the requested concurrent two-user test in a single run.
