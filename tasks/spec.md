# Bug Spec: 360° View — Loading Loop + White Background

## Symptoms
- `/science-xpdition/tour/orientation-area` (and all tour scenes) shows an infinite loading spinner
- After loading resolves the view stays white — the PSV canvas never becomes visible

---

## Root Cause

### Cause 1 — `if (ok)` guard blocks loading from ever clearing (PRIMARY)

`PanoramaViewer.tsx:75-79`:
```typescript
viewer.setPanorama(panoramaRef.current)
  .then((ok) => {
    if (ok) {           // BUG: only clears loading when PSV returns true
      setIsLoading(false);
      onReadyRef.current?.();
    }
    // if ok=false: isLoading stays true forever → white bg loop
  })
```

PSV v5's `setPanorama()` returns `ok=false` when:
- Another call interrupts it (e.g., React 18 Strict Mode double-invocation destroys the viewer mid-load)
- The viewer is destroyed while the promise is still pending

In React 18 Strict Mode (dev), effects intentionally run twice:
1. First mount → viewer created → `setPanorama()` called → promise pending
2. Cleanup → `viewer.destroy()` → **cancels pending setPanorama → resolves `ok=false`**
3. Remount → new viewer → new `setPanorama()` called

The second `setPanorama()` may return `ok=true` — but the `if (ok)` guard on the first run already caused a visible loop. The issue also reproduces in production if any interruption occurs.

### Cause 2 — No `panorama` in Viewer constructor (SECONDARY)

`PanoramaViewer.tsx:57-65`: The Viewer is created without a `panorama` config option. PSV v5 is then called via `setPanorama()` immediately after construction. If PSV's internal WebGL renderer isn't fully initialized when `setPanorama()` is called (a race condition possible in PSV v5), the promise resolves with `ok=false`. PSV v5's canonical usage passes `panorama` to the constructor and listens for the `ready` event instead.

### Cause 3 — White background IS the loading overlay

`PanoramaViewer.tsx:134`: The loading overlay uses `bg-white`. When `isLoading` never becomes `false` (due to Cause 1), the white overlay stays on top of the PSV canvas permanently. The PSV canvas is actually rendering correctly behind it — it's completely hidden.

---

## Evidence
- `setPanorama().then((ok) => { if (ok) {...} })` at lines 74-84 (mount) and 107-113 (scene swap)
- Loading overlay: `PanoramaViewer.tsx:134` — `bg-white` + `z-[9999]` permanently covers PSV canvas
- PSV initialized without `panorama` in constructor: lines 57-65
- All image assets confirmed present: `/public/360/03_Orientation_Area.jpg` ✓

## Confidence: High

---

## Fix Scope

### File: `src/components/tour/PanoramaViewer.tsx`

**Change 1 — Pass panorama to Viewer constructor + use `ready` event for initial load**

Replace the empty Viewer constructor + manual `setPanorama()` call:
```typescript
// BEFORE (lines 57-84)
const viewer = new Viewer({
  container: containerRef.current,
  navbar: false,
  ...
});
viewerRef.current = viewer;
// ... markers setup ...
viewer.setPanorama(panoramaRef.current)
  .then((ok) => {
    if (ok) {
      setIsLoading(false);
      onReadyRef.current?.();
    }
  })
```

With:
```typescript
// AFTER
const viewer = new Viewer({
  container: containerRef.current,
  panorama: panoramaRef.current,  // pass panorama at construction time
  navbar: false,
  ...
});
viewerRef.current = viewer;
// ... markers setup ...
viewer.addEventListener('ready', () => {
  setIsLoading(false);
  onReadyRef.current?.();
}, { once: true });

viewer.addEventListener('panoramaLoaded', (e) => {
  // future: update any post-load state here
}, { once: true });
```

**Change 2 — Remove `if (ok)` from scene-swap effect (lines 108-112)**

```typescript
// BEFORE
.then((ok) => {
  if (ok) {
    setIsLoading(false);
    onReadyRef.current?.();
  }
})

// AFTER
.then(() => {
  setIsLoading(false);
  onReadyRef.current?.();
})
```

**Change 3 — Update markers on scene change**

After `setPanorama()` in the scene-swap effect, clear and re-add markers:
```typescript
.then(() => {
  setIsLoading(false);
  onReadyRef.current?.();
  const markersPlugin = viewerRef.current!.getPlugin(MarkersPlugin) as MarkersPlugin;
  markersPlugin.clearMarkers();
  // markers from new scene will be set by the markers sync effect
})
```

### Regression Risk
- Changing the `ready` event pattern: PSV v5 fires `ready` exactly once on initial load. Using `{ once: true }` ensures the listener is automatically removed. Low risk.
- Removing `if (ok)`: The only side effect is that `onReady` fires even if the panorama load was interrupted. In practice, this just shows the hint overlay earlier — no functional regression.

### Test to Write First
```typescript
// Verify: isLoading becomes false after viewer initializes
// Verify: PSV container div becomes visible (not covered by overlay)
// Verify: 360 panorama renders (PSV canvas has non-zero dimensions)
```
Note: No test runner configured — manually verify via browser at localhost:3001.

---

## What NOT to Change
- Image paths (all assets confirmed present)
- Auth/route structure
- `scenes.ts` data (orientation-area data is correct)
- `page.tsx` LoadingScreen (used only as dynamic import fallback, not the bug)
