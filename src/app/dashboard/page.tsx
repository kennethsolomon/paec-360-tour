"use client";

import { useAuth } from "@/lib/auth-context";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Link from "next/link";
import Image from "next/image";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import AppHeader from "@/components/layout/AppHeader";

function DashboardContent() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF]">
      <AppHeader />

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="flex flex-col items-center gap-8 w-full max-w-lg">
          {/* Science XPdition logo */}
          <Image
            src="/Science%20XPdition/logo.png"
            alt="Science XPdition"
            width={500}
            height={500}
            className="w-full max-w-xs sm:max-w-sm md:max-w-md"
            priority
          />

          {/* Buttons — stacked on mobile, row on sm+ */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Link
              href="/welcome-video"
              target="_blank"
              className="w-full sm:w-auto"
            >
              <Button
                variant="outline"
                className="w-full sm:w-auto rounded-full px-8 py-6 text-base font-semibold border-stone-300 text-stone-700 hover:bg-stone-50"
              >
                Welcome{user?.name ? `, ${user.name}` : ""}
              </Button>
            </Link>

            <Link href="/science-xpdition" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white rounded-full px-8 py-6 text-base font-semibold shadow-lg">
                <Play className="w-5 h-5 mr-2 fill-white" />
                Launch Virtual Tour
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
