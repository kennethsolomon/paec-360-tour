"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  HelpCircle,
  Maximize,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Grid,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import {
  getSceneBySlug,
  getNextScene,
  getPreviousScene,
  getSiblingScenes,
  scenes,
  type Scene,
  type Hotspot,
  type InfoHotspot,
  type VideoHotspot,
  type QuizHotspot,
} from "@/data/scenes";
import InfoModal from "@/components/tour/InfoModal";
import VideoModal from "@/components/tour/VideoModal";
import QuizModal from "@/components/tour/QuizModal";

const LoadingScreen = ({ title }: { title?: string }) => (
  <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-white">
    <img
      src="/Science%20XPdition/logo.png"
      alt="Science XPdition"
      className="w-48 mb-10 opacity-90"
    />
    <div className="relative w-20 h-20 mb-6">
      <div className="absolute inset-0 rounded-full border-4 border-stone-200" />
      <div className="absolute inset-0 rounded-full border-4 border-orange-500 border-t-transparent animate-spin" />
    </div>
    {title && (
      <p className="text-stone-500 text-sm tracking-widest uppercase mb-1">
        {title}
      </p>
    )}
    <p className="text-stone-400 text-xs">Loading 360° view...</p>
  </div>
);

// Dynamically import panorama viewer (requires browser APIs)
const PanoramaViewer = dynamic(
  () => import("@/components/tour/PanoramaViewer"),
  {
    ssr: false,
    loading: () => <LoadingScreen />,
  },
);

function TourContent() {
  const params = useParams();
  const router = useRouter();
  const { logout } = useAuth();
  const sceneSlug = params.sceneSlug as string;

  const [currentScene, setCurrentScene] = useState<Scene | null>(null);
  const [showHelp, setShowHelp] = useState(false);
  const [showSceneSelector, setShowSceneSelector] = useState(false);
  const [showFirstTimeHint, setShowFirstTimeHint] = useState(false);
  const [activeModal, setActiveModal] = useState<{
    type: string;
    hotspot: Hotspot;
  } | null>(null);
  const [, setIsFullscreen] = useState(false);

  useEffect(() => {
    const scene = getSceneBySlug(sceneSlug);
    if (scene) {
      setCurrentScene(scene);
    } else {
      router.push("/science-xpdition/tour/welcome-area");
    }
  }, [sceneSlug, router]);

  const handleViewerReady = useCallback(() => {
    setShowFirstTimeHint(true);
    setTimeout(() => setShowFirstTimeHint(false), 4000);
  }, []);

  const handleNavigate = useCallback(
    (targetSlug: string) => {
      router.push(`/science-xpdition/tour/${targetSlug}`);
    },
    [router],
  );

  const handleInfoClick = useCallback(
    (hotspot: Hotspot) => setActiveModal({ type: "info", hotspot }),
    [],
  );
  const handleVideoClick = useCallback(
    (hotspot: Hotspot) => setActiveModal({ type: "video", hotspot }),
    [],
  );
  const handleAudioClick = useCallback(
    (hotspot: Hotspot) => console.log("Audio:", hotspot),
    [],
  );
  const handleQuizClick = useCallback(
    (hotspot: Hotspot) => setActiveModal({ type: "quiz", hotspot }),
    [],
  );

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const nextScene = currentScene ? getNextScene(currentScene.slug) : null;
  const prevScene = currentScene ? getPreviousScene(currentScene.slug) : null;
  const siblingScenes = currentScene ? getSiblingScenes(currentScene.slug) : [];

  if (!currentScene) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-900">
        <div className="text-center text-white">
          <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-lg">Loading scene...</p>
        </div>
      </div>
    );
  }

  return (
    <main
      className="fixed inset-0 bg-stone-900 overflow-hidden"
      onPointerDown={() => setShowFirstTimeHint(false)}
    >
      {/* Panorama Viewer */}
      <PanoramaViewer
        scene={currentScene}
        onNavigate={handleNavigate}
        onReady={handleViewerReady}
        onInfoClick={handleInfoClick}
        onVideoClick={handleVideoClick}
        onAudioClick={handleAudioClick}
        onQuizClick={handleQuizClick}
      />

      {/* Top Overlay */}
      <div className="absolute top-0 left-0 right-0 z-20">
        <div className="bg-gradient-to-b from-black/70 to-transparent p-4">
          <div className="flex items-center justify-between">
            {/* Left */}
            <div className="flex items-center gap-3">
              <Link href="/science-xpdition">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Back</span>
                </Button>
              </Link>
              <div className="h-6 w-px bg-white/30 hidden sm:block" />
              <div className="flex items-center gap-2">
                <Image
                  src="/paec-logo.png"
                  alt="PAEC"
                  width={80}
                  height={37}
                  className="h-8 w-auto"
                />
                <div className="hidden md:block">
                  <p className="text-white text-sm font-semibold">
                    {currentScene.title}
                  </p>
                  <p className="text-white/60 text-xs">Science XPdition</p>
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowHelp(true)}
                className="text-white hover:bg-white/20"
              >
                <HelpCircle className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleFullscreen}
                className="text-white hover:bg-white/20"
              >
                <Maximize className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-white hover:bg-white/20"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Sibling scene thumbnail strip */}
      {siblingScenes.length > 1 && (
        <div className="absolute bottom-16 left-0 right-0 z-20 flex justify-center px-4">
          <div className="flex items-center gap-2 bg-black/60 backdrop-blur-sm rounded-xl px-3 py-2">
            {siblingScenes.map((sibling) => {
              const isActive = sibling.slug === currentScene.slug;
              return (
                <button
                  key={sibling.slug}
                  onClick={() => handleNavigate(sibling.slug)}
                  className={`relative rounded-lg overflow-hidden flex-shrink-0 transition-all ${
                    isActive
                      ? "ring-2 ring-orange-500 opacity-100 scale-105"
                      : "opacity-60 hover:opacity-90 ring-2 ring-transparent"
                  }`}
                  style={{ width: 72, height: 48 }}
                  title={sibling.title}
                >
                  <img
                    src={sibling.thumbnailImage}
                    alt={sibling.title}
                    className="w-full h-full object-cover"
                  />
                  {isActive && (
                    <div className="absolute inset-0 bg-orange-500/20" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Bottom Overlay */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="bg-gradient-to-t from-black/70 to-transparent p-4">
          <div className="flex items-center justify-between max-w-xl mx-auto">
            {/* Previous */}
            <Button
              variant="ghost"
              size="sm"
              disabled={!prevScene}
              onClick={() => prevScene && handleNavigate(prevScene.slug)}
              className="text-white hover:bg-white/20 disabled:opacity-30"
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="hidden sm:inline ml-1">Previous</span>
            </Button>

            {/* Center Controls */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowSceneSelector(true)}
                className="text-white hover:bg-white/20"
              >
                <Grid className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Areas</span>
              </Button>
            </div>

            {/* Next */}
            <Button
              variant="ghost"
              size="sm"
              disabled={!nextScene}
              onClick={() => nextScene && handleNavigate(nextScene.slug)}
              className="text-white hover:bg-white/20 disabled:opacity-30"
            >
              <span className="hidden sm:inline mr-1">Next</span>
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* First-time Hint */}
      {showFirstTimeHint && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 animate-fade-in">
          <div className="bg-black/80 backdrop-blur-sm text-white px-6 py-4 rounded-2xl text-center">
            <p className="font-medium">Drag or swipe to explore</p>
            <p className="text-white/70 text-sm mt-1">
              Tap a marker to learn more
            </p>
          </div>
        </div>
      )}

      {/* Help Modal */}
      {showHelp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/70"
            onClick={() => setShowHelp(false)}
          />
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 animate-fade-in">
            <button
              onClick={() => setShowHelp(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-600"
            >
              <X className="w-5 h-5" />
            </button>
            <h2
              className="text-2xl font-bold text-stone-800 mb-6"
              style={{ fontFamily: "Oswald, sans-serif" }}
            >
              How To Explore
            </h2>
            <div className="space-y-4">
              {[
                {
                  title: "Look Around",
                  desc: "Click and drag your mouse, or swipe on touchscreens",
                },
                { title: "Zoom", desc: "Use scroll wheel or pinch gestures" },
                {
                  title: "Information Markers",
                  desc: "Orange circles show educational content",
                },
                {
                  title: "Video Markers",
                  desc: "Red circles play educational videos",
                },
                {
                  title: "Navigation Markers",
                  desc: "Teal arrows move to connected areas",
                },
                {
                  title: "Quiz Markers",
                  desc: "Blue circles test your knowledge",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-orange-500 mt-2 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-stone-800">{item.title}</p>
                    <p className="text-stone-600 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button
              onClick={() => setShowHelp(false)}
              className="w-full mt-6 bg-orange-500 hover:bg-orange-600 text-white"
            >
              Got It
            </Button>
          </div>
        </div>
      )}

      {/* Scene Selector Modal */}
      {showSceneSelector && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/70"
            onClick={() => setShowSceneSelector(false)}
          />
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden animate-fade-in">
            <div className="p-6 border-b border-stone-100">
              <div className="flex items-center justify-between">
                <h2
                  className="text-2xl font-bold text-stone-800"
                  style={{ fontFamily: "Oswald, sans-serif" }}
                >
                  Select An Area
                </h2>
                <button
                  onClick={() => setShowSceneSelector(false)}
                  className="text-stone-400 hover:text-stone-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              <div className="grid grid-cols-2 gap-4">
                {scenes.map((scene) => (
                  <button
                    key={scene.id}
                    onClick={() => {
                      handleNavigate(scene.slug);
                      setShowSceneSelector(false);
                    }}
                    className={`p-4 rounded-xl text-left transition-all ${
                      scene.slug === currentScene.slug
                        ? "bg-orange-100 border-2 border-orange-500"
                        : "bg-stone-50 border-2 border-transparent hover:border-orange-200"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center mb-3">
                      <span className="text-white font-bold text-sm">
                        {scenes.indexOf(scene) + 1}
                      </span>
                    </div>
                    <p className="font-semibold text-stone-800">
                      {scene.title}
                    </p>
                    <p className="text-stone-500 text-sm mt-1">
                      {scene.shortDescription}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Info Modal */}
      {activeModal?.type === "info" && (
        <InfoModal
          hotspot={activeModal.hotspot as InfoHotspot}
          onClose={() => setActiveModal(null)}
        />
      )}

      {/* Video Modal */}
      {activeModal?.type === "video" && (
        <VideoModal
          hotspot={activeModal.hotspot as VideoHotspot}
          onClose={() => setActiveModal(null)}
        />
      )}

      {/* Quiz Modal */}
      {activeModal?.type === "quiz" && (
        <QuizModal
          hotspot={activeModal.hotspot as QuizHotspot}
          onClose={() => setActiveModal(null)}
        />
      )}
    </main>
  );
}

export default function TourPage() {
  return (
    <ProtectedRoute>
      <TourContent />
    </ProtectedRoute>
  );
}
