import React, { useEffect, useState } from 'react';
import { CheckCircle2, ExternalLink, X } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import type { Project } from '../types/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onPreviewImage: (url: string, alt: string) => void;
}

const EXIT_MS = 190;

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onPreviewImage,
}) => {
  const [renderedProject, setRenderedProject] = useState<Project | null>(project);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;
    let timerId = 0;

    if (project) {
      setRenderedProject(project);
      rafId = requestAnimationFrame(() => {
        rafId = requestAnimationFrame(() => setIsOpen(true));
      });
    } else {
      setIsOpen(false);
      timerId = window.setTimeout(() => {
        setRenderedProject(null);
      }, EXIT_MS);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
    };
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!renderedProject) return null;

  return (
    <div
      className={`modal-backdrop modal-backdrop-smooth ${isOpen ? 'is-open' : ''}`}
      onClick={onClose}
    >
      <div
        className={`modal-panel modal-panel-smooth ${isOpen ? 'is-open' : ''}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={renderedProject.title}
      >
        <div className="modal-header">
          <div>
            <h3 className="modal-title">{renderedProject.title}</h3>
            <div style={{ fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 500 }}>
              {renderedProject.subtitle}{' '}
              {renderedProject.date ? `• ${renderedProject.date}` : ''}
            </div>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-icon"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          {renderedProject.imageUrl && (
            <div
              className="milestone-image-wrap"
              style={{ marginBottom: 0 }}
              onClick={() => onPreviewImage(renderedProject.imageUrl, renderedProject.title)}
            >
              <img src={renderedProject.imageUrl} alt={renderedProject.title} />
            </div>
          )}

          <p style={{ color: 'var(--fg-secondary)', fontSize: '0.96rem' }}>
            {renderedProject.description}
          </p>

          {renderedProject.highlights.length > 0 && (
            <div>
              <h4 style={{ fontSize: '0.95rem', marginBottom: '0.6rem', color: 'var(--fg)' }}>
                Key Highlights
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {renderedProject.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.55rem',
                      fontSize: '0.9rem',
                      color: 'var(--fg-secondary)',
                    }}
                  >
                    <CheckCircle2
                      size={16}
                      style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '3px' }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--fg)' }}>
              Technologies Used
            </h4>
            <div className="tags-row" style={{ paddingTop: 0 }}>
              {renderedProject.tags.map((tag) => (
                <span key={tag} className="tag tag-accent">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          {renderedProject.githubUrl && (
            <a
              href={renderedProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <GithubIcon size={15} />
              View on GitHub
            </a>
          )}
          {renderedProject.liveUrl && (
            <a
              href={renderedProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <ExternalLink size={15} />
              Live Demo
            </a>
          )}
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
