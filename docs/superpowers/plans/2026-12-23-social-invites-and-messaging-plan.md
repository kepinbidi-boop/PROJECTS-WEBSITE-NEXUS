# Social Invitations and Mobile Messaging Implementation Plan

> For agentic workers: This plan is being executed inline in the current session as requested. Steps use checkbox syntax for tracking.

Goal: Remove the member-invite dead end, make private messages intuitive on mobile, and make developer information discoverable.

Architecture: Keep the existing Cloudflare Worker and D1 invitation system. Relax invitation sending/status lookup from room-owner-only to current-room-member-only while preserving friendship, presence, room and recipient checks. Adapt the existing vanilla-JS DM surface with responsive state classes; add a first-party developer information screen.

Tech Stack: Cloudflare Workers, D1, HTML/CSS/Vanilla JavaScript, Node.js test runner, GitHub Actions.

Spec: docs/superpowers/specs/2026-12-23-social-invites-and-messaging-design.md

## Global Constraints
- Work only on branch watch-together.
- Keep the dedicated Watch Together D1 database and existing auth/DM schemas unchanged.
- Do not add dependencies.
- Keep share-link joining as a fallback; it is not the default invite action.
- Preserve incoming invitation recipient ownership and 2-minute expiry.
- Do not claim WebSocket or push delivery; polling remains near-real-time.
- Preserve desktop two-pane DM and mobile one-screen-at-a-time navigation.

## Review Focus
- A room member who is not owner must be able to invite only their own friends; host-only room close controls remain unchanged.
- An invitee already in the room or a user who left the room must not receive/send room invites incorrectly.
- A non-host inviter must only see status for invites they personally sent.
- On mobile, selecting and returning from a DM must not leave stale polling intervals.
- The developer page must open from navigation and its external YouTube link must be safe and accessible.

---

### Task 1: Member-scoped invitations
Files: apps/api/src/index.js, apps/web/index.html, tests/room-invites.test.mjs, scripts/room-invites-e2e.mjs
- [ ] Add failing tests for non-owner room-member authorization, inviter-scoped outgoing status, and invite action visibility for every member.
- [ ] Run the tests and confirm they fail on host-only authorization.
- [ ] Change create/status endpoints to require current room membership, not room ownership.
- [ ] Keep friendship, fresh online session, room-open, already-member, 2-minute TTL, duplicate suppression and rate limits.
- [ ] Show Undang teman to all room participants; keep Tutup host-only and label link sharing as fallback.
- [ ] Update E2E to create a third account who is only friends with the accepted guest, then verify that non-host can invite the third user to the same private room.
- [ ] Run regression tests and isolated live E2E; remove QA data and verify cleanup.

### Task 2: Mobile DM navigation
Files: apps/web/index.html, tests/dm-chat-ui.test.mjs
- [ ] Add failing tests for mobile contact-list mode, selected-conversation mode, and return-to-list behavior.
- [ ] Make the mobile list vertical and full-width.
- [ ] Hide the message pane until a contact is selected.
- [ ] On selection, hide the list and show full-height conversation with a visible back control.
- [ ] Keep the desktop split layout.
- [ ] Stop polling when returning to the list and restart it only for the selected peer.
- [ ] Run DM and whole-suite tests.

### Task 3: Developer information discoverability
Files: apps/web/index.html, developer page test
- [ ] Add Tentang developer navigation and a dedicated Narevv screen.
- [ ] Show a clear identity, short project note and exact supplied YouTube link with safe external-link attributes.
- [ ] Run responsive and navigation tests.

### Task 4: Release verification and documentation
Files: scripts/check.mjs, README.md, docs/QA_CHECKLIST.md, docs/BACKEND_AUDIT.md; sync frontend into Worker APP_HTML and deploy tested source.
- [ ] Run full CI and inspect complete result.
- [ ] Deploy only after frontend and embedded HTML match and CI passes.
- [ ] Verify Worker version, traffic and D1 binding.
- [ ] Run health check through an available external browser/connector.
- [ ] Record any manual mobile/browser verification still outstanding.