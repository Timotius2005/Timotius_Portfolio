import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import AccessTerminal from './sections/AccessTerminal';
import AmberCascades from './sections/AmberCascades';
import Fog from './sections/Fog';
import Fireflies from './sections/Fireflies';
import DetectiveBoard from './sections/DetectiveBoard';
import ProfileSection from './sections/ProfileSection';
import ExperienceSection from './sections/ExperienceSection';
import TechStackSection from './sections/TechStackSection';
import ProjectSection from './sections/ProjectSection';
import CertificationsSection from './sections/CertificationsSection';
import ContactSection from './sections/ContactSection';
import CaseClosed from './sections/CaseClosed';

import './App.css';

gsap.registerPlugin(ScrollTrigger);

const navItems = [
  { id: 'profile', label: 'PROFILE' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'techstack', label: 'TECH STACK' },
  { id: 'projects', label: 'FIELD OPERATIONS' },
  { id: 'certifications', label: 'CERTIFICATIONS' },
  { id: 'contact', label: 'CONTACT' },
];

function App() {
  const [accessGranted, setAccessGranted] = useState(false);
  const [showTerminal, setShowTerminal] = useState(true);
  const [activeSection, setActiveSection] = useState('profile');
  const [showNav, setShowNav] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Handle access code entry
  const handleAccessGranted = () => {
    setAccessGranted(true);
    
    // Glitch transition effect
    const tl = gsap.timeline({
      onComplete: () => {
        setShowTerminal(false);
      }
    });

    tl.to('.terminal-container', {
      opacity: 0,
      filter: 'blur(20px)',
      duration: 0.5,
      ease: 'power2.inOut',
    });
  };

  // Spotlight cursor effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Scroll-spy: highlight whichever section is currently in view
  useEffect(() => {
    if (!accessGranted) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );

    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [accessGranted]);

  // Hide the nav menu while the landing title screen is in view - it only
  // appears once you've scrolled into the actual sections
  useEffect(() => {
    if (!accessGranted) return;

    const landingEl = document.getElementById('landing');
    if (!landingEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => setShowNav(!entry.isIntersecting),
      { threshold: 0.4 }
    );
    observer.observe(landingEl);

    return () => observer.disconnect();
  }, [accessGranted]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) lenisRef.current?.scrollTo(el, { duration: 1.4 });
  };

  return (
    <div ref={mainRef} className="relative min-h-screen bg-detective-void">
      {/* Noise overlay */}
      <div className="noise-overlay" />
      
      {/* Spotlight effect */}
      <div 
        className="fixed inset-0 pointer-events-none z-[5] spotlight opacity-50"
        style={{ 
          background: `radial-gradient(circle 400px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(79, 118, 128, 0.08), transparent 60%)`
        }}
      />

      {/* Access Terminal */}
      {showTerminal && (
        <AccessTerminal 
          onAccessGranted={handleAccessGranted}
          isVisible={!accessGranted}
        />
      )}

      {/* Main Content - Only show after access granted */}
      {accessGranted && (
        <div className="relative">
          {/* Persistent rain background behind every section (not the intro terminal) */}
          <AmberCascades />

          {/* Drifting fog banks, between the rain and the fire sparks */}
          <Fog />

          {/* Persistent fire-spark layer behind every section (not the intro terminal) */}
          <Fireflies />

          {/* Persistent left-side game-menu navigation, RE4-style - hidden
              while the landing title screen is in view */}
          <nav
            className={`hidden md:flex fixed left-12 lg:left-20 top-1/2 -translate-y-1/2 z-30 flex-col gap-5 font-sans transition-opacity duration-500 ${
              showNav ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            {navItems.map(({ id, label }) => {
              const isActive = activeSection === id;
              return (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`text-left uppercase tracking-wide transition-all duration-300 ${
                    isActive ? 'text-white text-xl font-bold' : 'text-gray-500 text-base font-normal hover:text-gray-300'
                  }`}
                  style={{ textShadow: '0 2px 12px rgba(0,0,0,0.85)' }}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          {/* Detective Board landing page - first full screen, then scrolls away */}
          <section id="landing">
            <DetectiveBoard />
          </section>

          {/* Profile Section */}
          <section className="min-h-screen relative" id="profile">
            <ProfileSection />
          </section>

          {/* Experience Section */}
          <section className="min-h-screen relative" id="experience">
            <ExperienceSection />
          </section>

          {/* Tech Stack Section */}
          <section className="min-h-screen relative" id="techstack">
            <TechStackSection />
          </section>

          {/* Projects Section */}
          <section className="min-h-screen relative" id="projects">
            <ProjectSection />
          </section>

          {/* Certifications Section */}
          <section className="min-h-screen relative" id="certifications">
            <CertificationsSection />
          </section>

          {/* Contact Section */}
          <section className="min-h-screen relative" id="contact">
            <ContactSection />
          </section>

          {/* Case Closed Footer */}
          <section className="min-h-[50vh] relative" id="footer">
            <CaseClosed />
          </section>
        </div>
      )}
    </div>
  );
}

export default App;
