import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Briefcase, Info, ArrowRight } from 'lucide-react';
import { getInternshipBySlug, internships } from '../data/internships';
import NotFound from './NotFound';
import './InternshipDetails.css';

export default function InternshipDetails() {
  const { slug } = useParams();
  const internship = getInternshipBySlug(slug);
  const otherInternship = internships.find((item) => item.slug !== slug);

  useEffect(() => {
    if (internship) {
      document.title = `${internship.organization} — Experience — Gokila P.`;
    }
    return () => {
      document.title = 'Gokila P. — Developer Portfolio';
    };
  }, [internship]);

  if (!internship) {
    return <NotFound />;
  }

  return (
    <article className="exp-page page-enter">
      <div className="container">
        <nav className="exp-breadcrumb" aria-label="Breadcrumb">
          <Link to="/about" className="back-link font-mono">
            <ArrowLeft size={15} />
            <span>Back to About &amp; Experience</span>
          </Link>
          <span className="breadcrumb-sep font-mono">/</span>
          <span className="breadcrumb-current font-mono">{internship.organization}</span>
        </nav>

        <header className="exp-hero">
          <div className="exp-meta-row">
            <span className="eyebrow">{internship.domain}</span>
            <span className="exp-duration font-mono">
              <Calendar size={13} />
              {internship.duration}
            </span>
          </div>

          <h1 className="exp-title">{internship.organization}</h1>
          <p className="exp-role">
            <Briefcase size={16} strokeWidth={1.75} />
            <span>{internship.role}</span>
          </p>

          <p className="exp-overview">{internship.overview}</p>
        </header>

        {/* Project Undertaken */}
        <section className="exp-section">
          <div className="exp-project-card">
            <span className="eyebrow">PROJECT / WORK UNDERTAKEN</span>
            <h2 className="exp-h2">{internship.projectUndertaken.title}</h2>
            <p className="exp-project-desc">{internship.projectUndertaken.description}</p>
          </div>
        </section>

        {/* Responsibilities & Key Contributions */}
        <section className="exp-section exp-two-col">
          <div className="exp-col-card">
            <span className="eyebrow">RESPONSIBILITIES</span>
            <h2 className="exp-h2">Scope of work</h2>
            <ul className="exp-list">
              {internship.responsibilities.map((item, idx) => (
                <li
                  key={idx}
                  className={item.startsWith('[Editable') ? 'is-placeholder-item' : ''}
                >
                  {item.startsWith('[Editable') && (
                    <Info size={15} className="placeholder-icon" />
                  )}
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="exp-col-card">
            <span className="eyebrow">KEY CONTRIBUTIONS</span>
            <h2 className="exp-h2">Outcomes &amp; focus</h2>
            <ul className="exp-list">
              {internship.keyContributions.map((item, idx) => (
                <li
                  key={idx}
                  className={item.startsWith('[Editable') ? 'is-placeholder-item' : ''}
                >
                  {item.startsWith('[Editable') && (
                    <Info size={15} className="placeholder-icon" />
                  )}
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Tools & Learnings */}
        <section className="exp-section exp-two-col">
          <div className="exp-col-card">
            <span className="eyebrow">TOOLS &amp; TECHNOLOGIES</span>
            <h2 className="exp-h2">Focus stack</h2>
            <ul className="exp-tools-list">
              {internship.toolsAndTechnologies.map((tool) => {
                const isPlaceholder = tool.startsWith('[Editable');
                return (
                  <li
                    key={tool}
                    className={`tech-tag ${isPlaceholder ? 'is-placeholder-pill' : ''}`}
                  >
                    {tool}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="exp-col-card">
            <span className="eyebrow">TECHNICAL LEARNINGS</span>
            <h2 className="exp-h2">Takeaways</h2>
            <ul className="exp-list">
              {internship.learnings.map((item, idx) => (
                <li
                  key={idx}
                  className={item.startsWith('[Editable') ? 'is-placeholder-item' : ''}
                >
                  {item.startsWith('[Editable') && (
                    <Info size={15} className="placeholder-icon" />
                  )}
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Visual Placeholder / Note */}
        <section className="exp-section">
          <div className="exp-visual-placeholder">
            <span className="font-mono exp-visual-tag">WORK VISUAL / ARTIFACT SPACE</span>
            <p>{internship.visualCaption}</p>
          </div>
        </section>

        {/* Footer Navigation */}
        <footer className="exp-footer">
          <Link to="/about" className="btn btn-secondary">
            <ArrowLeft size={15} />
            <span>Back to About &amp; Experience</span>
          </Link>

          {otherInternship && (
            <Link to={`/experience/${otherInternship.slug}`} className="btn btn-primary">
              <span>Next: {otherInternship.organization}</span>
              <ArrowRight size={15} />
            </Link>
          )}
        </footer>
      </div>
    </article>
  );
}
