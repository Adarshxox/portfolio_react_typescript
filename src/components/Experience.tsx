import React from 'react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-kicker">Career</span>
            <h2 className="section-title">Experience</h2>
          </div>
        </div>

        <div className="two-col-bento">
          <article className="bento-card timeline-card timeline-card--span reveal">
            <div className="timeline-head">
              <div>
                <h3>Full Stack Engineer Intern</h3>
                <p className="timeline-org">FOBES · Internship — Coimbatore, Tamil Nadu, India · Remote</p>
              </div>
              <span className="pill pill--accent">Oct 2026 – Nov 2026 · 2 mos</span>
            </div>

            <p className="timeline-summary">
              Built and shipped <strong>Horizon Portal v1.0.0</strong> — a role-aware HR portal — from design tokens
              to production in 20 days.
            </p>

            <div className="timeline-subgrid">
              <div className="timeline-subblock">
                <h4>What it does</h4>
                <ul className="timeline-list">
                  <li>Four roles (Admin, HR, Manager, Employee) with route- and API-level authorization</li>
                  <li>Employee directory, leave &amp; attendance, payslips, payroll runs, finance snapshot, notifications</li>
                  <li>Kanban task board with drag-and-drop and optimistic updates</li>
                  <li>Workload capacity planning that accounts for approved leave</li>
                  <li>AI insights panel for attrition risk and anomaly alerts, clearly labelled for human review</li>
                  <li>HR chat assistant with authenticated self-service lookups</li>
                </ul>
              </div>

              <div className="timeline-subblock">
                <h4>Under the hood</h4>
                <ul className="timeline-list">
                  <li>Next.js 16, React 19, TypeScript, Tailwind CSS 4</li>
                  <li>Prisma ORM + PostgreSQL (Neon), deployed on Vercel</li>
                  <li>JWT auth with httpOnly cookies, bcrypt hashing, login throttling, and Zod validation</li>
                  <li>Realistic seed data: 441 employees, 2,469 payslips, 4,844 tasks, 743 invoices</li>
                </ul>
              </div>

              <div className="timeline-subblock">
                <h4>Hardening &amp; quality</h4>
                <ul className="timeline-list">
                  <li>Inventoried all 34 API routes and re-checked authorization in every handler</li>
                  <li>Lighthouse mobile: 98 Performance, 100 Accessibility, 100 Best Practices, 91 SEO</li>
                  <li>Playwright E2E for login, leave apply/approve, payslip viewing, and task moves</li>
                  <li>Responsive to 360px, keyboard navigation, reduced motion, dark mode</li>
                </ul>
              </div>
            </div>

            <p className="timeline-lesson">
              <strong>Biggest lesson:</strong> Shipping small every day beats one giant launch. The final sprint —
              security review, accessibility passes, real-device testing — moved the needle more than any new feature.
            </p>

            <div className="tag-list">
              {[
                'Next.js 16',
                'React 19',
                'TypeScript',
                'Tailwind CSS 4',
                'Prisma ORM',
                'PostgreSQL (Neon)',
                'Zod',
                'dnd-kit',
                'Playwright E2E',
                'Lighthouse',
                'Vercel',
              ].map((tech) => (
                <span key={tech} className="tag tag--primary">
                  {tech}
                </span>
              ))}
            </div>
          </article>

          <article className="bento-card timeline-card reveal">
            <div className="timeline-head">
              <div>
                <h3>Python Fullstack Intern (Full-time)</h3>
                <p className="timeline-org">Luminar Technolab — Remote</p>
              </div>
              <span className="pill pill--emerald">Dec 2024 – Present</span>
            </div>
            <ul className="timeline-list">
              <li>
                <strong>Full-Stack Forum Enhancements (Python/Django + React):</strong> Refactored legacy forum using
                Django for backend and React for a modern, responsive frontend, improving scalability and maintainability.
              </li>
              <li>
                <strong>API-First Architecture with DRF:</strong> Converted core forum components to a RESTful API using
                Django REST Framework to support a decoupled frontend.
              </li>
              <li>
                <strong>Real-Time Thread Updates:</strong> Integrated Django Channels and WebSockets for live post and
                thread updates with minimal latency.
              </li>
              <li>
                <strong>Containerized Deployment:</strong> Used Docker for consistent local development and production
                deployment, reducing environment mismatches across the team.
              </li>
            </ul>
          </article>

          <article className="bento-card timeline-card reveal">
            <div className="timeline-head">
              <div>
                <h3>Full-Stack Intern (Full-time)</h3>
                <p className="timeline-org">Caadmax Edtech PVT LTD — On-site</p>
              </div>
              <span className="pill">Aug 2023 – Sep 2023</span>
            </div>
            <ul className="timeline-list">
              <li>
                <strong>Full-Stack Development with Java &amp; React:</strong> Built scalable, responsive web
                applications using Java backend logic and interactive React.js interfaces.
              </li>
              <li>
                <strong>Agile Team Collaboration:</strong> Participated in daily stand-ups, sprint planning, and
                code reviews to deliver features on schedule.
              </li>
              <li>
                <strong>Feature Implementation &amp; Bug Fixing:</strong> Enhanced core modules, improved performance,
                and resolved critical bugs for higher application stability.
              </li>
              <li>
                <strong>Version Control &amp; Code Management:</strong> Collaborated via Git and GitHub with clear
                documentation and streamlined deployments.
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Experience;
