import React, { useEffect, useMemo, useState } from 'react';
import {
  FiArrowUpRight,
  FiCode,
  FiExternalLink,
  FiFilm,
  FiImage,
  FiLayers,
  FiPlay,
  FiShield,
  FiTrendingUp,
  FiUsers,
  FiX,
} from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';

type Category = 'all' | 'coding' | 'video' | 'graphics';

type Project = {
  title: string;
  category: Exclude<Category, 'all'>;
  categoryLabel: string;
  description: string;
  link?: string;
  repoLink?: string;
  videoLink?: string;
  youtubeId?: string;
  thumbnailUrl?: string;
  imageUrl?: string;
  tech: string[];
  statusLabel?: string;
};

type ModalState =
  | { type: 'video'; title: string; youtubeId: string; externalUrl: string }
  | { type: 'image'; title: string; imageUrl: string; externalUrl?: string }
  | null;

const HORIZON_TECH_GROUPS = [
  {
    label: 'Frontend',
    items: ['Next.js 16 (16.4.6)', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Lucide Icons'],
    tagClass: 'tag--primary',
  },
  {
    label: 'UI & State',
    items: ['@dnd-kit/core & sortable', '@tanstack/react-table', 'react-hook-form', 'date-fns'],
    tagClass: 'tag--cyan',
  },
  {
    label: 'Backend & DB',
    items: ['Next.js API Routes', 'Prisma ORM (6.19.3)', 'PostgreSQL (Neon)', 'Zod (4.6.7)'],
    tagClass: 'tag--emerald',
  },
  {
    label: 'Security & QA',
    items: ['jose (JWT)', 'bcryptjs', 'Playwright (@playwright/test)', 'ESLint', 'Vercel'],
    tagClass: '',
  },
];

const ARCHIVE_PROJECTS: Project[] = [
  {
    title: 'Horizon Portal',
    category: 'coding',
    categoryLabel: 'Coding · Full-Stack',
    description:
      'Role-based HR, Payroll, Finance, and Operations portal with 34 protected API routes, 441-employee directory, INR payslips, 4,844-task Kanban board, and AI insights.',
    link: 'https://horizon-portal-xnp2.vercel.app',
    repoLink: 'https://github.com/Adarshxox/horizon-portal',
    videoLink: 'https://youtu.be/IVBy6fPKszY',
    youtubeId: 'IVBy6fPKszY',
    tech: ['Next.js 16', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS v4', 'Playwright'],
    statusLabel: 'Live + Video Demo',
  },
  {
    title: 'AI-Powered Healthcare CRM',
    category: 'coding',
    categoryLabel: 'Coding · AI Full-Stack',
    description:
      'AI-powered CRM for healthcare professional (HCP) interactions enabling field reps to log visits, generate AI-assisted summaries, and streamline documentation workflows.',
    repoLink: 'https://github.com/Adarshxox/Project1.git',
    tech: ['React', 'FastAPI', 'LangGraph', 'PostgreSQL'],
    statusLabel: 'GitHub Repo',
  },
  {
    title: 'Taskly',
    category: 'coding',
    categoryLabel: 'Coding · Web App',
    description:
      'Lightweight task manager featuring categories, due dates, status tracking, and user authentication built with Django and SQLite.',
    link: 'https://todo-django-scwh.onrender.com',
    tech: ['Django', 'Python', 'SQLite', 'Auth'],
    statusLabel: 'Live Demo',
  },
  {
    title: 'LEADapi',
    category: 'coding',
    categoryLabel: 'Coding · REST API',
    description:
      'Full-stack lead management application powered by React and Django REST Framework with JWT authentication and CRUD APIs.',
    tech: ['React', 'Django REST', 'JWT', 'PostgreSQL'],
    statusLabel: 'Full-Stack Build',
  },
  {
    title: 'CartNest',
    category: 'coding',
    categoryLabel: 'Coding · E-Commerce',
    description:
      'Customizable e-commerce platform with product catalog, search, shopping cart, checkout flow, and authentication.',
    tech: ['Django', 'Tailwind CSS', 'Stripe'],
    statusLabel: 'Full-Stack Build',
  },
  {
    title: 'URL Shortener',
    category: 'coding',
    categoryLabel: 'Coding · Backend',
    description:
      'Django MVT web application that converts long URLs into validated short links with a minimal UI and Dockerized deployment.',
    tech: ['Django', 'Python', 'SQLite', 'Docker'],
    statusLabel: 'Dockerized App',
  },
  {
    title: 'Weather App',
    category: 'coding',
    categoryLabel: 'Coding · API Integration',
    description:
      'Django MVT application consuming a third-party weather API with a responsive interface and structured error handling.',
    tech: ['Django', 'Requests', 'HTML/CSS'],
    statusLabel: 'Web App',
  },
  {
    title: 'Marvel Tamil Anthem By AR Rahman',
    category: 'video',
    categoryLabel: 'Video Editing',
    description:
      'Electrifying Marvel Anthem edit in Tamil blending high-energy pacing, sound sync, and dramatic visual effects.',
    videoLink: 'https://youtu.be/odCkJAcT9l4?si=McGCt912j6fYuLKh',
    youtubeId: 'odCkJAcT9l4',
    thumbnailUrl: 'https://img.youtube.com/vi/odCkJAcT9l4/hqdefault.jpg',
    tech: ['Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve'],
  },
  {
    title: 'Singapenne — Bigil Women Anthem',
    category: 'video',
    categoryLabel: 'Video Editing',
    description:
      'Motivational Tamil anthem tribute celebrating strength and resilience with kinetic edits and motion graphics.',
    videoLink: 'https://youtu.be/PyJf_qghv9U?si=NQAyL4JWeShXmpip',
    youtubeId: 'PyJf_qghv9U',
    thumbnailUrl: 'https://img.youtube.com/vi/PyJf_qghv9U/hqdefault.jpg',
    tech: ['After Effects', 'Cinema 4D', 'Adobe Animate'],
  },
  {
    title: 'Sports Poster Graphic Design',
    category: 'graphics',
    categoryLabel: 'Graphics Design',
    description:
      'Vibrant sports poster capturing motion, energy, and visual impact through layered textures and bold typography.',
    link: 'https://www.behance.net/gallery/207692987/Sports-Poster/modules/1179541015',
    imageUrl: '/p1.png',
    tech: ['Adobe Photoshop', 'Adobe Creative Suite'],
  },
  {
    title: 'Sneaker Promotion — Social Media Design',
    category: 'graphics',
    categoryLabel: 'Graphics Design',
    description:
      'Dynamic social media campaign graphic combining bold product framing and strategic composition for sneaker promotion.',
    link: 'https://www.behance.net/gallery/208587693/Social-Media-Post-for-Sneaker-Promotion',
    imageUrl: '/p2.png',
    tech: ['Adobe Photoshop', 'Adobe Creative Suite'],
  },
  {
    title: 'Porsche 911 — Automotive Poster Design',
    category: 'graphics',
    categoryLabel: 'Graphics Design',
    description:
      'Stylized automotive poster inspired by the iconic Porsche 911 with clean editorial hierarchy and lighting balance.',
    link: 'https://www.behance.net/gallery/210089785/Porsche-911',
    imageUrl: '/p3.jpg',
    tech: ['Adobe Photoshop', 'Adobe Creative Suite'],
  },
];

const LIGHTHOUSE_SCORES = [
  { label: 'Performance', score: 98 },
  { label: 'Accessibility', score: 100 },
  { label: 'Best Practices', score: 100 },
  { label: 'SEO', score: 91 },
];

const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [modal, setModal] = useState<ModalState>(null);

  const counts = useMemo(
    () => ({
      all: ARCHIVE_PROJECTS.length,
      coding: ARCHIVE_PROJECTS.filter((p) => p.category === 'coding').length,
      video: ARCHIVE_PROJECTS.filter((p) => p.category === 'video').length,
      graphics: ARCHIVE_PROJECTS.filter((p) => p.category === 'graphics').length,
    }),
    []
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return ARCHIVE_PROJECTS;
    return ARCHIVE_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (!modal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modal]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-kicker">Selected Work</span>
            <h2 className="section-title">Featured Spotlight &amp; Projects</h2>
            <p className="section-subtitle">
              Full-stack engineering platforms, API-driven web apps, and creative video &amp; poster design work.
            </p>
          </div>
        </div>

        {/* ===== Featured Project Spotlight: Horizon Portal ===== */}
        <article id="horizon-spotlight" className="bento-card spotlight-card reveal">
          <div className="spotlight-top">
            <div>
              <div className="spotlight-header-badges">
                <span className="pill pill--accent">
                  <FiLayers aria-hidden="true" />
                  Featured Project
                </span>
                <span className="pill pill--emerald">Playwright E2E Verified</span>
                <span className="pill pill--cyan">Custom Design System (Horizon)</span>
              </div>

              <h3 className="spotlight-title">Horizon Portal</h3>
              <p className="spotlight-desc">
                A full-stack, role-based <strong>HR, Payroll, Finance, and Operations portal</strong> built
                with Next.js, TypeScript, and PostgreSQL, featuring a custom design system (Horizon). Engineered
                for multi-role enterprise workflows across Admin, HR, Manager, and Employee personas.
              </p>

              <div className="spotlight-actions">
                <a
                  className="btn btn--primary"
                  href="https://horizon-portal-xnp2.vercel.app"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <FiExternalLink aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
                <a
                  className="btn"
                  href="https://github.com/Adarshxox/horizon-portal"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <FaGithub aria-hidden="true" />
                  <span>GitHub Repo</span>
                </a>
                <button
                  type="button"
                  className="btn"
                  onClick={() =>
                    setModal({
                      type: 'video',
                      title: 'Horizon Portal — 5-Minute HR Workflows Demo',
                      youtubeId: 'IVBy6fPKszY',
                      externalUrl: 'https://youtu.be/IVBy6fPKszY',
                    })
                  }
                >
                  <FiPlay aria-hidden="true" />
                  <span>Watch 5-min Demo</span>
                </button>
              </div>
            </div>

            {/* Interactive Architecture & Production Metrics Card */}
            <div className="horizon-preview">
              <div className="horizon-preview-bar">
                <div className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="preview-url">horizon-portal-xnp2.vercel.app</span>
                <span className="pill pill--emerald" style={{ padding: '2px 8px', fontSize: '0.7rem' }}>
                  Production
                </span>
              </div>

              <div className="horizon-preview-body">
                <div className="horizon-metrics-grid">
                  <div className="horizon-metric">
                    <div className="horizon-metric-num">34 Routes</div>
                    <div className="horizon-metric-label">Server-side RBAC APIs</div>
                  </div>
                  <div className="horizon-metric">
                    <div className="horizon-metric-num">441 Staff</div>
                    <div className="horizon-metric-label">Org Directory &amp; Payroll</div>
                  </div>
                  <div className="horizon-metric">
                    <div className="horizon-metric-num">4,844 Tasks</div>
                    <div className="horizon-metric-label">DnD Kanban &amp; Sprints</div>
                  </div>
                  <div className="horizon-metric">
                    <div className="horizon-metric-num">4 Roles</div>
                    <div className="horizon-metric-label">Admin · HR · Manager · Staff</div>
                  </div>
                </div>

                <div className="lighthouse-box">
                  <div className="lighthouse-head">
                    <span>Production Lighthouse Audit</span>
                    <span>Verified</span>
                  </div>
                  <div className="lighthouse-scores">
                    {LIGHTHOUSE_SCORES.map((item) => (
                      <div className="lh-item" key={item.label}>
                        <div className="lh-ring">{item.score}</div>
                        <span className="lh-label">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  className="demo-banner-btn"
                  onClick={() =>
                    setModal({
                      type: 'video',
                      title: 'Horizon Portal — 5-Minute HR Workflows Demo',
                      youtubeId: 'IVBy6fPKszY',
                      externalUrl: 'https://youtu.be/IVBy6fPKszY',
                    })
                  }
                >
                  <span className="demo-banner-left">
                    <FiPlay aria-hidden="true" style={{ color: 'var(--accent-bright)' }} />
                    <span>Play 5-minute HR Workflows Walkthrough</span>
                  </span>
                  <FiArrowUpRight aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* 3 Architecture Pillars */}
          <div className="spotlight-pillars">
            <div className="pillar-card">
              <h4 className="pillar-title">
                <FiShield aria-hidden="true" />
                <span>Role-Based Access Control</span>
              </h4>
              <p>
                JWT authentication (<code>httpOnly</code> cookies), <code>bcryptjs</code> hashing, account lockout
                after 5 failed attempts, login throttling, and server-side ownership checks across 34 API routes.
              </p>
            </div>

            <div className="pillar-card">
              <h4 className="pillar-title">
                <FiUsers aria-hidden="true" />
                <span>HR &amp; Payroll Workflows</span>
              </h4>
              <p>
                441-employee directory with reporting-line profiles, leave &amp; attendance approval queues,
                INR-formatted printable payslips, payroll tie-out approvals, and Admin Console with audit logs &amp; CSV export.
              </p>
            </div>

            <div className="pillar-card">
              <h4 className="pillar-title">
                <FiTrendingUp aria-hidden="true" />
                <span>Ops, Finance &amp; AI Insights</span>
              </h4>
              <p>
                Read-only Finance Snapshot (invoices, overdue ageing, expenses), drag-and-drop Kanban board (4,844 tasks
                with concurrent-move checks), Sprint Workload view, AI attrition/anomaly insights, and lazy-loaded HR chat.
              </p>
            </div>
          </div>

          {/* Categorized Stack Breakdown */}
          <div className="spotlight-stack">
            {HORIZON_TECH_GROUPS.map((group) => (
              <div className="stack-group" key={group.label}>
                <span className="stack-group-label">{group.label}</span>
                <div className="tag-list">
                  {group.items.map((tech) => (
                    <span key={tech} className={`tag ${group.tagClass}`}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* ===== Filterable Projects Archive ===== */}
        <div className="filter-bar">
          <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              className={`filter-tab${activeCategory === 'all' ? ' is-active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              <span>All</span>
              <span className="filter-count">{counts.all}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'coding'}
              className={`filter-tab${activeCategory === 'coding' ? ' is-active' : ''}`}
              onClick={() => setActiveCategory('coding')}
            >
              <FiCode aria-hidden="true" />
              <span>Coding</span>
              <span className="filter-count">{counts.coding}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'video'}
              className={`filter-tab${activeCategory === 'video' ? ' is-active' : ''}`}
              onClick={() => setActiveCategory('video')}
            >
              <FiFilm aria-hidden="true" />
              <span>Video Editing</span>
              <span className="filter-count">{counts.video}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'graphics'}
              className={`filter-tab${activeCategory === 'graphics' ? ' is-active' : ''}`}
              onClick={() => setActiveCategory('graphics')}
            >
              <FiImage aria-hidden="true" />
              <span>Graphics Design</span>
              <span className="filter-count">{counts.graphics}</span>
            </button>
          </div>
        </div>

        <div className="projects-bento-grid">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.title}
              className="bento-card bento-card--interactive project-card"
              style={{ animationDelay: `${idx * 45}ms` }}
            >
              <div>
                {project.youtubeId && project.thumbnailUrl && (
                  <div
                    className="project-media"
                    role="button"
                    tabIndex={0}
                    aria-label={`Play video: ${project.title}`}
                    onClick={() =>
                      setModal({
                        type: 'video',
                        title: project.title,
                        youtubeId: project.youtubeId!,
                        externalUrl: project.videoLink || `https://youtu.be/${project.youtubeId}`,
                      })
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setModal({
                          type: 'video',
                          title: project.title,
                          youtubeId: project.youtubeId!,
                          externalUrl: project.videoLink || `https://youtu.be/${project.youtubeId}`,
                        });
                      }
                    }}
                  >
                    <img src={project.thumbnailUrl} alt={`${project.title} video thumbnail`} loading="lazy" />
                    <div className="media-overlay-btn">
                      <span className="play-circle" aria-hidden="true">
                        <FiPlay />
                      </span>
                    </div>
                  </div>
                )}

                {project.imageUrl && !project.youtubeId && (
                  <div
                    className="project-media"
                    role="button"
                    tabIndex={0}
                    aria-label={`Preview artwork: ${project.title}`}
                    onClick={() =>
                      setModal({
                        type: 'image',
                        title: project.title,
                        imageUrl: project.imageUrl!,
                        externalUrl: project.link,
                      })
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setModal({
                          type: 'image',
                          title: project.title,
                          imageUrl: project.imageUrl!,
                          externalUrl: project.link,
                        });
                      }
                    }}
                  >
                    <img src={project.imageUrl} alt={project.title} loading="lazy" />
                  </div>
                )}

                <div className="project-card-top" style={{ marginTop: project.thumbnailUrl || project.imageUrl ? 14 : 0 }}>
                  <span className="pill">{project.categoryLabel}</span>
                  {project.statusLabel && (
                    <span className="pill pill--accent" style={{ fontSize: '0.72rem' }}>
                      {project.statusLabel}
                    </span>
                  )}
                </div>

                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.description}</p>
              </div>

              <div>
                <div className="tag-list" style={{ marginBottom: 14 }}>
                  {project.tech.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="project-card-footer">
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                    {project.link && (
                      <a
                        className="project-link-text"
                        href={project.link}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        <span>{project.category === 'graphics' ? 'Behance' : 'Live Demo'}</span>
                        <FiArrowUpRight aria-hidden="true" />
                      </a>
                    )}
                    {project.repoLink && (
                      <a
                        className="project-link-text"
                        href={project.repoLink}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        <FaGithub aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.youtubeId && (
                      <button
                        type="button"
                        className="project-link-text"
                        style={{ background: 'none', border: 0, padding: 0 }}
                        onClick={() =>
                          setModal({
                            type: 'video',
                            title: project.title,
                            youtubeId: project.youtubeId!,
                            externalUrl: project.videoLink || `https://youtu.be/${project.youtubeId}`,
                          })
                        }
                      >
                        <FiPlay aria-hidden="true" />
                        <span>Watch Video</span>
                      </button>
                    )}
                    {!project.link && !project.repoLink && !project.youtubeId && (
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        Private / Local Project
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Video / Artwork Modal */}
      {modal && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={modal.title}
          onClick={() => setModal(null)}
        >
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{modal.title}</h3>
              <div className="modal-header-actions">
                {'externalUrl' in modal && modal.externalUrl && (
                  <a
                    className="btn btn--sm"
                    href={modal.externalUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <span>Open Original</span>
                    <FiArrowUpRight aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  className="btn btn--icon"
                  onClick={() => setModal(null)}
                  aria-label="Close modal"
                >
                  <FiX />
                </button>
              </div>
            </div>
            <div className="modal-body">
              {modal.type === 'video' ? (
                <iframe
                  className="modal-video-frame"
                  src={`https://www.youtube.com/embed/${modal.youtubeId}?autoplay=1`}
                  title={modal.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <img className="modal-image" src={modal.imageUrl} alt={modal.title} />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
