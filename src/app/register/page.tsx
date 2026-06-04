import PublicHeader from '@/components/public/PublicHeader';
import PublicFooter from '@/components/public/PublicFooter';
import Link from 'next/link';
import { School, User, Check, ArrowRight } from 'lucide-react';

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-[#FFFBF7]">
      <PublicHeader />

      <section className="pt-32 pb-20">
        <div className="container-main">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-stone-800 mb-4" style={{ fontFamily: 'Oswald, sans-serif' }}>
              Choose Your Access Type
            </h1>
            <p className="text-stone-600 text-lg max-w-2xl mx-auto">
              Select the account type that best matches how you plan to experience Science XPdition.
            </p>
          </div>

          {/* Registration Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* School Registration Card */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-orange-100 hover:shadow-2xl transition-all hover:-translate-y-2 group">
              <div className="gradient-primary p-8">
                <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center mb-4">
                  <School className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  School Registration
                </h2>
              </div>

              <div className="p-8">
                <p className="text-stone-600 mb-6">
                  For schools, learning centres, and educational institutions that require managed access for multiple devices or accounts.
                </p>

                <ul className="space-y-3 mb-8">
                  {[
                    'Institution-managed access',
                    'Multiple licensed accounts',
                    'Licensed-device options',
                    'School-network restriction options',
                    'Annual licensing support'
                  ].map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-orange-500" />
                      </div>
                      <span className="text-stone-700 text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/register/school"
                  className="w-full inline-flex items-center justify-center gap-2 bg-orange-500 text-white font-bold py-4 px-8 rounded-full hover:bg-orange-600 transition-all shadow-lg group-hover:shadow-xl"
                >
                  Register A School
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>

            {/* Individual Registration Card */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-teal-100 hover:shadow-2xl transition-all hover:-translate-y-2 group">
              <div className="bg-gradient-to-r from-teal-500 to-teal-600 p-8">
                <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center mb-4">
                  <User className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  Individual Registration
                </h2>
              </div>

              <div className="p-8">
                <p className="text-stone-600 mb-6">
                  For students, parents, teachers, and independent learners who want personal access to Science XPdition.
                </p>

                <ul className="space-y-3 mb-8">
                  {[
                    'Personal account',
                    'Browser-based access',
                    'Simple login',
                    'Individual learning experience',
                    'Future subscription-ready structure'
                  ].map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-teal-500" />
                      </div>
                      <span className="text-stone-700 text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/register/individual"
                  className="w-full inline-flex items-center justify-center gap-2 bg-teal-500 text-white font-bold py-4 px-8 rounded-full hover:bg-teal-600 transition-all shadow-lg group-hover:shadow-xl"
                >
                  Create An Individual Account
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Already have account */}
          <div className="text-center mt-12">
            <p className="text-stone-600">
              Already have an account?{' '}
              <Link href="/login" className="text-orange-500 hover:text-orange-600 font-semibold">
                Login here
              </Link>
            </p>
          </div>
        </div>
      </section>

      <PublicFooter />
    </main>
  );
}
