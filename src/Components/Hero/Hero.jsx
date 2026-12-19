import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { HIGHLIGHTS, PROFILE } from '../../data/portfolio.js';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="container hero-container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-status">
              <span className="status-dot" aria-hidden="true" />
              <span>{PROFILE.status}</span>
            </div>

            <h1 className="hero-title">
              Pradeep Reddy{' '}
              <span className="hero-title-accent">Settipalle</span>
            </h1>

            <p className="hero-role">{PROFILE.role}</p>

            <p className="hero-summary">
              {PROFILE.headline} Specialized in Java, Spring Boot, Scala/Akka, PostgreSQL, and
              reliable RESTful APIs powering production OTT platforms.
            </p>

            <div className="hero-location">
              <MapPin size={15} aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </div>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                View Projects
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <FileText size={16} aria-hidden="true" />
                My Resume
              </a>
            </div>

            <div className="hero-socials" aria-label="Social profiles">
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-chip"
              >
                <Linkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-chip"
              >
                <Github size={16} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="social-chip"
              >
                <Code2 size={16} aria-hidden="true" />
                <span>LeetCode</span>
              </a>
              <a href={`mailto:${PROFILE.email}`} className="social-chip">
                <Mail size={16} aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>

          <div className="hero-media">
            <div className="portrait-glow" aria-hidden="true" />
            <div className="portrait-frame">
              <img
                src={PROFILE.portrait}
                alt={`Portrait of ${PROFILE.name}`}
                className="portrait-img"
                width="360"
                height="450"
              />
            </div>

            <div className="portrait-badge">
              <span className="portrait-badge-icon" aria-hidden="true">
                <CheckCircle2 size={16} />
              </span>
              <div>
                <span className="portrait-badge-title">RGUKT, RK Valley</span>
                <span className="portrait-badge-sub">B.Tech CSE · CGPA 9.2 / 10</span>
              </div>
            </div>
          </div>
        </div>

        <div className="highlights-bar" aria-label="Key achievements">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label} className="highlight-item">
              <span className="highlight-value">{item.value}</span>
              <span className="highlight-label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
