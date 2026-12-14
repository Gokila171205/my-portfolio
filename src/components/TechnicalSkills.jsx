import {
  Code2,
  Server,
  Database,
  Wrench,
  Terminal,
  Zap,
  Globe,
  Layers,
  GitBranch,
  Github,
  Send,
  HardDrive,
  Coffee,
  Cpu,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import './TechnicalSkills.css';

const SKILL_GROUPS = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: Code2,
    skills: [
      { name: 'Java', icon: Coffee },
      { name: 'Python', icon: Terminal },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: Server,
    skills: [
      { name: 'Spring Boot', icon: Layers },
      { name: 'FastAPI', icon: Zap },
      { name: 'Node.js', icon: Cpu },
      { name: 'Express.js', icon: Server },
      { name: 'REST APIs', icon: Globe },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: Database,
    skills: [
      { name: 'MongoDB', icon: HardDrive },
      { name: 'PostgreSQL', icon: Database },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    icon: Wrench,
    skills: [
      { name: 'Git', icon: GitBranch },
      { name: 'GitHub', icon: Github },
      { name: 'Postman', icon: Send },
    ],
  },
];

export default function TechnicalSkills({ compactPadding = false, noTopBorder = false }) {
  return (
    <section
      id="technical-skills"
      className={`skills-section ${compactPadding ? 'is-compact' : ''} ${noTopBorder ? 'no-top-border' : ''}`}
      aria-label="Technical Skills"
    >
      <div className="container">
        <div className="skills-header">
          <SectionHeading
            eyebrow="TECHNICAL SKILLS"
            title="Core stack & tooling."
            subtitle="Technologies and backend tools I work with to design APIs, model data, and build reliable applications."
          />
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => {
            const GroupIcon = group.icon;
            return (
              <div key={group.id} className="skill-group-card">
                <div className="skill-group-head">
                  <div className="skill-group-title-wrap">
                    <span className="skill-group-icon" aria-hidden="true">
                      <GroupIcon size={17} strokeWidth={1.75} />
                    </span>
                    <h3 className="skill-group-title">{group.title}</h3>
                  </div>
                  <span className="skill-group-count font-mono">
                    {String(group.skills.length).padStart(2, '0')}
                  </span>
                </div>

                <ul className="skill-badge-list" aria-label={group.title}>
                  {group.skills.map((skill) => {
                    const SkillIcon = skill.icon;
                    return (
                      <li key={skill.name} className="skill-badge">
                        <SkillIcon size={14} strokeWidth={1.75} className="skill-badge-icon" />
                        <span>{skill.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
