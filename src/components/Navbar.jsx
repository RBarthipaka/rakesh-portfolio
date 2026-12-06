import { useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { profile } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'capabilities', label: 'AI Engineering' },
  { id: 'projects', label: 'Production Systems' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, scrolled, onNavigate, onOpenResume }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (sectionId) => {
    setMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a
          href="#home"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
        >
          <span className="brand-mark">{profile.initials}</span>
          <span className="brand-meta">
            <span className="brand-name">{profile.name}</span>
            <span className="brand-role">{profile.role}</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`nav-link ${activeSection === item.id ? 'nav-link--active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button type="button" className="btn btn-ghost" onClick={onOpenResume}>
            <FileText size={15} />
            Resume
          </button>
          <button type="button" className="btn btn-primary" onClick={() => handleNavClick('contact')}>
            Get in Touch
          </button>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          <div className="mobile-drawer-links">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="mobile-drawer-link"
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              className="btn btn-secondary"
              style={{ marginTop: '8px' }}
              onClick={() => {
                setMenuOpen(false);
                onOpenResume();
              }}
            >
              <FileText size={15} />
              Preview &amp; Export Resume
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
