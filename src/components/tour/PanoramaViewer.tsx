"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { flushSync } from "react-dom";
import { Viewer } from "@photo-sphere-viewer/core";
import { MarkersPlugin } from "@photo-sphere-viewer/markers-plugin";
import type { Scene, Hotspot } from "@/data/scenes";

import "@photo-sphere-viewer/core/index.css";
import "@photo-sphere-viewer/markers-plugin/index.css";

// Cache the canvas-generated data URL so it's only drawn once
let videoMarkerDataUrl: string | null = null;
function getVideoMarkerDataUrl(): string {
  if (videoMarkerDataUrl) return videoMarkerDataUrl;
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  // Red circle background
  ctx.beginPath();
  ctx.arc(64, 64, 60, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(220, 38, 38, 0.92)";
  ctx.fill();
  // White play triangle
  ctx.beginPath();
  ctx.moveTo(48, 30);
  ctx.lineTo(100, 64);
  ctx.lineTo(48, 98);
  ctx.closePath();
  ctx.fillStyle = "white";
  ctx.fill();
  videoMarkerDataUrl = canvas.toDataURL("image/png");
  return videoMarkerDataUrl;
}

function buildMarkerHtml(type: string): string {
  const icons: Record<string, string> = {
    video:
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><polygon points="5,3 19,12 5,21"/></svg>',
    info: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><circle cx="12" cy="8" r="1.5"/><rect x="11" y="11" width="2" height="8" rx="1"/></svg>',
    navigation:
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M12 2l-5 20 5-3 5 3z"/></svg>',
    audio:
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/></svg>',
    quiz: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z"/></svg>',
  };
  const cssClass = type === "navigation" ? "marker-nav" : `marker-${type}`;
  return `<div class="marker-wrapper"><div class="${cssClass}">${icons[type] ?? icons.info}</div></div>`;
}

interface PanoramaViewerProps {
  scene: Scene;
  onNavigate: (targetSlug: string) => void;
  onInfoClick: (hotspot: Hotspot) => void;
  onVideoClick: (hotspot: Hotspot) => void;
  onAudioClick: (hotspot: Hotspot) => void;
  onQuizClick: (hotspot: Hotspot) => void;
  onReady?: () => void;
}

export default function PanoramaViewer({
  scene,
  onNavigate,
  onInfoClick,
  onVideoClick,
  onAudioClick,
  onQuizClick,
  onReady,
}: PanoramaViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<Viewer | null>(null);
  const markersPluginRef = useRef<MarkersPlugin | null>(null);
  const onReadyRef = useRef(onReady);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [clickCoords, setClickCoords] = useState<{
    yaw: number;
    pitch: number;
  } | null>(null);
  const coordTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  const handleMarkerClick = useCallback(
    (markerId: string) => {
      const hotspot = scene.hotspots.find((h) => h.id === markerId);
      if (!hotspot) return;
      switch (hotspot.type) {
        case "navigation":
          onNavigate(hotspot.targetSceneSlug);
          break;
        case "info":
          onInfoClick(hotspot);
          break;
        case "video":
          onVideoClick(hotspot);
          break;
        case "audio":
          onAudioClick(hotspot);
          break;
        case "quiz":
          onQuizClick(hotspot);
          break;
      }
    },
    [
      scene.hotspots,
      onNavigate,
      onInfoClick,
      onVideoClick,
      onAudioClick,
      onQuizClick,
    ],
  );

  const panoramaRef = useRef<string>(scene.panoramaImage);

  // Create viewer once on mount with initial panorama
  useEffect(() => {
    if (!containerRef.current || viewerRef.current) return;
    let cancelled = false;
    let rafId: number | null = null;

    try {
      const viewer = new Viewer({
        container: containerRef.current,
        navbar: false,
        loadingImg: undefined,
        loadingTxt: "",
        touchmoveTwoFingers: false,
        mousewheelCtrlKey: false,
        moveInertia: false,
        plugins: [[MarkersPlugin, { markers: [] }]],
        rendererParameters: { powerPreference: "high-performance" },
      });

      viewerRef.current = viewer;

      markersPluginRef.current = viewer.getPlugin(
        MarkersPlugin,
      ) as MarkersPlugin;
      markersPluginRef.current.addEventListener("select-marker", (e) => {
        handleMarkerClick(e.marker.id);
      });

      viewer.addEventListener("click", (e) => {
        // Always show coords — useful for placing markers.
        // flushSync forces React to render immediately inside PSV's non-React event system.
        flushSync(() => {
          setClickCoords({
            yaw: Math.round(e.data.yaw * 1000) / 1000,
            pitch: Math.round(e.data.pitch * 1000) / 1000,
          });
        });
        if (coordTimerRef.current) clearTimeout(coordTimerRef.current);
        coordTimerRef.current = setTimeout(() => setClickCoords(null), 5000);

        if (e.data.objects.length > 0) return;
        const currentZoom = viewer.getZoomLevel();
        viewer.animate({
          yaw: e.data.yaw,
          pitch: e.data.pitch,
          zoom: Math.min(currentZoom + 20, 80),
          speed: "400ms",
        });
      });

      // Defer setPanorama to the next paint so the WebGL context is fully
      // initialized. This also means React Strict Mode's synchronous cleanup
      // cancels the RAF before it fires, preventing the destroyed viewer1 from
      // loading while viewer2 (the surviving instance) loads correctly.
      rafId = requestAnimationFrame(() => {
        if (cancelled) return;
        viewer
          .setPanorama(panoramaRef.current)
          .then(() => {
            if (!cancelled) {
              syncMarkersRef.current?.();
              setIsLoading(false);
              onReadyRef.current?.();
            }
          })
          .catch(() => {
            if (!cancelled) {
              setError("Failed to load panorama image");
              setIsLoading(false);
            }
          });
      });
    } catch (err) {
      if (!cancelled) {
        console.error("Error initializing panorama viewer:", err);
        setError("Failed to load panorama viewer");
        setIsLoading(false);
      }
    }

    return () => {
      cancelled = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
    // Intentional: viewer is created once. handleMarkerClick is stable
    // because all its deps (modal callbacks, onNavigate) are memoized in TourPage.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Swap panorama when scene changes
  useEffect(() => {
    if (!viewerRef.current || scene.panoramaImage === panoramaRef.current)
      return;
    panoramaRef.current = scene.panoramaImage;

    setIsLoading(true);
    viewerRef.current
      .setPanorama(scene.panoramaImage)
      .then(() => {
        syncMarkersRef.current?.();
        setIsLoading(false);
        onReadyRef.current?.();
      })
      .catch(() => {
        setError("Failed to load panorama image");
        setIsLoading(false);
      });
  }, [scene.panoramaImage]);

  const syncMarkersRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    syncMarkersRef.current = () => {
      const plugin = markersPluginRef.current;
      if (!plugin) return;
      plugin.clearMarkers();
      for (const hotspot of scene.hotspots) {
        if (hotspot.type === "video" && hotspot.markerImage) {
          plugin.addMarker({
            id: hotspot.id,
            html: `<div class="marker-thumbnail"><img src="${hotspot.markerImage}" alt="${hotspot.label}" /></div>`,
            position: { yaw: hotspot.yaw, pitch: hotspot.pitch },
            tooltip: { content: hotspot.tooltip, position: "top" },
          });
        } else if (hotspot.type === "video") {
          // imageLayer renders inside WebGL — zero CSS3D overhead during panning
          const s = 0.06;
          plugin.addMarker({
            id: hotspot.id,
            imageLayer: getVideoMarkerDataUrl(),
            position: [
              { yaw: hotspot.yaw - s, pitch: hotspot.pitch + s },
              { yaw: hotspot.yaw + s, pitch: hotspot.pitch + s },
              { yaw: hotspot.yaw + s, pitch: hotspot.pitch - s },
              { yaw: hotspot.yaw - s, pitch: hotspot.pitch - s },
            ] as [
              { yaw: number; pitch: number },
              { yaw: number; pitch: number },
              { yaw: number; pitch: number },
              { yaw: number; pitch: number },
            ],
            tooltip: { content: hotspot.tooltip, position: "top" },
          });
        } else if (hotspot.type === "info" && hotspot.markerImage) {
          plugin.addMarker({
            id: hotspot.id,
            html: `<div class="marker-thumbnail"><img src="${hotspot.markerImage}" alt="${hotspot.label}" /></div>`,
            position: { yaw: hotspot.yaw, pitch: hotspot.pitch },
            tooltip: { content: hotspot.tooltip, position: "top" },
          });
        } else {
          plugin.addMarker({
            id: hotspot.id,
            html: buildMarkerHtml(hotspot.type),
            position: { yaw: hotspot.yaw, pitch: hotspot.pitch },
            tooltip: { content: hotspot.tooltip, position: "top" },
          });
        }
      }
    };
    // Sync immediately if the viewer is already ready (handles hotspot-only changes)
    syncMarkersRef.current();
  }, [scene.hotspots]);

  if (error) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-stone-900">
        <div className="text-center text-white p-8">
          <p className="text-xl mb-4">Unable to load panorama</p>
          <p className="text-stone-400">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {isLoading && (
        <div className="absolute inset-0 z-[9999] flex flex-col items-center justify-center bg-white">
          <img
            src="/Science%20XPdition/logo.png"
            alt="Science XPdition"
            className="w-48 mb-10 opacity-90"
          />
          <div className="relative w-20 h-20 mb-6">
            <div className="absolute inset-0 rounded-full border-4 border-stone-200" />
            <div className="absolute inset-0 rounded-full border-4 border-orange-500 border-t-transparent animate-spin" />
          </div>
          <p className="text-stone-500 text-sm tracking-widest uppercase mb-1">
            {scene.title}
          </p>
          <p className="text-stone-400 text-xs">Loading 360° view...</p>
        </div>
      )}
      <div ref={containerRef} className="absolute inset-0" />
      {clickCoords && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 bg-black/90 text-white text-xs font-mono px-4 py-2 rounded-xl pointer-events-none select-all">
          yaw: {clickCoords.yaw} &nbsp;|&nbsp; pitch: {clickCoords.pitch}
        </div>
      )}
      <style jsx global>{`
        .marker-wrapper {
          cursor: pointer;
        }
        .marker-info,
        .marker-video,
        .marker-nav,
        .marker-audio,
        .marker-quiz {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        }
        .marker-info {
          background: linear-gradient(135deg, #F97316, #EA580C);
          color: white;
        }
        .marker-video {
          background: linear-gradient(135deg, #DC2626, #B91C1C);
          color: white;
        }
        .marker-nav {
          background: linear-gradient(135deg, #0D9488, #0F766E);
          color: white;
          width: 56px;
          height: 56px;
        }
        .marker-audio {
          background: linear-gradient(135deg, #8B5CF6, #7C3AED);
          color: white;
        }
        .marker-quiz {
          background: linear-gradient(135deg, #3B82F6, #2563EB);
          color: white;
        }
        .psv-tooltip {
          background: rgba(0,0,0,0.85) !important;
          border-radius: 8px !important;
          padding: 8px 12px !important;
          font-size: 14px !important;
          backdrop-filter: blur(10px);
        }
        .marker-thumbnail {
          width: 120px;
          height: 80px;
          border-radius: 8px;
          overflow: hidden;
          border: 2px solid white;
          box-shadow: 0 4px 20px rgba(0,0,0,0.5);
          cursor: pointer;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .marker-thumbnail:hover {
          transform: scale(1.06);
          box-shadow: 0 6px 28px rgba(0,0,0,0.6);
        }
        .marker-thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        /* Hide PSV's native loader — we use our own overlay */
        .psv-loader-container {
          display: none !important;
        }
      `}</style>
    </>
  );
}
