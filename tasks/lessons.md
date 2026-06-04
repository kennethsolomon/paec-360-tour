# Lessons

_Permanent log of corrections. Never overwrite — always append._

---

## [2026-06-04] PSV v5 + React 18 Strict Mode: silent loading failures

**Pattern:** `@photo-sphere-viewer` v5's `setPanorama()` returns `ok=false` when the viewer is destroyed mid-load. In React 18 Strict Mode, effects run twice (mount → cleanup → remount), so viewer1 is always destroyed while its `setPanorama()` is pending. Any `if (ok)` guard on the `.then()` will silently prevent `setIsLoading(false)` from ever being called.

**Fix:** Use `requestAnimationFrame` to defer `setPanorama()` + a `cancelled` flag. The RAF is synchronously cancelled by cleanup before it fires, so viewer1 never loads. Viewer2's RAF fires at the next paint with a fully initialized WebGL context.

```typescript
rafId = requestAnimationFrame(() => {
  if (cancelled) return;
  viewer.setPanorama(panoramaRef.current).then(() => {
    if (!cancelled) setIsLoading(false);
  });
});
// cleanup:
cancelled = true;
if (rafId !== null) cancelAnimationFrame(rafId);
```

**Never do:** Pass `panorama` to the Viewer constructor and listen for the `ready` event — in Strict Mode, `ready` never fires on viewer2 because the destroy/recreate cycle corrupts PSV's internal ready state.

---

## [2026-06-04] WebGL canvas verification requires `preserveDrawingBuffer: true`

**Pattern:** PSV (and most WebGL renderers) defaults to `preserveDrawingBuffer: false`. After compositing, the back buffer is cleared. `canvas.getContext('webgl').readPixels()` returns all zeros even when the panorama is visually rendering. Do not use `readPixels` to verify render state.

**Fix:** Use `page.screenshot()` (compositor output) for visual ground truth. If pixel-level canvas testing is needed, set `preserveDrawingBuffer: true` in the PSV renderer config.

---

## [2026-06-04] PSV v5 event types are strict — `panoramaLoadError` does not exist

**Pattern:** PSV v5's TypeScript types do not include `panoramaLoadError` as a valid event name. Passing it to `addEventListener` causes a compile error. Use `.catch()` on the `setPanorama()` promise instead for error handling.
