import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { education, experience, profile, projects, techStackGroups } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-card resume-modal-card">
        <div className="modal-header no-print">
          <div>
            <div className="project-domain" style={{ marginBottom: '4px' }}>
              ATS-FRIENDLY RESUME PREVIEW
            </div>
            <h3 id="resume-modal-title" className="project-title" style={{ margin: 0 }}>
              {profile.name} — {profile.role}
            </h3>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button type="button" className="btn btn-primary" onClick={() => window.print()}>
              <Printer size={15} />
              Print / Save PDF
            </button>
            <button
              type="button"
              className="modal-close"
              aria-label="Close resume modal"
              onClick={onClose}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="resume-paper">
          <h1>{profile.name}</h1>
          <p className="resume-sub">
            {profile.role} | {profile.roleSubtitle}
          </p>
          <div className="resume-contact-line">
            {profile.location} | {profile.phone} | {profile.email} | linkedin.com/in/rakesh-barthipaka-847119239
          </div>

          <h2>Professional Summary</h2>
          <p>{profile.summary}</p>

          <h2>Technical Skills</h2>
          <ul>
            {techStackGroups.map((group) => (
              <li key={group.category}>
                <strong>{group.category}:</strong> {group.items.join(', ')}
              </li>
            ))}
          </ul>

          <h2>Work Experience</h2>
          {experience.map((job) => (
            <div key={`${job.company}-${job.period}`}>
              <div className="resume-job-head">
                <span>
                  {job.role} | {job.company}
                </span>
                <span>
                  {job.period} | {job.location}
                </span>
              </div>
              <ul>
                {job.achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}

          <h2>Projects</h2>
          {projects.map((proj) => (
            <div key={proj.id} style={{ marginBottom: '10px' }}>
              <div className="resume-job-head" style={{ marginTop: '6px' }}>
                <span>{proj.title}</span>
              </div>
              <p style={{ margin: '2px 0 4px', fontSize: '12px', color: '#334155' }}>
                <strong>Tech Stack:</strong> {proj.tech.join(', ')}
              </p>
              <ul style={{ marginTop: '2px' }}>
                <li>{proj.summary}</li>
              </ul>
            </div>
          ))}

          <h2>Education &amp; Languages</h2>
          {education.map((edu) => (
            <p key={edu.degree} style={{ margin: '4px 0' }}>
              <strong>{edu.degree}</strong>, {edu.institution} ({edu.period})
            </p>
          ))}
          <p style={{ margin: '4px 0 0' }}>
            <strong>Languages:</strong> {profile.languages}
          </p>
        </div>
      </div>
    </div>
  );
}
