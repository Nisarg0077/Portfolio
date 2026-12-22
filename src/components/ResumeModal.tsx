import React from 'react';
import { Download, Printer, X } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  data: PortfolioData;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, data, onClose }) => {
  if (!isOpen) return null;

  const { profile, skillGroups, projects, education } = data;

  const handleDownloadUploadedPdf = () => {
    if (!profile.resumeDataUrl) return;
    const link = document.createElement('a');
    link.href = profile.resumeDataUrl;
    link.download = profile.resumeFileName || 'Resume.pdf';
    if (/^https?:\/\//i.test(profile.resumeDataUrl)) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
  };

  const contactParts = [
    profile.email,
    profile.location,
    profile.social.github ? profile.social.github.replace(/^https?:\/\//, '') : '',
    profile.social.linkedin && profile.social.linkedin !== 'https://linkedin.com/in/'
      ? profile.social.linkedin.replace(/^https?:\/\//, '')
      : '',
  ].filter(Boolean);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-panel wide"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Resume Preview"
      >
        <div className="modal-header no-print">
          <h3 className="modal-title">Resume Preview &amp; Download</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            {profile.resumeDataUrl && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handleDownloadUploadedPdf}
              >
                <Download size={15} />
                Download Uploaded PDF
              </button>
            )}
            <button
              type="button"
              className={profile.resumeDataUrl ? 'btn btn-secondary btn-sm' : 'btn btn-primary btn-sm'}
              onClick={handlePrint}
            >
              <Printer size={15} />
              Print / Save as PDF
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-icon"
              onClick={onClose}
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="modal-body" style={{ background: 'var(--bg)' }}>
          <div className="resume-sheet">
            <div className="rs-header">
              <div className="rs-name">{profile.name}</div>
              <div className="rs-role">{profile.title}</div>
              <div className="rs-contact">{contactParts.join('  •  ')}</div>
            </div>

            {profile.summary && (
              <div className="rs-section">
                <div className="rs-section-title">Professional Summary</div>
                <p>{profile.summary}</p>
              </div>
            )}

            {skillGroups.length > 0 && (
              <div className="rs-section">
                <div className="rs-section-title">Technical Skills</div>
                {skillGroups.map((group) => (
                  <div key={group.id} className="rs-skill-row">
                    <strong>{group.category}:</strong>
                    <span>{group.skills.join(', ')}</span>
                  </div>
                ))}
              </div>
            )}

            {projects.length > 0 && (
              <div className="rs-section">
                <div className="rs-section-title">Featured Projects</div>
                {projects.map((proj) => (
                  <div key={proj.id} className="rs-project">
                    <div className="rs-project-head">
                      <span>
                        {proj.title}
                        {proj.subtitle ? ` — ${proj.subtitle}` : ''}
                      </span>
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rs-project-link"
                        >
                          {proj.githubUrl.replace(/^https?:\/\//, '')}
                        </a>
                      )}
                    </div>
                    {proj.tags.length > 0 && (
                      <div className="rs-project-stack">{proj.tags.join(', ')}</div>
                    )}
                    {proj.highlights.length > 0 ? (
                      <ul className="rs-list">
                        {proj.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    ) : (
                      <p style={{ fontSize: '0.82rem' }}>{proj.description}</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {education.length > 0 && (
              <div className="rs-section">
                <div className="rs-section-title">Education</div>
                {education.map((edu) => (
                  <div key={edu.id} className="rs-edu-row">
                    <div>
                      <strong>{edu.degree}</strong>
                      <div style={{ fontSize: '0.8rem', color: '#374151' }}>{edu.institution}</div>
                    </div>
                    <div style={{ textAlign: 'right', fontSize: '0.8rem', color: '#374151' }}>
                      <div>{edu.period}</div>
                      <div>{edu.location}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
