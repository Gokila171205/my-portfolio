import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Users,
  UserCheck,
  Info,
} from 'lucide-react';
import { getProjectBySlug, getAdjacentProjects } from '../data/projects';
import ArchitectureDiagram from '../components/ArchitectureDiagram';
import ProjectGallery from '../components/ProjectGallery';
import NotFound from './NotFound';
import './ProjectDetails.css';

const TECH_GROUPS = [
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'database', label: 'Database' },
  { key: 'apisAndIntegrations', label: 'APIs & Integrations' },
  { key: 'tools', label: 'Tools' },
];

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const { prev, next } = getAdjacentProjects(slug);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Gokila P.`;
    }
    return () => {
      document.title = 'Gokila P. — Developer Portfolio';
    };
  }, [project]);

  if (!project) {
    return <NotFound />;
  }

  return (
    <article className="case-study page-enter">
      <div className="container">
        {/* A. Project Hero */}
        <nav className="case-breadcrumb" aria-label="Breadcrumb">
          <Link to="/work" className="back-link font-mono">
            <ArrowLeft size={15} />
            <span>Back to Work</span>
          </Link>
          <span className="breadcrumb-sep font-mono">/</span>
          <span className="breadcrumb-current font-mono">{project.title}</span>
        </nav>

        <header className="case-hero">
          <div className="case-hero-meta">
            <span className="eyebrow">{project.category}</span>
            <span className="case-scope-pill font-mono">
              {project.teamProject ? (
                <>
                  <Users size={13} />
                  Team Collaboration
                </>
              ) : (
                <>
                  <UserCheck size={13} />
                  Individual Build
                </>
              )}
            </span>
          </div>

          <h1 className="case-title">{project.title}</h1>
          <p className="case-tagline">{project.tagline}</p>

          <div className="case-hero-actions">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <span>View Repository on GitHub</span>
              <ArrowUpRight size={16} />
            </a>

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <span>Live Demo</span>
                <ExternalLink size={15} />
              </a>
            )}
          </div>

          <figure className="case-cover">
            <img src={project.coverImage} alt={project.coverAlt || project.title} />
          </figure>
        </header>

        {/* B. Overview */}
        <section className="case-section case-overview">
          <div className="case-section-label font-mono">01 / OVERVIEW</div>
          <div className="case-section-content">
            <p className="case-lead">{project.overview}</p>
          </div>
        </section>

        {/* C & D. Problem Statement & Proposed Solution */}
        <section className="case-section case-problem-solution">
          <div className="case-ps-card">
            <span className="case-ps-tag font-mono">02 / PROBLEM STATEMENT</span>
            <h2>What it addresses</h2>
            <p>{project.problem}</p>
          </div>

          <div className="case-ps-card is-accent">
            <span className="case-ps-tag font-mono">03 / PROPOSED SOLUTION</span>
            <h2>How it solves it</h2>
            <p>{project.solution}</p>
          </div>
        </section>

        {/* E. Key Features */}
        <section className="case-section">
          <div className="case-section-head">
            <span className="eyebrow">04 / KEY FEATURES</span>
            <h2 className="case-h2">Implemented capabilities</h2>
          </div>

          <div className="features-grid">
            {project.features.map((feature, idx) => (
              <div key={feature.title} className="feature-card">
                <span className="feature-num font-mono">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* F. Technology Stack */}
        <section className="case-section">
          <div className="case-section-head">
            <span className="eyebrow">05 / TECHNOLOGY STACK</span>
            <h2 className="case-h2">Verified stack &amp; tooling</h2>
          </div>

          <div className="stack-groups">
            {TECH_GROUPS.map(({ key, label }) => {
              const items = project.technologies[key];
              if (!items || !items.length) return null;
              return (
                <div key={key} className="stack-group-card">
                  <h3 className="stack-group-title font-mono">{label}</h3>
                  <ul className="stack-pill-list">
                    {items.map((tech) => (
                      <li key={tech} className="tech-tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* G. Architecture / How It Works */}
        <section className="case-section">
          <div className="case-section-head">
            <span className="eyebrow">06 / ARCHITECTURE &amp; FLOW</span>
            <h2 className="case-h2">How the system fits together</h2>
          </div>
          <ArchitectureDiagram architecture={project.architecture} />
        </section>

        {/* H. My Contribution */}
        <section className="case-section">
          <div className="case-section-head">
            <span className="eyebrow">07 / MY CONTRIBUTION</span>
            <h2 className="case-h2">
              {project.teamProject ? 'Team context & individual scope' : 'Responsibilities & ownership'}
            </h2>
          </div>

          <div className="contribution-box">
            <p className="contribution-summary">{project.contribution.summary}</p>
            <ul className="contribution-list">
              {project.contribution.highlights.map((item, idx) => {
                const isPlaceholderLine = item.startsWith('[Editable placeholder');
                return (
                  <li
                    key={idx}
                    className={isPlaceholderLine ? 'is-placeholder-item' : ''}
                  >
                    {isPlaceholderLine && <Info size={15} className="placeholder-icon" />}
                    <span>{item}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* I. Challenges and Learnings */}
        <section className="case-section case-challenges-learnings">
          <div className="cl-column">
            <span className="eyebrow">08 / CHALLENGES</span>
            <h2 className="case-h2">Engineering hurdles</h2>
            <ul className="cl-list">
              {project.challenges.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="cl-column">
            <span className="eyebrow">09 / LEARNINGS</span>
            <h2 className="case-h2">Key takeaways</h2>
            <ul className="cl-list">
              {project.learnings.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* J. Project Gallery */}
        <section className="case-section">
          <div className="case-section-head">
            <span className="eyebrow">10 / PROJECT GALLERY</span>
            <h2 className="case-h2">Visuals &amp; previews</h2>
          </div>
          <ProjectGallery images={project.screenshots} projectTitle={project.title} />
        </section>

        {/* K. Final Links & Prev/Next Navigation */}
        <footer className="case-footer">
          <div className="case-final-cta">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <span>Inspect Code on GitHub</span>
              <ArrowUpRight size={16} />
            </a>

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <span>Open Live Demo</span>
                <ExternalLink size={15} />
              </a>
            )}

            <Link to="/work" className="btn btn-secondary">
              <span>Back to All Projects</span>
            </Link>
          </div>

          <nav className="case-pager" aria-label="Project pagination">
            {prev && (
              <Link to={`/work/${prev.slug}`} className="pager-card">
                <span className="pager-dir font-mono">
                  <ArrowLeft size={14} /> Previous Project
                </span>
                <strong className="pager-title">{prev.title}</strong>
                <span className="pager-sub">{prev.category}</span>
              </Link>
            )}

            {next && (
              <Link to={`/work/${next.slug}`} className="pager-card is-next">
                <span className="pager-dir font-mono">
                  Next Project <ArrowRight size={14} />
                </span>
                <strong className="pager-title">{next.title}</strong>
                <span className="pager-sub">{next.category}</span>
              </Link>
            )}
          </nav>
        </footer>
      </div>
    </article>
  );
}
