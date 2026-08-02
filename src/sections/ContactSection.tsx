import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Linkedin, Github, Mail, Copy, Check, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Channel {
  id: string;
  name: string;
  username: string;
  icon: React.ReactNode;
  url: string;
  frequency: string;
  color: string;
}

const channels: Channel[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    username: '@fael1458',
    icon: <Instagram className="w-5 h-5" />,
    url: 'https://instagram.com/fael1458',
    frequency: '91.2',
    color: '#E4405F',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    username: '/in/timotius2005',
    icon: <Linkedin className="w-5 h-5" />,
    url: 'https://www.linkedin.com/in/timotius2005',
    frequency: '104.7',
    color: '#0A66C2',
  },
  {
    id: 'github',
    name: 'GitHub',
    username: '@Timotius2005',
    icon: <Github className="w-5 h-5" />,
    url: 'https://github.com/Timotius2005',
    frequency: '118.3',
    color: '#E5E7EB',
  },
  {
    id: 'email',
    name: 'Email',
    username: 'timotiuskristafaelharjanto2005@mail.ugm.ac.id',
    icon: <Mail className="w-5 h-5" />,
    url: 'mailto:timotiuskristafaelharjanto2005@mail.ugm.ac.id',
    frequency: '136.9',
    color: '#8fc1cc',
  },
];

const WAVEFORM_BARS = Array.from({ length: 24 }, (_, i) => 4 + ((i * 7) % 16));
const SIGNAL_BARS = [5, 9, 13];
const DIAL_TICKS = Array.from({ length: 17 }, (_, i) => 88 + i * 3);

const ContactSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [selectedChannel, setSelectedChannel] = useState<Channel | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const list = listRef.current;
    if (!section || !list) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 60%',
      onEnter: () => {
        gsap.fromTo(list.querySelectorAll('.channel-row'),
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out' }
        );
      },
      once: true,
    });

    return () => trigger.kill();
  }, []);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center py-20 px-4 md:pl-56 lg:pl-64"
    >
      <div className="max-w-2xl w-full">
        {/* Section header - game main-menu style, transparent over the rain */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-detective-red" />
            <span className="font-mono text-[11px] tracking-[0.3em] text-detective-red uppercase">
              CONTACT NETWORK
            </span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-detective-red" />
          </div>
          <h2
            className="font-sans text-4xl md:text-5xl font-bold tracking-wide text-white uppercase"
            style={{ textShadow: '0 2px 24px rgba(0,0,0,0.9)' }}
          >
            <span className="text-red-600">E</span>stablish{' '}
            <span className="text-red-600">C</span>onnection
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <span className="h-px w-16 bg-detective-red/60" />
            <span className="w-1.5 h-1.5 rotate-45 bg-detective-red" />
            <span className="h-px w-16 bg-detective-red/60" />
          </div>
        </div>

        {/* Radio channel tuner */}
        <div className="bg-black/50 border border-detective-red/30 rounded-sm overflow-hidden">
          {/* Decorative tuner dial */}
          <div className="relative px-5 pt-4 pb-3 border-b border-white/10">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] tracking-[0.25em] text-gray-500 uppercase">
                Frequency Presets
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-detective-red-glow animate-pulse" />
            </div>
            <div className="relative h-6">
              <div className="absolute inset-x-0 top-1/2 h-px bg-white/15" />
              <div className="absolute inset-0 flex items-end justify-between">
                {DIAL_TICKS.map((freq, i) => (
                  <span
                    key={freq}
                    className={`w-px ${i % 4 === 0 ? 'h-3 bg-white/40' : 'h-1.5 bg-white/15'}`}
                  />
                ))}
              </div>
              <div className="dial-sweep absolute top-0 h-full w-px bg-detective-red-glow shadow-[0_0_6px_rgba(143,193,204,0.8)]" />
            </div>
          </div>

          <div ref={listRef} className="divide-y divide-white/10">
            {channels.map((channel) => (
              <button
                key={channel.id}
                onClick={() => setSelectedChannel(channel)}
                className="channel-row relative w-full text-left flex items-center gap-4 px-5 py-4 transition-colors duration-200 hover:bg-white/5"
                style={{ borderLeft: `3px solid ${channel.color}` }}
              >
                <div
                  className="w-10 h-10 rounded-sm border flex items-center justify-center shrink-0"
                  style={{
                    borderColor: `${channel.color}66`,
                    backgroundColor: `${channel.color}1a`,
                    color: channel.color,
                  }}
                >
                  {channel.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-sans text-sm font-semibold text-white truncate">{channel.name}</p>
                  <p className="font-mono text-xs text-gray-500 truncate">{channel.username}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-xs text-detective-red-glow tabular-nums">{channel.frequency} MHz</span>
                  <div className="flex items-end gap-[2px] h-3.5">
                    {SIGNAL_BARS.map((h, i) => (
                      <span
                        key={i}
                        className="w-[2.5px] rounded-full waveform-bar"
                        style={{
                          height: h,
                          backgroundColor: channel.color,
                          animationDelay: `${i * 0.15}s`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom note */}
        <p className="mt-8 text-center font-mono text-xs text-gray-500">
          <span className="text-detective-red">*</span> Select a channel to open a transmission.
        </p>
      </div>

      {/* Transmission overlay */}
      {selectedChannel && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={() => setSelectedChannel(null)}
          />

          {/* Panel */}
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50">
            <div className="relative bg-black/80 border border-detective-red/40 rounded-sm p-6 min-w-[320px]">
              {/* Corner brackets */}
              <div className="absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-detective-red/60" />
              <div className="absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 border-detective-red/60" />
              <div className="absolute bottom-2 left-2 w-3 h-3 border-l-2 border-b-2 border-detective-red/60" />
              <div className="absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 border-detective-red/60" />

              {/* Close button */}
              <button
                onClick={() => setSelectedChannel(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors duration-300"
              >
                <X className="w-4 h-4 text-gray-300" />
              </button>

              {/* On-air status */}
              <div className="flex items-center justify-center gap-2 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                <span className="font-mono text-[10px] tracking-[0.25em] text-red-500 uppercase">
                  Channel Open · {selectedChannel.frequency} MHz
                </span>
              </div>

              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-detective-red/10 border border-detective-red/40 flex items-center justify-center text-detective-red-glow">
                  {selectedChannel.icon}
                </div>
              </div>

              {/* Name */}
              <h3 className="font-sans text-xl font-bold text-center text-white uppercase mb-3">
                {selectedChannel.name}
              </h3>

              {/* Waveform */}
              <div className="flex items-end justify-center gap-[3px] h-8 mb-3">
                {WAVEFORM_BARS.map((h, i) => (
                  <span
                    key={i}
                    className="w-[3px] bg-detective-red-glow/70 rounded-full waveform-bar"
                    style={{ height: h, animationDelay: `${i * 0.05}s` }}
                  />
                ))}
              </div>

              {/* Username */}
              <div className="bg-white/5 border border-white/10 rounded-sm p-3 mb-4">
                <p className="font-mono text-sm text-gray-300 text-center">
                  {selectedChannel.username}
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => copyToClipboard(selectedChannel.username)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 transition-colors duration-300 rounded-sm"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-green-400" />
                      <span className="text-sm text-white">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-white" />
                      <span className="text-sm text-white">Copy Frequency</span>
                    </>
                  )}
                </button>
                <a
                  href={selectedChannel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-detective-red/80 hover:bg-detective-red transition-colors duration-300 rounded-sm"
                >
                  <span className="text-sm text-white">Establish Uplink</span>
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ContactSection;
