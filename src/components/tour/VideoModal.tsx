"use client";

import { useEffect, useRef, useState } from "react";
import { X, Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react";
import type { VideoHotspot } from "@/data/scenes";

// Minimal inline YT types — avoids adding @types/youtube dependency
interface YTPlayer {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  mute(): void;
  unMute(): void;
  getCurrentTime(): number;
  getDuration(): number;
  destroy(): void;
}

declare global {
  interface Window {
    YT: {
      Player: new (
        el: HTMLElement,
        opts: {
          videoId?: string;
          width?: string | number;
          height?: string | number;
          playerVars?: Record<string, number | string>;
          events?: {
            onReady?: (e: { target: YTPlayer }) => void;
            onStateChange?: (e: { data: number }) => void;
          };
        },
      ) => YTPlayer;
      PlayerState: { PLAYING: number; PAUSED: number; ENDED: number };
    };
    onYouTubeIframeAPIReady: () => void;
  }
}

interface VideoModalProps {
  hotspot: VideoHotspot;
  onClose: () => void;
}

function getVideoId(url: string): string | null {
  const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&?/]+)/);
  return m ? m[1] : null;
}

function fmt(s: number): string {
  const m = Math.floor(s / 60);
  return `${m}:${Math.floor(s % 60)
    .toString()
    .padStart(2, "0")}`;
}

export default function VideoModal({ hotspot, onClose }: VideoModalProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [ready, setReady] = useState(false);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);

  const videoId = getVideoId(hotspot.videoUrl);

  useEffect(() => {
    if (!videoId || !targetRef.current) return;
    let cancelled = false;

    const init = () => {
      if (cancelled || !targetRef.current) return;
      playerRef.current = new window.YT.Player(targetRef.current, {
        videoId,
        width: "100%",
        height: "100%",
        playerVars: {
          controls: 0,
          rel: 0,
          modestbranding: 1,
          iv_load_policy: 3,
          disablekb: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (e) => {
            if (!cancelled) {
              setDuration(e.target.getDuration());
              setReady(true);
            }
          },
          onStateChange: (e) => {
            if (cancelled) return;
            if (e.data === window.YT.PlayerState.PLAYING) {
              setPlaying(true);
              setStarted(true);
              setDuration(playerRef.current?.getDuration() ?? 0);
              tickRef.current = setInterval(() => {
                setCurrent(playerRef.current?.getCurrentTime() ?? 0);
              }, 250);
            } else {
              setPlaying(false);
              if (tickRef.current) {
                clearInterval(tickRef.current);
                tickRef.current = null;
              }
              if (e.data === window.YT.PlayerState.ENDED) setCurrent(0);
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      init();
    } else {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        init();
      };
      if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      if (tickRef.current) clearInterval(tickRef.current);
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [videoId]);

  const togglePlay = () => {
    if (!playerRef.current || !ready) return;
    if (playing) playerRef.current.pauseVideo();
    else playerRef.current.playVideo();
  };

  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const t = parseFloat(e.target.value);
    setCurrent(t);
    playerRef.current?.seekTo(t, true);
  };

  const toggleMute = () => {
    if (!playerRef.current) return;
    if (muted) {
      playerRef.current.unMute();
      setMuted(false);
    } else {
      playerRef.current.mute();
      setMuted(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        ref={modalRef}
        className="relative bg-black rounded-2xl shadow-2xl max-w-4xl w-full overflow-hidden animate-fade-in"
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Player area */}
        <div className="relative aspect-video bg-black group">
          {/* Wrapper — hidden until video actually starts playing so YouTube's pre-play UI never shows */}
          <div
            className={`absolute inset-0 pointer-events-none overflow-hidden [&_iframe]:block [&_iframe]:w-full [&_iframe]:h-full transition-opacity duration-300 ${started ? "opacity-100" : "opacity-0"}`}
          >
            <div ref={targetRef} className="w-full h-full" />
          </div>

          {/* Loading spinner */}
          {!ready && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full border-4 border-white/20 border-t-white animate-spin" />
            </div>
          )}

          {/* Click-to-toggle play/pause */}
          {ready && (
            <div
              className="absolute inset-0 cursor-pointer"
              onClick={togglePlay}
            />
          )}

          {/* Big play button overlay when paused */}
          {ready && !playing && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-20 h-20 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center">
                <Play className="w-9 h-9 text-white ml-1" fill="white" />
              </div>
            </div>
          )}

          {/* Controls bar — always visible when paused, fades in on hover when playing */}
          {ready && (
            <div
              className={`absolute bottom-0 left-0 right-0 px-4 pb-3 pt-12 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-200 ${
                playing ? "opacity-0 group-hover:opacity-100" : "opacity-100"
              }`}
            >
              <input
                type="range"
                min={0}
                max={duration || 100}
                step={0.5}
                value={current}
                onChange={seek}
                onClick={(e) => e.stopPropagation()}
                className="w-full h-1 cursor-pointer accent-white"
              />
              <div className="flex items-center gap-3 mt-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay();
                  }}
                  className="text-white hover:text-white/70 transition-colors"
                >
                  {playing ? (
                    <Pause className="w-5 h-5" fill="white" />
                  ) : (
                    <Play className="w-5 h-5 ml-0.5" fill="white" />
                  )}
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleMute();
                  }}
                  className="text-white hover:text-white/70 transition-colors"
                >
                  {muted ? (
                    <VolumeX className="w-5 h-5" />
                  ) : (
                    <Volume2 className="w-5 h-5" />
                  )}
                </button>
                <span className="text-white/70 text-xs font-mono tabular-nums select-none">
                  {fmt(current)} / {fmt(duration)}
                </span>
                <div className="flex-1" />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    modalRef.current?.requestFullscreen?.();
                  }}
                  className="text-white hover:text-white/70 transition-colors"
                >
                  <Maximize className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Title bar */}
        <div className="px-5 py-4 bg-stone-900 border-t border-stone-800">
          <h3
            className="text-white font-bold text-lg"
            style={{ fontFamily: "Oswald, sans-serif" }}
          >
            {hotspot.title || hotspot.label}
          </h3>
          <p className="text-stone-400 text-sm mt-0.5">
            Educational Video Content
          </p>
        </div>
      </div>
    </div>
  );
}
