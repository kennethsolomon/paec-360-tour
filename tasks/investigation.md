# Investigation: Panorama Markers + YouTube Video Redirect

**Date:** 2026-06-04
**Scope:** How PSV markers are defined/rendered, how VideoHotspot and VideoModal work, and what gaps exist between the current implementation and a working YouTube-redirect marker.
**Status:** complete

---

## Entry Points

| Type | Name | File | Handler |
|------|------|------|---------|
| Component | `PanoramaViewer` | `src/components/tour/PanoramaViewer.tsx:21` | Initializes MarkersPlugin + routes clicks |
| Event | `select-marker` (PSV) | `PanoramaViewer.tsx:94` | → `handleMarkerClick(markerId)` |
| Callback | `onVideoClick` | `PanoramaViewer.tsx:52` | Fired for `type: 'video'` hotspots |
| Page | `TourPage` | `src/app/science-xpdition/tour/[sceneSlug]/page.tsx` | Sets `activeModal` state |
| Modal | `VideoModal` | `src/components/tour/VideoModal.tsx:11` | Renders video UI |

---

## Data Model

| Type/Interface | File | Key Fields |
|---------------|------|-----------|
| `VideoHotspot` | `src/data/scenes.ts:20` | `id`, `type:'video'`, `label`, `tooltip`, `yaw`, `pitch`, `videoUrl: string`, `videoPoster?: string`, `title?: string` |
| `Scene` | `src/data/scenes.ts:68` | `hotspots: Hotspot[]` — currently `[]` on all 17 scenes |
| `Hotspot` | `src/data/scenes.ts:66` | Union of all 5 hotspot types |

---

## Existing Tests

None. No test framework configured.

---

## Config & Flags

| Package | Version |
|---------|---------|
| `@photo-sphere-viewer/core` | ^5.14.1 |
| `@photo-sphere-viewer/markers-plugin` | ^5.14.1 |

---

## Load-Bearing Files

- `src/components/tour/PanoramaViewer.tsx` — initializes PSV + MarkersPlugin, routes marker clicks
- `src/data/scenes.ts` — all scene + hotspot type definitions
- `src/components/tour/VideoModal.tsx` — video UI (currently a placeholder only)
- `src/app/science-xpdition/tour/[sceneSlug]/page.tsx` — manages modal state

---

## Critical Gap — Markers Never Added to PSV

**This is the most important finding.**

`PanoramaViewer` initializes `MarkersPlugin` with `markers: []` at line 88 and **never calls `markersPlugin.addMarker()` or `markersPlugin.setMarkers()`**. There is no `useEffect` that converts `scene.hotspots` into PSV marker objects.

Result: Even if you add hotspots to `scenes.ts`, nothing appears on the panorama because the markers are never registered with PSV.

**Fix needed:** Add a `useEffect` that watches `scene.hotspots` and syncs them to PSV via:
```typescript
markersPlugin.clearMarkers();
scene.hotspots.forEach(h => markersPlugin.addMarker({ id: h.id, html: ..., yaw: h.yaw, pitch: h.pitch, tooltip: h.tooltip }));
```

The marker HTML classes (`.marker-video`, `.marker-info`, etc.) are already defined in the component's `<style>` block — they just need to be used.

---

## VideoModal Gap — Placeholder Only

`VideoModal` at `src/components/tour/VideoModal.tsx:31` renders a static "Video Player Placeholder" — it does NOT embed or redirect to the URL stored in `hotspot.videoUrl`.

For YouTube support, two options:
1. **Embed iframe** — convert YouTube URL to embed format (`youtu.be/ID` → `youtube.com/embed/ID`), render `<iframe>`
2. **Redirect / open new tab** — `window.open(hotspot.videoUrl, '_blank')`

The user's description ("redirect to a YouTube video") most closely matches option 2 (open tab), but option 1 (embed) keeps users in the tour experience.

---

## PSV Marker HTML Format (v5)

PSV v5 markers support `html` (string) or `element` (DOM node). Based on existing CSS in `PanoramaViewer.tsx:199`, the pattern to use:

```typescript
markersPlugin.addMarker({
  id: hotspot.id,
  html: `<div class="marker-wrapper"><div class="marker-video"><svg ...play icon... /></div></div>`,
  position: { yaw: hotspot.yaw, pitch: hotspot.pitch },
  tooltip: hotspot.tooltip,
  data: { type: hotspot.type },
});
```

---

## Prior Decisions Referenced

- `tasks/lessons.md`: PSV v5 + React Strict Mode — use RAF + cancelled flag for `setPanorama()`. The same pattern applies to any viewer-plugin operations that need stable refs.
- `tasks/lessons.md`: PSV v5 event types are strict — use plugin-level `addEventListener('select-marker', ...)`, not viewer-level events (already done correctly at line 94).

---

## God Nodes

- `src/data/scenes.ts` — all hotspot/scene data originates here; any marker needs an entry here first
- `src/components/tour/PanoramaViewer.tsx` — controls what PSV renders; all marker sync logic lives here

---

## Unknowns / Open Questions

1. Should the YouTube video open in a modal iframe embed, or redirect/open a new tab? User said "redirect" but embed is smoother UX.
2. Should the thumbnail shown in the marker tooltip use `videoPoster` field, or is a generic play-icon marker sufficient?
3. Which specific scene should get the first YouTube marker (for demo/testing)?

---

## Entry Point for the Brainstorm

The implementation is two parts: (1) add a `useEffect` in `PanoramaViewer` to sync `scene.hotspots` → PSV markers (the missing bridge), and (2) update `VideoModal` to handle YouTube URLs — either embed or redirect. The data model (`VideoHotspot`) already supports everything needed.
