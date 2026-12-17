import React from 'react';
import { FiAward, FiCode, FiCpu, FiDatabase, FiLayers, FiShield, FiUsers } from 'react-icons/fi';

type SkillGroup = {
  title: string;
  icon: React.ReactNode;
  tagClass: string;
  layout?: 'wide' | 'full';
  items: string[];
};

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Languages',
    icon: <FiCode aria-hidden="true" />,
    tagClass: 'tag--primary',
    items: ['TypeScript', 'Python', 'JavaScript', 'SQL', 'Bash', 'HTML / CSS'],
  },
  {
    title: 'Frameworks & Libraries',
    icon: <FiLayers aria-hidden="true" />,
    tagClass: 'tag--cyan',
    items: [
      'Next.js 16',
      'React 19',
      'Django & DRF',
      'FastAPI',
      'Node.js',
      'Tailwind CSS v4',
      'Prisma ORM',
      'Zod',
      'Bootstrap',
    ],
  },
  {
    title: 'Security & Testing',
    icon: <FiShield aria-hidden="true" />,
    tagClass: 'tag--emerald',
    items: ['JWT (jose)', 'bcryptjs', 'Playwright E2E', 'ESLint', 'Postman', 'Docker', 'Git'],
  },
  {
    title: 'AI Tools, APIs & Workflows',
    icon: <FiCpu aria-hidden="true" />,
    tagClass: 'tag--primary',
    layout: 'wide',
    items: [
      'LangGraph',
      'Gemini API',
      'OpenAI API',
      'LLM Integration',
      'Prompt Engineering',
      'RAG Pipelines',
      'Structured Outputs',
      'AI Workflow Automation',
      'Antigravity',
    ],
  },
  {
    title: 'Databases, Cloud & Creative Tools',
    icon: <FiDatabase aria-hidden="true" />,
    tagClass: '',
    layout: 'wide',
    items: [
      'PostgreSQL (Neon)',
      'MySQL',
      'SQLite',
      'Vercel',
      'AWS',
      'Linux',
      'Windows',
      'Adobe Photoshop',
      'Adobe Illustrator',
      'Adobe Premiere Pro',
      'Adobe After Effects',
      'Microsoft Office',
      'Tally ERP',
      'Peachtree',
    ],
  },
  {
    title: 'Soft Skills & Specialized Training',
    icon: <FiUsers aria-hidden="true" />,
    tagClass: '',
    layout: 'full',
    items: [
      'Problem Solving',
      'Adaptability',
      'Team Collaboration',
      'Communication',
      'Time Management',
      'Creativity',
      'Video Editing & Motion Graphics',
      'Creative Design',
      'Laptop Hardware Servicing',
      'BIOS Configuration',
      'Circuit Board Maintenance',
      'Diagnostics',
    ],
  },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-kicker">Capabilities</span>
            <h2 className="section-title">Skills &amp; Training</h2>
            <p className="section-subtitle">
              Full-stack engineering technologies paired with AI integration, QA automation, DevOps tooling, and creative multimedia production.
            </p>
          </div>
          <span className="pill">
            <FiAward aria-hidden="true" />
            <span>Full-Stack + AI + Creative</span>
          </span>
        </div>

        <div className="skills-bento">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className={`bento-card skill-card${group.layout ? ` skill-card--${group.layout}` : ''} reveal`}
            >
              <div className="skill-card-head">
                <span className="skill-icon">{group.icon}</span>
                <h3>{group.title}</h3>
              </div>
              <div className="tag-list">
                {group.items.map((item) => (
                  <span key={item} className={`tag ${group.tagClass}`}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
