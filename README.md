# Chicken League

3D stylized chicken football web game inspired by Rocket League, built for Facebook Instant Games.

## Current build (2026-12-20)
- **3v3** (restored after a 2v2 trial): player + 2 AI teammates vs 3 reds, triangle formation (striker / wide support / goalside cover, no fixed goalkeeper)
- Tripo animated chickens for all six players (blue team / red team recolor), locked constant scale — no grow/shrink during animation
- Enlarged chickens and ball; ball glow kept subtle so it stays visible without blinding
- Two circular ring goals (radius 6.0), clear team colors, no flags, no props beside goals
- Target-lock shooting, physical dribbling (ball close in front, turns with player), physics touches that feel like shots
- Contextual strikes: beak peck (approved, kept as-is), human-style leg kick, wing shot, header, backward scratch-kick, hip/chest bump
- Dribble/feint animation is the top animation priority: head/shoulder fake, burst the other way with wing balance, smooth exit; wrong-footed defender stumbles and recovers. No keeper/sleeping event
- **Stun rule:** only the ball carrier can be stunned when tackled/hit; a chicken without the ball is only shoved/stumbles, never stunned
- Camera occlusion transparency applies to scenery/models/props only — players are always opaque
- Visible barriers/props have no collision; only the rounded invisible arena wall collides (no barrier shaking, no corner sticking). Ceiling 27
- Clean HUD: no minimap, no on-screen toasts; big floating joystick, portrait playable without rotating, landscape supported, PC keyboard controls
- No boost button, no slide tackle; corn pickups refill sprint stamina automatically
- 5 playable chicken types with signature abilities, character select, per-character skill trees, XP/level-up, shop/customization saved locally, ad/payment placeholders (no real payments)
- English UI/messages

## Online
- Automatic realtime endpoint: `wss://mingos.world/chicken-league/` (isolated service on Ahmed's server, port 2567; existing work on that server must not be touched)
- Menu shows live online presence count with honest offline fallback
- PLAY ONLINE: 10-second countdown, then bots fill empty slots so the 3v3 match always starts; a late real player replaces a bot

## Animation route
- Current clips: Tripo/Mixamo-spec rig (idle/walk/run/jump/turn) + code bone-overlay poses for strikes/feints, gait clip suppressed during strikes
- UniMate (open-source text-to-motion) was inspected only: no GPU here, and its weights are CC BY-NC non-commercial, so its motions cannot ship in a monetized game
- Next: real Mixamo football clips retargeted onto the chicken's existing mixamorig rig — pending Ahmed downloading the clips from mixamo.com (free Adobe ID). See `docs/animation.md`

## Assets
Optimized GLBs are kept locally for now (binary snapshot limit): chicken ~1.4MB, stadium ~1.4MB. See `assets/README.md`.

## Publishing state
The public web link still serves the 2026-12-19 build; this 2026-12-20 build is saved here as the development snapshot and is not yet published to that link.
