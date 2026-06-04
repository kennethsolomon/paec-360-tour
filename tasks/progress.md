# Progress Log

_Chronological work log. Append entries as work proceeds._

### [2026-06-04] Panorama markers + YouTube video redirect

**Completed Wave 1 (all 3 files):**
- `src/components/tour/PanoramaViewer.tsx` — added `buildMarkerHtml()` helper, `markersPluginRef`, `handleMarkerClickRef` (stale-closure fix), `syncMarkersRef` pattern. Markers sync after each `setPanorama` resolves (fixes React Strict Mode double-mount race).
- `src/components/tour/VideoModal.tsx` — replaced placeholder with `videoPoster` thumbnail + "Watch on YouTube" button (`window.open`, `_blank`, `noopener,noreferrer`).
- `src/data/scenes.ts` — added `VideoHotspot` to `facade` scene (id: `facade-video-1`, yaw: 0.5, pitch: -0.1).

**Verified:**
- `psv-marker-facade-video-1` appears in DOM after panorama loads ✓
- Clicking marker opens VideoModal (confirmed via Playwright backdrop intercept) ✓
- `bun run lint` → 0 errors, 0 warnings ✓

### [2026-06-04 15:16:24] Session ended
- Branch: unknown
- Commits this session: 0

### [2026-06-04 15:24:51] Session ended
- Branch: unknown
- Commits this session: 0

### [2026-06-04] Context compaction occurred at 20:17:31

### [2026-06-04 20:19:28] Session ended
- Branch: unknown
- Commits this session: 0

### [2026-06-04 20:23:30] Session ended
- Branch: unknown
- Commits this session: 0
- [20:24] Auto: git commit — "$(cat <<"

### [2026-06-04 20:24:06] Session ended
- Branch: main
- Commits this session: 1

### [2026-06-04 20:29:27] Session ended
- Branch: main
- Commits this session: 1

### [2026-06-04 20:33:39] Session ended
- Branch: main
- Commits this session: 1

### [2026-06-04 20:36:26] Session ended
- Branch: main
- Commits this session: 2

### [2026-06-04 20:41:07] Session ended
- Branch: main
- Commits this session: 2

### [2026-06-04 21:03:49] Session ended
- Branch: main
- Commits this session: 2

### [2026-06-04 21:04:56] Session ended
- Branch: main
- Commits this session: 2

### [2026-06-04 21:07:42] Session ended
- Branch: main
- Commits this session: 3

### [2026-06-04 21:09:33] Session ended
- Branch: main
- Commits this session: 3

### [2026-06-04 21:15:36] Session ended
- Branch: main
- Commits this session: 4

### [2026-06-04 21:23:32] Session ended
- Branch: main
- Commits this session: 4

### [2026-06-04 21:24:16] Session ended
- Branch: main
- Commits this session: 3

### [2026-06-04 21:29:06] Session ended
- Branch: main
- Commits this session: 3

### [2026-06-04 21:32:23] Session ended
- Branch: main
- Commits this session: 3

### [2026-06-04 21:37:52] Session ended
- Branch: main
- Commits this session: 2

### [2026-06-04] Context compaction occurred at 22:00:37
