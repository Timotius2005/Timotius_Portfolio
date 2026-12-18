import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Building2, ShieldCheck, Brain, Cloud, Sparkles, KeyRound } from 'lucide-react';
import {
  SiCisco,
  SiTensorflow,
  SiReact,
  SiPython,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

type Category = 'data' | 'cloud' | 'ai' | 'backend' | 'frontend' | 'security';

interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  category: Category;
  icon: React.ReactNode;
  credentialId?: string;
  expires?: string;
  skills?: string[];
}

const categoryColor: Record<Category, string> = {
  cloud: '#4285F4',
  ai: '#8B5CF6',
  data: '#2DD4BF',
  backend: '#F59E0B',
  frontend: '#22D3EE',
  security: '#EF4444',
};

const ICON_SIZE = 'w-8 h-8';

const certifications: Certification[] = [
  {
    id: 'elevate-fabric-genai',
    title: 'Belajar Penerapan Data Science dengan Microsoft Fabric dan Membangun Aplikasi Gen AI dengan Microsoft Azure',
    issuer: 'Microsoft Elevate',
    date: 'Jun 2026',
    description: '',
    category: 'cloud',
    icon: <Cloud className={ICON_SIZE} />,
    credentialId: 'elevate/certificate/2026/PREJJFHBIR',
  },
  {
    id: 'standard-chartered-cybersecurity',
    title: 'Cybersecurity Training',
    issuer: 'Standard Chartered',
    date: 'Jul 2026',
    description: '',
    category: 'security',
    icon: <ShieldCheck className={ICON_SIZE} />,
    skills: ['Cybersecurity', 'Networking'],
  },
  {
    id: 'dicoding-frontend',
    title: 'Belajar Fundamental Front-End Web Development',
    issuer: 'Dicoding Indonesia',
    date: 'Jun 2026',
    description: '',
    category: 'frontend',
    icon: <SiReact className={ICON_SIZE} />,
    credentialId: 'MEPJOG7QWZ3V',
    expires: 'Jun 2029',
  },
  {
    id: 'datacamp-llm',
    title: 'Large Language Models (LLMs) Concepts',
    issuer: 'DataCamp',
    date: 'Feb 2026',
    description: '',
    category: 'ai',
    icon: <Brain className={ICON_SIZE} />,
    credentialId: '90316961fb1fe1f6c7e7f60951e884d0769ea554',
  },
  {
    id: 'datacamp-genai',
    title: 'Generative AI Concepts',
    issuer: 'DataCamp',
    date: 'Feb 2026',
    description: '',
    category: 'ai',
    icon: <Sparkles className={ICON_SIZE} />,
    credentialId: 'b8322ff7cecd6a2077f2816b90504893baafd582',
  },
  {
    id: 'datacamp-keras',
    title: 'Advanced Deep Learning with Keras',
    issuer: 'DataCamp',
    date: 'Jun 2024',
    description: '',
    category: 'ai',
    icon: <SiTensorflow className={ICON_SIZE} />,
    credentialId: '3d54d265c51c98a0757b474e78c61c5d3872a320',
  },
  {
    id: 'datacamp-etl',
    title: 'ETL and ELT in Python',
    issuer: 'DataCamp',
    date: 'Nov 2024',
    description: '',
    category: 'data',
    icon: <SiPython className={ICON_SIZE} />,
    credentialId: '0e50608c4bc5446b37d168d5e79b5a0f1249d701',
  },
  {
    id: 'dicoding-fabric',
    title: 'Belajar Penerapan Data Science dengan Microsoft Fabric',
    issuer: 'Dicoding Indonesia',
    date: 'Mar 2026',
    description: '',
    category: 'data',
    icon: <Cloud className={ICON_SIZE} />,
    credentialId: '07Z67805JPQR',
    expires: 'Mar 2029',
  },
  {
    id: 'dicoding-aws',
    title: 'Belajar Dasar Cloud dan Gen AI di AWS',
    issuer: 'Dicoding Indonesia',
    date: 'Apr 2026',
    description: '',
    category: 'cloud',
    icon: <FaAws className={ICON_SIZE} />,
    credentialId: 'JMZVOEVQ3XN9',
    expires: 'Apr 2029',
  },
  {
    id: 'dicoding-ml-systems',
    title: 'Membangun Sistem Machine Learning',
    issuer: 'Dicoding Indonesia',
    date: 'Jun 2026',
    description: '',
    category: 'ai',
    icon: <Brain className={ICON_SIZE} />,
    credentialId: '6RPN7JDE8X2M',
    expires: 'Jun 2029',
  },
  {
    id: 'dicoding-deep-learning',
    title: 'Belajar Fundamental Deep Learning',
    issuer: 'Dicoding Indonesia',
    date: 'May 2026',
    description: '',
    category: 'ai',
    icon: <Brain className={ICON_SIZE} />,
    credentialId: '72ZDJR09VZYW',
    expires: 'May 2029',
  },
  {
    id: 'dicoding-azure-genai',
    title: 'Membangun Aplikasi Gen AI dengan Microsoft Azure',
    issuer: 'Dicoding Indonesia',
    date: 'Mar 2026',
    description: '',
    category: 'ai',
    icon: <Cloud className={ICON_SIZE} />,
    credentialId: 'QLZ99R72MZ5D',
    expires: 'Mar 2029',
  },
  {
    id: 'dicoding-data-processing',
    title: 'Belajar Fundamental Pemrosesan Data',
    issuer: 'Dicoding Indonesia',
    date: 'May 2026',
    description: '',
    category: 'data',
    icon: <SiPython className={ICON_SIZE} />,
    credentialId: '07Z67724WPQR',
    expires: 'May 2029',
  },
  {
    id: 'datacamp-ai-fundamentals',
    title: 'AI Fundamentals',
    issuer: 'DataCamp',
    date: 'Feb 2026',
    description: '',
    category: 'ai',
    icon: <Sparkles className={ICON_SIZE} />,
  },
  {
    id: 'ibm-project-management',
    title: 'Project Management Fundamentals',
    issuer: 'IBM',
    date: 'May 2026',
    description: '',
    category: 'backend',
    icon: <Building2 className={ICON_SIZE} />,
  },
  {
    id: 'cisco-ccna',
    title: 'CCNA: Introduction to Networks',
    issuer: 'Cisco',
    date: 'Sep 2024',
    description: '',
    category: 'security',
    icon: <SiCisco className={ICON_SIZE} />,
  },
  {
    id: 'kmteti-data-science',
    title: 'Pelatihan Data Science',
    issuer: 'KMTETI FT UGM',
    date: 'Sep 2023',
    description: '',
    category: 'data',
    icon: <SiPython className={ICON_SIZE} />,
  },
];

const CertificationsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(certifications[0]);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 60%',
      onEnter: () => {
        gsap.fromTo(grid.querySelectorAll('.medallion'),
          { opacity: 0, scale: 0.7 },
          { opacity: 1, scale: 1, duration: 0.4, stagger: 0.06, ease: 'back.out(1.7)' }
        );
      },
      once: true,
    });

    return () => trigger.kill();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center py-20 px-4 md:pl-56 lg:pl-64"
    >
      <div className="max-w-6xl w-full">
        {/* Section header - game main-menu style, transparent over the rain */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-detective-red" />
            <span className="font-mono text-[11px] tracking-[0.3em] text-detective-red uppercase">
              CERTIFICATIONS &amp; AWARDS
            </span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-detective-red" />
          </div>
          <h2
            className="font-sans text-4xl md:text-5xl font-bold tracking-wide text-white uppercase"
            style={{ textShadow: '0 2px 24px rgba(0,0,0,0.9)' }}
          >
            <span className="text-red-600">E</span>vidence of{' '}
            <span className="text-red-600">E</span>xpertise
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <span className="h-px w-16 bg-detective-red/60" />
            <span className="w-1.5 h-1.5 rotate-45 bg-detective-red" />
            <span className="h-px w-16 bg-detective-red/60" />
          </div>
        </div>

        {/* Treasure-case style layout: medallion grid + appraisal panel */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
          {/* The case: certifications as collected treasure medallions */}
          <div
            ref={gridRef}
            className="bg-black/50 border border-detective-red/30 rounded-sm p-8"
            style={{ backdropFilter: 'blur(4px)' }}
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {certifications.map((cert) => {
                const isGlowing = hoveredId === cert.id;
                const color = categoryColor[cert.category];
                return (
                  <button
                    key={cert.id}
                    onClick={() => setSelected(cert)}
                    onMouseEnter={() => setHoveredId(cert.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className="medallion flex flex-col items-center gap-2 group"
                  >
                    <div className="flex flex-col items-center">
                      {/* V-shaped ribbon the medal hangs from, like an Olympic medal */}
                      <svg
                        width="26"
                        height="22"
                        viewBox="0 0 24 22"
                        className="transition-colors duration-200"
                        style={{ fill: isGlowing ? color : '#6b7280' }}
                      >
                        <polygon points="2,0 9,0 14,21 9,21" />
                        <polygon points="22,0 15,0 10,21 15,21" />
                      </svg>
                      {/* Medal */}
                      <div
                        className="-mt-0.5 w-20 h-20 rounded-full flex items-center justify-center transition-all duration-200 border-2"
                        style={{
                          borderColor: isGlowing ? color : `${color}55`,
                          backgroundColor: isGlowing ? `${color}22` : 'rgba(255,255,255,0.04)',
                          color: isGlowing ? color : '#9ca3af',
                          boxShadow: isGlowing
                            ? `0 0 24px -2px ${color}, inset 0 0 12px -2px ${color}`
                            : 'none',
                          transform: isGlowing ? 'scale(1.08)' : 'scale(1)',
                        }}
                      >
                        {cert.icon}
                      </div>
                    </div>
                    <p
                      className={`font-mono text-[10px] text-center leading-tight px-1 line-clamp-2 ${
                        isGlowing ? 'text-white' : 'text-gray-500'
                      }`}
                    >
                      {cert.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Appraisal panel - shows the selected medallion's details */}
          <div className="bg-black/50 border border-detective-red/30 rounded-sm p-6 flex flex-col">
            <div
              className="w-16 h-16 rounded-full border-2 flex items-center justify-center mb-4"
              style={{
                borderColor: categoryColor[selected.category],
                backgroundColor: `${categoryColor[selected.category]}22`,
                color: categoryColor[selected.category],
                boxShadow: `0 0 24px -4px ${categoryColor[selected.category]}`,
              }}
            >
              {selected.icon}
            </div>
            <span
              className="font-mono text-[11px] tracking-[0.2em] uppercase mb-2"
              style={{ color: categoryColor[selected.category] }}
            >
              {selected.category}
            </span>
            <h3 className="font-sans text-lg font-bold text-white leading-tight mb-4">
              {selected.title}
            </h3>
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Building2 className="w-4 h-4" />
                <span>{selected.issuer}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Calendar className="w-4 h-4" />
                <span>{selected.date}</span>
              </div>
              {selected.expires && (
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Calendar className="w-4 h-4" />
                  <span>Expires {selected.expires}</span>
                </div>
              )}
            </div>
            {selected.description && (
              <p className="font-mono text-sm text-gray-400 leading-relaxed">
                {selected.description}
              </p>
            )}
            {selected.credentialId && (
              <div className="mt-4 border-t border-white/10 pt-4">
                <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-2">
                  <KeyRound className="w-3.5 h-3.5" />
                  Credential ID
                </div>
                <p className="font-mono text-xs text-gray-300 break-all">{selected.credentialId}</p>
              </div>
            )}
            {selected.skills && (
              <div className="mt-4 border-t border-white/10 pt-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-gray-500 mb-2">Skills</p>
                <p className="font-mono text-xs text-gray-300">{selected.skills.join(' · ')}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificationsSection;
