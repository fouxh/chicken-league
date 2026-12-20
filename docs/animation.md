# Animation route

## Current
- Chicken: Tripo-generated, Mixamo-spec rig, clips idle/walk/run/jump/turn, optimized GLB ~1.38MB
- Strikes/feints: code bone-overlay poses over the base clips; gait suppressed during strikes; beak peck pose untouched (Ahmed approved it)
- Constant model scale locked through every animation

## UniMate (inspected, not used)
- Open-source text-to-motion for arbitrary skeletons incl. birds; repo cloned/read only — no weights downloaded, no code installed or run, no motion generated
- This machine has no GPU; UniMate wants CUDA + Python 3.10
- Code is MIT but weights are CC BY-NC non-commercial: motions cannot ship in a monetized Chicken League

## Mixamo (next, pending Ahmed)
- The chicken already has a mixamorig rig, so Mixamo football clips retarget by bone name with no GPU
- Blocked only by download: Mixamo requires a free Adobe ID login at mixamo.com
- Priority clips: Forward Jog Dribbling Soccer Ball, Kick Soccerball, Strike Forward Jog, Soccer Penalty Kick, Header Soccerball, Receive Soccerball, Kick Up Soccerball, Offensive Idle
- Download settings: FBX Binary, Without Skin, 30fps, no keyframe reduction, In Place for dribble/idle
- Mixamo has no true step-over/feint clip: feint stays dribble clip + code body/head fake, wing/head overlay layer, beak peck unchanged
- Caveat to judge in test build: human kicks on short chicken legs may look comedic
