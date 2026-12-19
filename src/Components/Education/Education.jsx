import React from 'react';
import { Award, GraduationCap, Trophy } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../../data/portfolio.js';
import { useReveal } from '../../hooks/useReveal.js';
import './Education.css';

const Education = () => {
  const [sectionRef, isVisible] = useReveal();

  return (
    <section id="education" className="section section-subtle">
      <div
        ref={sectionRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="section-eyebrow">Credentials</span>
          <h2 className="section-title">Education &amp; Certifications</h2>
          <p className="section-desc">
            Academic foundation, competitive examination rankings, and verified cloud, AI, and
            database credentials.
          </p>
        </div>

        <div className="edu-grid">
          <div className="edu-column">
            <article className="edu-card">
              <div className="edu-card-head">
                <div className="edu-icon" aria-hidden="true">
                  <GraduationCap size={20} />
                </div>
                <span className="edu-card-label">Education</span>
              </div>

              <h3 className="edu-degree">{EDUCATION.degree}</h3>
              <p className="edu-institution">{EDUCATION.institution}</p>
              <span className="edu-score">{EDUCATION.score}</span>
            </article>

            <article className="edu-card">
              <div className="edu-card-head">
                <div className="edu-icon is-emerald" aria-hidden="true">
                  <Trophy size={18} />
                </div>
                <span className="edu-card-label">Key Achievements</span>
              </div>

              <ul className="achievement-list">
                {EDUCATION.highlights.map((item) => (
                  <li key={item.title} className="achievement-item">
                    <strong>{item.title}</strong>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <article className="edu-card cert-card">
            <div className="edu-card-head">
              <div className="edu-icon" aria-hidden="true">
                <Award size={20} />
              </div>
              <span className="edu-card-label">Certifications</span>
            </div>

            <ul className="cert-list">
              {CERTIFICATIONS.map((cert) => (
                <li key={`${cert.issuer}-${cert.title}`} className="cert-item">
                  <div>
                    <h3 className="cert-title">{cert.title}</h3>
                    <p className="cert-issuer">{cert.issuer}</p>
                  </div>
                  <span className="cert-meta">{cert.meta}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Education;
