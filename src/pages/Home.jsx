import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MapPin, Terminal, Compass } from 'lucide-react';
import { featuredProjects, otherProjects } from '../data/projects';
import { internships } from '../data/internships';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import InternshipCard from '../components/InternshipCard';
import TechnicalSkills from '../components/TechnicalSkills';
import Achievements from '../components/Achievements';
import { getAboutProfilePhoto } from '../utils/profilePhoto';
import { usePageTitle } from '../hooks/usePageTitle';
import './Home.css';

const homeInterests = [
  'Backend Development',
  'Software Engineering',
  'REST APIs',
  'Databases',
  'Problem Solving',
  'Cybersecurity',
  'Building Practical Applications',
];

export default function Home() {
  const profilePhoto = getAboutProfilePhoto();
  usePageTitle(
    'Gokila P. — Developer Portfolio',
    'Backend-minded, curiosity-driven Computer Science student building practical software, REST APIs, databases, and full-stack applications.'
  );
  return (
    <div className="home-page page-enter">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-tagline font-mono">
              BACKEND-MINDED. CURIOSITY-DRIVEN.
            </p>

            <h1 className="hero-title">
              Hi, I&rsquo;m <span className="hero-name-serif">Gokila.</span>
            </h1>

            <p className="hero-role">
              Computer Science Student <span aria-hidden="true">·</span> Aspiring Backend Developer
            </p>

            <p className="hero-intro">
              &ldquo;I enjoy turning ideas into practical software, exploring how systems
              work behind the scenes, and building applications that solve real problems.&rdquo;
            </p>

            <div className="hero-actions">
              <a href="#selected-work" className="btn btn-primary">
                <span>Explore My Work</span>
                <ArrowRight size={16} strokeWidth={1.75} />
              </a>
              <Link to="/contact" className="btn btn-secondary">
                <span>Get in Touch</span>
              </Link>
            </div>

            <div className="hero-foot">
              <div className="hero-social">
                <a
                  href="https://github.com/Gokila171205"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-link"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href="https://linkedin.com/in/gokila-p-793340327"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-link"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href="https://leetcode.com/u/Gokila_P"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-link"
                >
                  <span>LeetCode</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>

              <p className="hero-motto font-mono">
                <span className="hero-monogram font-serif">gp</span>
                <span>Always learning. Always building.</span>
              </p>
            </div>
          </div>

          {/* Curated Portrait Frame + Subtle Backend System Note */}
          <aside className="hero-visual" aria-label="Developer profile and system motif">
            <div className="portrait-frame">
              <img
                src={profilePhoto.src}
                alt="Portrait of Gokila P."
                className="portrait-image"
              />
              <div className="portrait-caption">
                <span className="portrait-name">Gokila P.</span>
                <span className="portrait-loc font-mono">
                  <MapPin size={12} />
                  Chennai, India
                </span>
              </div>
            </div>

            <div className="system-motif" aria-hidden="true">
              <div className="system-motif-head font-mono">
                <Terminal size={13} />
                <span>request lifecycle</span>
              </div>
              <div className="system-motif-flow font-mono">
                <span>client</span>
                <span className="motif-arrow">&rarr;</span>
                <span>api</span>
                <span className="motif-arrow">&rarr;</span>
                <span>auth / rules</span>
                <span className="motif-arrow">&rarr;</span>
                <span>db</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 1. About Me */}
      <section id="about-me" className="home-section home-section-tinted home-about-band">
        <div className="container">
          <div className="about-preview-grid">
            <div className="about-preview-copy">
              <SectionHeading
                eyebrow="01 / THE PERSON BEHIND THE PROJECTS"
                title="A little about me."
              />
              <p className="about-preview-text">
                I&rsquo;m a Computer Science and Engineering student who enjoys building
                software and understanding what happens behind the interface. I&rsquo;m
                particularly interested in backend development, databases, APIs and problem solving.
              </p>
              <p className="about-preview-text">
                I like learning by building. Whether I&rsquo;m exploring a new technology or
                collaborating on a project, I enjoy turning ideas into working applications
                and improving them through practical experience.
              </p>
              <Link to="/about" className="btn btn-secondary about-more-btn">
                <span>Read More About Me</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="about-preview-aside">
              <div className="home-interests-card">
                <span className="font-mono archive-label">AREAS OF INTEREST</span>
                <ul className="home-interests-list">
                  {homeInterests.map((item) => (
                    <li key={item} className="home-interest-chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="home-about-note">
                <div className="home-note-head font-mono">
                  <Compass size={14} />
                  <span>ALWAYS LEARNING. ALWAYS BUILDING.</span>
                </div>
                <p>
                  Focused on clean API design, dependable data modeling, and turning real
                  operational workflows into clear software.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Technical Skills */}
      <TechnicalSkills noTopBorder />

      {/* 3. Achievements & Recognition */}
      <Achievements />

      {/* 4. Projects */}
      <section id="selected-work" className="home-section">
        <div className="container">
          <div className="section-top-row">
            <SectionHeading
              eyebrow="02 / SELECTED WORK"
              title="A few things I've built & explored."
              subtitle="A collection of things I've built, explored and contributed to."
            />
            <Link to="/work" className="section-view-all font-mono">
              <span>All 9 projects</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="featured-gallery">
            {featuredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                variant={idx === 0 || idx === 3 ? 'featured-wide' : 'featured'}
                index={idx}
              />
            ))}
          </div>

          <div className="archive-subsection">
            <div className="archive-subhead">
              <span className="font-mono archive-label">MORE PROJECTS &amp; COLLABORATIONS</span>
              <span className="archive-rule" aria-hidden="true" />
            </div>

            <div className="compact-gallery">
              {otherProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  variant="compact"
                  index={featuredProjects.length + idx}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Experience */}
      <section id="experience" className="home-section home-section-tinted">
        <div className="container">
          <div className="section-top-row">
            <SectionHeading
              eyebrow="03 / EXPERIENCE"
              title="Practical internships."
              subtitle="Hands-on engineering and data work — select either card to view full details."
            />
          </div>

          <div className="experience-grid">
            {internships.map((item) => (
              <InternshipCard key={item.id} internship={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contact */}
      <section id="contact" className="home-section">
        <div className="container">
          <div className="contact-banner">
            <div className="contact-banner-copy">
              <SectionHeading
                eyebrow="04 / SAY HELLO"
                title="Let's connect."
                subtitle="Have an interesting idea, a project to discuss, or an opportunity to collaborate? I'd love to hear from you."
              />
            </div>

            <div className="contact-banner-actions">
              <a
                href="https://github.com/Gokila171205"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <span>GitHub</span>
                <ArrowUpRight size={15} />
              </a>
              <a
                href="https://linkedin.com/in/gokila-p-793340327"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={15} />
              </a>
              <Link to="/contact" className="btn btn-secondary">
                <span>All Contact Links</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
