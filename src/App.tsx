import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  Check,
  Code2,
  Copy,
  Mail,
  Send,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  EXPERIENCES,
  IMPACT_METRICS,
  PROFILE,
  PROJECTS,
  TECH_STACK,
  type ProjectCaseStudy,
} from './data/portfolio';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { CaseStudyModal } from './components/CaseStudyModal';

type CategoryFilter = 'All' | ProjectCaseStudy['category'];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'AI Agents',
  'LLM Infrastructure',
  'React Platform',
  'Distributed Systems',
];

export function App() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div id="top" className="relative min-h-screen bg-[#07080d] bg-grid-pattern text-slate-100">
      {/* Ambient radial glow */}
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.18),transparent_65%)]" />

      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main className="mx-auto max-w-6xl px-6 pb-24">
        {/* HERO SECTION */}
        <section className="grid items-center gap-12 pt-16 pb-20 md:grid-cols-[1.3fr_0.7fr] md:pt-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              {PROFILE.availability}
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {PROFILE.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PROFILE.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
              >
                Explore Architecture
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/10"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    Email Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-indigo-400" />
                    {PROFILE.email}
                  </>
                )}
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative mx-auto w-full max-w-xs"
          >
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-indigo-500/40 via-cyan-400/20 to-transparent blur-xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0d1019] p-3 shadow-2xl">
              <img
                src={PROFILE.avatar}
                alt={PROFILE.name}
                className="aspect-[4/5] w-full rounded-2xl object-cover"
              />
              <div className="mt-3 flex items-center justify-between px-2 pb-1">
                <div>
                  <div className="font-display text-sm font-semibold text-white">
                    {PROFILE.name}
                  </div>
                  <div className="text-xs text-slate-400">{PROFILE.title}</div>
                </div>
                <span className="rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs text-cyan-300">
                  {PROFILE.experienceYears}
                </span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* IMPACT METRICS */}
        <section id="impact" className="py-10">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {IMPACT_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-sm"
              >
                <div className="font-display text-3xl font-bold text-white sm:text-4xl">
                  {metric.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-indigo-300">{metric.label}</div>
                <div className="mt-1 text-xs text-slate-400">{metric.detail}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ARCHITECTURE & CASE STUDIES */}
        <section id="projects" className="pt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-indigo-400">
                <Bot className="h-3.5 w-3.5" />
                Selected Systems & AI Architecture
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Production Case Studies
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition ${
                    activeCategory === cat
                      ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/25'
                      : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer rounded-2xl border border-white/10 bg-[#0c0f18]/90 p-6 transition hover:border-indigo-400/40 hover:bg-[#101422]"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 font-mono text-xs text-indigo-300">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-slate-400">{project.year}</span>
                </div>

                <h3 className="mt-4 flex items-center justify-between font-display text-xl font-bold text-white group-hover:text-indigo-300">
                  {project.title}
                  <ArrowUpRight className="h-4 w-4 text-slate-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-300" />
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.tagline}</p>

                <div className="mt-5 grid grid-cols-3 gap-2 border-y border-white/10 py-3.5">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-display text-base font-bold text-cyan-300">
                        {m.value}
                      </div>
                      <div className="text-[11px] text-slate-400">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* 15-YEAR EXPERIENCE TIMELINE */}
        <section id="experience" className="pt-24">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-indigo-400">
            <Briefcase className="h-3.5 w-3.5" />
            Career Trajectory
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            15+ Years of Engineering Leadership
          </h2>

          <div className="mt-10 space-y-6 border-l border-white/10 pl-6">
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.period + exp.company}
                className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-6"
              >
                <span className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-[#07080d] bg-indigo-400" />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{exp.role}</h3>
                    <div className="text-sm font-medium text-indigo-300">
                      {exp.company} • <span className="text-slate-400">{exp.location}</span>
                    </div>
                  </div>
                  <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-300">
                    {exp.period}
                  </span>
                </div>

                <p className="mt-3 text-sm font-medium text-slate-200">{exp.impact}</p>

                <ul className="mt-3 space-y-1.5 text-sm text-slate-400">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TECH STACK MATRIX */}
        <section id="stack" className="pt-24">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-indigo-400">
            <Code2 className="h-3.5 w-3.5" />
            Technical Arsenal
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Architecture & Tooling
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_STACK.map((group) => (
              <div
                key={group.group}
                className="rounded-2xl border border-white/10 bg-[#0c0f18]/80 p-5"
              >
                <div className="flex items-center gap-2 font-display text-base font-bold text-white">
                  <Terminal className="h-4 w-4 text-cyan-400" />
                  {group.group}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="pt-24">
          <div className="grid gap-8 rounded-3xl border border-white/15 bg-gradient-to-br from-indigo-500/10 via-[#0c0f18] to-cyan-500/10 p-8 md:grid-cols-2 md:p-12">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                Let’s Build Something Extraordinary
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold text-white">
                Open for Principal Roles & AI Advisory
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Whether you are scaling a multi-agent AI platform, modernizing a React architecture,
                or need a seasoned technical leader, let’s connect.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                >
                  <Mail className="h-4 w-4" />
                  Email Directly
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/10"
                >
                  {copiedEmail ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  {copiedEmail ? 'Copied!' : 'Copy Address'}
                </button>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-4"
            >
              <input
                type="text"
                required
                placeholder="Your Name"
                className="w-full rounded-xl border border-white/15 bg-[#07080d]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-400"
              />
              <input
                type="email"
                required
                placeholder="you@company.com"
                className="w-full rounded-xl border border-white/15 bg-[#07080d]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-400"
              />
              <textarea
                rows={3}
                required
                placeholder="Tell me about your project or architecture challenge..."
                className="w-full rounded-xl border border-white/15 bg-[#07080d]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-400"
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400"
              >
                {submitted ? (
                  <>
                    <Check className="h-4 w-4" />
                    Message Received — Thank You!
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Inquiry
                  </>
                )}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {PROFILE.name}. Built with React 19, TypeScript & Tailwind CSS.
      </footer>

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={(p) => setSelectedProject(p)}
      />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
