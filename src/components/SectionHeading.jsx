import './SectionHeading.css';

export default function SectionHeading({ eyebrow, title, subtitle, as: Tag = 'h2' }) {
  return (
    <div className="section-heading">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Tag className="section-title">{title}</Tag>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}

