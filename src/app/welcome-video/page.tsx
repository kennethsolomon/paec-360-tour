'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Play, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Video source — swap this URL to a YouTube embed when migrating off local hosting
const VIDEO_SRC = '/Science%20XPdition/science-xpdition-welcome.mp4';

export default function WelcomeVideoPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <div className="flex-1 min-h-0 flex items-center justify-center">
        <video
          src={VIDEO_SRC}
          autoPlay
          controls
          className="w-full h-full object-contain"
          playsInline
        />
      </div>

      {/* Buttons — below the video */}
      <div className="flex items-center justify-center gap-4 py-6 bg-black">
        <Button
          onClick={() => router.push('/dashboard')}
          variant="outline"
          className="rounded-full px-8 py-6 text-base font-semibold border-stone-600 text-stone-300 bg-transparent hover:bg-stone-800 hover:text-white"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Go Back
        </Button>

        <Link href="/science-xpdition/tour/welcome-area">
          <Button className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-10 py-6 text-base font-semibold shadow-md">
            <Play className="w-5 h-5 mr-2 fill-white" />
            Launch Virtual Tour
          </Button>
        </Link>
      </div>
    </div>
  );
}
