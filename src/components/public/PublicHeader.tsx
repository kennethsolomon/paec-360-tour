'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PublicHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/science-xpdition', label: 'Science XPdition' },
    { href: '/#how-it-works', label: 'How It Works' },
    { href: '/#for-schools', label: 'For Schools' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-orange-100 shadow-sm">
      <div className="container-main">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full gradient-primary flex items-center justify-center">
              <span className="text-white font-bold text-lg md:text-xl" style={{ fontFamily: 'Oswald, sans-serif' }}>
                P
              </span>
            </div>
            <div className="hidden sm:block">
              <p className="text-lg md:text-xl font-bold text-stone-800" style={{ fontFamily: 'Oswald, sans-serif' }}>
                PAEC 360 Tour
              </p>
              <p className="text-[10px] md:text-xs text-stone-500 -mt-1">
                Interactive Educational Experience
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-stone-600 hover:text-orange-500 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" className="text-stone-600 hover:text-orange-500 font-medium">
                Login
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-6 font-semibold shadow-lg shadow-orange-200">
                Register Now
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-stone-600 hover:text-orange-500"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-orange-100 py-4 animate-fade-in">
          <div className="container-main flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-stone-600 hover:text-orange-500 font-medium py-2"
              >
                {link.label}
              </Link>
            ))}
            <hr className="border-orange-100 my-2" />
            <Link href="/login" onClick={() => setIsMenuOpen(false)}>
              <Button variant="outline" className="w-full border-orange-200 text-orange-500 hover:bg-orange-50">
                Login
              </Button>
            </Link>
            <Link href="/register" onClick={() => setIsMenuOpen(false)}>
              <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                Register Now
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
