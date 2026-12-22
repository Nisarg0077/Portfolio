import React from 'react';
import { useReveal } from '../hooks/useReveal';
import type { SkillGroup } from '../types/portfolio';

interface SkillsSectionProps {
  skillGroups: SkillGroup[];
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skillGroups }) => {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`section section-alt reveal ${visible ? 'is-visible' : ''}`}
      id="skills"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-eyebrow">Tech Stack</div>
            <h2 className="section-title">Technical Skills</h2>
            <p className="section-desc">
              Technologies, frameworks, and tools I use to build reliable full-stack applications.
            </p>
          </div>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, idx) => (
            <div
              key={group.id}
              className="skill-group-card reveal-item"
              style={{ '--stagger': idx } as React.CSSProperties}
            >
              <div className="skill-group-title">
                <span>{group.category}</span>
                <span className="skill-count">{group.skills.length}</span>
              </div>
              <div className="skill-chips">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-chip">
                    {skill}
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
