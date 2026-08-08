import { Link } from 'react-router-dom';
import { Wrench } from 'lucide-react';
import { toolsList } from '../data/tools';

export default function Footer() {
  const categories = [...new Set(toolsList.map(t => t.category))];

  return (
    <footer style={{ background: 'var(--sys-footer-bg)', color: '#F5F5F7' }}>
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="col-span-2 sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 bg-gradient-to-br from-[#0071E3] to-[#5AC8FA] rounded-xl flex items-center justify-center">
                <Wrench className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-semibold text-white">
                Helper<span className="text-[#5AC8FA]">fy</span>
              </span>
            </Link>
            <p className="text-[14px] text-[#86868B] leading-relaxed mb-4">
              Free online tools that make your digital life easier. Convert, generate, and boost productivity — all in your browser.
            </p>
            <p className="text-[12px] text-[#48484A]">100% free • No registration • Privacy-first</p>
          </div>

          <div>
            <h3 className="text-[12px] font-semibold text-[#86868B] uppercase tracking-wider mb-4">Links</h3>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About' },
                { to: '/contact', label: 'Contact' },
                { to: '/privacy', label: 'Privacy' },
                { to: '/terms', label: 'Terms' },
              ].map(link => (
                <li key={link.to}><Link to={link.to} className="text-[14px] text-[#86868B] hover:text-white transition-colors">{link.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-semibold text-[#86868B] uppercase tracking-wider mb-4">Tools</h3>
            <ul className="space-y-3">
              {toolsList.slice(0, 6).map(tool => (
                <li key={tool.slug}>
                  <Link to={tool.ready ? `/${tool.slug}` : '#'} className="text-[14px] text-[#86868B] hover:text-white transition-colors flex items-center gap-2">
                    <span>{tool.icon}</span><span className="truncate">{tool.name.split(' ')[0]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-[12px] font-semibold text-[#86868B] uppercase tracking-wider mb-4">Categories</h3>
            <ul className="space-y-3 mb-6">
              {categories.map(cat => (<li key={cat}><span className="text-[14px] text-[#86868B]">{cat}</span></li>))}
            </ul>
            <div className="p-4 rounded-2xl" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <p className="text-[12px] text-[#86868B] font-medium mb-1">🔒 Privacy</p>
              <p className="text-[11px] text-[#48484A] leading-relaxed">All conversions happen locally. We never upload your files.</p>
            </div>
          </div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-[12px] text-[#48484A]">© {new Date().getFullYear()} Helperfy. All rights reserved.</p>
            <p className="text-[12px] text-[#48484A]">Made with ❤️ for the internet</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
