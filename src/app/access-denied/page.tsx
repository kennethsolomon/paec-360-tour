import Link from 'next/link';
import { ShieldX, ArrowLeft, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AccessDeniedPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-stone-100 to-stone-200 p-4">
      <div className="bg-white rounded-3xl shadow-xl max-w-md w-full p-10 text-center">
        <div className="w-24 h-24 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-8">
          <ShieldX className="w-12 h-12 text-red-500" />
        </div>

        <h1 className="text-3xl font-bold text-stone-800 mb-3" style={{ fontFamily: 'Oswald, sans-serif' }}>
          Access Denied
        </h1>

        <p className="text-stone-600 mb-8">
          Your account is currently inactive or does not have the required permissions to access this content. Please contact support for assistance.
        </p>

        <div className="space-y-3">
          <a href="mailto:support@paec360tour.amusements.global">
            <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
              <Mail className="w-4 h-4 mr-2" />
              Contact Support
            </Button>
          </a>

          <Link href="/">
            <Button variant="outline" className="w-full border-stone-200">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Return To Home
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
