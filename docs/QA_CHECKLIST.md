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
