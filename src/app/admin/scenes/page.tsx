'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Plus,
  Upload,
  Edit2,
  Trash2,
  Eye,
  Settings,
  Map,
  Info,
  Play,
  HelpCircle,
  Volume2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { scenes } from '@/data/scenes';

export default function AdminScenesPage() {
  const [selectedScene, setSelectedScene] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="text-stone-600 hover:text-orange-500">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                  <Settings className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-stone-800" style={{ fontFamily: 'Oswald, sans-serif' }}>
                    Scene Manager
                  </h1>
                  <p className="text-xs text-stone-500">Admin Panel</p>
                </div>
              </div>
            </div>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Add Scene
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Notice */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8">
          <p className="text-amber-800">
            <span className="font-semibold">Admin Preview:</span> This is a placeholder for the future admin content management system.
            In production, PAEC administrators will be able to upload panorama files, add markers, and manage educational content without editing code.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Scene List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
              <div className="p-4 border-b border-stone-200">
                <h2 className="font-semibold text-stone-800">Scenes ({scenes.length})</h2>
              </div>
              <div className="divide-y divide-stone-100">
                {scenes.map((scene, index) => (
                  <button
                    key={scene.id}
                    onClick={() => setSelectedScene(scene.id)}
                    className={`w-full p-4 text-left hover:bg-stone-50 transition-colors ${
                      selectedScene === scene.id ? 'bg-orange-50' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-stone-100 flex items-center justify-center">
                        <span className="font-bold text-stone-500">{index + 1}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-stone-800 truncate">{scene.title}</p>
                        <p className="text-xs text-stone-500">{scene.hotspots.length} markers</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Scene Details */}
          <div className="lg:col-span-2">
            {selectedScene ? (
              (() => {
                const scene = scenes.find(s => s.id === selectedScene);
                if (!scene) return null;

                return (
                  <div className="space-y-6">
                    {/* Scene Info Card */}
                    <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-6">
                      <div className="flex items-start justify-between mb-6">
                        <div>
                          <h2 className="text-2xl font-bold text-stone-800" style={{ fontFamily: 'Oswald, sans-serif' }}>
                            {scene.title}
                          </h2>
                          <p className="text-stone-500 mt-1">{scene.shortDescription}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-1" />
                            Preview
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit2 className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                        </div>
                      </div>

                      {/* Panorama Preview */}
                      <div className="aspect-video bg-stone-100 rounded-xl flex items-center justify-center mb-6 relative overflow-hidden">
                        <div className="text-center">
                          <Map className="w-12 h-12 text-stone-400 mx-auto mb-2" />
                          <p className="text-stone-500 text-sm">360° Panorama Preview</p>
                          <p className="text-stone-400 text-xs mt-1">{scene.panoramaImage}</p>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          className="absolute bottom-4 right-4"
                        >
                          <Upload className="w-4 h-4 mr-1" />
                          Upload New
                        </Button>
                      </div>

                      {/* Scene Settings */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-stone-50 rounded-xl p-4">
                          <p className="text-xs text-stone-500 mb-1">Initial Yaw</p>
                          <p className="font-mono text-stone-800">{scene.initialYaw}</p>
                        </div>
                        <div className="bg-stone-50 rounded-xl p-4">
                          <p className="text-xs text-stone-500 mb-1">Initial Pitch</p>
                          <p className="font-mono text-stone-800">{scene.initialPitch}</p>
                        </div>
                      </div>
                    </div>

                    {/* Markers Card */}
                    <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-6">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-stone-800">
                          Markers ({scene.hotspots.length})
                        </h3>
                        <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white">
                          <Plus className="w-4 h-4 mr-1" />
                          Add Marker
                        </Button>
                      </div>

                      <div className="space-y-3">
                        {scene.hotspots.map((hotspot) => {
                          const icons = {
                            info: Info,
                            video: Play,
                            navigation: Map,
                            audio: Volume2,
                            quiz: HelpCircle,
                          };
                          const Icon = icons[hotspot.type];
                          const colors = {
                            info: 'bg-orange-100 text-orange-600',
                            video: 'bg-red-100 text-red-600',
                            navigation: 'bg-teal-100 text-teal-600',
                            audio: 'bg-purple-100 text-purple-600',
                            quiz: 'bg-blue-100 text-blue-600',
                          };

                          return (
                            <div
                              key={hotspot.id}
                              className="flex items-center gap-4 p-4 bg-stone-50 rounded-xl"
                            >
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colors[hotspot.type]}`}>
                                <Icon className="w-5 h-5" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-stone-800 truncate">{hotspot.label}</p>
                                <p className="text-xs text-stone-500">
                                  {hotspot.type.charAt(0).toUpperCase() + hotspot.type.slice(1)} &middot;
                                  Yaw: {hotspot.yaw.toFixed(2)}, Pitch: {hotspot.pitch.toFixed(2)}
                                </p>
                              </div>
                              <div className="flex gap-2">
                                <Button variant="ghost" size="sm">
                                  <Edit2 className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600">
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })()
            ) : (
              <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-12 text-center">
                <Map className="w-16 h-16 text-stone-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-stone-600 mb-2">Select a Scene</h3>
                <p className="text-stone-400">
                  Click on a scene from the list to view and manage its details and markers.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
