import { Command, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  onOpenCommand: () => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07080d]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="group flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-slate-950 shadow-lg shadow-indigo-500/20">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <span className="font-display text-base font-bold tracking-tight text-white">
              {PROFILE.name}
            </span>
            <span className="ml-2 hidden rounded-full border border-indigo-400/30 bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] text-indigo-300 sm:inline-block">
              15+ YRS
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
          <a href="#impact" className="transition hover:text-white">
            Impact
          </a>
          <a href="#projects" className="transition hover:text-white">
            Architecture
          </a>
          <a href="#experience" className="transition hover:text-white">
            Experience
          </a>
          <a href="#stack" className="transition hover:text-white">
            Stack
          </a>
          <a href="#contact" className="transition hover:text-white">
            Contact
          </a>
        </nav>

        <button
          onClick={onOpenCommand}
          className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-indigo-400/40 hover:bg-white/10 hover:text-white"
          title="Open Command Palette"
        >
          <Command className="h-3.5 w-3.5 text-indigo-400" />
          <span className="hidden sm:inline">Quick Jump</span>
          <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
            Ctrl K
          </kbd>
        </button>
      </div>
    </header>
  );
}
