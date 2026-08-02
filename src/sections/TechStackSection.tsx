import { cloneElement, useEffect, useRef, useState } from 'react';
import type { ReactElement } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Server, Monitor, Database, Brain, Table2, KeyRound, Sparkles } from 'lucide-react';
import {
  SiGo,
  SiGin,
  SiPostgresql,
  SiDocker,
  SiFastapi,
  SiNestjs,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiJavascript,
  SiAntdesign,
  SiPython,
  SiPandas,
  SiNumpy,
  SiMlflow,
  SiJupyter,
  SiTensorflow,
  SiScikitlearn,
} from 'react-icons/si';

gsap.registerPlugin(ScrollTrigger);

interface TechItem {
  name: string;
  icon: ReactElement<{ className?: string }>;
  description: string;
  color: string;
}

interface TechCluster {
  title: string;
  icon: React.ReactNode;
  items: TechItem[];
}

const ICON_SIZE = 'w-5 h-5';

const techClusters: TechCluster[] = [
  {
    title: 'BACKEND',
    icon: <Server className="w-4 h-4" />,
    items: [
      { name: 'Go', icon: <SiGo className={ICON_SIZE} />, color: '#00ADD8', description: 'Backend services with GORM and JWT auth (fintech security lab).' },
      { name: 'Gin', icon: <SiGin className={ICON_SIZE} />, color: '#00ACD7', description: 'HTTP web framework for building Go REST APIs.' },
      { name: 'FastAPI', icon: <SiFastapi className={ICON_SIZE} />, color: '#009688', description: 'Python API framework used for the FAQ chatbot backend.' },
      { name: 'NestJS', icon: <SiNestjs className={ICON_SIZE} />, color: '#E0234E', description: 'Structured Node.js framework used in the Kanban backend.' },
      { name: 'PostgreSQL', icon: <SiPostgresql className={ICON_SIZE} />, color: '#4169E1', description: 'Relational database for transactional systems and FAQ storage.' },
      { name: 'Docker', icon: <SiDocker className={ICON_SIZE} />, color: '#2496ED', description: 'Containerized services and CI/CD model serving.' },
      { name: 'JWT & bcrypt', icon: <KeyRound className={ICON_SIZE} />, color: '#8fc1cc', description: 'Token-based auth and password hashing for secure APIs.' },
    ],
  },
  {
    title: 'FRONTEND',
    icon: <Monitor className="w-4 h-4" />,
    items: [
      { name: 'React', icon: <SiReact className={ICON_SIZE} />, color: '#61DAFB', description: 'Component-based UI library for building interactive interfaces.' },
      { name: 'Next.js', icon: <SiNextdotjs className={ICON_SIZE} />, color: '#FFFFFF', description: 'React framework with SSR, routing, and edge deployment.' },
      { name: 'TypeScript', icon: <SiTypescript className={ICON_SIZE} />, color: '#3178C6', description: 'Typed JavaScript for safer, larger-scale frontend codebases.' },
      { name: 'JavaScript', icon: <SiJavascript className={ICON_SIZE} />, color: '#F7DF1E', description: 'Core scripting language underlying every frontend build.' },
      { name: 'Tailwind CSS', icon: <SiTailwindcss className={ICON_SIZE} />, color: '#38BDF8', description: 'Utility-first CSS framework for rapid UI styling.' },
      { name: 'Ant Design', icon: <SiAntdesign className={ICON_SIZE} />, color: '#0170FE', description: 'Component library used for the Kanban admin interface.' },
    ],
  },
  {
    title: 'DATA',
    icon: <Database className="w-4 h-4" />,
    items: [
      { name: 'Python', icon: <SiPython className={ICON_SIZE} />, color: '#3776AB', description: 'General-purpose language for data pipelines and ML workflows.' },
      { name: 'Pandas', icon: <SiPandas className={ICON_SIZE} />, color: '#150458', description: 'Data wrangling and preprocessing for ML datasets.' },
      { name: 'NumPy', icon: <SiNumpy className={ICON_SIZE} />, color: '#4DABCF', description: 'Numerical computing underlying the preprocessing pipeline.' },
      { name: 'MLflow', icon: <SiMlflow className={ICON_SIZE} />, color: '#0194E2', description: 'Experiment tracking and model deployment pipelines.' },
      { name: 'Jupyter', icon: <SiJupyter className={ICON_SIZE} />, color: '#F37626', description: 'Notebook environment for EDA and experimentation.' },
      { name: 'SQL', icon: <Table2 className={ICON_SIZE} />, color: '#8fc1cc', description: 'Query language for relational data analysis.' },
    ],
  },
  {
    title: 'AI',
    icon: <Brain className="w-4 h-4" />,
    items: [
      { name: 'TensorFlow / Keras', icon: <SiTensorflow className={ICON_SIZE} />, color: '#FF6F00', description: 'Framework for training and deploying deep learning models.' },
      { name: 'Scikit-learn', icon: <SiScikitlearn className={ICON_SIZE} />, color: '#F7931E', description: 'Classical ML models for classification tasks.' },
      { name: 'LLMs', icon: <Brain className={ICON_SIZE} />, color: '#8fc1cc', description: 'Large language models for reasoning and generation tasks.' },
      { name: 'Generative AI', icon: <Sparkles className={ICON_SIZE} />, color: '#8B5CF6', description: 'Building Gen AI applications on Microsoft Azure and AWS.' },
    ],
  },
];

const CategorySpotlight = ({ cluster }: { cluster: TechCluster }) => {
  const [spotlightItem, setSpotlightItem] = useState(cluster.items[0]);

  return (
    <div
      className="spotlight-rig bg-black/50 border border-detective-red/30 rounded-sm p-6 flex flex-col items-center"
      style={{ backdropFilter: 'blur(4px)' }}
    >
      <div className="flex items-center gap-2 mb-4 text-detective-red-glow self-start">
        {cluster.icon}
        <span className="font-mono text-xs tracking-[0.2em] uppercase">{cluster.title}</span>
      </div>

      <div style={{ perspective: 900 }}>
        <div
          key={spotlightItem.name}
          className="spotlight-turntable w-24 h-24 rounded-full flex items-center justify-center"
          style={{
            background: `radial-gradient(circle, ${spotlightItem.color}26 0%, transparent 70%)`,
            border: `2px solid ${spotlightItem.color}`,
            boxShadow: `0 0 32px -6px ${spotlightItem.color}, inset 0 0 16px -4px ${spotlightItem.color}`,
            color: spotlightItem.color,
          }}
        >
          {cloneElement(spotlightItem.icon, { className: 'w-10 h-10' })}
        </div>
      </div>

      <h3 className="font-sans text-base font-bold text-white uppercase mt-4 mb-1">
        {spotlightItem.name}
      </h3>
      <p className="font-mono text-xs text-gray-400 leading-relaxed text-center mb-6">
        {spotlightItem.description}
      </p>

      {/* Thumbnail strip - the rest of this category's tools */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {cluster.items.map((item) => {
          const isSelected = item.name === spotlightItem.name;
          return (
            <button
              key={item.name}
              onClick={() => setSpotlightItem(item)}
              className="w-10 h-10 rounded-sm border flex items-center justify-center transition-all duration-200"
              style={{
                borderColor: isSelected ? item.color : 'rgba(255,255,255,0.1)',
                backgroundColor: isSelected ? `${item.color}22` : 'rgba(255,255,255,0.04)',
                color: isSelected ? item.color : '#6b7280',
                transform: isSelected ? 'scale(1.1)' : 'scale(1)',
              }}
            >
              {item.icon}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const TechStackSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 60%',
      onEnter: () => {
        gsap.fromTo('.spotlight-rig',
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.6)' }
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
      <div className="max-w-4xl w-full">
        {/* Section header - game main-menu style, transparent over the rain */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-detective-red" />
            <span className="font-mono text-[11px] tracking-[0.3em] text-detective-red uppercase">
              SKILLS &amp; STACK
            </span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-detective-red" />
          </div>
          <h2
            className="font-sans text-4xl md:text-5xl font-bold tracking-wide text-white uppercase"
            style={{ textShadow: '0 2px 24px rgba(0,0,0,0.9)' }}
          >
            <span className="text-red-600">T</span>ools of the{' '}
            <span className="text-red-600">T</span>rade
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <span className="h-px w-16 bg-detective-red/60" />
            <span className="w-1.5 h-1.5 rotate-45 bg-detective-red" />
            <span className="h-px w-16 bg-detective-red/60" />
          </div>
        </div>

        {/* Four independent inspect turntables, one per category - no
            switching required, every category is visible at once */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {techClusters.map((cluster) => (
            <CategorySpotlight key={cluster.title} cluster={cluster} />
          ))}
        </div>

        {/* Bottom note */}
        <p className="mt-8 text-center font-mono text-xs text-gray-500">
          <span className="text-detective-red">*</span> Technologies are constantly evolving. Subject adapts to new tools as cases demand.
        </p>
      </div>
    </div>
  );
};

export default TechStackSection;
