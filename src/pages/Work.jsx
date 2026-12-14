import { useState } from 'react';
import { projects } from '../data/projects';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import { usePageTitle } from '../hooks/usePageTitle';
import './Work.css';

const FILTERS = [
  { id: 'all', label: 'All Projects (9)' },
  { id: 'featured', label: 'Featured' },
  { id: 'individual', label: 'Individual Builds' },
  { id: 'team', label: 'Team & Hackathon' },
];

export default function Work() {
  usePageTitle(
    'Work — Gokila P.',
    'Selected software engineering projects by Gokila P. across backend systems, cybersecurity, civic tech, and real-time applications.'
  );
  const [filter, setFilter] = useState('all');

  const filteredProjects = projects.filter((p) => {
    if (filter === 'featured') return p.featured;
    if (filter === 'individual') return !p.teamProject;
    if (filter === 'team') return p.teamProject;
    return true;
  });

  return (
    <div className="work-page page-enter">
      <div className="container">
        <header className="work-header">
          <SectionHeading
            eyebrow="01 / SELECTED WORK"
            title="A few things I've built & explored."
            subtitle="A complete index of systems, full-stack platforms, and collaborative team projects across backend APIs, cybersecurity, civic tech, and real-time web apps."
            as="h1"
          />

          <div className="work-filters" role="tablist" aria-label="Filter projects">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={filter === item.id}
                className={`filter-pill font-mono ${filter === item.id ? 'is-active' : ''}`}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </header>

        <div className="work-grid">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              variant={filter === 'all' && idx === 0 ? 'featured-wide' : project.featured ? 'featured' : 'compact'}
              index={projects.findIndex((p) => p.id === project.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
