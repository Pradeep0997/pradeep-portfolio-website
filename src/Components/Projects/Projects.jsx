import React, { useState } from 'react';
import {
  ArrowUpRight,
  Car,
  CreditCard,
  Database,
  FileSearch,
  Github,
  MapPin,
  ShieldCheck,
  Table2,
} from 'lucide-react';
import { PROJECTS } from '../../data/portfolio.js';
import { useReveal } from '../../hooks/useReveal.js';
import './Projects.css';

const CATEGORIES = ['All', 'Full-Stack', 'Backend & Java', 'AI & Web'];

const RideShareVisual = () => (
  <div className="project-visual visual-rideshare" aria-hidden="true">
    <div className="visual-top-bar">
      <span className="visual-pill">Spring Boot API</span>
      <span className="visual-pill is-accent">JWT · RBAC</span>
    </div>
    <div className="visual-flow">
      <div className="visual-node">
        <MapPin size={18} />
        <span>OpenRoute</span>
      </div>
      <div className="visual-connector" />
      <div className="visual-node is-primary">
        <Car size={18} />
        <span>Ride Engine</span>
      </div>
      <div className="visual-connector" />
      <div className="visual-node">
        <CreditCard size={18} />
        <span>Razorpay</span>
      </div>
    </div>
    <div className="visual-footer-bar">
      <span>Webhooks · Unit &amp; Integration Tests</span>
      <span className="visual-status">
        <ShieldCheck size={13} /> Secured
      </span>
    </div>
  </div>
);

const HallManagementVisual = () => (
  <div className="project-visual visual-hall" aria-hidden="true">
    <div className="visual-top-bar">
      <span className="visual-pill">Java · Spring MVC</span>
      <span className="visual-pill is-emerald">~50% Faster SQL</span>
    </div>
    <div className="visual-flow">
      <div className="visual-node">
        <Table2 size={18} />
        <span>JSP / Servlets</span>
      </div>
      <div className="visual-connector" />
      <div className="visual-node is-primary">
        <FileSearch size={18} />
        <span>JDBC CRUD</span>
      </div>
      <div className="visual-connector" />
      <div className="visual-node">
        <Database size={18} />
        <span>Indexed SQL</span>
      </div>
    </div>
    <div className="visual-footer-bar">
      <span>Centralized Student Records System</span>
      <span className="visual-status">Full CRUD</span>
    </div>
  </div>
);

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sectionRef, isVisible] = useReveal();

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="section section-subtle">
      <div
        ref={sectionRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="projects-top">
          <div className="section-header projects-header">
            <span className="section-eyebrow">Projects</span>
            <h2 className="section-title">Selected Engineering Work</h2>
            <p className="section-desc">
              Production-style full-stack, backend, and AI-enabled systems highlighting architecture,
              security, performance, and measurable outcomes.
            </p>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-tab ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-media">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="project-img"
                    loading="lazy"
                  />
                ) : project.visualType === 'rideshare' ? (
                  <RideShareVisual />
                ) : (
                  <HallManagementVisual />
                )}
              </div>

              <div className="project-body">
                <div className="project-meta-row">
                  <span className="project-category">{project.category}</span>
                  <span className="project-metric">{project.metric}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-subtitle">{project.subtitle}</p>
                <p className="project-desc">{project.description}</p>

                <div className="project-stack">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-footer">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>View Source Code</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="project-note">Academic / Internal System</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
