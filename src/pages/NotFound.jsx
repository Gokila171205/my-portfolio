import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="container page-enter" style={{ paddingBlock: '5rem 3rem', maxWidth: '640px' }}>
      <span className="eyebrow">404 / NOT FOUND</span>
      <h1
        style={{
          fontFamily: 'var(--font-serif)',
          fontWeight: 400,
          fontSize: 'clamp(2.4rem, 5vw, 3.5rem)',
          margin: '0.6rem 0 1rem',
          lineHeight: 1.08,
        }}
      >
        This page doesn&rsquo;t exist.
      </h1>
      <p style={{ color: 'var(--ink-secondary)', marginBottom: '2rem' }}>
        The route you opened isn&rsquo;t part of this portfolio. You can head back home or
        browse the project gallery.
      </p>
      <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
        <Link to="/" className="btn btn-primary">
          <ArrowLeft size={16} />
          <span>Back Home</span>
        </Link>
        <Link to="/work" className="btn btn-secondary">
          <span>View All Work</span>
        </Link>
      </div>
    </div>
  );
}
