'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function PublicFooter() {
  return (
    <footer className="bg-stone-900 text-white">
      {/* Main Footer */}
      <div className="container-main py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center">
                <span className="text-white font-bold text-xl" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  P
                </span>
              </div>
              <div>
                <p className="text-xl font-bold" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  PAEC 360 Tour
                </p>
                <p className="text-xs text-stone-400 -mt-0.5">Science XPdition</p>
              </div>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed">
              An interactive 360-degree educational experience brought to you by the
              Philippine Amusement and Entertainment Corporation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-5" style={{ fontFamily: 'Oswald, sans-serif' }}>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { href: '/', label: 'Home' },
                { href: '/science-xpdition', label: 'Science XPdition' },
                { href: '/#how-it-works', label: 'How It Works' },
                { href: '/register', label: 'Register' },
                { href: '/login', label: 'Login' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-stone-400 hover:text-orange-400 text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Schools */}
          <div>
            <h4 className="text-lg font-semibold mb-5" style={{ fontFamily: 'Oswald, sans-serif' }}>
              For Schools
            </h4>
            <ul className="space-y-3">
              {[
                { href: '/register/school', label: 'School Registration' },
                { href: '/#for-schools', label: 'School Licensing' },
                { href: '#', label: 'Classroom Access' },
                { href: '#', label: 'Group Tours' },
                { href: '#', label: 'Contact Sales' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-stone-400 hover:text-orange-400 text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-5" style={{ fontFamily: 'Oswald, sans-serif' }}>
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <span className="text-stone-400 text-sm">
                  Philippine Amusement and Entertainment Corporation
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-orange-400 flex-shrink-0" />
                <a
                  href="mailto:info@paec360tour.amusements.global"
                  className="text-stone-400 hover:text-orange-400 text-sm transition-colors"
                >
                  info@paec360tour.amusements.global
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange-400 flex-shrink-0" />
                <span className="text-stone-400 text-sm">Contact Number</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-stone-800">
        <div className="container-main py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-stone-500 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Philippine Amusement and Entertainment Corporation. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-stone-500 hover:text-orange-400 text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-stone-500 hover:text-orange-400 text-sm transition-colors">
                Terms of Use
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
