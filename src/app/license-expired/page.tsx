import Link from 'next/link';
import { Clock, ArrowLeft, CreditCard, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LicenseExpiredPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50 p-4">
      <div className="bg-white rounded-3xl shadow-xl max-w-md w-full p-10 text-center">
        <div className="w-24 h-24 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-8">
          <Clock className="w-12 h-12 text-amber-500" />
        </div>

        <h1 className="text-3xl font-bold text-stone-800 mb-3" style={{ fontFamily: 'Oswald, sans-serif' }}>
          License Expired
        </h1>

        <p className="text-stone-600 mb-8">
          Your Science XPdition access license has expired. Please renew your subscription to continue enjoying the interactive 360° educational experience.
        </p>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8">
          <p className="text-amber-800 text-sm">
            <span className="font-semibold">Need help?</span> Contact our support team for assistance with license renewal or account management.
          </p>
        </div>

        <div className="space-y-3">
          <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
            <CreditCard className="w-4 h-4 mr-2" />
            Renew License
          </Button>

          <a href="mailto:support@paec360tour.amusements.global">
            <Button variant="outline" className="w-full border-amber-200 text-amber-700 hover:bg-amber-50">
              <Mail className="w-4 h-4 mr-2" />
              Contact Support
            </Button>
          </a>

          <Link href="/">
            <Button variant="ghost" className="w-full text-stone-600">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Return To Home
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
