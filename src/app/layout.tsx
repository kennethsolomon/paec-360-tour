import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";

export const metadata: Metadata = {
  title: "PAEC 360 Tour | Science XPdition",
  description: "Step inside Science XPdition through an immersive virtual journey designed for schools, students, families, and curious minds. An interactive 360° educational experience by Philippine Amusement and Entertainment Corporation.",
  keywords: "PAEC, Science XPdition, 360 tour, virtual tour, educational, Philippines, interactive learning",
  openGraph: {
    title: "PAEC 360 Tour | Science XPdition",
    description: "Explore Science In 360° - An Interactive Educational Experience By PAEC",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
