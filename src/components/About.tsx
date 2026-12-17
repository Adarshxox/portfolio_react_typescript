import React from 'react';
import { FiCode, FiDatabase, FiFilm } from 'react-icons/fi';

const About: React.FC = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-kicker">Profile</span>
            <h2 className="section-title">About Me</h2>
          </div>
        </div>

        <div className="about-bento">
          <div className="bento-card about-story reveal">
            <p>
              I&apos;m a <strong>Full Stack Developer</strong> holding a{' '}
              <strong>Master of Computer Applications (MCA)</strong> from Bangalore University. I build
              end-to-end web products across <strong>Next.js, TypeScript, React</strong>, and{' '}
              <strong>Python / Django</strong>, backed by <strong>PostgreSQL</strong>, RESTful APIs, and{' '}
              <strong>Docker</strong>.
            </p>
            <p>
              During my internships at <strong>Luminar Technolab</strong> and{' '}
              <strong>Caadmax Edtech</strong>, I refactored legacy applications into decoupled REST + WebSocket
              architectures, shipped responsive React frontends, and collaborated inside Agile sprints.
            </p>
            <p>
              Beyond engineering platforms like <strong>Horizon Portal</strong> and AI-assisted CRMs, I bring a
              creative multimedia background in <strong>video editing, motion graphics, and poster design</strong>—which
              sharpens how I approach typography, motion, and user experience.
            </p>
          </div>

          <div className="about-pillars">
            <div className="bento-card about-pillar-item reveal">
              <div className="pillar-icon-box" aria-hidden="true">
                <FiDatabase />
              </div>
              <div>
                <h3>Security &amp; Backend Architecture</h3>
                <p>Role-based access control, Zod/DRF validation, PostgreSQL modeling, and containerized deploys.</p>
              </div>
            </div>

            <div className="bento-card about-pillar-item reveal">
              <div className="pillar-icon-box" aria-hidden="true">
                <FiCode />
              </div>
              <div>
                <h3>Modern Interactive Frontends</h3>
                <p>Type-safe React &amp; Next.js UIs, drag-and-drop workflows, accessible design systems, and E2E QA.</p>
              </div>
            </div>

            <div className="bento-card about-pillar-item reveal">
              <div className="pillar-icon-box" aria-hidden="true">
                <FiFilm />
              </div>
              <div>
                <h3>Visual Storytelling &amp; Design</h3>
                <p>Motion graphics, video post-production, and graphic poster composition with Adobe Creative Suite.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
