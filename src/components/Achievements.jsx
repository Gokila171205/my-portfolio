import { Trophy, Award, GraduationCap, BadgeCheck } from 'lucide-react';
import { achievements } from '../data/achievements';
import SectionHeading from './SectionHeading';
import './Achievements.css';

const ICON_MAP = {
  trophy: Trophy,
  award: Award,
  graduation: GraduationCap,
  certificate: BadgeCheck,
};

export default function Achievements({ noTopBorder = false }) {
  const featuredItem = achievements.find((item) => item.featured);
  const secondaryItems = achievements.filter((item) => !item.featured);

  return (
    <section
      id="achievements"
      className={`achievements-section ${noTopBorder ? 'no-top-border' : ''}`}
      aria-label="Achievements and Recognition"
    >
      <div className="container">
        <div className="achievements-header">
          <SectionHeading
            eyebrow="ACHIEVEMENTS & RECOGNITION"
            title="Milestones & honors."
            subtitle="Selected academic, scholarship, and hackathon recognitions."
          />
        </div>

        <div className="achievements-layout">
          {featuredItem && (() => {
            const FeaturedIcon = ICON_MAP[featuredItem.icon] || Trophy;
            return (
              <article
                className="achievement-card is-featured"
                data-tone={featuredItem.tone}
              >
                <div className="achievement-featured-main">
                  <div className="achievement-icon-box is-featured" aria-hidden="true">
                    <FeaturedIcon size={24} strokeWidth={1.75} />
                  </div>

                  <div className="achievement-content">
                    <div className="achievement-meta-row">
                      <span className="achievement-recognition-pill font-mono">
                        {featuredItem.recognition}
                      </span>
                    </div>
                    <h3 className="achievement-title">{featuredItem.title}</h3>
                    <p className="achievement-desc">{featuredItem.description}</p>
                  </div>
                </div>
              </article>
            );
          })()}

          <div className="achievements-grid">
            {secondaryItems.map((item) => {
              const Icon = ICON_MAP[item.icon] || Award;
              return (
                <article
                  key={item.id}
                  className="achievement-card"
                  data-tone={item.tone}
                >
                  <div className="achievement-card-top">
                    <div className="achievement-icon-box" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.75} />
                    </div>
                    <span className="achievement-recognition-pill font-mono">
                      {item.recognition}
                    </span>
                  </div>

                  <div className="achievement-content">
                    <span className="achievement-org font-mono">{item.organization}</span>
                    <h3 className="achievement-title">{item.title}</h3>
                    <p className="achievement-desc">{item.description}</p>
                  </div>

                  {item.meta?.length > 0 && (
                    <dl className="achievement-meta-list">
                      {item.meta.map((m) => (
                        <div key={m.label} className="achievement-meta-item">
                          <dt className="font-mono">{m.label}</dt>
                          <dd className="font-mono">{m.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
