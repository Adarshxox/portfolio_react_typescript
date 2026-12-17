import React from 'react';

const Education: React.FC = () => {
  return (
    <section id="education" className="section section--tight">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-kicker">Academics</span>
            <h2 className="section-title">Education</h2>
          </div>
        </div>

        <div className="two-col-bento">
          <article className="bento-card timeline-card reveal">
            <div className="timeline-head">
              <div>
                <h3>Master of Computer Applications (MCA)</h3>
                <p className="timeline-org">Bangalore University — Bangalore, Karnataka, India</p>
              </div>
              <span className="pill pill--accent">Dec 2021 – Dec 2023</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <span className="pill">CGPA: 6.87</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <strong style={{ color: 'var(--text)' }}>Relevant Courses:</strong> Data Structures, Algorithms,
              Operating Systems, Machine Learning, Web Development, Computer Networks
            </p>
          </article>

          <article className="bento-card timeline-card reveal">
            <div className="timeline-head">
              <div>
                <h3>Bachelor of Computer Applications (BCA)</h3>
                <p className="timeline-org">Bharathiyar University — Coimbatore, Tamil Nadu, India</p>
              </div>
              <span className="pill">Jul 2018 – Jun 2021</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <span className="pill">CGPA: 7.20</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <strong style={{ color: 'var(--text)' }}>Courses:</strong> Operating Systems, Data Structures, Analysis of
              Algorithms, Artificial Intelligence, Machine Learning, Networking, Databases
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Education;
