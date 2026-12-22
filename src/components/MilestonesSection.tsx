import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  ExternalLink,
  GraduationCap,
  Rocket,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import type { Milestone, MilestoneType } from '../types/portfolio';

interface MilestonesSectionProps {
  milestones: Milestone[];
  onPreviewImage: (url: string, alt: string) => void;
}

const TYPE_META: Record<
  MilestoneType,
  { label: string; icon: LucideIcon; className: string }
> = {
  project: { label: 'Project Launch', icon: Rocket, className: 'ms-project' },
  achievement: { label: 'Achievement', icon: Award, className: 'ms-achievement' },
  education: { label: 'Education', icon: GraduationCap, className: 'ms-education' },
  experience: { label: 'Experience', icon: Briefcase, className: 'ms-experience' },
  certification: { label: 'Certification', icon: Sparkles, className: 'ms-certification' },
  learning: { label: 'Learning', icon: BookOpen, className: 'ms-learning' },
};

function formatDate(raw: string): string {
  if (!raw) return '';
  const parts = raw.split('-');
  if (parts.length >= 2) {
    const year = Number(parts[0]);
    const month = Number(parts[1]) - 1;
    const day = parts[2] ? Number(parts[2]) : 1;
    const date = new Date(year, month, day);
    if (!Number.isNaN(date.getTime())) {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
        ...(parts.length === 3 ? { day: 'numeric' } : {}),
      });
    }
  }
  return raw;
}

export const MilestonesSection: React.FC<MilestonesSectionProps> = ({
  milestones,
  onPreviewImage,
}) => {
  const [filterType, setFilterType] = useState<'all' | MilestoneType>('all');
  const { ref, visible } = useReveal<HTMLElement>();

  const sorted = useMemo(() => {
    return [...milestones]
      .filter((m) => filterType === 'all' || m.type === filterType)
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  }, [milestones, filterType]);

  const availableTypes = useMemo(() => {
    const set = new Set<MilestoneType>();
    milestones.forEach((m) => set.add(m.type));
    return Array.from(set);
  }, [milestones]);

  return (
    <section
      ref={ref}
      className={`section reveal ${visible ? 'is-visible' : ''}`}
      id="milestones"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-eyebrow">Activity & Journey</div>
            <h2 className="section-title">Milestones & Updates</h2>
            <p className="section-desc">
              A LinkedIn-style log of project launches, achievements, certifications, and learning
              progress.
            </p>
          </div>
        </div>

        <div className="toolbar">
          <div className="filter-pills">
            <button
              type="button"
              className={`pill-btn ${filterType === 'all' ? 'active' : ''}`}
              onClick={() => setFilterType('all')}
            >
              All ({milestones.length})
            </button>
            {availableTypes.map((type) => (
              <button
                key={type}
                type="button"
                className={`pill-btn ${filterType === type ? 'active' : ''}`}
                onClick={() => setFilterType(type)}
              >
                {TYPE_META[type]?.label ?? type}
              </button>
            ))}
          </div>
        </div>

        {sorted.length === 0 ? (
          <div className="empty-state">
            <p>No milestones posted yet for this filter.</p>
          </div>
        ) : (
          <div className="milestones-layout">
            {sorted.map((ms, idx) => {
              const meta = TYPE_META[ms.type] ?? TYPE_META.project;
              const Icon = meta.icon;
              return (
                <article
                  key={ms.id}
                  className="milestone-card reveal-item"
                  style={{ '--stagger': idx } as React.CSSProperties}
                >
                  <div className="milestone-header">
                    <div className="milestone-author">
                      <div className={`milestone-icon-box ${meta.className}`}>
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3 className="milestone-title">{ms.title}</h3>
                        <div className="milestone-meta">
                          {ms.organization && <span>{ms.organization}</span>}
                          {ms.organization && ms.date && <span>•</span>}
                          {ms.date && <span>{formatDate(ms.date)}</span>}
                        </div>
                      </div>
                    </div>
                    <span className="tag tag-indigo">{meta.label}</span>
                  </div>

                  <p className="milestone-body">{ms.description}</p>

                  {ms.imageUrl && (
                    <div
                      className="milestone-image-wrap"
                      onClick={() => onPreviewImage(ms.imageUrl, ms.title)}
                    >
                      <img src={ms.imageUrl} alt={ms.title} />
                    </div>
                  )}

                  {(ms.tags.length > 0 || ms.linkUrl) && (
                    <div className="milestone-footer">
                      <div className="tags-row" style={{ paddingTop: 0 }}>
                        {ms.tags.map((tag) => (
                          <span key={tag} className="tag">
                            #{tag}
                          </span>
                        ))}
                      </div>
                      {ms.linkUrl && (
                        <a
                          href={ms.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                        >
                          {ms.linkLabel || 'View Link'}
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
