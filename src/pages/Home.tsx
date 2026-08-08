import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Zap, Globe, Sparkles } from 'lucide-react';
import { toolsList } from '../data/tools';
import AdSlot from '../components/AdSlot';
import SearchBar from '../components/SearchBar';

export default function Home() {
  const categories = [...new Set(toolsList.map(t => t.category))];

  return (
    <div style={{ background: 'var(--sys-bg)' }}>
      {/* Hero */}
      <section className="relative overflow-hidden py-20 sm:py-28 lg:py-36">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl animate-float-slow" style={{ background: 'linear-gradient(135deg, rgba(0,113,227,0.12), rgba(90,200,250,0.12))' }} />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full blur-3xl animate-float-slow-reverse" style={{ background: 'linear-gradient(135deg, rgba(52,199,89,0.12), rgba(90,200,250,0.12))' }} />
        </div>

        <div className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-card inline-flex items-center gap-2 px-4 py-2 mb-6 animate-fade-in-up">
            <Sparkles className="w-4 h-4" style={{ color: 'var(--sys-orange)' }} />
            <span className="text-[13px] font-semibold" style={{ color: 'var(--sys-text)' }}>100% Free · No Sign-up · Instant Results</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-5 animate-fade-in-up" style={{ color: 'var(--sys-text)' }}>
            Your Digital
            <span className="block apple-gradient-text">Productivity Hub</span>
          </h1>

          <p className="text-lg sm:text-xl max-w-2xl mx-auto mb-10 animate-fade-in-up-delay-1 leading-relaxed" style={{ color: 'var(--sys-text-secondary)' }}>
            Convert files, generate content, and boost productivity with fast, secure, browser-based tools.
          </p>

          {/* Search Bar — main CTA */}
          <div className="animate-fade-in-up-delay-2">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Ad */}
      <div className="max-w-4xl mx-auto px-4 py-4"><AdSlot format="leaderboard" label="Sponsored" /></div>

      {/* Features */}
      <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center mb-12 stagger-in">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--sys-text)' }}>Why Helperfy?</h2>
          <p className="text-lg" style={{ color: 'var(--sys-text-secondary)' }}>Built for speed, privacy, and simplicity.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { Icon: Shield, color: 'var(--sys-green)', title: 'Private & Secure', desc: 'Files processed locally. We never upload or store anything.' },
            { Icon: Zap, color: 'var(--sys-orange)', title: 'Lightning Fast', desc: 'No server uploads. Process files instantly on your device.' },
            { Icon: Globe, color: 'var(--sys-accent)', title: 'Works Everywhere', desc: 'Desktop, tablet, or phone. No app installation needed.' },
          ].map((f, i) => (
            <div
              key={i}
              className="glass-card p-8 text-center apple-lift apple-spring stagger-child"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5" style={{ background: `color-mix(in srgb, ${f.color} 12%, transparent)` }}>
                <f.Icon className="w-8 h-8" style={{ color: f.color }} />
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--sys-text)' }}>{f.title}</h3>
              <p className="text-[15px] leading-relaxed" style={{ color: 'var(--sys-text-secondary)' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tools Grid */}
      <section id="all-tools" className="py-16 sm:py-20" style={{ background: 'var(--sys-bg-alt)' }}>
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--sys-text)' }}>All Tools</h2>
            <p className="text-lg" style={{ color: 'var(--sys-text-secondary)' }}>Explore our growing collection of free utilities.</p>
          </div>

          {categories.map(category => (
            <div key={category} className="mb-12">
              <h3 className="text-[12px] font-semibold uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color: 'var(--sys-text-tertiary)' }}>
                <span className="w-1 h-5 rounded-full" style={{ background: 'var(--sys-accent)' }} />
                {category}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {toolsList.filter(t => t.category === category).map((tool, i) => (
                  <Link
                    key={tool.slug}
                    to={tool.ready ? `/${tool.slug}` : '#'}
                    className={`glass-card p-5 apple-lift apple-spring apple-press stagger-child ${!tool.ready ? 'opacity-50 cursor-default' : ''}`}
                    style={{ animationDelay: `${i * 0.05}s` }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: 'var(--sys-input-bg)' }}>
                        {tool.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold mb-1 truncate" style={{ color: 'var(--sys-text)' }}>{tool.name}</h4>
                        <p className="text-[13px] leading-relaxed" style={{ color: 'var(--sys-text-secondary)' }}>{tool.shortDesc}</p>
                        <div className="mt-3">
                          {tool.ready ? (
                            <span className="inline-flex items-center gap-1 text-[13px] font-semibold" style={{ color: 'var(--sys-accent)' }}>
                              Open Tool <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          ) : (
                            <span className="inline-flex text-[11px] font-medium px-2.5 py-1 rounded-full" style={{ color: 'var(--sys-text-tertiary)', background: 'var(--sys-input-bg)' }}>
                              Coming Soon
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Ad */}
      <div className="max-w-4xl mx-auto px-4 py-4"><AdSlot format="horizontal" label="Sponsored" /></div>

      {/* CTA */}
      <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="relative overflow-hidden rounded-3xl p-10 sm:p-16 text-center" style={{ background: 'linear-gradient(135deg, var(--sys-accent), #5AC8FA)' }}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-white rounded-full blur-3xl" />
          </div>
          <div className="relative">
            <h2 className="text-2xl sm:text-4xl font-bold text-white mb-4">Start Converting Now</h2>
            <p className="text-white/80 text-lg mb-8 max-w-lg mx-auto">No registration, no downloads — just instant results.</p>
            <Link
              to="/jpg-to-png"
              className="inline-flex items-center gap-2 bg-white font-semibold px-8 py-4 rounded-2xl shadow-xl apple-spring apple-press hover:shadow-2xl"
              style={{ color: 'var(--sys-accent)' }}
            >
              Get Started Free <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
