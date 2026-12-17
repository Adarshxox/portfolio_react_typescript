import React from 'react';

const CERTIFICATIONS = [
  {
    title: 'Graphics and Multimedia Design',
    issuer: 'Ray Animations — Kerala, India',
    date: 'May 2020',
    subtitle: 'Creative Design & Multimedia Editing Training',
    points: [
      'Graphic Design Fundamentals in Adobe Photoshop & Illustrator for branding and visual identity.',
      'Video Editing & Post-Production in Adobe Premiere Pro with transitions, effects, and audio sync.',
      'Motion Graphics & Animation in Adobe After Effects for promotional projects.',
      'Creative workflow optimization for consistent quality on tight deadlines.',
    ],
  },
  {
    title: 'Integrated Corporate Solution Engineer (ICSE)',
    issuer: 'Kerala, India',
    date: 'Mar 2020',
    subtitle: 'Hardware & Laptop Servicing Practical Training',
    points: [
      'Hands-on laptop disassembly, servicing, and repair across multiple brands and models.',
      'Precision soldering and desoldering on motherboards and PCB assemblies.',
      'BIOS configuration, firmware updates, and boot troubleshooting.',
      'Hardware fault isolation using professional diagnostic tooling.',
    ],
  },
  {
    title: 'Office Management System',
    issuer: 'Kerala, India',
    date: 'Mar 2020',
    subtitle: 'Office & Accounting Software Training',
    points: [
      'Microsoft Office proficiency across Word, Excel, PowerPoint, and Access.',
      'Tally ERP financial accounting, ledger management, and reporting.',
      'Peachtree accounting workflows for maintaining books, invoices, and transactions.',
      'Structured documentation and digital office administration.',
    ],
  },
];

const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="section section--tight">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-kicker">Credentials</span>
            <h2 className="section-title">Certifications</h2>
          </div>
        </div>

        <div className="certs-bento">
          {CERTIFICATIONS.map((cert) => (
            <article key={cert.title} className="bento-card cert-card reveal">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="pill">{cert.date}</span>
              </div>
              <h3>{cert.title}</h3>
              <p className="cert-meta">
                {cert.issuer} · {cert.subtitle}
              </p>
              <ul className="timeline-list">
                {cert.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
