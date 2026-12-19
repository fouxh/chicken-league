# Chicken League

3D stylized chicken football web game inspired by Rocket League, built for Facebook Instant Games.

## Current state
- 3v3, single player with AI, online mode in preparation (realtime, free-tier trial first)
- Tripo chicken model (rigged, idle/walk/run/jump/turn) and Tripo segmented stadium
- Circular ring goals, target-lock shooting, dribbling, contextual chicken strikes
- Skill drops, corn stamina, simple direction tricks, hover dive scatter
- Touch (big floating joystick) + PC keyboard controls
- English UI

## Backend plan (online)
Authoritative realtime rooms. Trial without paying first: Cloudflare Durable Objects free tier or local Colyseus tunnel. Production candidate: Colyseus on Fly.io/Hetzner. Facebook Instant Games for entry/invites after online works.

## Assets
Optimized GLBs are kept locally for now (binary snapshot limit): chicken ~1.4MB, stadium ~1.4MB.
