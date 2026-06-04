'use client';

import { X, Play } from 'lucide-react';
import type { VideoHotspot } from '@/data/scenes';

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

        {/* Video Container */}
        <div className="aspect-video bg-black relative">
          {/* For prototype, show placeholder */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="w-24 h-24 rounded-full bg-red-500/80 flex items-center justify-center mx-auto mb-4 cursor-pointer hover:scale-110 transition-transform">
                <Play className="w-10 h-10 ml-1" />
              </div>
              <p className="text-xl font-semibold mb-2">{hotspot.title || hotspot.label}</p>
              <p className="text-stone-400 text-sm">Video Player Placeholder</p>
              <p className="text-stone-500 text-xs mt-2">
                In production, this would play: {hotspot.videoUrl}
              </p>
            </div>
          </div>

          {/* Actual video element (for production with real video files) */}
          {/*
          <video
            controls
            poster={hotspot.videoPoster}
            className="w-full h-full"
          >
            <source src={hotspot.videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          */}
        </div>

        {/* Video Info */}
        <div className="p-6 bg-stone-900 border-t border-stone-800">
          <h3 className="text-xl font-bold text-white" style={{ fontFamily: 'Oswald, sans-serif' }}>
            {hotspot.title || hotspot.label}
          </h3>
          <p className="text-stone-400 text-sm mt-1">
            Educational Video Content
          </p>
        </div>
      </div>
    </div>
  );
}
