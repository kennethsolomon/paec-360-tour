# Architecture Decision Records

A cumulative log of key design decisions made across features. Append-only — never overwrite.

## [2026-06-04] Panorama Markers + YouTube Video Redirect

**Context:** Panorama scenes need clickable markers that preview a thumbnail and redirect to YouTube videos. The MarkersPlugin is already initialized but hotspots are never synced to PSV markers.

**Decision:** Fix the hotspot→PSV sync gap in PanoramaViewer, update VideoModal to show thumbnail + "Watch on YouTube" button (new tab), and add a sample VideoHotspot to scenes.ts.

**Rationale:** The VideoHotspot type, VideoModal component, and TourPage modal state management all already exist. Only the sync bridge (useEffect in PanoramaViewer) and VideoModal content are missing. New-tab redirect chosen over iframe embed to avoid YouTube's embed restrictions.

**Consequences:** Videos open outside the tour experience (new tab). If inline playback is needed later, swap to YouTube embed iframe in VideoModal — the data model already supports it via `videoUrl`.

**Status:** accepted
