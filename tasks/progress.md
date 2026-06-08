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
- [22:01] Auto: git commit — "$(cat <<"

### [2026-06-04 22:01:43] Session ended
- Branch: main
- Commits this session: 3

### [2026-06-04 22:05:37] Session ended
- Branch: main
- Commits this session: 4

### [2026-06-04 22:16:47] Session ended
- Branch: main
- Commits this session: 3

### [2026-06-04 22:27:34] Session ended
- Branch: main
- Commits this session: 4

### [2026-06-04 22:52:22] Session ended
- Branch: main
- Commits this session: 5

### [2026-06-04 23:14:51] Session ended
- Branch: main
- Commits this session: 4

### [2026-06-04 23:20:10] Session ended
- Branch: main
- Commits this session: 4

### [2026-06-04 23:49:53] Session ended
- Branch: main
- Commits this session: 4

### [2026-06-04 23:52:43] Session ended
- Branch: main
- Commits this session: 4

### [2026-06-04 23:53:58] Session ended
- Branch: main
- Commits this session: 4

### [2026-06-04 23:57:07] Session ended
- Branch: main
- Commits this session: 5

### [2026-06-04 23:59:12] Session ended
- Branch: main
- Commits this session: 6

### [2026-06-05 00:01:13] Session ended
- Branch: main
- Commits this session: 7

### [2026-06-05 00:03:42] Session ended
- Branch: main
- Commits this session: 8

### [2026-06-05 00:06:41] Session ended
- Branch: main
- Commits this session: 9

### [2026-06-05 00:11:32] Session ended
- Branch: main
- Commits this session: 9

### [2026-06-05 00:11:54] Session ended
- Branch: main
- Commits this session: 9

### [2026-06-05 00:12:10] Session ended
- Branch: main
- Commits this session: 9

### [2026-06-05 00:14:45] Session ended
- Branch: main
- Commits this session: 10

### [2026-06-05 00:24:04] Session ended
- Branch: main
- Commits this session: 8

### [2026-06-05 00:31:07] Session ended
- Branch: main
- Commits this session: 8

### [2026-06-05 02:39:02] Session ended
- Branch: feat/thumbnail-image-marker
- Commits this session: 1

### [2026-06-05 08:20:30] Session ended
- Branch: feat/thumbnail-image-marker
- Commits this session: 1

### [2026-06-05 08:29:29] Session ended
- Branch: feat/thumbnail-image-marker
- Commits this session: 2

### [2026-06-05 08:38:40] Session ended
- Branch: feat/thumbnail-image-marker
- Commits this session: 2

### [2026-06-05 08:43:22] Session ended
- Branch: feat/thumbnail-image-marker
- Commits this session: 3

### [2026-06-05 08:54:47] Session ended
- Branch: feat/thumbnail-image-marker
- Commits this session: 4

### [2026-06-05 08:56:49] Session ended
- Branch: feat/thumbnail-image-marker
- Commits this session: 5

### [2026-06-05 09:05:57] Session ended
- Branch: feat/thumbnail-image-marker
- Commits this session: 5

### [2026-06-05 09:10:28] Session ended
- Branch: feat/thumbnail-image-marker
- Commits this session: 6

### [2026-06-05 09:12:34] Session ended
- Branch: feat/thumbnail-image-marker
- Commits this session: 6

### [2026-06-05 10:13:16] Session ended
- Branch: feat/thumbnail-image-marker
- Commits this session: 1

### [2026-06-05 13:06:49] Session ended
- Branch: main
- Commits this session: 2

### [2026-06-05 13:10:08] Session ended
- Branch: main
- Commits this session: 2

### [2026-06-05 13:10:25] Session ended
- Branch: main
- Commits this session: 3

### [2026-06-05 13:11:48] Session ended
- Branch: main
- Commits this session: 3

### [2026-06-05 13:38:09] Session ended
- Branch: main
- Commits this session: 3
