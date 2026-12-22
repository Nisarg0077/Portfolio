import React, { useEffect, useState } from 'react';
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import type { Profile } from '../types/portfolio';

interface HeroProps {
  profile: Profile;
  projectCount: number;
  milestoneCount: number;
  skillCount: number;
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  profile,
  projectCount,
  milestoneCount,
  skillCount,
  onOpenResume,
}) => {
  const [typedName, setTypedName] = useState('');
  const [isDoneTyping, setIsDoneTyping] = useState(false);

  useEffect(() => {
    const fullName = profile.name || '';
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setTypedName(fullName);
      setIsDoneTyping(true);
      return;
    }

    setTypedName('');
    setIsDoneTyping(false);

    let index = 0;
    let intervalId: number | undefined;

    const startTimeout = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        index += 1;
        setTypedName(fullName.slice(0, index));
        if (index >= fullName.length) {
          if (intervalId) window.clearInterval(intervalId);
          setIsDoneTyping(true);
        }
      }, 65);
    }, 220);

    return () => {
      window.clearTimeout(startTimeout);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [profile.name]);

  const initials =
    profile.shortName ||
    profile.name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');

  return (
    <section className="hero" id="about">
      <div className="container hero-grid">
        <div className="hero-enter">
          {profile.availability && (
            <div className="status-pill">
              <span className="status-dot" />
              <span>{profile.availability}</span>
            </div>
          )}

          <h1 className="hero-title" aria-label={`Hi, I'm ${profile.name}`}>
            Hi, I&apos;m{' '}
            <span className="hero-gradient typing-wrap">
              <span>{typedName}</span>
              <span
                className={`typing-cursor ${isDoneTyping ? 'typing-cursor-idle' : ''}`}
                aria-hidden="true"
              />
            </span>
          </h1>

          <p className="hero-subtitle">{profile.title}</p>
          <p className="hero-summary">{profile.summary}</p>

          <div className="hero-cta-row">
            <a href="#projects" className="btn btn-primary">
              View Projects
              <ArrowRight size={16} />
            </a>
            <button type="button" className="btn btn-secondary" onClick={onOpenResume}>
              <Download size={16} />
              Download Resume
            </button>
            <a href="#contact" className="btn btn-ghost">
              <Mail size={16} />
              Contact Me
            </a>
          </div>

          <div className="hero-meta-row">
            {profile.location && (
              <span className="hero-meta-item">
                <MapPin size={15} />
                {profile.location}
              </span>
            )}
            {profile.social.github && (
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-meta-item"
              >
                <GithubIcon size={15} />
                GitHub
              </a>
            )}
            {profile.social.linkedin && profile.social.linkedin !== 'https://linkedin.com/in/' && (
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-meta-item"
              >
                <LinkedinIcon size={15} />
                LinkedIn
              </a>
            )}
          </div>
        </div>

        <aside className="hero-card hero-card-enter" aria-label="Developer overview">
          <div className="avatar-frame">
            <div className="avatar-inner">
              {profile.avatarUrl ? (
                <img src={profile.avatarUrl} alt={profile.name} />
              ) : (
                <span>{initials || 'NL'}</span>
              )}
            </div>
          </div>

          <div>
            <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{profile.name}</div>
            <div style={{ color: 'var(--fg-muted)', fontSize: '0.88rem' }}>{profile.location}</div>
          </div>

          <div className="hero-stats">
            <div>
              <div className="stat-value">{projectCount}</div>
              <div className="stat-label">Projects</div>
            </div>
            <div>
              <div className="stat-value">{milestoneCount}</div>
              <div className="stat-label">Milestones</div>
            </div>
            <div>
              <div className="stat-value">{skillCount}</div>
              <div className="stat-label">Skills</div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};
