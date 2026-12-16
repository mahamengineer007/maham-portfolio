import { useEffect, useState } from 'react';
import { ArrowRight, Copy, Check, Search, X } from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectCaseStudy } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function CommandPalette({ open, onClose, onSelectProject }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const sections = [
    { label: 'Go to Impact & Metrics', href: '#impact' },
    { label: 'Go to AI & Systems Architecture', href: '#projects' },
    { label: 'Go to 15-Year Experience Timeline', href: '#experience' },
    { label: 'Go to Tech Stack Matrix', href: '#stack' },
    { label: 'Go to Contact', href: '#contact' },
  ].filter((s) => s.label.toLowerCase().includes(query.toLowerCase()));

  const filteredProjects = PROJECTS.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#0e111a] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search architecture case studies, sections, or actions..."
            className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
          />
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          <div className="px-2 py-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-500">
            Actions
          </div>
          <button
            onClick={handleCopyEmail}
            className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-slate-200 transition hover:bg-white/5"
          >
            <span className="flex items-center gap-2.5">
              {copied ? (
                <Check className="h-4 w-4 text-emerald-400" />
              ) : (
                <Copy className="h-4 w-4 text-indigo-400" />
              )}
              {copied ? 'Copied email to clipboard!' : `Copy email (${PROFILE.email})`}
            </span>
            <span className="font-mono text-xs text-slate-500">Action</span>
          </button>

          {sections.length > 0 && (
            <>
              <div className="mt-2 px-2 py-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                Navigation
              </div>
              {sections.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  onClick={onClose}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
                >
                  <span>{s.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-500" />
                </a>
              ))}
            </>
          )}

          {filteredProjects.length > 0 && (
            <>
              <div className="mt-2 px-2 py-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                Case Studies
              </div>
              {filteredProjects.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    onSelectProject(p);
                    onClose();
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
                >
                  <div>
                    <div className="font-medium text-white">{p.title}</div>
                    <div className="text-xs text-slate-400">{p.category}</div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-indigo-400" />
                </button>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
