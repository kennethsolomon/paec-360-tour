"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Viewer } from "@photo-sphere-viewer/core";
import { MarkersPlugin } from "@photo-sphere-viewer/markers-plugin";
import type { Scene, Hotspot } from "@/data/scenes";

import "@photo-sphere-viewer/core/index.css";
import "@photo-sphere-viewer/markers-plugin/index.css";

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
  const onReadyRef = useRef(onReady);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
        plugins: [[MarkersPlugin, { markers: [] }]],
      });

      viewerRef.current = viewer;

      const markersPlugin = viewer.getPlugin(MarkersPlugin) as MarkersPlugin;
      markersPlugin.addEventListener("select-marker", (e) => {
        handleMarkerClick(e.marker.id);
      });

      viewer.addEventListener("click", (e) => {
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
        setIsLoading(false);
        onReadyRef.current?.();
      })
      .catch(() => {
        setError("Failed to load panorama image");
        setIsLoading(false);
      });
  }, [scene.panoramaImage]);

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
      <style jsx global>{`
        .marker-wrapper {
          cursor: pointer;
          transition: transform 0.2s ease;
        }
        .marker-wrapper:hover {
          transform: scale(1.2);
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
          animation: pulse 2s infinite;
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
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(249, 115, 22, 0.4); }
          50% { box-shadow: 0 0 0 10px rgba(249, 115, 22, 0); }
        }
        .psv-tooltip {
          background: rgba(0,0,0,0.85) !important;
          border-radius: 8px !important;
          padding: 8px 12px !important;
          font-size: 14px !important;
          backdrop-filter: blur(10px);
        }
        /* Hide PSV's native loader — we use our own overlay */
        .psv-loader-container {
          display: none !important;
        }
      `}</style>
    </>
  );
}
