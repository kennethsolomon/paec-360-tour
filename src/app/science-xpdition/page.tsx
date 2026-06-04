'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Play, ArrowLeft, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/auth-context';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { sceneGroups } from '@/data/scenes';

function ZoneGalleryContent() {
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-950">
      {/* Nav */}
      <nav className="bg-orange-500 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm" className="text-white hover:bg-orange-600 gap-1">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back</span>
              </Button>
            </Link>
            <Image src="/paec-logo.png" alt="PAEC" width={120} height={56} className="h-8 w-auto" priority />
          </div>
          <Button
            onClick={handleLogout}
            variant="ghost"
            className="text-white hover:bg-orange-600 gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative h-56 sm:h-72 md:h-80 flex-shrink-0">
        <Image
          src="/virtual-tour-home.jpg"
          alt="Science XPdition"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/55 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2" style={{ fontFamily: 'Oswald, sans-serif' }}>
            Science XPdition
          </h1>
          <p className="text-white/80 text-sm sm:text-base max-w-md">
            Select a zone to begin your 360° virtual tour
          </p>
        </div>
      </div>

      {/* Zone Gallery */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {sceneGroups.map((group, index) => (
            <Link
              key={group.id}
              href={`/science-xpdition/tour/${group.firstSceneSlug}`}
              className="group relative rounded-xl overflow-hidden bg-stone-800 aspect-video cursor-pointer ring-2 ring-transparent hover:ring-orange-500 transition-all"
            >
              <Image
                src={group.thumbnailImage}
                alt={group.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-10 h-10 rounded-full bg-orange-500/90 flex items-center justify-center">
                  <Play className="w-5 h-5 text-white fill-white" />
                </div>
              </div>

              <div className="absolute top-2 left-2 w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center">
                <span className="text-white text-xs font-bold">{index + 1}</span>
              </div>

              {/* Sub-scene count badge */}
              {group.sceneSlugs.length > 1 && (
                <div className="absolute top-2 right-2 bg-black/60 rounded-full px-2 py-0.5">
                  <span className="text-white text-xs">{group.sceneSlugs.length} views</span>
                </div>
              )}

              <div className="absolute bottom-0 left-0 right-0 p-2">
                <p className="text-white text-xs sm:text-sm font-semibold leading-tight" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  {group.title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ScienceXPditionPage() {
  return (
    <ProtectedRoute>
      <ZoneGalleryContent />
    </ProtectedRoute>
  );
}
