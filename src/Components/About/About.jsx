import React from 'react';
import { Cpu, Globe, Server, ShieldCheck } from 'lucide-react';
import { PILLARS, PROFILE } from '../../data/portfolio.js';
import { useReveal } from '../../hooks/useReveal.js';
import './About.css';

const PILLAR_ICONS = {
  backend: Server,
  concurrency: Cpu,
  quality: ShieldCheck,
};

const About = () => {
  const [sectionRef, isVisible] = useReveal();

  return (
    <section id="about" className="section section-subtle">
      <div
        ref={sectionRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="section-eyebrow">About</span>
          <h2 className="section-title">Engineering reliable systems with clarity</h2>
          <p className="section-desc">
            A concise overview of my background across backend engineering, concurrent JVM services,
            and full-stack delivery.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            <p>{PROFILE.summary}</p>
            <p>{PROFILE.summarySecondary}</p>

            <div className="about-languages">
              <div className="about-lang-label">
                <Globe size={16} aria-hidden="true" />
                <span>Languages</span>
              </div>
              <div className="about-lang-list">
                {PROFILE.languages.map((lang) => (
                  <span key={lang.name} className="lang-pill">
                    <strong>{lang.name}</strong>
                    <span className="lang-sep">·</span>
                    <span>{lang.level}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pillars-list">
            {PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id] || Server;
              return (
                <article key={pillar.id} className="pillar-card">
                  <div className="pillar-icon" aria-hidden="true">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="pillar-title">{pillar.title}</h3>
                    <p className="pillar-desc">{pillar.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
