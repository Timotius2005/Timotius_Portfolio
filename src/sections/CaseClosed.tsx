import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Ink-splatter dots radiate out from the stamp on click, each with its own
// angle/distance/size so the burst reads as irregular ink, not a neat ring.
const splatDots = [
  { x: -46, y: -18, size: 7 }, { x: 40, y: -30, size: 5 }, { x: -30, y: 30, size: 6 },
  { x: 50, y: 14, size: 8 }, { x: 6, y: -42, size: 5 }, { x: -8, y: 42, size: 6 },
];

const CaseClosed = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stampRef = useRef<HTMLDivElement>(null);
  const dossierRef = useRef<HTMLDivElement>(null);
  const splatRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [showStamp, setShowStamp] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const stamp = stampRef.current;
    const dossier = dossierRef.current;
    if (!section || !stamp || !dossier) return;

    const triggers: ScrollTrigger[] = [];

    // Dossier lines stagger in first, then the stamp slams down on top
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 70%',
      onEnter: () => {
        gsap.fromTo(dossier.querySelectorAll('.dossier-line'),
          { opacity: 0, x: -16 },
          { opacity: 1, x: 0, duration: 0.4, stagger: 0.12, ease: 'power2.out' }
        );

        setTimeout(() => {
          setShowStamp(true);
          gsap.fromTo(stamp,
            { opacity: 0, scale: 3, rotation: -30 },
            { opacity: 0.9, scale: 1, rotation: -10, duration: 0.5, ease: 'back.out(1.7)' }
          );
        }, 600);
      },
      once: true,
    });
    triggers.push(trigger);

    return () => {
      triggers.forEach(t => t.kill());
    };
  }, []);

  // Click the stamp to re-slam it - a quick wobble plus a burst of ink dots
  const handleStampClick = () => {
    if (!stampRef.current) return;

    gsap.timeline()
      .to(stampRef.current, { scale: 1.5, rotation: -26, opacity: 1, duration: 0.08, ease: 'power1.out' })
      .to(stampRef.current, { scale: 0.92, rotation: -4, duration: 0.12, ease: 'power2.out' })
      .to(stampRef.current, { scale: 1.06, rotation: -13, duration: 0.1 })
      .to(stampRef.current, { scale: 1, rotation: -10, duration: 0.35, ease: 'elastic.out(1, 0.5)' });

    splatRefs.current.forEach((el, i) => {
      if (!el) return;
      const dot = splatDots[i];
      gsap.fromTo(el,
        { opacity: 0.9, scale: 0, x: 0, y: 0 },
        { opacity: 0, scale: 1, x: dot.x, y: dot.y, duration: 0.55, ease: 'power2.out' }
      );
    });
  };

  return (
    <div
      ref={sectionRef}
      className="min-h-[50vh] flex flex-col items-center justify-center py-20 px-4 relative md:pl-56 lg:pl-64"
    >
      {/* Thank you message */}
      <div className="text-center mb-8">
        <h2
          className="font-sans text-2xl md:text-3xl font-bold tracking-wide text-white uppercase mb-4"
          style={{ textShadow: '0 2px 24px rgba(0,0,0,0.9)' }}
        >
          <span className="text-red-600">T</span>hanks for{' '}
          <span className="text-red-600">V</span>isiting
        </h2>
        <div className="flex items-center justify-center gap-2 mb-10">
          <span className="h-px w-12 bg-detective-red/60" />
          <span className="w-1.5 h-1.5 rotate-45 bg-detective-red" />
          <span className="h-px w-12 bg-detective-red/60" />
        </div>

        {/* Closing dossier - a case file page, torn at the bottom, stamped shut */}
        <div className="relative max-w-md mx-auto">
          {/* Manila folder tab */}
          <div
            className="absolute -top-5 left-6 px-4 py-1.5 rounded-t-md text-[10px] font-typewriter tracking-[0.2em] uppercase z-10"
            style={{ background: 'linear-gradient(135deg, #5a4632, #3d2f20)', color: '#e8dcc8' }}
          >
            Case #Portfolio-2026
          </div>

          {/* Dossier page */}
          <div
            ref={dossierRef}
            className="paper-grain dossier-page relative bg-black/60 border border-detective-red/30 rounded-t-sm p-6 pt-8 pb-10 text-left"
            style={{ backdropFilter: 'blur(4px)' }}
          >
            <div className="space-y-3 font-typewriter text-sm text-gray-300 relative">
              <p className="dossier-line opacity-0">
                INVESTIGATION STATUS:{' '}
                <span className="text-detective-red-glow font-bold">CLOSED</span>
              </p>
              <p className="dossier-line opacity-0 flex items-center gap-2 flex-wrap">
                FIELD OPS RESOLVED: <span className="text-detective-red-glow font-bold">6</span>
                <span className="redacted-bar w-16" />
              </p>
              <p className="dossier-line opacity-0 flex items-center gap-2 flex-wrap">
                CREDENTIALS VERIFIED: <span className="text-detective-red-glow font-bold">12</span>
              </p>
              <p className="dossier-line opacity-0 flex items-center gap-2 flex-wrap">
                SUBJECT LOCATION: <span className="redacted-bar w-24" />, Indonesia
              </p>
              <p className="dossier-line opacity-0">
                CLEARANCE FOR CONTACT:{' '}
                <span className="text-detective-red-glow font-bold">GRANTED</span>
              </p>
            </div>
          </div>

          {/* Stamp, physically pressed onto the dossier's corner */}
          <div
            ref={stampRef}
            onClick={handleStampClick}
            className={`case-stamp absolute -top-6 -right-4 md:-right-10 opacity-0 cursor-pointer select-none z-20 ${showStamp ? '' : 'hidden'}`}
            style={{ fontSize: '1.3rem', padding: '0.35rem 1rem' }}
          >
            CASE CLOSED
            {splatDots.map((dot, i) => (
              <span
                key={i}
                ref={(el) => { splatRefs.current[i] = el; }}
                className="absolute top-1/2 left-1/2 rounded-full pointer-events-none opacity-0"
                style={{ width: dot.size, height: dot.size, marginLeft: -dot.size / 2, marginTop: -dot.size / 2, background: '#4F7680' }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Footer info */}
      <div className="flex flex-col items-center gap-4 mt-4">
        {/* Evidence tag */}
        <div className="flex items-center gap-2 text-xs font-typewriter text-gray-500">
          <span>CASE FILE: PORTFOLIO-2026</span>
          <span className="text-detective-red">|</span>
          <span>STATUS: COMPLETE</span>
        </div>

        <a
          href={`${import.meta.env.BASE_URL}Profile.pdf`}
          download
          className="inline-flex items-center gap-2 border border-detective-red/40 px-4 py-2 text-xs font-mono uppercase text-detective-red-glow hover:bg-detective-red/10 transition-colors"
        >
          <Download className="w-4 h-4" />
          Download Profile
        </a>

        {/* Made with love */}
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>Made with</span>
          <Heart className="w-4 h-4 text-detective-red fill-detective-red" />
          <span>by Timotius Kristafael H</span>
        </div>

        {/* Copyright */}
        <div className="text-xs text-gray-500 mt-4">
          © {new Date().getFullYear()} Timotius Kristafael Harjanto. All rights reserved.
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-8 left-8 opacity-20">
        <svg width="80" height="80" viewBox="0 0 80 80" className="text-detective-red">
          <circle cx="40" cy="40" r="35" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="5,5" />
          <text x="40" y="45" textAnchor="middle" className="font-typewriter text-[10px]" fill="currentColor">
            TOP SECRET
          </text>
        </svg>
      </div>

      <div className="absolute bottom-8 right-8 opacity-20">
        <svg width="60" height="60" viewBox="0 0 60 60" className="text-detective-red">
          <rect x="5" y="5" width="50" height="50" stroke="currentColor" strokeWidth="2" fill="none" />
          <line x1="5" y1="5" x2="55" y2="55" stroke="currentColor" strokeWidth="1" />
          <line x1="55" y1="5" x2="5" y2="55" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>
    </div>
  );
};

export default CaseClosed;
