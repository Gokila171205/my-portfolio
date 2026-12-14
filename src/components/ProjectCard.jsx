import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import './ProjectCard.css';

export default function ProjectCard({ project, variant = 'compact', index = 0 }) {
  const isFeatured = variant === 'featured';
  const isWide = variant === 'featured-wide';

  return (
    <article
      className={`project-card ${isFeatured ? 'is-featured' : ''} ${isWide ? 'is-featured is-wide' : ''}`}
    >
      <Link
        to={`/work/${project.slug}`}
        className="project-card-media"
        aria-label={`View ${project.title} project details`}
      >
        <img
          src={project.coverImage}
          alt={project.coverAlt || `${project.title} visual preview`}
        />
        <span className="project-card-index font-mono">
          {String(index + 1).padStart(2, '0')}
        </span>
      </Link>

      <div className="project-card-body">
        <div className="project-card-meta">
          <span className="project-card-category font-mono">{project.category}</span>
          {project.teamProject && (
            <span className="project-card-team font-mono">Team Project</span>
          )}
        </div>

        <h3 className="project-card-title">
          <Link to={`/work/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="project-card-tagline">{project.tagline}</p>
        <p className="project-card-desc">{project.shortDescription}</p>

        <ul className="project-card-tech" aria-label="Technologies used">
          {project.stackHighlights.slice(0, isFeatured || isWide ? 5 : 4).map((tech) => (
            <li key={tech} className="tech-tag">
              {tech}
            </li>
          ))}
        </ul>

        <div className="project-card-actions">
          <Link to={`/work/${project.slug}`} className="project-action-primary">
            <span>Project Details</span>
            <ArrowRight size={15} strokeWidth={1.75} />
          </Link>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-action-github"
            aria-label={`Open ${project.title} repository on GitHub`}
          >
            <span>GitHub</span>
            <ArrowUpRight size={14} strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </article>
  );
}
