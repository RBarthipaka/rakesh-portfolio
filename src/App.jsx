import { useEffect, useState } from 'react';
import Capabilities from './components/Capabilities';
import Contact from './components/Contact';
import Experience from './components/Experience';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import ResumeModal from './components/ResumeModal';
import { profile } from './data/portfolioData';

const SECTION_IDS = ['home', 'capabilities', 'projects', 'experience', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollOffset = window.scrollY + 140;
      for (let i = SECTION_IDS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && el.offsetTop <= scrollOffset) {
          setActiveSection(SECTION_IDS[i]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="app-shell">
      <div className="grid-backdrop" aria-hidden="true" />

      <Navbar
        activeSection={activeSection}
        scrolled={scrolled}
        onNavigate={navigateToSection}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="main-content">
        <Hero onNavigate={navigateToSection} onOpenResume={() => setResumeOpen(true)} />
        <Capabilities />
        <Projects />
        <Experience />
        <Contact onOpenResume={() => setResumeOpen(true)} />
      </main>

      <footer className="footer main-content">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </span>
          <span>
            {profile.role} • {profile.location}
          </span>
        </div>
      </footer>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
