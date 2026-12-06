import { capabilityPillars, productionRigorPillars, techStackGroups } from '../data/portfolioData';

export default function Capabilities() {
  return (
    <section id="capabilities" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">01 / Engineering Rigor &amp; Capabilities</div>
          <h2 className="section-title">From Problem Definition to Production Reliability</h2>
          <p className="section-subtitle">
            Taking AI agents beyond prototypes—combining LangGraph supervisor graphs, FastMCP tool servers,
            DeepEval regression suites, Langfuse telemetry, and multi-tenant security guardrails.
          </p>
        </div>

        <div className="rigor-grid">
          {productionRigorPillars.map((item) => (
            <article key={item.id} className="rigor-card">
              <span className="rigor-metric">{item.metric}</span>
              <h3 className="rigor-title">{item.title}</h3>
              <p className="rigor-desc">{item.description}</p>
            </article>
          ))}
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
          <h3 className="stack-panel-title">Technical Stack Matrix</h3>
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
