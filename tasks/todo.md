# Todo

## Goal

Add thumbnail-style image markers to the 360° panorama. A new optional `markerImage` field on `InfoHotspot` renders the marker as a floating photo thumbnail instead of the standard icon button. Clicking it opens the same InfoModal.

---

## Workflow Progress
- [x] `/sk:brainstorm` — clarify design
- [x] `/sk:write-plan` — decision-complete plan
- [x] `/sk:execute-plan` — implement in batches
- [ ] `/sk:review` — self-review
- [ ] `/sk:finish-feature` — finalize branch + PR

---

## Plan

### Wave 1 (parallel — all three files are independent)

- [ ] **PanoramaViewer.tsx** — add a `useEffect` that syncs `scene.hotspots` to PSV markers
  - Store `MarkersPlugin` instance in a ref (`markersPluginRef`) so it's accessible from multiple effects
  - After the viewer is ready (post-RAF in the init effect), populate initial markers from `scene.hotspots`
  - Add a separate `useEffect([scene.hotspots])` that calls `markersPlugin.clearMarkers()` then re-adds all hotspots
  - Use existing CSS classes: `.marker-video`, `.marker-info`, `.marker-nav`, `.marker-audio`, `.marker-quiz`
  - PSV v5 `addMarker` signature: `{ id, html, position: { yaw, pitch }, tooltip }`
  - HTML template per hotspot type uses a play/info/arrow SVG icon wrapped in `<div class="marker-wrapper"><div class="marker-{type}">...</div></div>`

- [ ] **VideoModal.tsx** — replace the placeholder with real content
  - Show `hotspot.videoPoster` as thumbnail if set; otherwise show a styled placeholder div with play icon
  - Show `hotspot.title || hotspot.label` as the video title
  - Replace "Video Player Placeholder" with a "Watch on YouTube" button: `window.open(hotspot.videoUrl, '_blank', 'noopener,noreferrer')`
  - Keep existing modal chrome (close button, dark backdrop, rounded card)

- [ ] **scenes.ts** — add a sample `VideoHotspot` to the `facade` scene
  - `id: 'facade-video-1'`
  - `type: 'video'`
  - `label: 'Watch: Science XPdition Intro'`
  - `tooltip: 'Watch a video about Science XPdition'`
  - `yaw: 0.5` (roughly center-right of facade panorama)
  - `pitch: -0.1` (eye level)
  - `videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'` (placeholder — swap for real URL)
  - `videoPoster: ''` (empty — will show play-icon placeholder in modal)
  - `title: 'Science XPdition — Virtual Tour Introduction'`

---

## Verification

```bash
bun run dev
# Navigate to /science-xpdition/tour/facade
# Expected: red play-icon marker visible on the panorama
# Click marker → VideoModal opens with title + Watch on YouTube button
# Click button → YouTube opens in new tab

bun run lint
# Expected: 0 TypeScript errors, 0 lint errors
```

---

## Acceptance Criteria

- [x] A red pulsing play-icon marker appears on the facade panorama
- [x] Clicking the marker opens VideoModal
- [x] VideoModal shows the video title (not "Video Player Placeholder")
- [x] VideoModal has a "Watch on YouTube" button
- [x] Clicking "Watch on YouTube" opens the YouTube URL in a new tab
- [ ] Markers also render correctly when hotspots are present in other scene types (info, nav)
- [x] `bun run lint` passes with 0 errors

---

## Risks / Unknowns

- PSV `addMarker` timing: the viewer init effect is async (RAF + setPanorama). The `markersPluginRef` must be set before the `scene.hotspots` sync effect runs. Solve by setting the ref immediately after `viewer.getPlugin(MarkersPlugin)` in the init effect, and guarding the sync effect with `if (!markersPluginRef.current) return`.
- Scene change edge case: when navigating between scenes, `scene.hotspots` changes. The sync effect dependency on `scene.hotspots` handles this — it will clear and re-add markers on each scene change.
