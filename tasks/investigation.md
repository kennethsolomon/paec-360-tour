# Investigation: Thumbnail-style Image Marker

**Date:** 2026-06-05
**Scope:** How markers are defined, rendered, and wired to modals — what's needed to make an info marker appear as a thumbnail image in the 360 scene
**Status:** complete

## Entry Points

| Type | Name | File | Handler |
|------|------|------|---------|
| Data | `InfoHotspot` type | `src/data/scenes.ts:3` | — |
| Render | `syncMarkersRef` | `src/components/tour/PanoramaViewer.tsx:235` | Adds markers to PSV plugin |
| Click | `handleMarkerClick` | `src/components/tour/PanoramaViewer.tsx:87` | Dispatches `onInfoClick(hotspot)` |
| Modal | `InfoModal` | `src/components/tour/InfoModal.tsx` | Receives `InfoHotspot`, renders content |
| Page | `TourPage` | `src/app/science-xpdition/tour/[sceneSlug]/page.tsx:103` | Sets `activeModal` state |

## Data Model

| Type | File | Key fields |
|------|------|-----------|
| `InfoHotspot` | `src/data/scenes.ts:3` | `id`, `type`, `yaw`, `pitch`, `title`, `description`, `image?`, `galleryImages?` |
| `Scene` | `src/data/scenes.ts:73` | `hotspots: Hotspot[]` |
| Scene #9 | `src/data/scenes.ts:199` | `biological-specimens-03` — `09_Biological_Specimens03.jpg` — `hotspots: []` |

## How Markers Are Currently Rendered

`syncMarkersRef` at `PanoramaViewer.tsx:240` iterates `scene.hotspots` and calls `plugin.addMarker()`:

- **video hotspots** → `imageLayer` (canvas-drawn 128×128 WebGL quad at yaw/pitch)
- **all other hotspots** → `html: buildMarkerHtml(type)` — an SVG icon inside a colored circle div

PSV MarkersPlugin also supports an **`image` marker type** (not yet used in this codebase):
```js
plugin.addMarker({
  id: hotspot.id,
  image: "/path/to/thumbnail.jpg",
  size: { width: 120, height: 80 },
  position: { yaw: hotspot.yaw, pitch: hotspot.pitch },
  tooltip: { content: hotspot.tooltip, position: "top" },
});
```
This renders as a rectangular photo/thumbnail pin, CSS3D-based (always faces camera). Unlike `imageLayer` (WebGL surface quad), the `image` type stays upright and behaves like a floating card — the natural "thumbnail" look.

## Existing Tests

None. No test framework configured.

## Config & Flags

| Package | Version |
|---------|---------|
| `@photo-sphere-viewer/markers-plugin` | ^5.14.1 |

## Load-Bearing Files Read

- `src/data/scenes.ts` — all 17 scenes + hotspot type definitions
- `src/components/tour/PanoramaViewer.tsx` — PSV init, marker sync, click dispatch, CSS

## Prior Decisions Referenced

- `tasks/findings.md` 2026-06-04: sync gap was fixed; video markers use `imageLayer` for WebGL performance
- `tasks/lessons.md` 2026-06-04: PSV v5 Strict Mode RAF pattern is mandatory; `imageLayer` positions use 4-point quad

## What "Image #9" Likely Means

"Image #9" most likely refers to **panorama image #9** = `09_Biological_Specimens03.jpg` = scene `biological-specimens-03` (currently `hotspots: []`). The user wants to add a new info marker to this scene that renders as a thumbnail image rather than the standard icon button.

## God Nodes

- `src/components/tour/PanoramaViewer.tsx` — all marker rendering + click dispatch flows through here; change point is `syncMarkersRef` at line 240
- `src/data/scenes.ts` — single source of truth for all hotspot data

## Unknowns / Open Questions

1. Which scene should this marker go on, and at what yaw/pitch?
2. Should the thumbnail image (the marker pin) be the same as `InfoHotspot.image` (shown inside the modal), or a separate dedicated field (e.g., `markerImage`)?
3. Should this be a reusable feature for any info hotspot, or a one-off?

## Entry Point for the Brainstorm

Single change point: `syncMarkersRef` at `PanoramaViewer.tsx:240` — add one branch: `if (hotspot.type === "info" && hotspot.markerImage)` → use PSV `image` marker type. No modal or click-handling changes needed; `handleMarkerClick` already dispatches `onInfoClick` for all info hotspots.
