# VanillaBeamsTV redesign prompt

Build VanillaBeamsTV around two things a visitor can do immediately: watch Vanilla on Twitch or pick a moment to enjoy between streams. Borrow Crunchy’s short navigation, clear reading order, and use of creator artwork. Give Vanilla her own visual identity with her event emotes and captions. Feature the 4 a.m. solo-queue moment once with both watch links. Give Instagram photos, Reels, TikToks, and longer YouTube uploads room to breathe. Keep Discord and the Minecraft guide, perks, and world map easy to reach on a phone.

## Visual direction

Use the original illustrated channel portrait beside Vanilla�s introduction when the stream is offline. Her sleepy Rudolph butterfly appears once beside the Discord invitation. Keep the header as a wordmark and use the blindfolded Vanilla cone as the favicon. Lead with blush pink, use raspberry for accents, and leave breathing room in warm white. VanillaBeamsTV’s Twitch channel points are called **Vanilla Extract**. Give posts and server instructions space and clear type. Use solid surfaces and rules throughout the site.

## Updating the picks

Vanilla or a mod supplies the original post URL and desired headline. DTB edits `src/creatorContent.js`, previews the site, and publishes through the existing repository workflow. The first three TikTok or Instagram entries appear up front. More clips & posts reveals the rest. YouTube entries marked `Short` appear beside longer uploads. Twitch links open the clip and replay collections. Add another platform URL to the existing moment when the footage matches. Only one entry should have `featured: true`. Choose the order and featured pick during editorial review.

Supply a locally owned poster URL in `poster` when one is available. The existing cover designs also work without an image or a third-party player. The photo format uses a camera icon and a direct post link. YouTube entries may link to an earlier installment with `previous`.

Live status uses a cached public uptime lookup. A recognized live duration promotes the stream, a confirmed offline response offers the feature and replays, and a blocked or unavailable lookup leaves the feature and a neutral Twitch action. The live player appears inline wherever its container meets Twitch�s 400 � 300 minimum. The live player requests muted autoplay. Mobile viewers tap to start playback. If status is unknown they can load the player or open Twitch directly. Narrow screens keep the portrait and direct Twitch action. The Minecraft menu item opens the player guide.
