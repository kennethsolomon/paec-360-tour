"use client";

import { X, Play } from "lucide-react";
import type { VideoHotspot } from "@/data/scenes";

interface VideoModalProps {
  hotspot: VideoHotspot;
  onClose: () => void;
}

export default function VideoModal({ hotspot, onClose }: VideoModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-stone-900 rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden animate-fade-in">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Thumbnail or play-icon placeholder */}
        <div className="aspect-video bg-stone-800 relative overflow-hidden">
          {hotspot.videoPoster ? (
            <img
              src={hotspot.videoPoster}
              alt={hotspot.title || hotspot.label}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-red-600/80 flex items-center justify-center">
                <Play className="w-10 h-10 text-white ml-1" />
              </div>
            </div>
          )}
        </div>

        {/* Video Info + Watch button */}
        <div className="p-6 bg-stone-900 border-t border-stone-800 flex items-center justify-between gap-4">
          <div>
            <h3
              className="text-xl font-bold text-white"
              style={{ fontFamily: "Oswald, sans-serif" }}
            >
              {hotspot.title || hotspot.label}
            </h3>
            <p className="text-stone-400 text-sm mt-1">
              Educational Video Content
            </p>
          </div>
          <button
            onClick={() =>
              window.open(hotspot.videoUrl, "_blank", "noopener,noreferrer")
            }
            className="flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
          >
            <Play className="w-4 h-4 ml-0.5" />
            Watch on YouTube
          </button>
        </div>
      </div>
    </div>
  );
}
