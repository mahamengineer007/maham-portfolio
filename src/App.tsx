import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  Copy,
  ExternalLink,
  GraduationCap,
  IdCard,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react';

type ProjectCategory = 'All' | 'React' | 'Semester Project' | 'WordPress & Tutor LMS';

const SKILLS = [
  { name: 'HTML', level: 'Intermediate', percent: 70, group: 'Frontend' },
  { name: 'CSS', level: 'Intermediate', percent: 65, group: 'Frontend' },
  { name: 'JavaScript', level: 'Intermediate', percent: 65, group: 'Frontend' },
  { name: 'React', level: 'Learning', percent: 60, group: 'MERN' },
  { name: 'Node.js', level: 'Learning', percent: 60, group: 'MERN' },
  { name: 'MongoDB', level: 'Learning', percent: 60, group: 'MERN' },
  { name: 'WordPress', level: 'Intermediate', percent: 70, group: 'CMS' },
  { name: 'Tutor LMS', level: 'Intermediate', percent: 65, group: 'CMS' },
];

const PROJECTS = [
  {
    category: 'React' as const,
    title: 'Todo List App using React',
    stack: ['React', 'JavaScript', 'CSS'],
    learned:
      'Practiced React components, useState, handling user input, adding and deleting tasks, and saving tasks in browser localStorage.',
  },
  {
    category: 'Semester Project' as const,
    title: 'University Management System',
    stack: ['HTML', 'CSS', 'JavaScript', 'MongoDB'],
    learned:
      'Built for university coursework. Learned how to structure student records, course data, basic CRUD operations, and connect frontend forms to a database.',
  },
  {
    category: 'WordPress & Tutor LMS' as const,
    title: 'Tutor LMS Course Selling Website',
    stack: ['WordPress', 'Tutor LMS', 'WooCommerce'],
    learned:
      'Set up WordPress with the Tutor LMS plugin, created course pages, lessons, quizzes, student dashboards, and configured basic WooCommerce checkout.',
  },
  {
    category: 'React' as const,
    title: 'Portfolio Website (This One)',
    stack: ['React', 'Tailwind CSS', 'TypeScript'],
    learned:
      'Designed a clean, responsive personal website in React to present my education, skills, and student projects clearly without clutter.',
  },
];

const CATEGORIES: ProjectCategory[] = [
  'All',
  'React',
  'Semester Project',
  'WordPress & Tutor LMS',
];

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.from('.hero-animate', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
      });

      gsap.from('.hero-photo', {
        scale: 0.92,
        opacity: 0,
        duration: 0.85,
        delay: 0.2,
        ease: 'power3.out',
      });

      // Scroll-triggered sections (immediateRender: false so nothing stays hidden)
      gsap.utils.toArray<HTMLElement>('.gsap-section').forEach((section) => {
        gsap.fromTo(
          section,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: section,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      // Skill cards + progress bars
      gsap.fromTo(
        '.skill-card',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '#skills',
            start: 'top 90%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.skill-bar',
        { scaleX: 0 },
        {
          scaleX: 1,
          transformOrigin: 'left center',
          duration: 0.85,
          stagger: 0.06,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '#skills',
            start: 'top 90%',
            once: true,
          },
        }
      );

      // Project cards
      gsap.fromTo(
        '.project-card',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '#projects',
            start: 'top 90%',
            once: true,
          },
        }
      );

      // Floating background orbs & dots
      gsap.utils.toArray<HTMLElement>('.bg-orb').forEach((orb, i) => {
        gsap.to(orb, {
          x: i % 2 === 0 ? 45 : -45,
          y: i % 2 === 0 ? -35 : 35,
          scale: 1.08,
          duration: 6 + i * 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      gsap.utils.toArray<HTMLElement>('.bg-dot').forEach((dot, i) => {
        gsap.to(dot, {
          y: i % 2 === 0 ? -28 : 28,
          x: i % 3 === 0 ? 18 : -18,
          opacity: 0.75,
          duration: 3.5 + (i % 4),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.25,
        });
      });

      ScrollTrigger.refresh();
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const email = 'mahamengineer007@gmail.com';

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div ref={rootRef} id="top" className="relative min-h-screen bg-[#09090b] text-zinc-100">
      {/* Animated Background Orbs & Floating Dots */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="bg-orb absolute -left-24 top-16 h-72 w-72 rounded-full bg-red-600/25 blur-3xl" />
        <div className="bg-orb absolute right-[-60px] top-1/3 h-80 w-80 rounded-full bg-rose-600/20 blur-3xl" />
        <div className="bg-orb absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-red-500/20 blur-3xl" />

        <span className="bg-dot absolute left-[12%] top-[18%] h-2.5 w-2.5 rounded-full bg-red-500/70" />
        <span className="bg-dot absolute left-[28%] top-[62%] h-2 w-2 rounded-full bg-rose-400/60" />
        <span className="bg-dot absolute left-[48%] top-[24%] h-3 w-3 rounded-full bg-red-400/55" />
        <span className="bg-dot absolute left-[72%] top-[15%] h-2.5 w-2.5 rounded-full bg-red-500/65" />
        <span className="bg-dot absolute left-[84%] top-[48%] h-2 w-2 rounded-full bg-white/45" />
        <span className="bg-dot absolute left-[18%] top-[82%] h-2.5 w-2.5 rounded-full bg-rose-500/60" />
        <span className="bg-dot absolute left-[62%] top-[78%] h-3 w-3 rounded-full bg-red-500/55" />
        <span className="bg-dot absolute left-[90%] top-[84%] h-2.5 w-2.5 rounded-full bg-red-400/65" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#09090b]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2.5 text-lg font-bold text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-red-500 to-rose-600 text-sm font-bold text-white shadow-lg shadow-red-600/25">
              M
            </span>
            <span>Maham Ghouri Khan</span>
          </a>

          <nav className="hidden gap-7 text-sm font-medium text-zinc-400 sm:flex">
            <a href="#about" className="transition hover:text-red-400">
              About
            </a>
            <a href="#skills" className="transition hover:text-red-400">
              Skills
            </a>
            <a href="#projects" className="transition hover:text-red-400">
              Projects
            </a>
            <a href="#education" className="transition hover:text-red-400">
              Education
            </a>
            <a href="#contact" className="transition hover:text-red-400">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="rounded-lg bg-red-600 px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-red-600/20 transition hover:bg-red-500"
          >
            Say Hello
          </a>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl px-6">
        {/* Hero Section */}
        <section className="grid items-center gap-10 py-14 sm:py-20 md:grid-cols-[1.25fr_0.75fr]">
          <div>
            <div className="hero-animate inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1.5 text-xs font-semibold text-red-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
              BS Software Engineering • 5th Semester • Islamia University
            </div>

            <h1 className="hero-animate mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Hi, I&apos;m <span className="text-red-500">Maham Ghouri Khan</span>
            </h1>

            <p className="hero-animate mt-3 text-lg font-semibold text-zinc-200">
              5th Semester Software Engineering Student at Islamia University | Aspiring MERN Stack Developer
            </p>

            <p className="hero-animate mt-4 max-w-xl text-base leading-relaxed text-zinc-400">
              I am a university student from Pakistan learning full-stack web development with the
              MERN stack and building clean, practical websites using WordPress and Tutor LMS.
            </p>

            <div className="hero-animate mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/25 transition hover:bg-red-500"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-zinc-200 transition hover:border-red-500/40 hover:bg-white/10"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Student Photo Card */}
          <div className="hero-photo relative mx-auto w-full max-w-xs">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-red-600/30 via-rose-500/10 to-transparent blur-xl" />
            <div className="relative rounded-2xl border border-white/15 bg-zinc-900/90 p-3 shadow-2xl">
              <img
                src="/images/maham.jpg"
                alt="Maham Ghouri Khan"
                className="aspect-[4/5] w-full rounded-xl object-cover"
              />
              <div className="mt-3 flex items-center justify-between px-1 pb-1">
                <div>
                  <div className="text-sm font-bold text-white">Maham Ghouri Khan</div>
                  <div className="text-xs text-zinc-400">Islamia University, Pakistan</div>
                </div>
                <span className="rounded-lg border border-red-500/30 bg-red-500/10 px-2.5 py-1 text-xs font-semibold text-red-400">
                  5th Sem
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* About Me */}
        <section id="about" className="gsap-section border-t border-white/10 py-14">
          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-7 sm:p-9">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-400">
              <Sparkles className="h-4 w-4" />
              About Me
            </div>
            <h2 className="mt-2 text-2xl font-bold text-white">
              Learning, Building &amp; Growing Every Day
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-300">
              I am currently a 5th Semester Software Engineering student at Islamia University, Pakistan.
              Right now, I am learning full-stack web development using the MERN Stack (MongoDB, Express,
              React, and Node.js) along with building clean websites using WordPress and Tutor LMS. I enjoy
              turning what I learn in class and online tutorials into real, working projects.
            </p>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="border-t border-white/10 py-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-400">
                <Code2 className="h-4 w-4" />
                Technical Skills
              </div>
              <h2 className="mt-1 text-2xl font-bold text-white">
                What I&apos;m Learning &amp; Practicing
              </h2>
            </div>
            <p className="text-sm text-zinc-400">
              Honest self-assessment based on coursework &amp; projects
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {SKILLS.map((skill) => (
              <div
                key={skill.name}
                className="skill-card rounded-xl border border-white/10 bg-zinc-900/60 p-5 transition hover:border-red-500/35"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-bold text-white">{skill.name}</span>
                    <span className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] font-medium text-zinc-400">
                      {skill.group}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-red-400">
                    {skill.level} • {skill.percent}%
                  </span>
                </div>
                <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-zinc-800">
                  <div
                    className="skill-bar h-full rounded-full bg-gradient-to-r from-red-600 to-rose-500"
                    style={{ width: `${skill.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-white/10 py-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-400">
                <BookOpen className="h-4 w-4" />
                Student Projects
              </div>
              <h2 className="mt-1 text-2xl font-bold text-white">
                Projects &amp; What I Learned
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    activeCategory === cat
                      ? 'bg-red-600 text-white shadow-sm shadow-red-600/25'
                      : 'border border-white/10 bg-white/5 text-zinc-300 hover:border-red-500/30 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.title}
                className="project-card flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-900/60 p-6 transition hover:border-red-500/40"
              >
                <div>
                  <span className="inline-block rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-400">
                    {project.category}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-white">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    <strong className="text-zinc-200">What I learned:</strong> {project.learned}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-white/5 px-2.5 py-1 text-xs font-medium text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Education & Student Dossier */}
        <section id="education" className="gsap-section border-t border-white/10 py-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-400">
            <GraduationCap className="h-4 w-4" />
            Education &amp; Dossier
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white">Academic Background</h2>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-white">BS Software Engineering</h3>
                  <p className="text-sm font-semibold text-red-400">
                    The Islamia University of Bahawalpur
                  </p>
                </div>
                <span className="rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1 text-xs font-semibold text-red-400">
                  5th Semester (Ongoing)
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                Studying core software engineering subjects including Data Structures, Database Systems,
                Object-Oriented Programming, and Web Engineering.
              </p>
            </div>

            {/* Student Dossier Card */}
            <div className="rounded-2xl border border-red-500/30 bg-zinc-900/80 p-6 shadow-lg shadow-red-950/20">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-600 text-white shadow-md shadow-red-600/25">
                  <IdCard className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-white">Student Dossier</h3>
              </div>

              <div className="mt-5 space-y-3.5 divide-y divide-white/10 text-sm">
                <div className="pt-1">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-red-400">
                    Full Name
                  </div>
                  <div className="mt-0.5 font-semibold text-white">Maham Ghouri Khan</div>
                </div>

                <div className="pt-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-red-400">
                    Roll Number
                  </div>
                  <div className="mt-0.5 font-mono font-semibold text-white">
                    F24BSEEN1M01183
                  </div>
                </div>

                <div className="pt-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-red-400">
                    University
                  </div>
                  <div className="mt-0.5 font-semibold text-white">
                    The Islamia University of Bahawalpur
                  </div>
                </div>

                <div className="pt-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-red-400">
                    Campus
                  </div>
                  <div className="mt-0.5 font-semibold text-white">
                    Baghdad-ul-Jadeed Campus
                  </div>
                </div>

                <div className="pt-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-red-400">
                    Portfolio Type
                  </div>
                  <div className="mt-0.5 font-semibold text-white">
                    Student Personal Portfolio
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-white/10 bg-[#09090b]/80 p-3.5 text-xs leading-relaxed text-zinc-400">
                <strong className="text-red-400">Note:</strong> Prepared for academic presentation
                and coursework evaluation.
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="gsap-section border-t border-white/10 py-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-400">
            <Mail className="h-4 w-4" />
            Get in Touch
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white">Contact Me</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Open to internships, student collaborations, and beginner-friendly WordPress or React projects.
          </p>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-900/60 p-6">
              <div className="space-y-5">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Email
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${email}`}
                      className="text-sm font-semibold text-red-400 hover:underline"
                    >
                      {email}
                    </a>
                    <button
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-zinc-300 hover:bg-white/10"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    LinkedIn
                  </div>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-red-400 hover:underline"
                  >
                    linkedin.com/in/maham
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    GitHub
                  </div>
                  <a
                    href="https://github.com/mahamengineer007"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-red-400 hover:underline"
                  >
                    github.com/mahamengineer007
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-4 rounded-2xl border border-white/10 bg-zinc-900/60 p-6"
            >
              <div>
                <label className="block text-xs font-semibold text-zinc-300">Name</label>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  className="mt-1 w-full rounded-xl border border-white/15 bg-[#09090b] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-red-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-300">Email</label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="mt-1 w-full rounded-xl border border-white/15 bg-[#09090b] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-red-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-300">Message</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Write your message..."
                  className="mt-1 w-full rounded-xl border border-white/15 bg-[#09090b] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-red-500"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-red-600/20 transition hover:bg-red-500"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>
              {submitted && (
                <p className="text-center text-xs font-semibold text-red-400">
                  Thank you! Your message has been received.
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#09090b] py-6 text-center text-xs text-zinc-500">
        © 2026 Maham Ghouri Khan • BS Software Engineering Student, Islamia University
      </footer>
    </div>
  );
}

export default App;
