import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { User } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CLICommand {
  prompt: string;
  command: string;
  output: string[];
}

const cliCommands: CLICommand[] = [
  {
    prompt: '$',
    command: 'whoami',
    output: ['Timotius Kristafael Harjanto - Backend Developer | Cyber Security | Data Science'],
  },
  {
    prompt: '$',
    command: 'cat summary.txt',
    output: [
      'Web developer with a foundation in cybersecurity and software',
      'development. Pursuing a degree at Universitas Gadjah Mada, focused on',
      'building reliable, secure, data-driven systems.',
    ],
  },
  {
    prompt: '$',
    command: 'experience --recent',
    output: [
      'Back End Developer @ Pusat Pertahanan Siber Indonesia (Dec 2024 - Jan 2025)',
      'Teaching Assistant, Basic Programming @ Universitas Gadjah Mada (2026)',
    ],
  },
  {
    prompt: '$',
    command: 'education',
    output: ['Universitas Gadjah Mada - B.Eng, Information Technology (2022 - 2026)'],
  },
  {
    prompt: '$',
    command: 'location',
    output: ['Surakarta, Central Java, Indonesia'],
  },
  {
    prompt: '$',
    command: 'status',
    output: ['● Online - Ready for new cases'],
  },
];

const ProfileSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const cliRef = useRef<HTMLDivElement>(null);
  const [visibleCommands, setVisibleCommands] = useState<number>(0);
  const [typingCommand, setTypingCommand] = useState<number | null>(null);
  const [typedText, setTypedText] = useState('');
  const [showPhoto, setShowPhoto] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const photo = photoRef.current;
    const cli = cliRef.current;
    if (!section || !photo || !cli) return;

    const triggers: ScrollTrigger[] = [];

    // Photo entrance animation
    const photoTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 60%',
      onEnter: () => {
        gsap.fromTo(photo,
          { opacity: 0, x: -100, scale: 0.8 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.8,
            ease: 'back.out(1.7)',
            onComplete: () => setShowPhoto(true),
          }
        );
      },
      once: true,
    });
    triggers.push(photoTrigger);

    // CLI entrance animation
    const cliTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 50%',
      onEnter: () => {
        gsap.fromTo(cli,
          { opacity: 0, x: 100 },
          { 
            opacity: 1, 
            x: 0, 
            duration: 0.8,
            delay: 0.3,
            ease: 'power3.out',
          }
        );
        
        // Start typing commands
        setTimeout(() => {
          setTypingCommand(0);
        }, 1200);
      },
      once: true,
    });
    triggers.push(cliTrigger);

    return () => {
      triggers.forEach(t => t.kill());
    };
  }, []);

  // Typewriter effect for commands
  useEffect(() => {
    if (typingCommand === null || typingCommand >= cliCommands.length) return;

    const command = cliCommands[typingCommand];
    let charIndex = 0;

    const typeInterval = setInterval(() => {
      if (charIndex <= command.command.length) {
        setTypedText(command.command.substring(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          setVisibleCommands(prev => prev + 1);
          setTypingCommand(null);
          setTypedText('');
          
          // Type next command after delay
          if (typingCommand < cliCommands.length - 1) {
            setTimeout(() => {
              setTypingCommand(typingCommand + 1);
            }, 500);
          }
        }, 300);
      }
    }, 80);

    return () => clearInterval(typeInterval);
  }, [typingCommand]);

  return (
    <div 
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center py-20 px-4 md:pl-56 lg:pl-64"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* ID / Dossier panel - flat, no tilt, corner brackets instead of pins */}
        <div
          ref={photoRef}
          className="relative opacity-0"
        >
          <div className="relative max-w-sm mx-auto bg-black/50 border border-detective-red/30 rounded-sm overflow-hidden">
            {/* Corner brackets */}
            <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-detective-red/60 pointer-events-none z-10" />
            <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-detective-red/60 pointer-events-none z-10" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-detective-red/60 pointer-events-none z-10" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-detective-red/60 pointer-events-none z-10" />

            {/* Photo placeholder */}
            <div className="aspect-[4/5] bg-gradient-to-br from-gray-900 to-black flex items-center justify-center relative overflow-hidden">
              {!showPhoto ? (
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full border-2 border-detective-red flex items-center justify-center mx-auto mb-4">
                    <span className="text-4xl font-mono text-detective-red">?</span>
                  </div>
                  <p className="font-mono text-gray-500 text-sm uppercase tracking-wide">Identity Unknown</p>
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-detective-board to-detective-void">
                  <div className="text-center">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-detective-red to-detective-red-glow flex items-center justify-center mx-auto mb-4 shadow-glow">
                      <User className="w-16 h-16 text-white" />
                    </div>
                    <p className="font-sans text-white text-lg font-bold uppercase">TIMOTIUS K.H.</p>
                    <p className="font-mono text-detective-red-glow text-sm mt-1 uppercase tracking-wide">Backend Developer</p>
                  </div>
                </div>
              )}

              {/* Evidence stamp */}
              <div className="absolute bottom-4 right-4">
                <div className="border border-detective-red/60 text-detective-red-glow px-2 py-1 text-xs font-mono uppercase tracking-wide">
                  EVIDENCE #001
                </div>
              </div>
            </div>

            {/* Caption */}
            <div className="px-4 py-3 border-t border-detective-red/20 text-center">
              <p className="font-mono text-xs tracking-[0.15em] text-gray-300 uppercase">SUBJECT: TIMOTIUS K.H.</p>
              <p className="font-mono text-[10px] text-gray-500 mt-1">CASE FILE: PORTFOLIO-2024</p>
            </div>
          </div>

          {/* Annotation tag, flat - no sticky-note tilt */}
          <div className="absolute -top-3 -right-3 w-32 bg-black/70 border border-detective-red/40 px-3 py-2">
            <p className="font-mono text-[10px] text-gray-300 leading-relaxed">
              &quot;WHO IS HE?&quot;
            </p>
            <p className="font-mono text-[9px] text-gray-500 mt-2">
              — Lead Investigator
            </p>
          </div>
        </div>

        {/* CLI Terminal */}
        <div
          ref={cliRef}
          className="opacity-0 relative"
        >
          <div className="cli-terminal paper-shadow relative">
            {/* Terminal header */}
            <div className="cli-header">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <span className="text-xs text-gray-500 ml-2 font-mono">profile.sh</span>
            </div>
            
            {/* Terminal body */}
            <div className="cli-body min-h-[320px]">
              {/* Completed commands */}
              {cliCommands.slice(0, visibleCommands).map((cmd, index) => (
                <div key={index} className="mb-3">
                  <div className="flex items-center">
                    <span className="cli-prompt mr-2">{cmd.prompt}</span>
                    <span className="cli-command">{cmd.command}</span>
                  </div>
                  {cmd.output.map((line, lineIndex) => (
                    <div key={lineIndex} className="cli-output">
                      {line.startsWith('●') ? (
                        <span className="text-green-400">{line}</span>
                      ) : (
                        line
                      )}
                    </div>
                  ))}
                </div>
              ))}
              
              {/* Currently typing command */}
              {typingCommand !== null && typingCommand < cliCommands.length && (
                <div className="flex items-center">
                  <span className="cli-prompt mr-2">{cliCommands[typingCommand].prompt}</span>
                  <span className="cli-command">{typedText}</span>
                  <span className="cursor ml-0.5" />
                </div>
              )}
              
              {/* Final prompt */}
              {visibleCommands === cliCommands.length && typingCommand === null && (
                <div className="flex items-center mt-4">
                  <span className="cli-prompt mr-2">$</span>
                  <span className="cursor" />
                </div>
              )}
            </div>
          </div>

          {/* A light source sitting below the terminal (not overlapping it),
              its refraction fanning upward into the terminal as a single pie
              of light - like the terminal is an AR hologram projected from
              a small light point underneath it */}
          <div className="relative w-full h-20 pointer-events-none">
            {/* Small bright point - the light source itself */}
            <div
              className="absolute left-1/2 -translate-x-1/2 bottom-2 w-3 h-3 rounded-full animate-pulse"
              style={{
                background: 'rgba(220, 240, 245, 0.95)',
                boxShadow: '0 0 10px 4px rgba(143,193,204,0.9), 0 0 30px 12px rgba(143,193,204,0.5)',
              }}
            />
            {/* Pie-shaped fan of refracted light, widening as it rises - stays
                mostly within the gap, only lightly grazing the terminal's
                bottom edge instead of cutting deep into its interior */}
            <div
              className="absolute left-1/2 -translate-x-1/2 bottom-2 w-full h-24"
              style={{
                clipPath: 'polygon(50% 100%, 0% 0%, 100% 0%)',
                background: 'linear-gradient(to top, rgba(200,235,240,0.4), rgba(143,193,204,0.1) 35%, transparent 65%)',
                filter: 'blur(10px)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSection;
