import PublicHeader from '@/components/public/PublicHeader';
import PublicFooter from '@/components/public/PublicFooter';
import Link from 'next/link';
import {
  Compass,
  MousePointerClick,
  Map,
  School,
  Play,
  UserCheck,
  LogIn,
  Sparkles,
  ArrowRight,
  Users,
  Shield,
  Clock
} from 'lucide-react';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <PublicHeader />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 gradient-hero opacity-90" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="container-main relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="text-white space-y-6 animate-fade-in">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">An Interactive Educational Experience By PAEC</span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight" style={{ fontFamily: 'Oswald, sans-serif' }}>
                Explore Science<br />
                <span className="text-amber-200">In 360</span>&deg;
              </h1>

              <p className="text-xl text-white/90 max-w-lg leading-relaxed">
                Step inside Science XPdition through an immersive virtual journey designed for schools, students, families, and curious minds.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 bg-white text-orange-600 font-bold py-4 px-8 rounded-full hover:bg-amber-50 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
                >
                  Start Your XPdition
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 bg-transparent border-2 border-white text-white font-bold py-4 px-8 rounded-full hover:bg-white/10 transition-all"
                >
                  Learn More
                </Link>
              </div>

              {/* Science XPdition Badge */}
              <div className="pt-8">
                <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4 pr-6">
                  <div className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center">
                    <Compass className="w-8 h-8 text-amber-200" />
                  </div>
                  <div>
                    <p className="text-amber-200 text-sm font-medium">Featured Experience</p>
                    <p className="text-xl font-bold" style={{ fontFamily: 'Oswald, sans-serif' }}>Science XPdition</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative hidden lg:block animate-float">
              <div className="relative">
                {/* 360 Preview Card */}
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="aspect-video bg-gradient-to-br from-stone-800 via-stone-700 to-stone-900 relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-20 h-20 rounded-full bg-orange-500/90 flex items-center justify-center mx-auto mb-4 cursor-pointer hover:scale-110 transition-transform">
                          <Play className="w-8 h-8 text-white ml-1" />
                        </div>
                        <p className="text-white font-medium">360&deg; Tour Preview</p>
                        <p className="text-stone-400 text-sm mt-1">Click to explore</p>
                      </div>
                    </div>
                    {/* Decorative markers */}
                    <div className="absolute top-1/4 left-1/4 w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center animate-pulse-soft">
                      <span className="text-white text-xs font-bold">i</span>
                    </div>
                    <div className="absolute bottom-1/3 right-1/4 w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center animate-pulse-soft" style={{ animationDelay: '0.5s' }}>
                      <Play className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="p-6 bg-white">
                    <p className="text-orange-500 text-sm font-medium">Welcome Area</p>
                    <h3 className="text-xl font-bold text-stone-800" style={{ fontFamily: 'Oswald, sans-serif' }}>Begin Your Journey</h3>
                    <p className="text-stone-500 text-sm mt-2">Tap markers to discover interactive content</p>
                  </div>
                </div>

                {/* Floating decorations */}
                <div className="absolute -top-8 -right-8 w-24 h-24 bg-amber-300 rounded-full opacity-60 blur-2xl" />
                <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-orange-400 rounded-full opacity-40 blur-3xl" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#FFFBF7"/>
          </svg>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="section-padding bg-[#FFFBF7]">
        <div className="container-main">
          <div className="text-center mb-16">
            <p className="text-orange-500 font-semibold mb-3">Simple Process</p>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-800" style={{ fontFamily: 'Oswald, sans-serif' }}>
              How It Works
            </h2>
            <p className="text-stone-600 mt-4 max-w-2xl mx-auto">
              Get started with Science XPdition in three easy steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: UserCheck,
                step: '01',
                title: 'Register',
                description: 'Choose a school or individual account to get started with your access.'
              },
              {
                icon: LogIn,
                step: '02',
                title: 'Log In',
                description: 'Access your secure Science XPdition portal with your credentials.'
              },
              {
                icon: Compass,
                step: '03',
                title: 'Explore',
                description: 'Move around the 360° environment and tap interactive markers to discover more.'
              }
            ].map((item, index) => (
              <div
                key={item.step}
                className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 border border-orange-50"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="absolute -top-4 -left-4 text-7xl font-bold text-orange-100" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  {item.step}
                </span>
                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mb-6">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-stone-800 mb-3" style={{ fontFamily: 'Oswald, sans-serif' }}>
                    {item.title}
                  </h3>
                  <p className="text-stone-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="text-center mb-16">
            <p className="text-orange-500 font-semibold mb-3">Experience Features</p>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-800" style={{ fontFamily: 'Oswald, sans-serif' }}>
              What Makes Science XPdition Special
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Compass,
                title: 'Interactive 360° Exploration',
                description: 'Look around immersive science spaces directly from your browser.'
              },
              {
                icon: MousePointerClick,
                title: 'Clickable Learning Markers',
                description: 'Tap icons to reveal educational text, images, videos, and additional resources.'
              },
              {
                icon: Map,
                title: 'Guided Discovery',
                description: 'Explore science topics at your own pace through connected virtual areas.'
              },
              {
                icon: School,
                title: 'School-Friendly Access',
                description: 'Provide controlled access for classrooms, laboratories, and learning centres.'
              }
            ].map((feature, index) => (
              <div
                key={feature.title}
                className="group bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 hover:from-orange-100 hover:to-amber-100 transition-all hover:-translate-y-1 border border-orange-100"
              >
                <div className="w-14 h-14 rounded-xl bg-white shadow-md flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-orange-500" />
                </div>
                <h3 className="text-xl font-bold text-stone-800 mb-2" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  {feature.title}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Schools Section */}
      <section id="for-schools" className="section-padding bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500 rounded-full blur-[150px] opacity-20" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-500 rounded-full blur-[120px] opacity-15" />

        <div className="container-main relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-orange-400 font-semibold mb-3">For Educational Institutions</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Oswald, sans-serif' }}>
                Bring Science XPdition Into The Classroom
              </h2>
              <p className="text-stone-300 text-lg leading-relaxed mb-8">
                Provide students with a browser-based immersive learning experience using school-managed accounts and licensed devices.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {[
                  { icon: Users, text: 'Multiple licensed accounts' },
                  { icon: Shield, text: 'School-managed access' },
                  { icon: School, text: 'Classroom integration' },
                  { icon: Clock, text: 'Annual licensing support' }
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-orange-400" />
                    </div>
                    <span className="text-stone-200 text-sm">{item.text}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/register/school"
                className="inline-flex items-center gap-2 bg-orange-500 text-white font-bold py-4 px-8 rounded-full hover:bg-orange-600 transition-all shadow-xl hover:shadow-orange-500/30 hover:-translate-y-1"
              >
                Register Your School
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="relative hidden lg:block">
              <div className="bg-gradient-to-br from-orange-500/20 to-teal-500/20 rounded-3xl p-8 backdrop-blur-sm border border-white/10">
                <div className="aspect-video rounded-2xl bg-stone-700/50 flex items-center justify-center">
                  <div className="text-center">
                    <School className="w-16 h-16 text-orange-400 mx-auto mb-4" />
                    <p className="text-white font-semibold">School Portal Preview</p>
                    <p className="text-stone-400 text-sm mt-1">Managed classroom access</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-6">
                  <div className="bg-white/10 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-orange-400">50+</p>
                    <p className="text-stone-400 text-xs">Devices</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-teal-400">6</p>
                    <p className="text-stone-400 text-xs">Zones</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-amber-400">360°</p>
                    <p className="text-stone-400 text-xs">Immersive</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Individual Access Section */}
      <section className="section-padding bg-[#FFFBF7]">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-orange-500 font-semibold mb-3">Personal Learning</p>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-6" style={{ fontFamily: 'Oswald, sans-serif' }}>
              Explore Science On Your Own
            </h2>
            <p className="text-stone-600 text-lg leading-relaxed mb-8">
              Register for an individual account and begin your interactive learning journey. Perfect for students, parents, teachers, and independent learners.
            </p>
            <Link
              href="/register/individual"
              className="inline-flex items-center gap-2 bg-orange-500 text-white font-bold py-4 px-8 rounded-full hover:bg-orange-600 transition-all shadow-xl shadow-orange-200 hover:-translate-y-1"
            >
              Create Individual Account
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </main>
  );
}
