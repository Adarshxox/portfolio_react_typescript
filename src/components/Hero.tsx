import React from 'react';
import { FiArrowUpRight, FiDownload, FiLayers, FiMail } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Hero: React.FC = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-bento">
          {/* Primary Hero Bento Tile */}
          <div className="bento-card hero-main reveal">
            <div>
              <div className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                <span>Open to Full-Stack Opportunities</span>
              </div>

              <h1 className="hero-heading">
                Hi, I&apos;m <span className="hero-gradient">Adarsh B</span>.<br />
                I engineer full-stack web systems.
              </h1>

              <p className="hero-copy">
                Full Stack Developer specializing in <strong>Next.js, TypeScript, React, Python, Django</strong>, and{' '}
                <strong>PostgreSQL</strong>. I design role-based enterprise portals, resilient REST APIs, and
                Dockerized deployments—pairing clean backend architecture with sharp, accessible interfaces.
              </p>
            </div>

            <div className="hero-cta-row">
              <a className="btn btn--primary" href="#horizon-spotlight">
                <FiLayers aria-hidden="true" />
                <span>Explore Horizon Portal</span>
              </a>
              <a
                className="btn"
                href="/Adarsh_Resume.pdf"
                target="_blank"
                rel="noreferrer noopener"
                download
              >
                <FiDownload aria-hidden="true" />
                <span>Download Resume</span>
              </a>
              <a className="btn" href="#contact">
                <FiMail aria-hidden="true" />
                <span>Contact</span>
              </a>
            </div>
          </div>

          {/* Right Bento Column */}
          <div className="hero-side">
            <div className="bento-card profile-card reveal">
              <div className="profile-avatar">
                <img src="/avatar.png" alt="Adarsh B portrait" loading="eager" />
              </div>
              <div className="profile-meta">
                <h2>Adarsh B</h2>
                <p className="profile-role">Full Stack Developer · MCA Graduate</p>
                <div className="profile-links">
                  <a
                    className="btn btn--sm"
                    href="https://github.com/Adarshxox"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <FaGithub aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    className="btn btn--sm"
                    href="https://www.linkedin.com/in/adarshbalan/"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <FaLinkedin aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="hero-stats-bento reveal">
              <div className="bento-card stat-tile">
                <span className="stat-label">Core Stack</span>
                <span className="stat-value">Next.js · Django</span>
                <span className="stat-sub">TypeScript, Python, PostgreSQL</span>
              </div>

              <div className="bento-card stat-tile">
                <span className="stat-label">Education</span>
                <span className="stat-value">MCA</span>
                <span className="stat-sub">Bangalore University</span>
              </div>

              <a
                href="#horizon-spotlight"
                className="bento-card bento-card--interactive stat-tile stat-tile--span"
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                  <span className="stat-label" style={{ color: 'var(--accent-bright)' }}>
                    New Flagship Release
                  </span>
                  <FiArrowUpRight aria-hidden="true" style={{ color: 'var(--accent-bright)' }} />
                </div>
                <span className="stat-value">Horizon Portal — HR, Payroll &amp; Ops</span>
                <span className="stat-sub">
                  34 RBAC API routes · 441-employee directory · 98/100/100/91 Lighthouse
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
