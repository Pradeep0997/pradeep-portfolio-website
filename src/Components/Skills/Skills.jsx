import React from 'react';
import {
  Brain,
  Code2,
  Database,
  Layers,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { SKILL_GROUPS } from '../../data/portfolio.js';
import { useReveal } from '../../hooks/useReveal.js';
import './Skills.css';

const GROUP_ICONS = {
  languages: Code2,
  frameworks: Layers,
  apis: ShieldCheck,
  databases: Database,
  tools: Wrench,
  foundations: Brain,
};

const Skills = () => {
  const [sectionRef, isVisible] = useReveal();

  return (
    <section id="skills" className="section">
      <div
        ref={sectionRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="section-eyebrow">Skills</span>
          <h2 className="section-title">Technical Expertise</h2>
          <p className="section-desc">
            Core languages, frameworks, data stores, testing practices, and engineering tools used
            across production and project work.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => {
            const Icon = GROUP_ICONS[group.id] || Code2;
            return (
              <article key={group.id} className="skill-card">
                <div className="skill-card-header">
                  <div className="skill-icon" aria-hidden="true">
                    <Icon size={18} />
                  </div>
                  <h3 className="skill-card-title">{group.title}</h3>
                </div>
                <div className="skill-pills">
                  {group.skills.map((skill) => (
                    <span key={skill} className="skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
