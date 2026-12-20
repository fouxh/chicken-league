# Design decisions

## Settled rules (2026-12-20)
- Format: 3v3 (2v2 was tried on 2026-12-20 and reverted the same day). Online room is 6 total; bots fill empty slots after a 10-second countdown, late real players replace bots
- Two circular ring goals, radius 6.0, clear team colors, no flags, no props beside goals, no dedicated goalkeeper — anyone can block/save
- Tripo animated chickens stay for all six players (blue/red), locked constant scale, never silently replaced by procedural chickens
- Strikes: beak peck (approved, unchanged), human-style leg kick, wing shot, header, backward scratch-kick, hip/chest bump. Shot poses are single-axis-dominant with the gait clip suppressed during strikes (stacked gait + pose was what made shots look twisted)
- Feint/dribble animation: head/shoulder fake, burst the other way with wing balance, smooth exit acceleration; defender wrong-footed, stumbles, recovers. Simple input: direction change + player state, strict cooldown, no spam. No keeper/sleeping event
- Stun applies only to the ball carrier; a chicken without the ball is only shoved/stumbles
- Ball and chickens enlarged; ball glow subtle (visible, not blinding)
- Camera occlusion transparency: props/models/scenery only, never players
- Visible barriers/props have no collision; only the rounded invisible wall collides. Ceiling 27. No corner sticking/shaking
- Clean HUD: no minimap, no toasts/tutorial bars; score/timer auto-hide. Player marked with gold crown/ring/arrow/name, no glow beam
- No boost button, no slide; target-lock shot, dribble with ball in front, pass/pressure, fly. Corn pickups refill stamina
- Portrait playable without rotating; landscape supported; big floating joystick; PC keyboard controls
- English UI/messages; Egyptian comedy commentary direction
- Stadium matches reference images: golden straw pitch, white lines, blue/red painted fences, hay stands both sides, trees/sunflowers, windmill corner, terracotta base
- No roll/curl animation
- Online: automatic `wss://mingos.world/chicken-league/`, isolated service port 2567 on Ahmed's server, other server work untouched; menu presence count with honest offline fallback
- Monetization placeholders only (rewarded ads / IAP), no real payments; XP/shop/customization saved locally
- Preserve the earlier approved gameplay ("اللعبة حلوه اوى وخايف ابوظها") as the safe restore point conceptually
