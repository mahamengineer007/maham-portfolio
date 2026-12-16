import { useState } from 'react';

const SKILLS = [
  { name: 'HTML', level: 'Intermediate', percent: 70 },
  { name: 'CSS', level: 'Intermediate', percent: 65 },
  { name: 'JavaScript', level: 'Intermediate', percent: 65 },
  { name: 'React', level: 'Learning', percent: 60 },
  { name: 'Node.js', level: 'Learning', percent: 60 },
  { name: 'MongoDB', level: 'Learning', percent: 60 },
  { name: 'WordPress', level: 'Intermediate', percent: 70 },
  { name: 'Tutor LMS', level: 'Intermediate', percent: 65 },
];

const PROJECTS = [
  {
    tag: 'React',
    title: 'Todo List App using React',
    learned:
      'Practiced React components, useState, handling user input, adding and deleting tasks, and saving tasks in browser localStorage.',
  },
  {
    tag: 'Semester Project',
    title: 'University Management System',
    learned:
      'Built for university coursework. Learned how to structure student records, course data, basic CRUD operations, and connect frontend forms to a database.',
  },
  {
    tag: 'WordPress & Tutor LMS',
    title: 'Tutor LMS Course Selling Website',
    learned:
      'Set up WordPress with the Tutor LMS plugin, created course pages, lessons, quizzes, student dashboards, and configured basic WooCommerce checkout.',
  },
  {
    tag: 'React & Tailwind CSS',
    title: 'Portfolio Website (This One)',
    learned:
      'Designed a clean, responsive personal website in React to present my education, skills, and student projects clearly without clutter.',
  },
];

export function App() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-800">
      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#top" className="text-lg font-bold text-blue-700">
            Maham
          </a>
          <nav className="hidden gap-6 text-sm font-medium text-slate-600 sm:flex">
            <a href="#about" className="hover:text-blue-600">
              About
            </a>
            <a href="#skills" className="hover:text-blue-600">
              Skills
            </a>
            <a href="#projects" className="hover:text-blue-600">
              Projects
            </a>
            <a href="#education" className="hover:text-blue-600">
              Education
            </a>
            <a href="#contact" className="hover:text-blue-600">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* Hero Section */}
        <section className="py-16 sm:py-24">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              BS Software Engineering • 5th Semester
            </span>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Hi, I&apos;m Maham
            </h1>
            <p className="mt-3 text-lg font-medium text-blue-700">
              5th Semester Software Engineering Student at Islamia University | Aspiring MERN Stack Developer
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              I am a university student from Pakistan passionate about web development, building
              practical projects with the MERN stack, and creating WordPress &amp; Tutor LMS course websites.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="rounded-lg border border-blue-200 bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-50"
              >
                Contact Me
              </a>
            </div>
          </div>
        </section>

        {/* About Me */}
        <section id="about" className="border-t border-slate-200 py-14">
          <h2 className="text-2xl font-bold text-slate-900">About Me</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
            I am currently a 5th Semester Software Engineering student at Islamia University, Pakistan.
            Right now, I am learning full-stack web development using the MERN Stack (MongoDB, Express,
            React, and Node.js) along with building clean websites using WordPress and Tutor LMS. I enjoy
            turning what I learn in class and online tutorials into real, working projects.
          </p>
        </section>

        {/* Skills */}
        <section id="skills" className="border-t border-slate-200 py-14">
          <h2 className="text-2xl font-bold text-slate-900">Skills</h2>
          <p className="mt-2 text-sm text-slate-500">
            Technologies I am currently learning and practicing through coursework and personal projects.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {SKILLS.map((skill) => (
              <div
                key={skill.name}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-center justify-between text-sm font-semibold">
                  <span className="text-slate-800">{skill.name}</span>
                  <span className="text-blue-600">
                    {skill.level} • {skill.percent}%
                  </span>
                </div>
                <div className="mt-2.5 h-2.5 w-full rounded-full bg-slate-100">
                  <div
                    className="h-2.5 rounded-full bg-blue-600"
                    style={{ width: `${skill.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-slate-200 py-14">
          <h2 className="text-2xl font-bold text-slate-900">Projects</h2>
          <p className="mt-2 text-sm text-slate-500">
            Student and practice projects I have built to improve my development skills.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.title}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <span className="inline-block rounded bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                  {project.tag}
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-900">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  <strong>What I learned:</strong> {project.learned}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="education" className="border-t border-slate-200 py-14">
          <h2 className="text-2xl font-bold text-slate-900">Education</h2>
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-bold text-slate-900">BS Software Engineering</h3>
                <p className="text-sm font-medium text-blue-700">Islamia University, Pakistan</p>
              </div>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                5th Semester (Ongoing)
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              Studying core software engineering subjects including Data Structures, Database Systems,
              Object-Oriented Programming, and Web Engineering.
            </p>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-slate-200 py-14">
          <h2 className="text-2xl font-bold text-slate-900">Contact</h2>
          <p className="mt-2 text-sm text-slate-600">
            Feel free to reach out for internships, student collaborations, or WordPress / web projects.
          </p>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Email
                </div>
                <a
                  href="mailto:mahamengineer007@gmail.com"
                  className="mt-1 block text-sm font-medium text-blue-700 hover:underline"
                >
                  mahamengineer007@gmail.com
                </a>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  LinkedIn
                </div>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 block text-sm font-medium text-blue-700 hover:underline"
                >
                  linkedin.com/in/maham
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
                  className="mt-1 block text-sm font-medium text-blue-700 hover:underline"
                >
                  github.com/mahamengineer007
                </a>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-4 rounded-xl border border-slate-200 bg-white p-6"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700">Name</label>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Email</label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Message</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Write your message..."
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Send Message
              </button>
              {submitted && (
                <p className="text-center text-xs font-medium text-blue-700">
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
