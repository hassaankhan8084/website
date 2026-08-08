import { useState, useRef, useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Upload, Download, Trash2, Image, CheckCircle, ArrowLeftRight,
  Shield, Zap, Globe, HelpCircle, ChevronDown, ChevronUp, FileImage
} from 'lucide-react';
import AdSlot from '../components/AdSlot';
import { toolsList } from '../data/tools';
import Toast, { useToast } from '../components/Toast';
import RelatedTools from '../components/RelatedTools';

type ConversionMode = 'jpg-to-png' | 'png-to-jpg';

interface ConvertedFile {
  original: File;
  name: string;
  resultUrl: string;
  resultSize: number;
  originalSize: number;
  width: number;
  height: number;
}

export default function JpgToPng() {
  const [mode, setMode] = useState<ConversionMode>('jpg-to-png');
  const [files, setFiles] = useState<ConvertedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isConverting, setIsConverting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropZoneRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { toast, showToast, hideToast } = useToast();

  const isJpgToPng = mode === 'jpg-to-png';
  const sourceFormat = isJpgToPng ? 'JPG' : 'PNG';
  const targetFormat = isJpgToPng ? 'PNG' : 'JPG';
  const sourceExts = isJpgToPng ? '.jpg,.jpeg' : '.png';
  const sourceAccept = isJpgToPng ? '.jpg,.jpeg,image/jpeg' : '.png,image/png';

  useEffect(() => { dropZoneRef.current?.focus(); }, []);

  const convertFile = useCallback(async (file: File, toMime: string, toExt: string): Promise<ConvertedFile> => {
    return new Promise((resolve, reject) => {
      const img = new window.Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) { reject(new Error('Canvas not supported')); return; }
        if (toMime === 'image/jpeg') { ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, canvas.width, canvas.height); }
        ctx.drawImage(img, 0, 0);
        canvas.toBlob((blob) => {
          if (!blob) { reject(new Error('Conversion failed')); return; }
          resolve({
            original: file, name: `${file.name.replace(/\.[^.]+$/, '')}.${toExt}`,
            resultUrl: URL.createObjectURL(blob), resultSize: blob.size,
            originalSize: file.size, width: img.naturalWidth, height: img.naturalHeight,
          });
          URL.revokeObjectURL(url);
        }, toMime, toMime === 'image/jpeg' ? 0.92 : undefined);
      };
      img.onerror = () => reject(new Error('Failed to load'));
      img.src = url;
    });
  }, []);

  const handleFiles = useCallback(async (inputFiles: FileList | File[]) => {
    const validFiles = Array.from(inputFiles).filter(f => {
      if (isJpgToPng) return f.type === 'image/jpeg' || /\.(jpg|jpeg)$/i.test(f.name);
      return f.type === 'image/png' || /\.png$/i.test(f.name);
    });
    if (validFiles.length === 0) { showToast(`Please select valid ${sourceFormat} file(s)`, 'error'); return; }
    setIsConverting(true);
    try {
      const converted = await Promise.all(validFiles.map(f => convertFile(f, isJpgToPng ? 'image/png' : 'image/jpeg', isJpgToPng ? 'png' : 'jpg')));
      setFiles(prev => [...prev, ...converted]);
      showToast(`✓ ${converted.length} file${converted.length > 1 ? 's' : ''} converted to ${targetFormat}!`, 'success');
      // Smooth scroll to results
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 200);
    } catch { showToast('Conversion failed. Please try again.', 'error'); }
    setIsConverting(false);
  }, [convertFile, isJpgToPng, sourceFormat, targetFormat, showToast]);

  const handleDrop = useCallback((e: React.DragEvent) => { e.preventDefault(); setIsDragging(false); handleFiles(e.dataTransfer.files); }, [handleFiles]);
  const handleDragOver = useCallback((e: React.DragEvent) => { e.preventDefault(); setIsDragging(true); }, []);
  const handleDragLeave = useCallback(() => setIsDragging(false), []);

  const removeFile = useCallback((i: number) => { setFiles(prev => { const u = [...prev]; URL.revokeObjectURL(u[i].resultUrl); u.splice(i, 1); return u; }); }, []);
  const clearAll = useCallback(() => { files.forEach(f => URL.revokeObjectURL(f.resultUrl)); setFiles([]); showToast('All files cleared', 'info'); }, [files, showToast]);

  const downloadFile = useCallback((file: ConvertedFile) => {
    const a = document.createElement('a'); a.href = file.resultUrl; a.download = file.name; a.click();
    showToast(`Downloaded ${file.name}`, 'success');
  }, [showToast]);

  const downloadAll = useCallback(() => {
    files.forEach(f => { const a = document.createElement('a'); a.href = f.resultUrl; a.download = f.name; a.click(); });
    showToast(`Downloaded ${files.length} file${files.length > 1 ? 's' : ''}`, 'success');
  }, [files, showToast]);

  const switchMode = useCallback(() => {
    files.forEach(f => URL.revokeObjectURL(f.resultUrl)); setFiles([]);
    setMode(prev => prev === 'jpg-to-png' ? 'png-to-jpg' : 'jpg-to-png');
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, [files]);

  const formatSize = (b: number) => b < 1024 ? b + ' B' : b < 1048576 ? (b / 1024).toFixed(1) + ' KB' : (b / 1048576).toFixed(2) + ' MB';

  const faqs = [
    { q: `How do I convert ${sourceFormat} to ${targetFormat}?`, a: `Drag and drop your ${sourceFormat} file into the upload area, or click "Browse Files." Our tool converts to ${targetFormat} instantly in your browser.` },
    { q: 'Is this converter free?', a: 'Yes, 100% free with no hidden costs, no registration, and no watermarks. Unlimited files.' },
    { q: 'Is my data safe?', a: 'Your images are processed entirely in your browser. Files never leave your device.' },
    { q: 'What is the difference between JPG and PNG?', a: 'JPG uses lossy compression (smaller files, no transparency). PNG uses lossless compression (perfect quality, supports transparency).' },
    { q: 'Will quality change after conversion?', a: 'JPG→PNG: no quality loss. PNG→JPG: minimal loss at 92% quality. Transparent areas become white.' },
    { q: 'Can I convert multiple files?', a: 'Yes! Drag multiple files at once for batch conversion. Download all with one click.' },
    { q: 'Does it work on mobile?', a: 'Yes, fully responsive on all devices and browsers.' },
    { q: 'Maximum file size?', a: 'No server limit. Very large files (50MB+) may take longer depending on your device.' },
  ];

  const relatedTools = toolsList.filter(t => t.slug !== 'jpg-to-png').slice(0, 6);

  // Styles object for theme-aware colors
  const s = {
    bg: { background: 'var(--sys-bg)' },
    bgAlt: { background: 'var(--sys-bg-alt)' },
    surface: { background: 'var(--sys-surface)' },
    elevated: { background: 'var(--sys-elevated)' },
    text: { color: 'var(--sys-text)' },
    textSec: { color: 'var(--sys-text-secondary)' },
    textTer: { color: 'var(--sys-text-tertiary)' },
    accent: { color: 'var(--sys-accent)' },
    border: { border: '1px solid var(--sys-border)' },
    inputBg: { background: 'var(--sys-input-bg)' },
  };

  return (
    <div style={s.bg}>
      {/* Breadcrumb */}
      <div style={{ ...s.bgAlt, borderBottom: '1px solid var(--sys-border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-sm" style={s.textSec}>
            <Link to="/" className="apple-spring" style={s.accent}>Home</Link>
            <span>/</span>
            <span style={s.text} className="font-medium">{sourceFormat} to {targetFormat} Converter</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="py-8 sm:py-12 lg:py-14 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/3 w-80 h-80 rounded-full blur-3xl" style={{ background: 'linear-gradient(135deg, rgba(0,113,227,0.1), rgba(90,200,250,0.1))' }} />
        </div>
        <div className="relative w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-card inline-flex items-center gap-2 px-3 py-1.5 mb-4 text-xs sm:text-sm font-semibold" style={s.accent}>
            <FileImage className="w-4 h-4" /> Image Converter
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3 sm:mb-4" style={s.text}>
            Free {sourceFormat} to {targetFormat} <span style={s.accent}>Converter</span>
          </h1>
          <p className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-6" style={s.textSec}>
            Convert {sourceFormat} images to {targetFormat} format instantly in your browser.
          </p>
          <button onClick={switchMode} className="glass-card inline-flex items-center gap-2 sm:gap-3 px-5 sm:px-6 py-3 apple-spring apple-press group" style={{ border: '2px solid var(--sys-border)' }}>
            <span className="text-xs sm:text-sm font-bold px-3 py-1 rounded-lg" style={{ background: isJpgToPng ? 'rgba(255,149,0,0.12)' : 'rgba(0,113,227,0.12)', color: isJpgToPng ? 'var(--sys-orange)' : 'var(--sys-accent)' }}>{sourceFormat}</span>
            <ArrowLeftRight className="w-5 h-5 group-hover:rotate-180 apple-spring" style={s.accent} />
            <span className="text-xs sm:text-sm font-bold px-3 py-1 rounded-lg" style={{ background: isJpgToPng ? 'rgba(0,113,227,0.12)' : 'rgba(255,149,0,0.12)', color: isJpgToPng ? 'var(--sys-accent)' : 'var(--sys-orange)' }}>{targetFormat}</span>
            <span className="text-xs font-medium hidden sm:inline" style={s.textTer}>Click to switch</span>
          </button>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-3"><AdSlot format="leaderboard" label="Sponsored" /></div>

      {/* Main + Sidebar */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          <div className="flex-1 min-w-0">
            {/* Drop Zone */}
            <div
              ref={dropZoneRef} tabIndex={0}
              onDrop={handleDrop} onDragOver={handleDragOver} onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
              className={`glass-card p-6 sm:p-10 lg:p-12 text-center cursor-pointer apple-spring outline-none ${isDragging ? 'drop-zone-active' : ''} ${isConverting ? 'pointer-events-none opacity-60' : ''}`}
              style={{ border: isDragging ? '2px dashed var(--sys-accent)' : '2px dashed var(--sys-border)' }}
            >
              <input ref={fileInputRef} type="file" accept={sourceAccept} multiple className="hidden" onChange={(e) => e.target.files && handleFiles(e.target.files)} />
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: isJpgToPng ? 'rgba(255,149,0,0.12)' : 'rgba(0,113,227,0.12)' }}>
                <Upload className="w-7 h-7 sm:w-8 sm:h-8" style={{ color: isJpgToPng ? 'var(--sys-orange)' : 'var(--sys-accent)' }} />
              </div>
              <h2 className="text-lg sm:text-xl font-bold mb-2" style={s.text}>{isDragging ? `Drop ${sourceFormat} files here!` : `Drag & Drop ${sourceFormat} Files`}</h2>
              <p className="text-sm sm:text-base mb-4" style={s.textSec}>or tap to browse from your device</p>
              <button
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl font-semibold text-white apple-spring apple-press"
                style={{ background: isJpgToPng ? 'var(--sys-accent)' : '#0071E3', boxShadow: '0 6px 20px rgba(0,113,227,0.25)' }}
                onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
              >
                <Image className="w-5 h-5 inline mr-2" /> Browse {sourceFormat} Files
              </button>
              <p className="text-xs mt-4" style={s.textTer}>Supports: {sourceExts.toUpperCase()} • Unlimited files</p>
            </div>

            {/* Results — Scrollable */}
            {files.length > 0 && (
              <div ref={resultsRef} className="mt-6 animate-fade-in-up">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                  <h3 className="text-base sm:text-lg font-bold flex items-center gap-2" style={s.text}>
                    <CheckCircle className="w-5 h-5" style={{ color: 'var(--sys-green)' }} />
                    Converted ({files.length})
                  </h3>
                  <div className="flex items-center gap-2">
                    <button onClick={downloadAll} className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 text-white text-sm font-medium px-4 py-2.5 rounded-xl apple-spring apple-press" style={{ background: 'var(--sys-green)' }}>
                      <Download className="w-4 h-4" /> Download All
                    </button>
                    <button onClick={clearAll} className="inline-flex items-center gap-2 text-sm font-medium px-3 py-2.5 rounded-xl apple-spring apple-press" style={{ color: 'var(--sys-red)', background: 'rgba(255,59,48,0.1)' }}>
                      <Trash2 className="w-4 h-4" /> Clear
                    </button>
                  </div>
                </div>

                {/* Scrollable file list */}
                <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1" style={{ scrollBehavior: 'smooth' }}>
                  {files.map((file, i) => (
                    <div key={i} className="glass-card p-3 sm:p-4 apple-spring" style={{ border: '1px solid var(--sys-border)' }}>
                      <div className="flex items-center gap-3">
                        <img src={file.resultUrl} alt={file.name} className="w-12 h-12 sm:w-14 sm:h-14 object-cover rounded-xl flex-shrink-0" style={{ border: '1px solid var(--sys-border)' }} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold truncate" style={s.text}>{file.name}</p>
                          <p className="text-xs mt-0.5" style={s.textSec}>{file.width}×{file.height}px • {formatSize(file.originalSize)} → {formatSize(file.resultSize)}</p>
                          {file.resultSize < file.originalSize && <span className="text-xs font-medium" style={{ color: 'var(--sys-green)' }}>↓ {Math.round((1 - file.resultSize / file.originalSize) * 100)}% smaller</span>}
                          {file.resultSize > file.originalSize && <span className="text-xs font-medium" style={{ color: 'var(--sys-orange)' }}>↑ {Math.round((file.resultSize / file.originalSize - 1) * 100)}% larger</span>}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-3 pt-3" style={{ borderTop: '1px solid var(--sys-border)' }}>
                        <button onClick={() => downloadFile(file)} className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 text-white text-sm font-medium px-4 py-2.5 rounded-xl apple-spring apple-press" style={{ background: 'var(--sys-accent)' }}>
                          <Download className="w-4 h-4" /> Download .{targetFormat.toLowerCase()}
                        </button>
                        <button onClick={() => removeFile(i)} className="w-10 h-10 flex items-center justify-center rounded-xl apple-spring apple-press" style={{ color: 'var(--sys-text-tertiary)', background: 'var(--sys-input-bg)' }}>
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8"><AdSlot format="horizontal" label="Sponsored" /></div>

            {/* SEO Content */}
            <article className="mt-8 sm:mt-12">
              <div className="glass-card p-4 sm:p-6 lg:p-10" style={{ border: '1px solid var(--sys-border)' }}>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4" style={s.text}>How to Convert {sourceFormat} to {targetFormat} — Complete Guide</h2>
                <p className="leading-relaxed mb-6" style={s.textSec}>Converting images between JPG and PNG is essential for digital media, design, and web development. Whether you need transparency, lossless quality, or smaller file sizes, Helperfy's free converter makes it effortless. Toggle between <strong>JPG → PNG</strong> and <strong>PNG → JPG</strong> with one click.</p>
                <p className="leading-relaxed mb-6" style={s.textSec}>Our tool works entirely in your browser — no downloads, no accounts, no server uploads. Drag and drop your images and they're instantly converted while preserving maximum quality.</p>

                <h2 className="text-xl font-bold mb-4 mt-8" style={s.text}>What Is JPG?</h2>
                <p className="leading-relaxed mb-4" style={s.textSec}>JPG (JPEG) uses <strong>lossy compression</strong> to reduce file sizes significantly. Ideal for photographs, social media, and web images. It does not support transparent backgrounds.</p>

                <h2 className="text-xl font-bold mb-4 mt-8" style={s.text}>What Is PNG?</h2>
                <p className="leading-relaxed mb-4" style={s.textSec}>PNG uses <strong>lossless compression</strong> — quality never degrades. Supports full alpha-channel transparency. Perfect for logos, icons, graphics, and images needing transparent backgrounds.</p>

                <div className="my-8"><AdSlot format="horizontal" label="Sponsored" /></div>

                <h2 className="text-xl font-bold mb-4 mt-8" style={s.text}>Why Convert Between JPG and PNG?</h2>
                <div className="space-y-3 mb-6">
                  {[
                    { icon: '🎨', title: 'JPG → PNG: Transparency & Quality', desc: 'Need transparent backgrounds for logos or design overlays. PNG prevents further quality loss during edits.' },
                    { icon: '📦', title: 'PNG → JPG: Smaller File Size', desc: 'Reduce file sizes by 50-80% for web optimization, email, or social media uploads.' },
                    { icon: '🌐', title: 'Web Development', desc: 'PNG for UI elements needing transparency, JPG for photographs and hero images to keep pages fast.' },
                    { icon: '📱', title: 'Platform Requirements', desc: 'App stores, social media, and document embeds often require specific image formats.' },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-3 p-4 rounded-2xl" style={{ background: 'var(--sys-input-bg)' }}>
                      <span className="text-xl flex-shrink-0">{item.icon}</span>
                      <div><h3 className="font-semibold mb-1" style={s.text}>{item.title}</h3><p className="text-sm" style={s.textSec}>{item.desc}</p></div>
                    </div>
                  ))}
                </div>

                <h2 className="text-xl font-bold mb-4 mt-8" style={s.text}>JPG vs PNG Comparison</h2>
                <div className="overflow-x-auto mb-6">
                  <table className="w-full text-sm" style={{ borderCollapse: 'collapse' }}>
                    <thead><tr style={{ background: 'var(--sys-input-bg)' }}><th className="text-left p-3 font-semibold" style={{ ...s.text, border: '1px solid var(--sys-border)' }}>Feature</th><th className="text-left p-3 font-semibold" style={{ ...s.text, border: '1px solid var(--sys-border)' }}>JPG</th><th className="text-left p-3 font-semibold" style={{ ...s.text, border: '1px solid var(--sys-border)' }}>PNG</th></tr></thead>
                    <tbody>
                      {[['Compression', 'Lossy', 'Lossless'], ['Transparency', '❌ No', '✅ Yes'], ['File Size', 'Smaller', 'Larger'], ['Best For', 'Photos', 'Graphics/Logos'], ['Re-save Quality', 'Degrades', 'Never degrades']].map(([f, j, p], i) => (
                        <tr key={i}><td className="p-3 font-medium" style={{ ...s.text, border: '1px solid var(--sys-border)' }}>{f}</td><td className="p-3" style={{ ...s.textSec, border: '1px solid var(--sys-border)' }}>{j}</td><td className="p-3" style={{ ...s.textSec, border: '1px solid var(--sys-border)' }}>{p}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h2 className="text-xl font-bold mb-4 mt-8" style={s.text}>How to Use This Converter</h2>
                <div className="space-y-3 mb-6">
                  {['Choose direction (JPG→PNG or PNG→JPG) with the toggle button', 'Upload images — drag & drop or click Browse Files', 'Download converted files individually or all at once'].map((step, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 rounded-2xl" style={{ background: 'var(--sys-input-bg)' }}>
                      <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm text-white flex-shrink-0" style={{ background: 'var(--sys-accent)' }}>{i + 1}</div>
                      <p className="text-sm pt-1" style={s.textSec}>{step}</p>
                    </div>
                  ))}
                </div>

                <h2 className="text-xl font-bold mb-4 mt-8" style={s.text}>Key Features</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {[
                    { Icon: Shield, color: 'var(--sys-green)', title: 'Privacy-First', desc: 'Files never leave your device.' },
                    { Icon: Zap, color: 'var(--sys-orange)', title: 'Instant Speed', desc: 'Conversion in milliseconds.' },
                    { Icon: ArrowLeftRight, color: 'var(--sys-purple)', title: 'Bidirectional', desc: 'JPG↔PNG with one click.' },
                    { Icon: Globe, color: 'var(--sys-accent)', title: 'All Devices', desc: 'Desktop, tablet, or phone.' },
                  ].map((f, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-2xl" style={{ background: 'var(--sys-input-bg)' }}>
                      <f.Icon className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: f.color }} />
                      <div><h3 className="font-semibold text-sm" style={s.text}>{f.title}</h3><p className="text-xs mt-1" style={s.textSec}>{f.desc}</p></div>
                    </div>
                  ))}
                </div>

                <h2 className="text-xl font-bold mb-4 mt-8" style={s.text}>Pro Tips</h2>
                <ul className="list-disc pl-6 space-y-2 mb-6" style={s.textSec}>
                  <li><strong>Use JPG for photos</strong> — best balance of quality and size.</li>
                  <li><strong>Use PNG for graphics</strong> — no artifacts on sharp edges and text.</li>
                  <li><strong>PNG for transparency</strong> — the only choice for transparent backgrounds.</li>
                  <li><strong>Optimize after converting</strong> — use tools like TinyPNG for further compression.</li>
                  <li><strong>Consider WebP</strong> — combines benefits of both formats for modern web.</li>
                  <li><strong>Keep originals</strong> — always save copies before conversion.</li>
                </ul>
                <p className="leading-relaxed" style={s.textSec}>Whether you're a designer, developer, or just need to change a file format — Helperfy's converter is the fastest, safest, and most convenient free solution.</p>
              </div>
            </article>

            <div className="mt-8"><AdSlot format="horizontal" label="Sponsored" /></div>

            {/* FAQ */}
            <section className="mt-8 sm:mt-12">
              <div className="glass-card p-4 sm:p-6 lg:p-8" style={{ border: '1px solid var(--sys-border)' }}>
                <div className="flex items-center gap-2 mb-4 sm:mb-6">
                  <HelpCircle className="w-5 h-5 flex-shrink-0" style={s.accent} />
                  <h2 className="text-xl sm:text-2xl font-bold" style={s.text}>FAQ</h2>
                </div>
                <div className="space-y-2">
                  {faqs.map((faq, i) => (
                    <div key={i} className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--sys-border)' }}>
                      <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-4 text-left apple-spring" style={{ background: openFaq === i ? 'var(--sys-input-bg)' : 'transparent' }}>
                        <span className="font-semibold text-sm sm:text-base pr-4" style={s.text}>{faq.q}</span>
                        {openFaq === i ? <ChevronUp className="w-5 h-5 flex-shrink-0" style={s.textTer} /> : <ChevronDown className="w-5 h-5 flex-shrink-0" style={s.textTer} />}
                      </button>
                      {openFaq === i && <div className="px-4 pb-4"><p className="text-sm leading-relaxed" style={s.textSec}>{faq.a}</p></div>}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="lg:w-[300px] flex-shrink-0 space-y-6">
            <AdSlot format="square" className="mx-auto" label="Sponsored" />
            <div className="glass-card p-5" style={{ border: '1px solid var(--sys-border)' }}>
              <h3 className="font-bold mb-4 flex items-center gap-2" style={s.text}>
                <span className="w-1.5 h-5 rounded-full" style={{ background: 'var(--sys-accent)' }}></span> Other Tools
              </h3>
              <div className="space-y-1">
                {relatedTools.map(tool => (
                  <Link key={tool.slug} to={tool.ready ? `/${tool.slug}` : '#'} className="flex items-center gap-3 p-3 rounded-xl apple-spring apple-press" onMouseEnter={e => { e.currentTarget.style.background = 'var(--sys-input-bg)'; }} onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}>
                    <span className="text-xl">{tool.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate" style={s.text}>{tool.name}</p>
                      {tool.ready ? <p className="text-xs font-medium" style={{ color: 'var(--sys-green)' }}>Try free →</p> : <p className="text-xs" style={s.textTer}>Coming Soon</p>}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            <AdSlot format="square" className="mx-auto" label="Sponsored" />
            <div className="glass-card p-5" style={{ border: '1px solid var(--sys-border)' }}>
              <h3 className="font-bold mb-3 text-sm" style={s.text}>💡 Did You Know?</h3>
              <p className="text-xs leading-relaxed mb-3" style={s.textSec}>PNG was developed as an open-source alternative to GIF after the 1995 patent controversy.</p>
              <p className="text-xs leading-relaxed" style={s.textSec}>JPG was the first format to use lossy compression, reducing photo sizes by up to 90%.</p>
            </div>
          </aside>
        </div>
      </div>

      <div className="w-full max-w-4xl mx-auto px-4 py-6"><RelatedTools currentSlug="jpg-to-png" maxTools={4} /></div>
      <div className="max-w-4xl mx-auto px-4 py-6"><AdSlot format="leaderboard" label="Sponsored" /></div>

      <Toast message={toast.message} type={toast.type} isVisible={toast.isVisible} onClose={hideToast} />
    </div>
  );
}
