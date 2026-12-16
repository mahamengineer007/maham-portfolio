import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  Copy,
  ExternalLink,
  GraduationCap,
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

export function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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
    <div id="top" className="min-h-screen bg-gradient-to-b from-blue-50/60 via-white to-slate-50 text-slate-800">
      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-blue-100 bg-white/85 backdrop-blur-md">
        <div class="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2 text-lg font-bold text-blue-700">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white shadow-sm">
              M
            </span>
            <span>Maham</span>
          </a>

          <nav className="hidden gap-7 text-sm font-medium text-slate-600 sm:flex">
            <a href="#about" className="transition hover:text-blue-600">
              About
            </a>
            <a href="#skills" className="transition hover:text-blue-600">
              Skills
            </a>
            <a href="#projects" className="transition hover:text-blue-600">
              Projects
            </a>
            <a href="#education" className="transition hover:text-blue-600">
              Education
            </a>
            <a href="#contact" className="transition hover:text-blue-600">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Say Hello
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* Hero Section */}
        <section className="grid items-center gap-10 py-14 sm:py-20 md:grid-cols-[1.25fr_0.75fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              BS Software Engineering • 5th Semester • Islamia University
            </div>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Hi, I&apos;m <span className="text-blue-600">Maham</span>
            </h1>

            <p className="mt-3 text-lg font-semibold text-slate-700">
              5th Semester Software Engineering Student at Islamia University | Aspiring MERN Stack Developer
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              I am a university student from Pakistan learning full-stack web development with the
              MERN stack and building clean, practical websites using WordPress and Tutor LMS.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-semibold text-blue-700 shadow-sm transition hover:bg-blue-50"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Student Photo Card */}
          <div className="mx-auto w-full max-w-xs">
            <div className="rounded-2xl border border-blue-100 bg-white p-3 shadow-lg shadow-blue-900/5">
              <img
                src="/images/maham.jpg"
                alt="Maham"
                className="aspect-[4/5] w-full rounded-xl object-cover"
              />
              <div className="mt-3 flex items-center justify-between px-1 pb-1">
                <div>
                  <div className="text-sm font-bold text-slate-900">Maham</div>
                  <div className="text-xs text-slate-500">Islamia University, Pakistan</div>
                </div>
                <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                  5th Sem
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* About Me */}
        <section id="about" className="border-t border-slate-200/80 py-14">
          <div className="rounded-2xl border border-blue-100 bg-white p-7 shadow-sm sm:p-9">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
              <Sparkles className="h-4 w-4" />
              About Me
            </div>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              Learning, Building &amp; Growing Every Day
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
              I am currently a 5th Semester Software Engineering student at Islamia University, Pakistan.
              Right now, I am learning full-stack web development using the MERN Stack (MongoDB, Express,
              React, and Node.js) along with building clean websites using WordPress and Tutor LMS. I enjoy
              turning what I learn in class and online tutorials into real, working projects.
            </p>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="border-t border-slate-200/80 py-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
                <Code2 className="h-4 w-4" />
                Technical Skills
              </div>
              <h2 className="mt-1 text-2xl font-bold text-slate-900">
                What I&apos;m Learning &amp; Practicing
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              Honest self-assessment based on coursework &amp; projects
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {SKILLS.map((skill) => (
              <div
                key={skill.name}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-bold text-slate-900">{skill.name}</span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      {skill.group}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-blue-600">
                    {skill.level} • {skill.percent}%
                  </span>
                </div>
                <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-600"
                    style={{ width: `${skill.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-slate-200/80 py-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
                <BookOpen className="h-4 w-4" />
                Student Projects
              </div>
              <h2 className="mt-1 text-2xl font-bold text-slate-900">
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
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-blue-50 hover:text-blue-700'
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
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-200 hover:shadow-md"
              >
                <div>
                  <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    {project.category}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-slate-900">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    <strong className="text-slate-800">What I learned:</strong> {project.learned}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="education" className="border-t border-slate-200/80 py-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
            <GraduationCap className="h-4 w-4" />
            Education
          </div>
          <h2 className="mt-1 text-2xl font-bold text-slate-900">Academic Background</h2>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-bold text-slate-900">BS Software Engineering</h3>
                <p className="text-sm font-semibold text-blue-700">Islamia University, Pakistan</p>
              </div>
              <span className="rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700">
                5th Semester (Ongoing)
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Studying core software engineering subjects including Data Structures, Database Systems,
              Object-Oriented Programming, and Web Engineering.
            </p>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-slate-200/80 py-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
            <Mail className="h-4 w-4" />
            Get in Touch
          </div>
          <h2 className="mt-1 text-2xl font-bold text-slate-900">Contact Me</h2>
          <p className="mt-2 text-sm text-slate-600">
            Open to internships, student collaborations, and beginner-friendly WordPress or React projects.
          </p>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="space-y-5">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Email
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${email}`}
                      className="text-sm font-semibold text-blue-700 hover:underline"
                    >
                      {email}
                    </a>
                    <button
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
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
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    LinkedIn
                  </div>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:underline"
                  >
                    linkedin.com/in/maham
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    GitHub
                  </div>
                  <a
                    href="https://github.com/mahamengineer007"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:underline"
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
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700">Name</label>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Email</label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Message</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Write your message..."
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>
              {submitted && (
                <p className="text-center text-xs font-semibold text-blue-700">
                  Thank you! Your message has been received.
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        © 2026 Maham • BS Software Engineering Student, Islamia University
      </footer>
    </div>
  );
}

export default App;
