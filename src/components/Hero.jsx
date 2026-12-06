import { useState } from 'react';
import { ArrowRight, Check, Copy, FileText, MapPin } from 'lucide-react';
import { architectureLayers, profile } from '../data/portfolioData';

export default function Hero({ onNavigate, onOpenResume }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>
                {profile.role} • {profile.experienceSummary} • Covalense Global
              </span>
            </div>

            <div className="hero-subbar">{profile.roleSubtitle}</div>

            <h1 className="hero-title">
              {profile.headlineTop}
              <span className="hero-title-accent">{profile.headlineAccent}</span>
            </h1>

            <p className="hero-summary">{profile.summary}</p>

            <div className="hero-actions">
              <button type="button" className="btn btn-primary" onClick={() => onNavigate('projects')}>
                Explore AI Systems &amp; Case Studies
                <ArrowRight size={15} />
              </button>
              <button type="button" className="btn btn-secondary" onClick={onOpenResume}>
                <FileText size={15} />
                View &amp; Export Resume (PDF)
              </button>
            </div>

            <div className="hero-meta-bar">
              <span className="hero-meta-item">
                <MapPin size={14} />
                {profile.location}
              </span>
              <button type="button" className="copy-email-btn" onClick={handleCopyEmail}>
                {copied ? <Check size={13} color="#10b981" /> : <Copy size={13} />}
                <span>{copied ? 'Copied email' : profile.email}</span>
              </button>
            </div>
          </div>

          <aside className="arch-panel" aria-label="Production AI Agent Blueprint">
            <div className="arch-panel-header">
              <span>PRODUCTION AI AGENT LIFECYCLE</span>
              <div className="arch-panel-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </div>
            <div className="arch-layers">
              {architectureLayers.map((item) => (
                <div key={item.index} className="arch-layer-card">
                  <div className="arch-layer-top">
                    <span className="arch-layer-idx">{item.index}</span>
                    <span className="arch-layer-title">{item.layer}</span>
                  </div>
                  <p className="arch-layer-desc">{item.description}</p>
                  <div className="arch-layer-tags">
                    {item.stack.map((tech) => (
                      <span key={tech} className="mono-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>

        <div className="kpi-grid">
          {profile.highlights.map((item) => (
            <div key={item.label} className="kpi-cell">
              <div className="kpi-label">{item.label}</div>
              <div className="kpi-value">{item.value}</div>
              <div className="kpi-detail">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
