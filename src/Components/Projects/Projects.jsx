import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Maximize2, X } from 'lucide-react';
import { PROJECTS } from '../../data/portfolio.js';
import { useReveal } from '../../hooks/useReveal.js';
import './Projects.css';

const CATEGORIES = ['All', 'Full-Stack', 'Backend & Java', 'AI & Web', 'Mobile & Enterprise'];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [previewProject, setPreviewProject] = useState(null);
  const [sectionRef, isVisible] = useReveal();
  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const openPreview = (project, triggerEl) => {
    if (!project?.image) return;
    lastTriggerRef.current = triggerEl || document.activeElement;
    setPreviewProject(project);
  };

  useEffect(() => {
    if (!previewProject) return undefined;

    closeBtnRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setPreviewProject(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      if (lastTriggerRef.current && typeof lastTriggerRef.current.focus === 'function') {
        lastTriggerRef.current.focus();
      }
    };
  }, [previewProject]);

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
              Full-stack, backend, AI, mobile, and enterprise systems highlighting architecture,
              security, usability, and measurable outcomes.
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

        <p className="sr-only" aria-live="polite">
          Showing {filteredProjects.length}{' '}
          {filteredProjects.length === 1 ? 'project' : 'projects'}
          {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}.
        </p>

        <div key={activeCategory} className="projects-grid">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className="project-card"
              style={{ '--stagger': `${Math.min(index, 6) * 55}ms` }}
            >
              <div className={`project-media ${project.containImage ? 'is-contain-frame' : ''}`}>
                <button
                  type="button"
                  className="project-media-btn"
                  onClick={(event) => openPreview(project, event.currentTarget)}
                  aria-label={`Preview image of ${project.title}`}
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className={`project-img ${project.containImage ? 'is-contain' : ''}`}
                    loading="lazy"
                  />
                  <span className="project-expand-badge" aria-hidden="true">
                    <Maximize2 size={14} />
                    <span>Preview</span>
                  </span>
                </button>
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
                  <div className="project-links-group">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        <Github size={15} aria-hidden="true" />
                        <span>Source Code</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="project-note">Academic / Internal System</span>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link is-live"
                      >
                        <ExternalLink size={14} aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    className="project-preview-link"
                    onClick={(event) => openPreview(project, event.currentTarget)}
                  >
                    <Maximize2 size={14} aria-hidden="true" />
                    <span>Enlarge</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {previewProject && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setPreviewProject(null)}
        >
          <div className="lightbox-dialog" onClick={(event) => event.stopPropagation()}>
            <div className="lightbox-header">
              <div>
                <h3 id="lightbox-title" className="lightbox-title">
                  {previewProject.title}
                </h3>
                <p className="lightbox-subtitle">{previewProject.subtitle}</p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="lightbox-close"
                aria-label="Close preview"
                onClick={() => setPreviewProject(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="lightbox-media">
              <img
                src={previewProject.image}
                alt={previewProject.imageAlt}
                className="lightbox-img"
              />
            </div>

            <div className="lightbox-footer">
              <span className="project-metric">{previewProject.metric}</span>
              <div className="lightbox-actions">
                {previewProject.liveUrl && (
                  <a
                    href={previewProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <ExternalLink size={14} aria-hidden="true" />
                    Live Demo
                  </a>
                )}
                {previewProject.githubUrl ? (
                  <a
                    href={previewProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <Github size={15} aria-hidden="true" />
                    Source Code
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="project-note">Academic / Internal System</span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
