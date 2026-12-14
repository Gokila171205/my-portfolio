import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <Link to="/" className="footer-monogram" aria-label="Back to home">
            gp
          </Link>
          <div className="footer-meta">
            <p className="footer-copy">Gokila P. &copy; 2026</p>
            <p className="footer-note">Designed and built with curiosity.</p>
          </div>
        </div>

        <div className="footer-links">
          <a
            href="https://github.com/Gokila171205"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            GitHub
            <ArrowUpRight size={14} strokeWidth={1.75} />
          </a>
          <a
            href="https://linkedin.com/in/gokila-p-793340327"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            LinkedIn
            <ArrowUpRight size={14} strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </footer>
  );
}
