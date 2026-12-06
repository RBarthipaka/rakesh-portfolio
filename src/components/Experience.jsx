import { education, experience } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">03 / Career &amp; Credentials</div>
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle">
            3+ years building production AI agent systems, LangGraph &amp; FastMCP orchestrators, RAG pipelines,
            automated evaluation suites, and scalable FastAPI services at Covalense Global.
          </p>
        </div>

        <div className="timeline">
          {experience.map((job) => (
            <article key={`${job.company}-${job.period}`} className="exp-card">
              <div className="exp-header">
                <div>
                  <div className="exp-role-row">
                    <h3 className="exp-role">{job.role}</h3>
                    {job.current && <span className="exp-badge">Current</span>}
                  </div>
                  <p className="exp-company">{job.company}</p>
                </div>

                <div className="exp-time-loc">
                  <div>{job.period}</div>
                  <div>{job.location}</div>
                </div>
              </div>

              <p className="exp-summary">{job.summary}</p>

              <ul className="exp-list">
                {job.achievements.map((item) => (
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

        {education.map((edu) => (
          <div key={edu.degree} className="edu-bar">
            <div>
              <div className="edu-label">Education</div>
              <h3 className="edu-degree">{edu.degree}</h3>
              <p className="edu-inst">
                {edu.institution} • {edu.location}
              </p>
            </div>
            <div className="edu-period">{edu.period}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
