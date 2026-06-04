'use client';

import { X, Lightbulb, ExternalLink, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { InfoHotspot } from '@/data/scenes';

interface InfoModalProps {
  hotspot: InfoHotspot;
  onClose: () => void;
}

export default function InfoModal({ hotspot, onClose }: InfoModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden animate-fade-in">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 shadow-lg flex items-center justify-center text-stone-600 hover:text-stone-900 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image */}
        {hotspot.image && (
          <div className="aspect-video bg-gradient-to-br from-orange-100 to-amber-100 relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-orange-400">
                <div className="w-20 h-20 rounded-full bg-orange-200 flex items-center justify-center mx-auto mb-3">
                  <Lightbulb className="w-10 h-10" />
                </div>
                <p className="text-sm font-medium">Exhibit Image</p>
              </div>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="p-8 overflow-y-auto max-h-[60vh]">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-sm font-medium mb-4">
            <Lightbulb className="w-4 h-4" />
            Educational Content
          </div>

          {/* Title */}
          <h2 className="text-2xl md:text-3xl font-bold text-stone-800 mb-2" style={{ fontFamily: 'Oswald, sans-serif' }}>
            {hotspot.title}
          </h2>

          {/* Subtitle */}
          {hotspot.subtitle && (
            <p className="text-orange-500 font-medium mb-4">
              {hotspot.subtitle}
            </p>
          )}

          {/* Description */}
          <p className="text-stone-600 leading-relaxed mb-6">
            {hotspot.description}
          </p>

          {/* Did You Know */}
          {hotspot.didYouKnow && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-6">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-200 flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="w-4 h-4 text-amber-700" />
                </div>
                <div>
                  <p className="font-semibold text-amber-800 mb-1">Did You Know?</p>
                  <p className="text-amber-700 text-sm">{hotspot.didYouKnow}</p>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap gap-3">
            {hotspot.resourceUrl && (
              <a href={hotspot.resourceUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="border-orange-200 text-orange-600 hover:bg-orange-50">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Learn More
                </Button>
              </a>
            )}
            {hotspot.downloadUrl && (
              <a href={hotspot.downloadUrl} download>
                <Button variant="outline" className="border-stone-200 text-stone-600 hover:bg-stone-50">
                  <Download className="w-4 h-4 mr-2" />
                  Download Material
                </Button>
              </a>
            )}
            <Button
              onClick={onClose}
              className="bg-orange-500 hover:bg-orange-600 text-white ml-auto"
            >
              Continue Exploring
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
