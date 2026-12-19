import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../../data/portfolio.js';
import './Experience.css';

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Experience</span>
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-desc">
            Hands-on engineering across production OTT subscription services, concurrent JVM
            systems, and full-stack product delivery.
          </p>
        </div>

        <ol className="timeline">
          {EXPERIENCE.map((item) => (
            <li key={item.id} className="timeline-item">
              <div
                className={`timeline-marker ${item.current ? 'is-current' : ''}`}
                aria-hidden="true"
              />
              <article className="exp-card">
                <div className="exp-header">
                  <div>
                    <div className="exp-title-row">
                      <h3 className="exp-role">{item.role}</h3>
                      {item.current && <span className="exp-current-badge">Current</span>}
                    </div>
                    <div className="exp-meta">
                      <span className="exp-company">
                        <Briefcase size={14} aria-hidden="true" />
                        {item.company}
                      </span>
                      <span className="exp-meta-dot" aria-hidden="true">·</span>
                      <span className="exp-location">
                        <MapPin size={14} aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <div className="exp-period">
                    <Calendar size={14} aria-hidden="true" />
                    <span>{item.period}</span>
                  </div>
                </div>

                <ul className="exp-highlights">
                  {item.highlights.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>

                <div className="exp-stack" aria-label={`Technologies used at ${item.company}`}>
                  {item.stack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
