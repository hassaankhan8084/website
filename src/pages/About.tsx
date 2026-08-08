import { Link } from 'react-router-dom';
import { Wrench, Shield, Zap, Globe, Heart, Users, Target, Lightbulb } from 'lucide-react';
import AdSlot from '../components/AdSlot';
import { toolsList } from '../data/tools';

export default function About() {
  const liveTools = toolsList.filter(t => t.ready).length;
  const totalTools = toolsList.length;

  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-800 font-medium">About Us</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl mb-6">
            <Wrench className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            About <span className="text-cyan-300">Helperfy</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            Free online tools that make your digital life easier. No sign-ups, no downloads, no hassle — just instant results.
          </p>
        </div>
      </section>

      {/* Ad Slot */}
      <div className="max-w-4xl mx-auto px-4 py-4">
        <AdSlot format="leaderboard" label="Advertisement" />
      </div>

      {/* Mission Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 rounded-full px-4 py-1.5 mb-4 text-sm font-medium">
              <Target className="w-4 h-4" /> Our Mission
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Making Digital Tools Accessible to Everyone
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We believe that essential digital tools should be free, fast, and accessible to everyone — regardless of technical skill level or budget. Whether you're a student, professional, small business owner, or casual user, you deserve access to high-quality utilities without expensive software subscriptions or complicated installations.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Helperfy was created to solve a simple problem: too many basic online tools are either cluttered with ads, require unnecessary sign-ups, upload your files to unknown servers, or hide features behind paywalls. We're building a different kind of toolkit — one that respects your privacy, works instantly, and puts your needs first.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 text-center border border-green-100">
              <div className="text-3xl font-bold text-green-600 mb-1">{liveTools}</div>
              <div className="text-sm text-gray-600">Live Tools</div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 text-center border border-blue-100">
              <div className="text-3xl font-bold text-blue-600 mb-1">{totalTools}+</div>
              <div className="text-sm text-gray-600">Planned Tools</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl p-6 text-center border border-purple-100">
              <div className="text-3xl font-bold text-purple-600 mb-1">100%</div>
              <div className="text-sm text-gray-600">Free Forever</div>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 text-center border border-orange-100">
              <div className="text-3xl font-bold text-orange-600 mb-1">0</div>
              <div className="text-sm text-gray-600">Files Uploaded</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 rounded-full px-4 py-1.5 mb-4 text-sm font-medium">
              <Lightbulb className="w-4 h-4" /> Our Values
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">What We Stand For</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">The principles that guide everything we build</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Privacy First</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Your files stay on your device. We use client-side processing whenever possible — no uploads to our servers, no data collection, no tracking of your content.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Speed Matters</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                No waiting in queues, no server processing delays. Our tools use modern browser APIs to deliver instant results — often in milliseconds.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Universal Access</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Works on any device with a modern browser — desktop, laptop, tablet, or smartphone. No app downloads or installations required.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Free Forever</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                No hidden fees, no premium tiers, no feature gates. All tools are 100% free. We sustain ourselves through non-intrusive advertising.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ad Slot */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <AdSlot format="horizontal" label="Advertisement" />
      </div>

      {/* How It Works */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 rounded-full px-4 py-1.5 mb-4 text-sm font-medium">
            <Users className="w-4 h-4" /> How It Works
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Built for Simplicity</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">No accounts, no downloads, no complicated steps</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-14 h-14 bg-primary-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-xl font-bold shadow-lg shadow-primary-200">1</div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Choose a Tool</h3>
            <p className="text-sm text-gray-600">Browse our collection and select the tool you need. No sign-up or registration required.</p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 bg-primary-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-xl font-bold shadow-lg shadow-primary-200">2</div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Upload or Input</h3>
            <p className="text-sm text-gray-600">Drag & drop your file or enter your data. Everything is processed locally in your browser.</p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 bg-primary-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-xl font-bold shadow-lg shadow-primary-200">3</div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Get Results</h3>
            <p className="text-sm text-gray-600">Download your converted file or copy your results instantly. It's that simple.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900 mb-2">Is Helperfy really free?</h3>
              <p className="text-sm text-gray-600">Yes, 100% free! All our tools are completely free to use with no hidden charges, premium tiers, or usage limits. We support ourselves through advertising displayed on our pages.</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900 mb-2">Are my files safe?</h3>
              <p className="text-sm text-gray-600">Absolutely. Our tools process files locally in your browser using client-side JavaScript. Your files are never uploaded to our servers. Once you close the browser tab, all data is gone.</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900 mb-2">Do I need to create an account?</h3>
              <p className="text-sm text-gray-600">No! You can use all our tools without signing up, logging in, or providing any personal information. Just visit, use, and leave.</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900 mb-2">What devices are supported?</h3>
              <p className="text-sm text-gray-600">Any device with a modern web browser — Windows, Mac, Linux, iOS, Android, Chrome OS, and more. Our tools are fully responsive and work on desktops, laptops, tablets, and smartphones.</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900 mb-2">Will you add more tools?</h3>
              <p className="text-sm text-gray-600">Yes! We're actively developing new tools and expanding our collection. Check back regularly to discover new utilities, or follow us on social media for updates.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          </div>
          <div className="relative">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Ready to Get Started?</h2>
            <p className="text-white/80 mb-6 max-w-xl mx-auto">Explore our collection of free tools and boost your productivity today.</p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-white text-primary-700 font-semibold px-8 py-3.5 rounded-xl hover:bg-gray-50 shadow-xl transition-all hover:scale-105"
            >
              Browse All Tools
            </Link>
          </div>
        </div>
      </section>

      {/* Ad Slot */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <AdSlot format="leaderboard" label="Advertisement" />
      </div>
    </div>
  );
}
