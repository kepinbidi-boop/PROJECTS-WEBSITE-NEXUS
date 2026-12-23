# Watch Together — Design System

## Product identity
Watch Together is a social watch-party product for friends watching YouTube videos and YouTube Live together. Its interface should feel like a private, calm digital room—not a generic productivity dashboard.

## Visual language
- Base canvas: deep ink/navy (#090B16) with restrained indigo and blue atmospheric gradients.
- Surfaces: layered navy panels (#12182A, #1A2239) with low-contrast borders (#293451).
- Primary accent: violet (#9273FF) to blue (#4B9EFF) for room creation and key navigation.
- Social/online accent: mint (#49D5A0); presence is accompanied by a name or label, not color alone.
- DM surface: dark WhatsApp-inspired palette, charcoal incoming bubbles (#202C33), deep green outgoing bubbles (#075E54), muted timestamps.
- Typography: Space Grotesk for display headings; DM Sans for interface/body text.

## Layout principles
- Desktop: persistent side navigation and content canvas; DM uses a two-pane contacts/conversation layout.
- Mobile: one primary task surface at a time. DM starts with a full-width vertical contact list; selecting a contact opens the full conversation with a clear back control.
- Watch rooms: video is primary. Chat follows the player on narrow screens. Room actions wrap instead of causing horizontal overflow.
- Layouts must work at device width without pinch-zoom. Inputs use at least 16px text on narrow devices.
- Respect dynamic viewport height and safe areas; avoid clipping content behind browser/system UI.

## Interaction contracts
- A room participant sees “Undang teman online”; share links are secondary and labelled as an alternative.
- Any current room member may invite only their own accepted friends with a fresh online session. The server enforces membership, friendship, presence, expiry, duplicate suppression and rate limits.
- Only the room host may close a room; invitation is not host-only.
- Invitation response belongs only to the invitee and offers “Terima & masuk” or “Tolak”.
- On mobile DM, selecting a contact opens the conversation; back returns to contacts and stops message polling. Desktop keeps two panes.
- “Tentang developer” identifies Narevv and links to the supplied YouTube channel using a safe external link.

## Responsive and accessibility baseline
- Use semantic buttons for actions and links for navigation.
- Icon-only controls require accessible labels.
- Keep focus styles, touch targets, disabled/busy states and readable contrast.
- Preserve messages when send fails; do not force scroll when users read older content.
- Do not claim instant push delivery while invitations use polling.
