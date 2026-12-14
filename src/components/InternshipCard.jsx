import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './InternshipCard.css';

export default function InternshipCard({ internship }) {
  return (
    <Link to={`/experience/${internship.slug}`} className="internship-card">
      <div className="internship-card-top">
        <span className="internship-domain font-mono">{internship.domain}</span>
        <span className="internship-duration font-mono">{internship.duration}</span>
      </div>

      <div className="internship-card-header">
        <h3 className="internship-org">{internship.organization}</h3>
        <p className="internship-role">{internship.role}</p>
      </div>

      <p className="internship-summary">{internship.summary}</p>

      <div className="internship-card-footer">
        <ul className="internship-tools" aria-label="Tools and focus areas">
          {internship.toolsAndTechnologies.slice(0, 3).map((tool) => (
            <li key={tool} className="tech-tag">
              {tool.startsWith('[Editable') ? 'More details' : tool}
            </li>
          ))}
        </ul>

        <span className="internship-link">
          <span>View Experience</span>
          <ArrowRight size={15} strokeWidth={1.75} />
        </span>
      </div>
    </Link>
  );
}
