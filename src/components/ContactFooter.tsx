import React, { useState } from 'react';
import { Check, Copy, Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import type { Profile } from '../types/portfolio';

interface ContactFooterProps {
  profile: Profile;
  onNotify: (msg: string) => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ profile, onNotify }) => {
  const [copied, setCopied] = useState(false);

  const hasLinkedin =
    Boolean(profile.social.linkedin) && profile.social.linkedin !== 'https://linkedin.com/in/';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      onNotify('Email copied to clipboard');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('Could not copy email');
    }
  };

  return (
    <>
      <section className="section section-alt contact-minimal-section" id="contact">
        <div className="container contact-minimal">
          <div className="section-eyebrow">Get In Touch</div>
          <h2 className="section-title">Let&apos;s Connect</h2>
          <p className="contact-minimal-desc">
            Open to full-stack roles, freelance builds, and collaboration. Drop an email anytime.
          </p>

          {profile.email && (
            <div className="contact-minimal-actions">
              <a href={`mailto:${profile.email}`} className="btn btn-primary">
                <Mail size={16} />
                {profile.email}
              </a>
              <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          )}

          <div className="contact-minimal-links">
            {profile.social.github && (
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-inline-link"
              >
                <GithubIcon size={15} />
                GitHub
              </a>
            )}
            {hasLinkedin && (
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-inline-link"
              >
                <LinkedinIcon size={15} />
                LinkedIn
              </a>
            )}
            {profile.location && (
              <span className="contact-inline-link muted">
                <MapPin size={15} />
                {profile.location}
              </span>
            )}
          </div>
        </div>
      </section>

      <footer className="footer no-print">
        <div className="container footer-inner">
          <div>
            &copy; {profile.copyrightYear} {profile.name}
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            {profile.social.github && (
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-inline-link"
              >
                GitHub
              </a>
            )}
            {hasLinkedin && (
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-inline-link"
              >
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </footer>
    </>
  );
};
