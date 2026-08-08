import { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { Search, X, ArrowRight, Sparkles, Clock, TrendingUp } from 'lucide-react';
import { toolsList } from '../data/tools';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [inputRect, setInputRect] = useState<DOMRect | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Load recents
  useEffect(() => {
    try { const s = localStorage.getItem('helperfy-recent'); if (s) setRecentSearches(JSON.parse(s)); } catch { /* */ }
  }, []);

  // Body lock
  useEffect(() => {
    if (isOpen) document.body.classList.add('search-focused');
    else document.body.classList.remove('search-focused');
    return () => document.body.classList.remove('search-focused');
  }, [isOpen]);

  // Track input position for portal dropdown
  useEffect(() => {
    if (!isOpen || !glowRef.current) return;
    const update = () => {
      if (glowRef.current) setInputRect(glowRef.current.getBoundingClientRect());
    };
    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => { window.removeEventListener('resize', update); window.removeEventListener('scroll', update, true); };
  }, [isOpen]);

  // Close on outside click (for portal dropdown)
  useEffect(() => {
    if (!isOpen) return;
    const h = (e: MouseEvent) => {
      const t = e.target as Node;
      if (glowRef.current?.contains(t)) return;
      if (dropdownRef.current?.contains(t)) return;
      setIsOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, [isOpen]);

  // Keyboard
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) { e.preventDefault(); inputRef.current?.focus(); }
      if (e.key === 'Escape') { setIsOpen(false); inputRef.current?.blur(); }
    };
    document.addEventListener('keydown', h);
    return () => document.removeEventListener('keydown', h);
  }, []);

  const saveRecent = useCallback((term: string) => {
    const u = [term, ...recentSearches.filter(s => s !== term)].slice(0, 5);
    setRecentSearches(u);
    localStorage.setItem('helperfy-recent', JSON.stringify(u));
  }, [recentSearches]);

  // Ranked search
  const results = query.trim().length > 0
    ? toolsList.map(tool => {
        let score = 0;
        const q = query.toLowerCase(), n = tool.name.toLowerCase(), d = tool.shortDesc.toLowerCase(), c = tool.category.toLowerCase();
        if (n.includes(q)) score += 100;
        if (d.includes(q)) score += 50;
        if (c.includes(q)) score += 40;
        q.split(/\s+/).forEach(w => { if (n.includes(w)) score += 30; if (d.includes(w)) score += 15; });
        if (tool.ready) score += 20;
        return { tool, score };
      }).filter(r => r.score > 0).sort((a, b) => b.score - a.score).map(r => r.tool)
    : [];

  const pick = (name: string) => { saveRecent(name); setIsOpen(false); setQuery(''); };
  const close = () => { setIsOpen(false); setQuery(''); inputRef.current?.blur(); };

  const hasQuery = query.trim().length > 0;
  const liveTools = toolsList.filter(t => t.ready);
  const keywords = ['image converter', 'pdf to word', 'png', 'json', 'qr code', 'password'];

  // ---- PORTAL: overlay + dropdown rendered on document.body ----
  const portalContent = isOpen ? createPortal(
    <>
      {/* Full-screen overlay — click to close, NO blur */}
      <div
        onClick={close}
        style={{
          position: 'fixed', inset: 0, zIndex: 9998,
          background: 'transparent',
        }}
      />

      {/* Dropdown — positioned exactly below the input */}
      {inputRect && (
        <div
          ref={dropdownRef}
          className="search-dropdown animate-slide-down"
          style={{
            position: 'fixed',
            top: inputRect.bottom + 8,
            left: inputRect.left,
            width: inputRect.width,
            zIndex: 9999,
          }}
        >
          <div className="search-dropdown-scroll">
            {hasQuery ? (
              results.length > 0 ? (
                <div className="p-2">
                  <div className="search-section-label">{results.length} result{results.length > 1 ? 's' : ''} found</div>
                  {results.map((tool, i) => (
                    <Link key={tool.slug} to={tool.ready ? `/${tool.slug}` : '#'} onClick={() => pick(tool.name)} className="search-row stagger-child" style={{ animationDelay: `${i * 0.04}s` }}>
                      <div className="search-row-icon">{tool.icon}</div>
                      <div className="search-row-info">
                        <div className="search-row-title">{tool.name}</div>
                        <div className="search-row-desc">{tool.shortDesc}</div>
                      </div>
                      <span className={`search-badge ${tool.ready ? 'search-badge-live' : 'search-badge-soon'}`}>{tool.ready ? 'LIVE' : 'SOON'}</span>
                      <ArrowRight className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--sys-text-tertiary)' }} />
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center animate-fade-in-up">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3" style={{ background: 'var(--sys-input-bg)' }}>
                    <Search className="w-7 h-7" style={{ color: 'var(--sys-text-tertiary)' }} />
                  </div>
                  <p style={{ fontSize: 16, fontWeight: 600, marginBottom: 4, color: 'var(--sys-text)' }}>No tools found</p>
                  <p style={{ fontSize: 13, marginBottom: 16, color: 'var(--sys-text-secondary)' }}>Try a different keyword</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {['converter', 'image', 'pdf', 'text'].map(t => (
                      <button key={t} onClick={() => setQuery(t)} className="search-chip">{t}</button>
                    ))}
                  </div>
                </div>
              )
            ) : (
              <div className="p-2">
                {recentSearches.length > 0 && (
                  <>
                    <div className="search-section-label" style={{ justifyContent: 'space-between' }}>
                      <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> Recent</span>
                      <button onClick={() => { setRecentSearches([]); localStorage.removeItem('helperfy-recent'); }} style={{ fontSize: 11, fontWeight: 600, color: 'var(--sys-accent)', letterSpacing: 0, cursor: 'pointer', background: 'none', border: 'none' }}>Clear</button>
                    </div>
                    <div className="flex flex-wrap gap-2 px-3 pb-2">
                      {recentSearches.map(t => (<button key={t} onClick={() => setQuery(t)} className="search-chip">{t}</button>))}
                    </div>
                    <div className="search-divider" />
                  </>
                )}

                <div className="search-section-label">
                  <Sparkles className="w-3 h-3" style={{ color: 'var(--sys-orange)' }} /> Available Now
                </div>
                {liveTools.map((tool, i) => (
                  <Link key={tool.slug} to={`/${tool.slug}`} onClick={() => pick(tool.name)} className="search-row stagger-child" style={{ animationDelay: `${i * 0.05}s` }}>
                    <div className="search-row-icon">{tool.icon}</div>
                    <div className="search-row-info">
                      <div className="search-row-title">{tool.name}</div>
                      <div className="search-row-desc">{tool.shortDesc}</div>
                    </div>
                    <span className="search-badge search-badge-live">OPEN</span>
                    <ArrowRight className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--sys-accent)' }} />
                  </Link>
                ))}

                <div className="search-divider" />
                <div className="search-section-label">
                  <TrendingUp className="w-3 h-3" /> Trending Searches
                </div>
                <div className="flex flex-wrap gap-2 px-3 pb-3">
                  {keywords.map((t, i) => (
                    <button key={t} onClick={() => setQuery(t)} className="search-chip stagger-child" style={{ animationDelay: `${i * 0.03}s` }}>{t}</button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>,
    document.body
  ) : null;

  return (
    <>
      {/* Input — stays in normal DOM flow */}
      <div className="w-full max-w-2xl mx-auto" style={{ position: 'relative', zIndex: isOpen ? 9999 : 'auto' }}>
        <div ref={glowRef} className={`search-glow ${isOpen ? 'active' : ''}`}>
          <div className="search-glow-inner">
            <div className="relative flex items-center">
              <Search
                className="absolute left-4 w-[18px] h-[18px]"
                style={{ color: isOpen ? 'var(--sys-accent)' : 'var(--sys-text-tertiary)', transition: 'color 0.3s' }}
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                onFocus={() => setIsOpen(true)}
                placeholder="Search all tools..."
                autoComplete="off"
                spellCheck={false}
                style={{ color: 'var(--sys-text)' }}
                className="w-full pl-12 pr-12 py-[14px] sm:py-[16px] bg-transparent outline-none text-[16px] font-medium placeholder:text-[var(--sys-text-tertiary)]"
              />
              {query.length > 0 ? (
                <button
                  onClick={() => { setQuery(''); inputRef.current?.focus(); }}
                  className="absolute right-3 w-7 h-7 flex items-center justify-center rounded-full active:scale-90"
                  style={{ background: 'var(--sys-input-bg)', transition: 'transform 0.15s' }}
                >
                  <X className="w-3.5 h-3.5" style={{ color: 'var(--sys-text-secondary)' }} />
                </button>
              ) : !isOpen ? (
                <kbd className="absolute right-3 text-[11px] font-bold px-[7px] py-[3px] rounded-[5px] hidden sm:inline-block" style={{ background: 'var(--sys-input-bg)', color: 'var(--sys-text-tertiary)', border: '1px solid var(--sys-border)' }}>/</kbd>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {/* Portal: overlay + dropdown rendered on document.body */}
      {portalContent}
    </>
  );
}
