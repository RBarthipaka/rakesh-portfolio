import { capabilityPillars, techStackGroups } from '../data/portfolioData';

export default function Capabilities() {
  return (
    <section id="capabilities" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">01 / Engineering Capabilities</div>
          <h2 className="section-title">Full-Lifecycle Ownership from UI to AI Orchestration</h2>
          <p className="section-subtitle">
            Focused on reliable, maintainable systems—connecting real-time React applications, stateful LLM &amp; RAG
            pipelines, relational database performance, and containerized delivery.
          </p>
        </div>

        <div className="pillars-grid">
          {capabilityPillars.map((pillar) => (
            <article key={pillar.id} className="pillar-card">
              <div className="pillar-tag">{pillar.tag}</div>
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-desc">{pillar.description}</p>
              <ul className="pillar-list">
                {pillar.deliverables.map((item) => (
                  <li key={item}>
                    <span className="pillar-bullet" aria-hidden="true">
                      &gt;
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="stack-panel">
          <h3 className="stack-panel-title">Production Technology Matrix</h3>
          <div className="stack-rows">
            {techStackGroups.map((group) => (
              <div key={group.category} className="stack-row">
                <div className="stack-category">{group.category}</div>
                <div className="stack-items">
                  {group.items.map((tech) => (
                    <span key={tech} className="mono-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
