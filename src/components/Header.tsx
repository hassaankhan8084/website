import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Wrench, ChevronDown, ChevronRight } from 'lucide-react';
import { toolsList } from '../data/tools';
import DarkModeToggle from './DarkModeToggle';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close everything on route change
  useEffect(() => { setMobileOpen(false); setToolsOpen(false); }, [location.pathname]);

  // Close dropdown on outside click
  useEffect(() => {
    if (!toolsOpen) return;
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setToolsOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [toolsOpen]);

  return (
    <>
      <header
        className="sticky top-0 z-50"
        style={{
          background: 'var(--sys-glass)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          borderBottom: '1px solid var(--sys-border)',
        }}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-[#0071E3] to-[#5AC8FA] rounded-[12px] flex items-center justify-center shadow-lg shadow-blue-500/20 apple-spring group-hover:scale-105">
                <Wrench className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg sm:text-xl font-semibold tracking-tight" style={{ color: 'var(--sys-text)' }}>
                Helper<span style={{ color: 'var(--sys-accent)' }}>fy</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              <Link to="/" className="px-4 py-2 text-[14px] font-medium rounded-full apple-spring" style={{ color: 'var(--sys-text-secondary)' }}>Home</Link>

              {/* Tools Dropdown — fixed positioning */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setToolsOpen(!toolsOpen)}
                  className="px-4 py-2 text-[14px] font-medium rounded-full apple-spring flex items-center gap-1"
                  style={{ color: toolsOpen ? 'var(--sys-accent)' : 'var(--sys-text-secondary)', background: toolsOpen ? 'rgba(0,113,227,0.08)' : 'transparent' }}
                >
                  Tools <ChevronDown className={`w-4 h-4 apple-spring ${toolsOpen ? 'rotate-180' : ''}`} />
                </button>

                {toolsOpen && (
                  <div
                    className="absolute top-full mt-2 rounded-2xl overflow-hidden animate-scale-in"
                    style={{
                      right: 0,
                      width: 340,
                      maxHeight: 440,
                      overflowY: 'auto',
                      background: 'var(--sys-surface)',
                      border: '1px solid var(--sys-border)',
                      boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
                      zIndex: 999,
                    }}
                  >
                    <div className="p-2">
                      {/* Live tools first */}
                      <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--sys-text-tertiary)' }}>⚡ Live Tools</p>
                      {toolsList.filter(t => t.ready).map(tool => (
                        <Link
                          key={tool.slug}
                          to={`/${tool.slug}`}
                          onClick={() => setToolsOpen(false)}
                          className="flex items-center gap-3 px-3 py-3 rounded-xl apple-spring apple-press"
                          style={{ color: 'var(--sys-text)' }}
                          onMouseEnter={e => { e.currentTarget.style.background = 'var(--sys-input-bg)'; }}
                          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
                        >
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: 'var(--sys-input-bg)' }}>{tool.icon}</div>
                          <div className="min-w-0 flex-1">
                            <div className="text-[14px] font-semibold truncate">{tool.name}</div>
                            <div className="text-[12px] truncate" style={{ color: 'var(--sys-text-secondary)' }}>{tool.shortDesc}</div>
                          </div>
                          <span className="text-[10px] px-2 py-1 rounded-full font-bold flex-shrink-0" style={{ background: 'rgba(52,199,89,0.12)', color: 'var(--sys-green)' }}>OPEN</span>
                        </Link>
                      ))}

                      {/* Coming soon */}
                      <div style={{ height: 1, background: 'var(--sys-border)', margin: '6px 0' }} />
                      <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--sys-text-tertiary)' }}>🔜 Coming Soon</p>
                      {toolsList.filter(t => !t.ready).map(tool => (
                        <div
                          key={tool.slug}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl opacity-50"
                        >
                          <span className="text-lg flex-shrink-0">{tool.icon}</span>
                          <span className="text-[13px] font-medium flex-1 truncate" style={{ color: 'var(--sys-text)' }}>{tool.name}</span>
                          <span className="text-[10px] font-medium" style={{ color: 'var(--sys-text-tertiary)' }}>Soon</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Link to="/about" className="px-4 py-2 text-[14px] font-medium rounded-full apple-spring" style={{ color: 'var(--sys-text-secondary)' }}>About</Link>
              <Link to="/contact" className="px-4 py-2 text-[14px] font-medium rounded-full apple-spring" style={{ color: 'var(--sys-text-secondary)' }}>Contact</Link>
              <div className="ml-2"><DarkModeToggle /></div>
            </nav>

            {/* Mobile Controls */}
            <div className="flex items-center gap-2 md:hidden">
              <DarkModeToggle />
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="flex items-center justify-center w-10 h-10 rounded-full active:scale-95 apple-spring"
                style={{ background: 'var(--sys-input-bg)', border: '1px solid var(--sys-border)' }}
              >
                {mobileOpen ? <X className="w-5 h-5" style={{ color: 'var(--sys-text)' }} /> : <Menu className="w-5 h-5" style={{ color: 'var(--sys-text)' }} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            className="md:hidden overflow-y-auto animate-fade-in-up"
            style={{
              borderTop: '1px solid var(--sys-border)',
              background: 'var(--sys-surface)',
              maxHeight: 'calc(100vh - 56px)',
            }}
          >
            <div className="px-4 py-4 space-y-0.5">
              <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--sys-text-tertiary)' }}>Menu</p>
              {[
                { to: '/', label: 'Home', icon: '🏠' },
                { to: '/about', label: 'About', icon: 'ℹ️' },
                { to: '/contact', label: 'Contact', icon: '✉️' },
              ].map(link => (
                <Link key={link.to} to={link.to} onClick={() => setMobileOpen(false)} className="flex items-center justify-between px-4 py-3.5 rounded-2xl apple-press" style={{ color: 'var(--sys-text)' }}>
                  <span className="text-[16px] font-medium">{link.icon} {link.label}</span>
                  <ChevronRight className="w-4 h-4" style={{ color: 'var(--sys-text-tertiary)' }} />
                </Link>
              ))}

              <div style={{ height: 1, background: 'var(--sys-border)', margin: '10px 0' }} />
              <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--sys-text-tertiary)' }}>⚡ Live Tools</p>
              {toolsList.filter(t => t.ready).map(tool => (
                <Link key={tool.slug} to={`/${tool.slug}`} onClick={() => setMobileOpen(false)} className="flex items-center gap-3 px-4 py-3.5 rounded-2xl apple-press" style={{ color: 'var(--sys-text)' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: 'var(--sys-input-bg)' }}>{tool.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[15px] font-semibold truncate">{tool.name}</p>
                    <p className="text-[12px] truncate" style={{ color: 'var(--sys-text-secondary)' }}>{tool.shortDesc}</p>
                  </div>
                  <span className="text-[10px] px-2 py-1 rounded-full font-bold flex-shrink-0" style={{ background: 'rgba(52,199,89,0.12)', color: 'var(--sys-green)' }}>OPEN</span>
                </Link>
              ))}

              <div style={{ height: 1, background: 'var(--sys-border)', margin: '10px 0' }} />
              <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--sys-text-tertiary)' }}>🔜 Coming Soon</p>
              {toolsList.filter(t => !t.ready).slice(0, 6).map(tool => (
                <div key={tool.slug} className="flex items-center gap-3 px-4 py-3 rounded-2xl opacity-50" style={{ color: 'var(--sys-text)' }}>
                  <span className="text-xl">{tool.icon}</span>
                  <span className="text-[14px] font-medium flex-1 truncate">{tool.name}</span>
                  <span className="text-[10px]" style={{ color: 'var(--sys-text-tertiary)' }}>Soon</span>
                </div>
              ))}

              <div style={{ height: 1, background: 'var(--sys-border)', margin: '10px 0' }} />
              <Link to="/privacy" onClick={() => setMobileOpen(false)} className="flex items-center px-4 py-3 text-[13px] font-medium rounded-xl" style={{ color: 'var(--sys-text-tertiary)' }}>Privacy Policy</Link>
              <Link to="/terms" onClick={() => setMobileOpen(false)} className="flex items-center px-4 py-3 text-[13px] font-medium rounded-xl" style={{ color: 'var(--sys-text-tertiary)' }}>Terms of Service</Link>
            </div>
          </div>
        )}
      </header>

      {/* Backdrop when mobile menu is open */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden" style={{ background: 'rgba(0,0,0,0.4)' }} onClick={() => setMobileOpen(false)} />
      )}
    </>
  );
}
