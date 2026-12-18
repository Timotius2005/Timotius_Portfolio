import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import IdleScanScene from './IdleScanScene';

const INTRO_TEXT = `DETECTIVE DATABASE v2.5
ACCESS RESTRICTED`;

const IDLE_TIMEOUT_MS = 15000;

interface AccessTerminalProps {
  onAccessGranted: () => void;
  isVisible: boolean;
}

// Thin, irregularly-spaced scan-line slivers instead of one solid band -
// each gets a slight animation delay so they don't all move in lockstep
const glitchBars = [
  { offset: 0, height: 2, delay: 0 },
  { offset: 5, height: 2, delay: 0.06 },
  { offset: 10, height: 1, delay: 0.12 },
  { offset: 14, height: 3, delay: 0.03 },
  { offset: 20, height: 2, delay: 0.09 },
];

const AccessTerminal = ({ onAccessGranted, isVisible }: AccessTerminalProps) => {
  const [displayText, setDisplayText] = useState('');
  const [accessGrantedMessage, setAccessGrantedMessage] = useState(false);
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const [idleSceneActive, setIdleSceneActive] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const grantedRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);

  // Typewriter effect for intro
  useEffect(() => {
    if (!isVisible) return;
    
    const lines = INTRO_TEXT.split('\n');
    let currentLine = 0;
    let currentChar = 0;

    const typeInterval = setInterval(() => {
      if (currentLine < lines.length) {
        const line = lines[currentLine];
        if (currentChar < line.length) {
          setDisplayText(prev => {
            const existingLines = prev.split('\n');
            if (existingLines.length <= currentLine) {
              return prev + line[currentChar];
            }
            existingLines[currentLine] = line.substring(0, currentChar + 1);
            return existingLines.join('\n');
          });
          currentChar++;
        } else {
          currentLine++;
          currentChar = 0;
          if (currentLine < lines.length) {
            setDisplayText(prev => prev + '\n');
          }
        }
      } else {
        clearInterval(typeInterval);
        setIsTypingComplete(true);
        setTimeout(() => setShowInput(true), 300);
      }
    }, 50);

    return () => clearInterval(typeInterval);
  }, [isVisible]);

  const handleContinue = useCallback(() => {
    if (accessGrantedMessage) return;
    setAccessGrantedMessage(true);
    setTimeout(() => {
      onAccessGranted();
    }, 1300);
  }, [accessGrantedMessage, onAccessGranted]);

  // Enter and touch both open the portfolio; this keeps the landing screen usable on mobile.
  useEffect(() => {
    if (!showInput || accessGrantedMessage) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') handleContinue();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showInput, accessGrantedMessage, handleContinue]);

  // If nobody presses Enter for a while, drop into the idle "hack scan" scene
  useEffect(() => {
    if (!showInput || accessGrantedMessage) return;

    const idleTimer = setTimeout(() => setIdleSceneActive(true), IDLE_TIMEOUT_MS);
    return () => clearTimeout(idleTimer);
  }, [showInput, accessGrantedMessage]);

  // Success animation for access granted: a bright green flash, then the
  // message stamps in with a punchy overshoot scale. The glitch-shake on the
  // terminal/screen and the glitch-text on the popup (both reused from the
  // existing CSS) handle the rest continuously via their own animations.
  useEffect(() => {
    if (accessGrantedMessage && flashRef.current && grantedRef.current) {
      gsap.fromTo(flashRef.current,
        { opacity: 0.8 },
        { opacity: 0, duration: 0.6, ease: 'power2.out' }
      );
      gsap.fromTo(grantedRef.current,
        { opacity: 0, scale: 2.5, letterSpacing: '0.5em' },
        {
          opacity: 1,
          scale: 1,
          letterSpacing: '0.05em',
          duration: 0.5,
          ease: 'back.out(2.5)',
        }
      );
    }
  }, [accessGrantedMessage]);

  // Rendered up to 3x (real + 2 clipped glitch slices) during access granted
  const terminalBody = (
    <>
      {/* Terminal header */}
      <div className="terminal-header">
        <div className="terminal-dot red" />
        <div className="terminal-dot yellow" />
        <div className="terminal-dot green" />
        <span className="text-xs text-gray-500 ml-2">secure_connection.exe</span>
      </div>

      {/* Terminal content */}
      <div className="terminal-content">
        {displayText.split('\n').map((line, index) => (
          <div key={index} className="terminal-line">
            {index === displayText.split('\n').length - 1 && !isTypingComplete ? (
              <>
                <span className="text-detective-red-glow">{line}</span>
                <span className="cursor" />
              </>
            ) : (
              <span
                data-text={accessGrantedMessage ? line : undefined}
                className={`${index === 0 ? 'text-detective-red font-bold' : 'text-detective-red-glow'} ${accessGrantedMessage ? 'glitch-text' : ''}`}
              >
                {line}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Blinking prompt */}
      {showInput && !accessGrantedMessage && !idleSceneActive && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={handleContinue}
            className="blink-text font-bold border border-detective-red/40 px-4 py-2 hover:bg-detective-red/10 transition-colors"
          >
            <span className="hidden md:inline">PRESS ENTER TO CONTINUE</span>
            <span className="md:hidden">TAP TO CONTINUE</span>
          </button>
        </div>
      )}
    </>
  );

  return (
    <div
      ref={containerRef}
      className="terminal-container"
    >
      {/* Scanlines overlay */}
      <div className="absolute inset-0 scanlines pointer-events-none" />

      {/* CRT flicker */}
      <div className="absolute inset-0 crt-flicker pointer-events-none opacity-10" />

      {/* Access granted flash */}
      <div
        ref={flashRef}
        className="absolute inset-0 bg-detective-red-glow pointer-events-none opacity-0"
      />

      {/* Screen-edge glitch scan-line slivers, synced to the text glitch's burst timing */}
      {accessGrantedMessage && (
        <>
          {glitchBars.map((bar, i) => (
            <div
              key={`top-${i}`}
              className="absolute left-0 w-full overflow-hidden pointer-events-none"
              style={{ top: bar.offset, height: bar.height }}
            >
              <div className="absolute inset-0 bg-cyan-400/60 glitch-band-cyan" style={{ animationDelay: `${bar.delay}s` }} />
              <div className="absolute inset-0 bg-blue-800/60 glitch-band-purple" style={{ animationDelay: `${bar.delay}s` }} />
            </div>
          ))}
          {glitchBars.map((bar, i) => (
            <div
              key={`bottom-${i}`}
              className="absolute left-0 w-full overflow-hidden pointer-events-none"
              style={{ bottom: bar.offset, height: bar.height }}
            >
              <div className="absolute inset-0 bg-cyan-400/60 glitch-band-cyan" style={{ animationDelay: `${bar.delay}s` }} />
              <div className="absolute inset-0 bg-blue-800/60 glitch-band-purple" style={{ animationDelay: `${bar.delay}s` }} />
            </div>
          ))}
        </>
      )}

      {/* Two hairline tear lines across the full screen (not just the terminal box),
          so a glitch burst reads as everything splitting into three pieces */}
      {accessGrantedMessage && [40, 60].map((pct, i) => (
        <div
          key={`tear-${i}`}
          className="absolute left-0 w-full overflow-hidden pointer-events-none z-20"
          style={{ top: `${pct}%`, height: '0.5px' }}
        >
          <div className="absolute inset-0 bg-cyan-400/70 glitch-band-cyan" style={{ animationDelay: `${i * 0.08}s` }} />
          <div className="absolute inset-0 bg-blue-800/70 glitch-band-purple" style={{ animationDelay: `${i * 0.08}s` }} />
        </div>
      ))}

      <div style={{ position: 'relative', width: '90%', maxWidth: '600px' }}>
        <div className="terminal-window" style={{ width: '100%' }}>
          {terminalBody}
        </div>

        {/* Top and bottom slices of the SAME content, layered exactly on top
            of the real window and clipped to their thirds. Only these slide
            horizontally - the middle third (the real content beneath) stays
            put, so the window reads as cut into pieces at the tear lines. */}
        {accessGrantedMessage && (
          <>
            <div
              className="terminal-window glitch-shift-x"
              style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', clipPath: 'inset(0 0 60% 0)' }}
            >
              {terminalBody}
            </div>
            <div
              className="terminal-window glitch-shift-x"
              style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', clipPath: 'inset(60% 0 0 0)', animationDelay: '0.05s' }}
            >
              {terminalBody}
            </div>
          </>
        )}
      </div>

      {/* Idle "hack scan" scene, replaces the terminal after 15s of no input */}
      <IdleScanScene active={idleSceneActive && !accessGrantedMessage} onContinue={handleContinue} />

      {/* Access granted popup notification, centered over the whole screen */}
      {accessGrantedMessage && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div
            ref={grantedRef}
            data-text="ACCESS GRANTED"
            className="glitch-text font-mono text-5xl md:text-6xl font-bold tracking-widest uppercase text-detective-red-glow"
            style={{ textShadow: '0 0 20px rgba(143, 193, 204, 0.8)' }}
          >
            ACCESS GRANTED
          </div>
        </div>
      )}

      {/* Decorative elements */}
      <div className="absolute bottom-8 left-8 text-xs text-gray-700 font-mono">
        SECURE CONNECTION // ENCRYPTED
      </div>
      <div className="absolute bottom-8 right-8 text-xs text-gray-700 font-mono">
        v2.5.1-build-8921
      </div>
    </div>
  );
};

export default AccessTerminal;
