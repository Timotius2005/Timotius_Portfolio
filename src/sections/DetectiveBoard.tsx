import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const DetectiveBoard = () => {
  const boardRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const board = boardRef.current;
    const title = titleRef.current;
    if (!board || !title) return;

    // Title entrance animation
    gsap.fromTo(title,
      { opacity: 0, y: 30, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.2,
        delay: 0.5,
        ease: 'power3.out',
      }
    );

    // Parallax effect on scroll
    const triggers: ScrollTrigger[] = [];

    const st = ScrollTrigger.create({
      trigger: board,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        gsap.to(board, {
          y: self.progress * 100,
          duration: 0.1,
        });
      },
    });
    triggers.push(st);

    return () => {
      triggers.forEach(t => t.kill());
    };
  }, []);

  return (
    <div
      ref={boardRef}
      className="relative w-full min-h-screen z-0 overflow-hidden"
    >
      {/* Hero title - transparent over the rain/sparks, RE4 menu-screen style */}
      <div className="absolute inset-0 flex items-center justify-center px-4 z-10">
        <div ref={titleRef} className="text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-detective-red" />
            <span className="font-mono text-xs tracking-[0.3em] text-detective-red uppercase">
              Personnel File
            </span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-detective-red" />
          </div>
          <h1
            className="mx-auto max-w-[350px] font-sans text-4xl sm:text-5xl md:text-7xl leading-[1.05] font-bold tracking-normal text-white uppercase md:max-w-none md:whitespace-nowrap"
            style={{ textShadow: '0 4px 30px rgba(0,0,0,0.9)' }}
          >
            <span className="text-red-600">T</span>imotius<br className="md:hidden" />{' '}
            <span className="text-red-600">K</span>ristafael Harjanto
          </h1>
          <div className="flex items-center justify-center gap-2 mt-6 mb-4">
            <span className="h-px w-20 bg-detective-red/60" />
            <span className="w-1.5 h-1.5 rotate-45 bg-detective-red" />
            <span className="h-px w-20 bg-detective-red/60" />
          </div>
          <p className="font-mono text-sm md:text-base text-gray-300 tracking-[0.15em] uppercase">
            Backend · Security · Data
          </p>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="font-mono text-[11px] tracking-[0.25em] text-gray-400 uppercase">
          Scroll to begin
        </span>
        <ChevronDown className="w-4 h-4 text-gray-400 animate-bounce" />
      </div>
    </div>
  );
};

export default DetectiveBoard;
