import { useEffect, useState } from 'react';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import { projects } from '../data/portfolioData';

const CATEGORIES = ['All', 'Multi-Agent & MCP', 'RAG & Conversational BI', 'NLP & Matching'];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.categories.includes(selectedCategory));

  useEffect(() => {
    if (!activeProject) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">02 / Systems &amp; Case Studies</div>
          <h2 className="section-title">Production AI &amp; Multi-Agent Systems</h2>
          <p className="section-subtitle">
            Real-world enterprise agent architectures spanning LangGraph supervisor orchestration, FastMCP tool
            servers, self-healing text-to-SQL, hybrid Qdrant + BM25 retrieval, and conversational BI.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by domain">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={`filter-tab ${selectedCategory === category ? 'filter-tab--active' : ''}`}
            >
              {category} (
              {category === 'All'
                ? projects.length
                : projects.filter((p) => p.categories.includes(category)).length}
              )
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-meta">
                <span className="project-domain">{project.domain}</span>
                {project.impactMetric && (
                  <span className="project-impact-pill">{project.impactMetric}</span>
                )}
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-summary">{project.summary}</p>

              <ul className="project-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>
                    <span className="pillar-bullet" aria-hidden="true">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="project-footer">
                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech} className="mono-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  className="project-inspect-btn"
                  onClick={() => setActiveProject(project)}
                >
                  <Layers size={14} />
                  Inspect Architecture
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setActiveProject(null);
            }
          }}
        >
          <div className="modal-card">
            <div className="modal-header">
              <div>
                <div className="project-domain" style={{ marginBottom: '6px' }}>
                  {activeProject.domain} • {activeProject.company}
                </div>
                <h3 id="project-modal-title" className="project-title" style={{ margin: 0 }}>
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close architecture modal"
                onClick={() => setActiveProject(null)}
              >
                <X size={16} />
              </button>
            </div>

            <div className="modal-section-label" style={{ marginTop: 0 }}>
              Problem &amp; Engineering Scope
            </div>
            <p className="pillar-desc" style={{ marginBottom: 0 }}>
              {activeProject.architecture.scope}
            </p>

            <div className="modal-section-label">System Data &amp; Execution Flow</div>
            <div className="arch-flow-box">{activeProject.architecture.flow}</div>

            <div className="modal-section-label">Key Architectural Decisions</div>
            <ul className="pillar-list" style={{ borderTop: 'none', paddingTop: 0 }}>
              {activeProject.architecture.decisions.map((decision) => (
                <li key={decision}>
                  <span className="pillar-bullet" aria-hidden="true">
                    &gt;
                  </span>
                  <span>{decision}</span>
                </li>
              ))}
            </ul>

            <div className="modal-section-label">Core Stack</div>
            <div className="project-tech">
              {activeProject.tech.map((tech) => (
                <span key={tech} className="mono-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
