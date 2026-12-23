# Social Watch Party and Messaging UX Design

Date: 2026-12-23
Status: Implementing under the user's explicit request to continue development.

## Intent
Make social features understandable on phones and remove the host-only invitation dead end. A room participant should be able to invite their own online friends without asking the host to send a link. Direct messages should behave like a familiar mobile messenger instead of showing contacts and a mostly empty conversation at the same time. Developer information should be discoverable as a real application page.

## Approaches considered
- Host-only invitations with clearer copy: rejected because the screenshots show a normal member cannot invite anyone, which is the observed dead end.
- Any authenticated account can invite anyone: rejected because it bypasses room membership and friendship boundaries.
- Any current room member can invite their own accepted friends who are online: selected. The server verifies current room membership, friendship, fresh online session, room state, expiry, duplicate pending invite, rate limit. Invite status queries are scoped to the current inviter.
- Keep contacts and chat visible together on mobile: rejected because it wastes the narrow viewport and confuses navigation.
- WhatsApp-style mobile navigation: selected. Mobile starts on a full contact list; selecting a contact opens a full chat view with an explicit back control. Desktop retains the two-pane layout.

## Goals
- Every current room member sees a clear Undang teman action.
- The invitee sees Terima & masuk or Tolak; accepting adds the invitee to that room without a share URL.
- Mobile DM shows one primary surface at a time: contacts or conversation.
- Desktop DM remains a contact pane plus conversation pane.
- Tentang developer is reachable from the main navigation and links to the supplied YouTube channel.

## Security and non-goals
- No invitation to strangers; inviter and invitee must be friends.
- No invitation to offline or stale-session users.
- No accepting another user's invite.
- No room entry via share links is removed; link sharing remains a fallback.
- No change to auth storage, DM API schema, room playback synchronization, or project branding.
- No real push notifications are claimed: the existing invitation inbox remains polling-based.

## Files
- apps/api/src/index.js: room-member authorization for invitation create/status endpoints.
- apps/web/index.html: visible room invitation for all participants, mobile DM navigation, and developer information page.
- tests/room-invites.test.mjs, tests/dm-chat-ui.test.mjs, new developer-page tests: regression contracts.
- scripts/room-invites-e2e.mjs: three-account live test proving a non-host member can invite their own friend.
- scripts/check.mjs: static regression checks.
- README.md, docs/QA_CHECKLIST.md, docs/BACKEND_AUDIT.md: release and audit record.