import React from 'react';
import { MapPin } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import type { Education } from '../types/portfolio';

interface EducationSectionProps {
  education: Education[];
}

export const EducationSection: React.FC<EducationSectionProps> = ({ education }) => {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`section reveal ${visible ? 'is-visible' : ''}`}
      id="education"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-eyebrow">Academic Background</div>
            <h2 className="section-title">Education</h2>
            <p className="section-desc">Formal education and academic milestones.</p>
          </div>
        </div>

        <div className="timeline">
          {education.map((edu, idx) => (
            <div
              key={edu.id}
              className="timeline-item reveal-item"
              style={{ '--stagger': idx } as React.CSSProperties}
            >
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-top">
                <h3 className="timeline-title">{edu.degree}</h3>
                <span className="timeline-period">{edu.period}</span>
              </div>
              <div className="timeline-org">{edu.institution}</div>
              {edu.location && (
                <div className="timeline-location">
                  <MapPin size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                  {edu.location}
                </div>
              )}
              {edu.details && <p className="timeline-details">{edu.details}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
