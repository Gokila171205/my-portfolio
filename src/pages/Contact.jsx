import { Github, Linkedin, Code2, ArrowUpRight, MapPin, Mail, Phone } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { usePageTitle } from '../hooks/usePageTitle';
import './Contact.css';

const socialLinks = [
  {
    name: 'GitHub',
    handle: '@Gokila171205',
    url: 'https://github.com/Gokila171205',
    description: 'Source code, backend API architectures, and full-stack builds.',
    cta: 'View Repositories',
    icon: Github,
  },
  {
    name: 'LinkedIn',
    handle: 'gokila-p-793340327',
    url: 'https://linkedin.com/in/gokila-p-793340327',
    description: 'Academic background, internships, and professional updates.',
    cta: 'Connect on LinkedIn',
    icon: Linkedin,
  },
  {
    name: 'LeetCode',
    handle: '@Gokila_P',
    url: 'https://leetcode.com/u/Gokila_P',
    description: 'Data structures, algorithms, and regular problem solving.',
    cta: 'View Profile',
    icon: Code2,
  },
];

export default function Contact() {
  usePageTitle(
    'Contact — Gokila P.',
    'Connect with Gokila P. on GitHub, LinkedIn, and LeetCode.'
  );

  return (
    <div className="contact-page page-enter">
      <div className="container">
        <header className="contact-header">
          <SectionHeading
            eyebrow="03 / SAY HELLO"
            title="Let's connect."
            subtitle="Have an interesting idea, a project to discuss, or an opportunity to collaborate? Reach out through any of the platforms below."
            as="h1"
          />
        </header>

        <section className="contact-cards-grid" aria-label="Developer profiles">
          {socialLinks.map((item, idx) => {
            const Icon = item.icon;
            return (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-profile-card"
              >
                <div className="profile-card-top">
                  <div className="social-card-icon">
                    <Icon size={20} strokeWidth={1.75} />
                  </div>
                  <span className="profile-card-index font-mono">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="profile-card-body">
                  <h2>{item.name}</h2>
                  <p className="social-handle font-mono">{item.handle}</p>
                  <p className="profile-card-desc">{item.description}</p>
                </div>

                <div className="profile-card-foot">
                  <span>{item.cta}</span>
                  <ArrowUpRight size={16} className="social-arrow" />
                </div>
              </a>
            );
          })}
        </section>

        <section className="contact-meta-strip" aria-label="Location and direct details">
          <div className="meta-strip-item">
            <span className="meta-strip-label font-mono">
              <MapPin size={13} />
              LOCATION
            </span>
            <p className="meta-strip-value">Chennai, Tamil Nadu, India</p>
          </div>

          <div className="meta-strip-item">
            <span className="meta-strip-label font-mono">
              <Phone size={13} />
              PHONE
            </span>
            <a href="tel:+917200953821" className="meta-strip-value meta-strip-link font-mono">
              +91 7200953821
            </a>
          </div>

          <div className="meta-strip-item">
            <span className="meta-strip-label font-mono">
              <Mail size={13} />
              EMAIL ADDRESS
            </span>
            <p className="meta-strip-value font-mono">gokilapachaiyappan@gmail.com</p>
          </div>
        </section>
      </div>
    </div>
  );
}
