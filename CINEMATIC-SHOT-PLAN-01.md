# GTXTA — Opening cinematic production / Chapter 1

Art direction: realistic neo-noir 32-bit pixel art, consistent John, Eve, Rustbucket and Bayfront reference sheets. All shots use a fixed tripod camera, no pan, tilt, zoom, dolly, tracking, orbit, handheld shake or perspective drift. Character actions, rain, headlights, reflections and ambient background movement provide motion. Preserve seed composition, pixel scale, architecture, character identity and wardrobe. No video-generated dialogue, subtitles, text overlays, soundtrack, logos or HUD. Render 16:9, 1080p if supported, one continuous shot per clip, no cuts. Use original recorded Ash/Cali audio in the edit. Durations are target lengths, trim or extend using static holds if the selected model cannot produce the requested duration.

## Shot 01 — Harbor County (8s)
Seed: fixed high-angle panoramic view over industrial coastal metropolis at dusk/night, harbor cranes and distant skyline. Keep camera locked at this exact viewpoint. Slowly moving distant traffic, ship lights, subtle rain haze and water reflections. No camera motion. A quiet cinematic establishing shot.

## Shot 02 — Rustbucket (8s)
Seed: fixed curbside three-quarter view of a wet coastal road. Exact weathered charcoal two-door coupe with mismatched gray door, dented front fender, chrome bumpers and warm rectangular headlights. Car enters frame from left, crosses naturally and exits right. Reflections move with the car. Keep all buildings and horizon fixed. No following camera.

## Shot 03 — John and Eve (10s)
Seed: fixed interior two-shot from the rear seat, John driving on left, Eve passenger on right. Match character sheets exactly. The car moves, but camera is rigidly attached to cabin; no reframing or perspective drift. Subtle breathing, occasional glances, passing light across faces and rain outside. Natural restrained facial movement; no exaggerated mouth motion, no generated dialogue.

## Shot 04 — The promise (10s)
Seed: fixed medium close-up of Eve in passenger seat, seen from driver's side, John partly visible. Eve looks from windshield to John, briefly holds a vulnerable expression, then looks ahead. John remains mostly still. Passing amber streetlights and rain on glass. No focus pumping, zoom or camera movement. Preserve exact clothing and facial proportions.

## Shot 05 — Bayfront arrival (8s)
Seed: the rendered Bayfront workshop exterior, fixed ground-level wide composition with open space for a car. Rain falls gently. Rustbucket enters frame at low speed, stops near workshop entrance, lights switch off. Leave final frame steady; no moving camera.

## Shot 06 — Last Paycheck (8s)
Seed: fixed close-up of greasy workshop counter, amber desk lamp, mechanic's hand on thick brown envelope, John's hand on opposite side. Mechanic slides envelope across the counter. John's hand takes it. Hold final moment. No pan, tilt or zoom; no unexpected props or finger deformation. Cut to playable mission during editing.

## Integration
Edit six shots into `scenes/clips/m01-intro.mp4`, register `{"id":"M01-INTRO","file":"scenes/clips/m01-intro.mp4","duration":52}` in `scenes/clips.json`. Video is muted by the player, so use the separate existing game voice and sound systems; final line-timing still needs editing. Outcome files use M01-C1-R, M01-C2-R, M01-C3-R, and heist outcomes use S/F suffixes. Register only existing uploaded files. Clips play in the scene panel, not a popup. Missing assets return to the rendered district scene.

Current district art assets are separate environment backgrounds, not final seed frames for the six action shots.
