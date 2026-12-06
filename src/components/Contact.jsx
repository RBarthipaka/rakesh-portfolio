import { ArrowUpRight, FileText, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Contact({ onOpenResume }) {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-card">
          <div>
            <div className="section-kicker">04 / Contact</div>
            <h2 className="contact-title">Let&apos;s Build Production AI &amp; Full-Stack Systems</h2>
            <p className="contact-desc">
              Available for Senior Full-Stack, GenAI, and AI Systems Engineering discussions. Reach out directly via
              email, phone, or LinkedIn, or export an ATS-ready PDF copy of my resume.
            </p>
            <div className="contact-actions">
              <a href={`mailto:${profile.email}`} className="btn btn-primary">
                <Mail size={15} />
                Email Me
              </a>
              <button type="button" className="btn btn-secondary" onClick={onOpenResume}>
                <FileText size={15} />
                Export Resume (PDF)
              </button>
            </div>
          </div>

          <div className="contact-details">
            <a href={`mailto:${profile.email}`} className="contact-item">
              <span className="contact-item-left">
                <Mail size={16} color="#818cf8" />
                <span>{profile.email}</span>
              </span>
              <span className="contact-item-label">EMAIL</span>
            </a>

            <a href={profile.phoneHref} className="contact-item">
              <span className="contact-item-left">
                <Phone size={16} color="#818cf8" />
                <span>{profile.phone}</span>
              </span>
              <span className="contact-item-label">PHONE</span>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <span className="contact-item-left">
                <Linkedin size={16} color="#818cf8" />
                <span>linkedin.com/in/rakesh-barthipaka</span>
              </span>
              <ArrowUpRight size={15} />
            </a>

            <div className="contact-item">
              <span className="contact-item-left">
                <MapPin size={16} color="#22d3ee" />
                <span>{profile.location}</span>
              </span>
              <span className="contact-item-label">LOCATION</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
