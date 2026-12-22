import React, { useMemo, useState } from 'react';
import { ExternalLink, Search, Star } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { GithubIcon } from './BrandIcons';
import type { Project } from '../types/portfolio';

interface ProjectsSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  onSelectProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [query, setQuery] = useState<string>('');
  const { ref, visible } = useReveal<HTMLElement>();

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category).filter(Boolean)));
    return ['All', ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCat = activeCategory === 'All' || p.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, activeCategory, query]);

  return (
    <section
      ref={ref}
      className={`section section-alt reveal ${visible ? 'is-visible' : ''}`}
      id="projects"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-eyebrow">Selected Work</div>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-desc">
              Full-stack web applications, CMS platforms, and API-driven tools built with modern
              technologies.
            </p>
          </div>
        </div>

        <div className="toolbar">
          <div className="filter-pills">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`pill-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="search-box">
            <Search size={15} />
            <input
              type="search"
              className="search-input"
              placeholder="Search projects or tech..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <p>No projects match your current filter.</p>
          </div>
        ) : (
          <div className="projects-grid">
            {filtered.map((project, idx) => (
              <article
                key={project.id}
                className="project-card reveal-item"
                style={{ '--stagger': idx } as React.CSSProperties}
              >
                <div
                  className="project-cover"
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && onSelectProject(project)}
                >
                  {project.imageUrl ? (
                    <img src={project.imageUrl} alt={project.title} />
                  ) : (
                    <div
                      className={`project-cover-placeholder ${
                        idx % 4 === 1
                          ? 'alt-1'
                          : idx % 4 === 2
                          ? 'alt-2'
                          : idx % 4 === 3
                          ? 'alt-3'
                          : ''
                      }`}
                    >
                      <div className="cover-top-row">
                        <span className="cover-category">{project.category || 'Project'}</span>
                        {project.featured && (
                          <span className="cover-featured-badge">
                            <Star size={11} style={{ verticalAlign: '-1px', marginRight: 3 }} />
                            Featured
                          </span>
                        )}
                      </div>
                      <div className="cover-monogram">{project.title}</div>
                    </div>
                  )}
                </div>

                <div className="project-body">
                  <div>
                    <div className="project-title-row">
                      <h3
                        className="project-title"
                        onClick={() => onSelectProject(project)}
                      >
                        {project.title}
                      </h3>
                      {project.date && (
                        <span style={{ fontSize: '0.78rem', color: 'var(--fg-muted)' }}>
                          {project.date}
                        </span>
                      )}
                    </div>
                    {project.subtitle && <div className="project-subtitle">{project.subtitle}</div>}
                  </div>

                  <p className="project-desc">{project.description}</p>

                  <div className="tags-row">
                    {project.tags.slice(0, 5).map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 5 && (
                      <span className="tag">+{project.tags.length - 5}</span>
                    )}
                  </div>
                </div>

                <div className="project-footer">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onSelectProject(project)}
                  >
                    Details
                  </button>

                  <div className="project-links">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost btn-sm"
                        aria-label={`${project.title} GitHub`}
                      >
                        <GithubIcon size={15} />
                        Code
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost btn-sm"
                        aria-label={`${project.title} Live Demo`}
                      >
                        <ExternalLink size={15} />
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
