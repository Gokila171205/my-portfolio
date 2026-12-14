import { ArrowRight, ArrowDown } from 'lucide-react';
import './ArchitectureDiagram.css';

/**
 * Renders a layered architecture diagram tailored to each project's real system flow.
 * `stages` is an array of { title, subtitle, nodes: string[], branches?: { title, detail }[] }.
 */
export default function ArchitectureDiagram({ architecture }) {
  if (!architecture || !architecture.stages?.length) return null;

  return (
    <div className="arch-diagram" role="region" aria-label="System architecture diagram">
      <div className="arch-stages">
        {architecture.stages.map((stage, idx) => (
          <div key={stage.title} className="arch-stage-group">
            <div className="arch-stage-card">
              <div className="arch-stage-head">
                <span className="arch-stage-step font-mono">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <h4 className="arch-stage-title">{stage.title}</h4>
                  {stage.subtitle && (
                    <p className="arch-stage-sub font-mono">{stage.subtitle}</p>
                  )}
                </div>
              </div>

              {stage.nodes?.length > 0 && (
                <ul className="arch-node-list">
                  {stage.nodes.map((node) => (
                    <li key={node} className="arch-node-pill font-mono">
                      {node}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {idx < architecture.stages.length - 1 && (
              <div className="arch-connector" aria-hidden="true">
                <ArrowRight size={16} className="arch-arrow-desktop" />
                <ArrowDown size={16} className="arch-arrow-mobile" />
              </div>
            )}
          </div>
        ))}
      </div>

      {architecture.flowNote && (
        <p className="arch-flow-note font-mono">{architecture.flowNote}</p>
      )}
    </div>
  );
}
