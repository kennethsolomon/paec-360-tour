"use client";

import Image from "next/image";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";

interface AppHeaderProps {
  logoHref?: string;
}

export default function AppHeader({ logoHref = "/dashboard" }: AppHeaderProps) {
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  const logo = (
    <Image
      src="/paec-logo.png"
      alt="PAEC"
      width={150}
      height={70}
      className="h-10 w-auto"
      priority
    />
  );

  return (
    <nav className="bg-orange-500 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {logoHref ? <Link href={logoHref}>{logo}</Link> : logo}
        <Button
          onClick={handleLogout}
          variant="ghost"
          className="text-white hover:bg-orange-600 hover:text-white gap-2"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </div>
    </nav>
  );
}
