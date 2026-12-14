import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Compass } from 'lucide-react';
import { internships } from '../data/internships';
import SectionHeading from '../components/SectionHeading';
import InternshipCard from '../components/InternshipCard';
import TechnicalSkills from '../components/TechnicalSkills';
import Achievements from '../components/Achievements';
import { getAboutProfilePhoto } from '../utils/profilePhoto';
import { usePageTitle } from '../hooks/usePageTitle';
import './About.css';

const interests = [
  'Backend Development',
  'Software Engineering',
  'REST APIs',
  'Databases',
  'Problem Solving',
  'Cybersecurity',
  'Building Practical Applications',
];

export default function About() {
  const profilePhoto = getAboutProfilePhoto();
  usePageTitle(
    'About — Gokila P.',
    'Learn about Gokila P., a Computer Science student interested in backend development, databases, APIs, and practical software engineering.'
  );
  return (
    <div className="about-page page-enter">
      <div className="container">
        {/* Intro Editorial Split */}
        <section className="about-hero">
          <div className="about-copy">
            <SectionHeading
              eyebrow="02 / THE PERSON BEHIND THE PROJECTS"
              title="A little about me."
              as="h1"
            />

            <div className="about-prose">
              <p>
                I&rsquo;m a Computer Science and Engineering student who enjoys building software
                and understanding what happens behind the interface. I&rsquo;m particularly
                interested in backend development, databases, APIs and problem solving.
              </p>
              <p>
                I like learning by building. Whether I&rsquo;m exploring a new technology or
                collaborating on a project, I enjoy turning ideas into working applications and
                improving them through practical experience.
              </p>
            </div>

            <div className="about-interests">
              <h2 className="about-sublabel font-mono">AREAS OF INTEREST</h2>
              <ul className="interests-list">
                {interests.map((item) => (
                  <li key={item} className="interest-chip">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="about-personal-note">
              <div className="note-head font-mono">
                <Compass size={14} />
                <span>ALWAYS LEARNING. ALWAYS BUILDING.</span>
              </div>
              <p>
                Most of my curiosity gravitates toward the quiet machinery underneath an interface:
                how data models relate, how APIs validate edge cases, and how small, clean backend
                decisions make applications dependable.
              </p>
            </aside>
          </div>

          <div className="about-portrait-col">
            <figure className="about-portrait-card">
              <img
                src={profilePhoto.src}
                alt="Portrait of Gokila P."
              />
              <figcaption className="about-portrait-meta">
                <div>
                  <strong className="about-portrait-name">Gokila P.</strong>
                  <p className="about-portrait-role">
                    Computer Science Student · Aspiring Backend Developer
                  </p>
                </div>
                <span className="about-portrait-loc font-mono">
                  <MapPin size={13} />
                  Chennai, Tamil Nadu, India
                </span>
              </figcaption>
            </figure>
          </div>
        </section>
      </div>

      {/* Technical Skills */}
      <TechnicalSkills compactPadding noTopBorder />

      {/* Achievements & Recognition */}
      <Achievements noTopBorder />

      <div className="container">
        {/* Practical Experience / Internships */}
        <section className="about-experience">
          <div className="about-exp-header">
            <SectionHeading
              eyebrow="EXPERIENCE"
              title="Practical internships."
              subtitle="Hands-on engineering and data work — select either card to read the full experience overview."
            />
            <Link to="/work" className="btn btn-secondary">
              <span>Explore Projects</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="about-internship-grid">
            {internships.map((item) => (
              <InternshipCard key={item.id} internship={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
