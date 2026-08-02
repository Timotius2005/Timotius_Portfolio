import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, Github, ExternalLink, CheckCircle2, Clock, Database, BrainCircuit, Code2, Terminal, Plus, Minus, Maximize2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

type Category = 'data' | 'ai' | 'web' | 'cyber';

interface Project {
  id: string;
  title: string;
  codeName: string;
  x: number;
  y: number;
  status: 'solved' | 'in-progress';
  category: Category;
  problem: string;
  solution: string;
  tech: string[];
  github?: string;
}

// Marker icon + label per discipline (shown on the map pins instead of plain numbers)
const categoryMeta: Record<Category, { icon: typeof Database; label: string }> = {
  data: { icon: Database, label: 'DATA SCIENCE' },
  ai: { icon: BrainCircuit, label: 'AI / ML' },
  web: { icon: Code2, label: 'WEB DEV' },
  cyber: { icon: Terminal, label: 'CYBER' },
};

// Marker coordinates are percentages of the WORLD canvas below (now 2400x1500,
// 1.5x bigger than the original 1600x1000 map) — kept proportionally identical
// to their old spot inside that original quadrant.
const projects: Project[] = [
  {
    id: '1',
    title: 'Adult Income Classifier',
    codeName: 'OPERATION: CENSUS INCOME',
    x: 16.7,
    y: 20,
    status: 'solved',
    category: 'data',
    problem: 'Re-running an ML experiment from scratch every time meant manual preprocessing, no experiment tracking, and no repeatable deployment path.',
    solution: 'Built an automated preprocessing pipeline and MLflow training project for the UCI Adult Income dataset (48K+ rows), wired into GitHub Actions CI and a Dockerized serving image tracked on DagsHub.',
    tech: ['Python', 'scikit-learn', 'MLflow', 'Docker', 'GitHub Actions'],
    github: 'https://github.com/Timotius2005/Workflow-CI',
  },
  {
    id: '2',
    title: 'Desa Sodong Basari Info Bot',
    codeName: 'OPERATION: VILLAGE UPLINK',
    x: 43.3,
    y: 30,
    status: 'solved',
    category: 'ai',
    problem: 'Villagers had no fast way to get basic information - village profile, tourism spots, event schedules - without contacting staff directly.',
    solution: 'Built a fuzzy-matching FAQ chatbot (FastAPI + RapidFuzz over PostgreSQL) with a React frontend, embedded into the official village government website for instant automated answers.',
    tech: ['FastAPI', 'React', 'PostgreSQL', 'RapidFuzz'],
    github: 'https://github.com/Timotius2005/CHATBOT-WEBSITE-DESA-SODONG-BASARI',
  },
  {
    id: '3',
    title: 'CSIRT Incident Portal',
    codeName: 'OPERATION: CSIRT PORTAL',
    x: 30,
    y: 46.7,
    status: 'solved',
    category: 'web',
    problem: 'Pusat Pertahanan Siber Indonesia needed a secure web portal for cybersecurity incident reporting that met government security standards.',
    solution: 'Designed and built RESTful APIs and a web-based incident reporting/management system as a Back End Developer, optimizing database structure, performance, and application security.',
    tech: ['Backend Development', 'REST APIs', 'Database Optimization', 'App Security'],
  },
  {
    id: '4',
    title: 'PDPGuard Security Suite',
    codeName: 'OPERATION: PDPGUARD',
    x: 53.3,
    y: 16.7,
    status: 'solved',
    category: 'cyber',
    problem: 'Manual OWASP API Security testing is slow and its findings rarely map back to Indonesia’s Personal Data Protection Law (UU PDP), leaving a compliance gap.',
    solution: 'Built an automated scanner covering the full OWASP API Security Top 10 (2023), mapping every finding to the relevant UU PDP article and enriching the report with AI-generated narrative + formal PDF output - tested end-to-end against a purpose-built dual-mode (secure/vulnerable) fintech target app.',
    tech: ['Python', 'OWASP API Top 10', 'LLM Reporting', 'Go', 'Next.js', 'Docker'],
    github: 'https://github.com/Timotius2005/capstone_pdpguards_scanner',
  },
  {
    id: '5',
    title: 'Telaga Biru Ticketing System',
    codeName: 'OPERATION: QUEUE SYNC',
    x: 22,
    y: 58,
    status: 'solved',
    category: 'web',
    problem: 'Local service counters needed physical queue-ticket printing with live printer status, while a central hub needed visibility into ticket flow across locations.',
    solution: 'Built a local ticketing service (ticket printing, live printer-status API) that syncs ticket and log data to a central Pusat dashboard for cross-location monitoring.',
    tech: ['Python', 'REST APIs', 'Printer Integration', 'Data Sync'],
    github: 'https://github.com/Timotius2005/PROTOTYPE-SISTEM-TICKETING-TELAGA-BIRU-PUSAT',
  },
  {
    id: '6',
    title: 'ImpactSense Helmet Safety App',
    codeName: 'OPERATION: IMPACTSENSE',
    x: 40,
    y: 58,
    status: 'solved',
    category: 'web',
    problem: 'Riders need a way to pair a safety helmet device, manage emergency contacts, and get alerted automatically if the helmet detects an impact.',
    solution: 'Built a Laravel web app for helmet device pairing, user registration/auth, and emergency-contact management, integrating with sensor hardware to flag impact events.',
    tech: ['Laravel', 'Blade', 'Device Pairing', 'Auth'],
    github: 'https://github.com/Timotius2005/CAPSTONE_IMPACTSENSE',
  },
];

// World canvas size in CSS px (the SVG viewBox matches 1:1) — deliberately
// bigger than the visible viewport so zooming in requires panning, GTA-style.
const WORLD_WIDTH = 2400;
const WORLD_HEIGHT = 1500;

// NFS Heat's actual world map has almost no individual buildings — it's open
// terrain with thin pale winding roads, and a single small dense "downtown"
// patch. One tiny cluster here (not a building per district) is enough.
const cityBlocks = [
  { x: 1000, y: 560, w: 90, h: 70 }, { x: 1110, y: 560, w: 80, h: 70 }, { x: 1000, y: 650, w: 90, h: 70 },
  { x: 1110, y: 650, w: 80, h: 70 }, { x: 920, y: 600, w: 70, h: 60 },
];

// Road network as a real connected graph: every road segment's endpoints are
// the *exact* coordinates of a junction node, so roads visually meet at clean
// intersections instead of floating independently or crossing at random.
const roadNodes = {
  N1: { x: 100, y: 150 }, N2: { x: 950, y: 120 }, N3: { x: 1850, y: 140 }, N4: { x: 2350, y: 300 },
  N5: { x: 80, y: 650 }, N6: { x: 1000, y: 600 }, N7: { x: 1820, y: 650 }, N8: { x: 2350, y: 750 },
  N9: { x: 150, y: 1080 }, N10: { x: 980, y: 1050 }, N11: { x: 1850, y: 1080 }, N12: { x: 2300, y: 1200 },
  N13: { x: 500, y: 1400 }, N14: { x: 1700, y: 1400 },
} as const;

const roadEdges: [keyof typeof roadNodes, keyof typeof roadNodes, number][] = [
  ['N1', 'N2', 0.12], ['N2', 'N3', -0.1], ['N3', 'N4', 0.15],
  ['N1', 'N5', -0.15], ['N2', 'N6', 0.1], ['N3', 'N7', -0.12], ['N4', 'N8', 0.1],
  ['N5', 'N6', 0.12], ['N6', 'N7', -0.1], ['N7', 'N8', 0.12],
  ['N5', 'N9', 0.1], ['N6', 'N10', -0.12], ['N7', 'N11', 0.1], ['N8', 'N12', -0.1],
  ['N9', 'N10', -0.1], ['N10', 'N11', 0.12], ['N11', 'N12', -0.1],
  ['N9', 'N13', 0.12], ['N13', 'N14', -0.1], ['N11', 'N14', 0.12], ['N14', 'N12', -0.12],
  ['N1', 'N6', 0.08], ['N6', 'N11', -0.08],
];

// Curve each edge with a perpendicular bend so it reads as an organic road,
// but always start/end exactly on the node — guaranteeing a real connection.
function curvedPath(a: { x: number; y: number }, b: { x: number; y: number }, bend: number) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const offset = len * bend;
  const cx = mx + nx * offset;
  const cy = my + ny * offset;
  return `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`;
}

const windingRoads = roadEdges.map(([a, b, bend]) => ({
  d: curvedPath(roadNodes[a], roadNodes[b], bend),
  w: 4,
}));

// River — a clear glowing waterway weaving between the road network rather
// than following a straight grid row.
const riverPath = 'M -60 980 C 260 940, 420 1080, 700 1040 C 980 1000, 1140 920, 1420 950 C 1700 980, 1900 1100, 2460 1040';

// Park — clean rounded shape with a few trees, tucked into the outskirts
const park = { cx: 2010, cy: 480, rx: 60, ry: 52 };
const parkTrees = [
  { cx: park.cx - 25, cy: park.cy - 15 }, { cx: park.cx + 20, cy: park.cy - 22 }, { cx: park.cx + 28, cy: park.cy + 18 },
  { cx: park.cx - 18, cy: park.cy + 24 }, { cx: park.cx + 4, cy: park.cy },
];

// Simple roundabout right at the downtown junction node (N6)
const roundabout = { cx: roadNodes.N6.x, cy: roadNodes.N6.y, r: 46 };

// Small dots at every junction reinforce that the curves are a real network
const junctionDots = Object.values(roadNodes);

const ZOOM_RANGE_MULTIPLIER = 3.2;
const ZOOM_FACTOR = 1.25;

// Clamp pan so the zoomed-in world never reveals empty space beyond its edges
const clampPan = (x: number, y: number, scale: number, viewportWidth: number, viewportHeight: number) => {
  const scaledW = WORLD_WIDTH * scale;
  const scaledH = WORLD_HEIGHT * scale;
  const minX = Math.min(0, viewportWidth - scaledW);
  const minY = Math.min(0, viewportHeight - scaledH);
  return {
    x: Math.min(0, Math.max(minX, x)),
    y: Math.min(0, Math.max(minY, y)),
  };
};

const ProjectSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  // Pan & zoom state for the map world layer. The world (WORLD_WIDTH x
  // WORLD_HEIGHT) is bigger than the viewport, so "fitScale" — the scale at
  // which the whole world exactly fits the viewport — is the minimum zoom
  // (the "world overview"), and zooming in beyond that requires panning.
  const [fitScale, setFitScale] = useState<number | null>(null);
  const [view, setView] = useState({ x: 0, y: 0, scale: 1 });
  const [isDragging, setIsDragging] = useState(false);
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef<{ pointerX: number; pointerY: number; viewX: number; viewY: number } | null>(null);

  const minScale = fitScale ?? 1;
  const maxScale = minScale * ZOOM_RANGE_MULTIPLIER;

  // Measure the viewport so the world can be scaled to fit it exactly
  useEffect(() => {
    const viewport = mapRef.current;
    if (!viewport) return;

    const updateFit = () => {
      const rect = viewport.getBoundingClientRect();
      if (rect.width === 0) return;
      const scale = rect.width / WORLD_WIDTH;
      setFitScale(scale);
      setView((prev) => (prev.x === 0 && prev.y === 0 && prev.scale === 1 ? { x: 0, y: 0, scale } : prev));
    };

    updateFit();
    window.addEventListener('resize', updateFit);
    return () => window.removeEventListener('resize', updateFit);
  }, []);

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const viewport = mapRef.current;
    if (!viewport) return;
    const rect = viewport.getBoundingClientRect();
    const cursorX = e.clientX - rect.left;
    const cursorY = e.clientY - rect.top;

    setView((prev) => {
      const direction = e.deltaY < 0 ? ZOOM_FACTOR : 1 / ZOOM_FACTOR;
      const newScale = Math.min(maxScale, Math.max(minScale, prev.scale * direction));
      if (newScale === prev.scale) return prev;
      const worldX = (cursorX - prev.x) / prev.scale;
      const worldY = (cursorY - prev.y) / prev.scale;
      const nextX = cursorX - worldX * newScale;
      const nextY = cursorY - worldY * newScale;
      const clamped = clampPan(nextX, nextY, newScale, rect.width, rect.height);
      return { x: clamped.x, y: clamped.y, scale: newScale };
    });
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (view.scale <= minScale + 0.001) return;
    isDraggingRef.current = true;
    setIsDragging(true);
    dragStartRef.current = { pointerX: e.clientX, pointerY: e.clientY, viewX: view.x, viewY: view.y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current || !dragStartRef.current) return;
    const viewport = mapRef.current;
    if (!viewport) return;
    const rect = viewport.getBoundingClientRect();
    const dx = e.clientX - dragStartRef.current.pointerX;
    const dy = e.clientY - dragStartRef.current.pointerY;
    setView((prev) => {
      const clamped = clampPan(
        dragStartRef.current!.viewX + dx,
        dragStartRef.current!.viewY + dy,
        prev.scale,
        rect.width,
        rect.height
      );
      return { ...prev, x: clamped.x, y: clamped.y };
    });
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const zoomBy = (direction: 1 | -1) => {
    const viewport = mapRef.current;
    if (!viewport) return;
    const rect = viewport.getBoundingClientRect();
    setView((prev) => {
      const factor = direction === 1 ? ZOOM_FACTOR : 1 / ZOOM_FACTOR;
      const newScale = Math.min(maxScale, Math.max(minScale, prev.scale * factor));
      if (newScale === prev.scale) return prev;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const worldX = (cx - prev.x) / prev.scale;
      const worldY = (cy - prev.y) / prev.scale;
      const nextX = cx - worldX * newScale;
      const nextY = cy - worldY * newScale;
      const clamped = clampPan(nextX, nextY, newScale, rect.width, rect.height);
      return { x: clamped.x, y: clamped.y, scale: newScale };
    });
  };

  const resetView = () => setView({ x: 0, y: 0, scale: minScale });

  useEffect(() => {
    const section = sectionRef.current;
    const map = mapRef.current;
    if (!section || !map) return;

    const triggers: ScrollTrigger[] = [];

    // Map entrance animation
    const mapTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 60%',
      onEnter: () => {
        gsap.fromTo(map,
          { opacity: 0, scale: 1.2 },
          { 
            opacity: 1, 
            scale: 1,
            duration: 1,
            ease: 'power3.out',
          }
        );

        // Animate markers
        const markers = map.querySelectorAll('.project-marker');
        markers.forEach((marker, index) => {
          gsap.fromTo(marker,
            { opacity: 0, scale: 0 },
            { 
              opacity: 1, 
              scale: 1,
              duration: 0.5,
              delay: 0.5 + index * 0.15,
              ease: 'back.out(2)',
            }
          );
        });
      },
      once: true,
    });
    triggers.push(mapTrigger);

    return () => {
      triggers.forEach(t => t.kill());
    };
  }, []);

  // Handle project selection
  const openProject = (project: Project) => {
    setSelectedProject(project);
    
    // Animate modal in
    gsap.fromTo('.project-modal',
      { opacity: 0, scale: 0.9, y: 20 },
      { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: 'power3.out' }
    );
    
    gsap.fromTo('.modal-backdrop',
      { opacity: 0 },
      { opacity: 1, duration: 0.3 }
    );
  };

  const closeProject = () => {
    gsap.to('.project-modal', {
      opacity: 0,
      scale: 0.9,
      y: 20,
      duration: 0.3,
      ease: 'power2.in',
    });
    
    gsap.to('.modal-backdrop', {
      opacity: 0,
      duration: 0.3,
      onComplete: () => setSelectedProject(null),
    });
  };

  return (
    <div 
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center py-20 px-4 md:pl-56 lg:pl-64"
    >
      <div className="max-w-5xl w-full">
        {/* Section header - game main-menu style, transparent over the rain */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-detective-red" />
            <span className="font-mono text-[11px] tracking-[0.3em] text-detective-red uppercase">
              ACTIVE CASE FILES
            </span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-detective-red" />
          </div>
          <h2
            className="font-sans text-4xl md:text-5xl font-bold tracking-wide text-white uppercase"
            style={{ textShadow: '0 2px 24px rgba(0,0,0,0.9)' }}
          >
            <span className="text-red-600">F</span>ield{' '}
            <span className="text-red-600">O</span>perations
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <span className="h-px w-16 bg-detective-red/60" />
            <span className="w-1.5 h-1.5 rotate-45 bg-detective-red" />
            <span className="h-px w-16 bg-detective-red/60" />
          </div>
        </div>

        {/* City Map */}
        <div
          ref={mapRef}
          data-lenis-prevent-wheel
          className={`relative aspect-[16/10] rounded-lg border-4 border-gray-800 overflow-hidden opacity-0 select-none ${
            view.scale > minScale + 0.001 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-default'
          }`}
          style={{ backgroundColor: '#06141d' }}
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          {/* World layer: fixed-size canvas, bigger than the viewport, that pans & zooms; HUD elements below stay fixed */}
          <div
            className="absolute left-0 top-0"
            style={{
              width: WORLD_WIDTH,
              height: WORLD_HEIGHT,
              transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
              transformOrigin: '0 0',
            }}
          >
          {/* District color zones — blueprint cyan/teal palette */}
          <div className="absolute inset-0">
            <div className="absolute w-56 h-56 rounded-full bg-cyan-500/15 blur-3xl" style={{ left: '0%', top: '5%' }} />
            <div className="absolute w-64 h-64 rounded-full bg-sky-400/15 blur-3xl" style={{ left: '40%', top: '3%' }} />
            <div className="absolute w-60 h-60 rounded-full bg-teal-400/15 blur-3xl" style={{ left: '13%', top: '40%' }} />
            <div className="absolute w-64 h-64 rounded-full bg-blue-400/15 blur-3xl" style={{ left: '43%', top: '33%' }} />
            {/* Unclaimed territory — dim, neutral tint to read as "future ops" */}
            <div className="absolute w-72 h-72 rounded-full bg-slate-500/10 blur-3xl" style={{ left: '70%', top: '20%' }} />
            <div className="absolute w-72 h-72 rounded-full bg-slate-500/10 blur-3xl" style={{ left: '20%', top: '75%' }} />
          </div>

          {/* Faint cartographic grid (graph-paper feel) */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                linear-gradient(rgba(100, 210, 230, 0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(100, 210, 230, 0.3) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
            }}
          />

          {/* Map terrain: city blocks, road network */}
          <svg className="absolute inset-0 w-full h-full" viewBox={`0 0 ${WORLD_WIDTH} ${WORLD_HEIGHT}`}>
            <defs>
              <filter id="neonGlow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="7" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Coastline glow — the land mass is surrounded by glowing water, like a real island map */}
            <rect x="14" y="14" width={WORLD_WIDTH - 28} height={WORLD_HEIGHT - 28} fill="none" stroke="#0a2a38" strokeWidth="26" rx="60" opacity="0.9" />
            <rect x="14" y="14" width={WORLD_WIDTH - 28} height={WORLD_HEIGHT - 28} fill="none" stroke="#6fe3ff" strokeWidth="3" rx="60" opacity="0.6" filter="url(#neonGlow)" />

            {/* Terrain shading — soft mottled patches, like elevation on a real terrain map */}
            <g opacity="0.5">
              <ellipse cx="500" cy="400" rx="380" ry="260" fill="#0c2230" />
              <ellipse cx="1500" cy="700" rx="420" ry="300" fill="#0a1c28" />
              <ellipse cx="2000" cy="1100" rx="350" ry="260" fill="#0c2230" />
              <ellipse cx="700" cy="1200" rx="360" ry="240" fill="#0a1c28" />
            </g>

            {/* The one small downtown patch — everywhere else is open terrain + roads */}
            <g opacity="0.6">
              {cityBlocks.map((b, i) => (
                <rect
                  key={i}
                  x={b.x} y={b.y} width={b.w} height={b.h}
                  fill={i % 2 === 0 ? '#15303f' : '#1a3a4a'}
                  stroke="#2f6478"
                  strokeWidth="1.5"
                />
              ))}
            </g>

            {/* River — bright glowing cyan waterway */}
            <path d={riverPath} stroke="#0a2a38" strokeWidth="44" fill="none" strokeLinecap="round" opacity="0.9" />
            <path d={riverPath} stroke="#12819e" strokeWidth="30" fill="none" strokeLinecap="round" opacity="0.85" filter="url(#neonGlow)" />
            <path d={riverPath} stroke="#9df3ff" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.85" filter="url(#neonGlow)" />

            {/* Winding roads — thin, pale cyan lines following the terrain, no neon */}
            <g stroke="#142a30" strokeLinecap="round" fill="none" opacity="0.7">
              {windingRoads.map((r, i) => (
                <path key={`wr-${i}`} d={r.d} strokeWidth={r.w + 2} />
              ))}
              <path d="M 0 860 C 250 880, 380 820, 500 700 C 650 550, 700 320, 900 270 C 1200 230, 1500 250, 1750 260 C 2000 270, 2200 380, 2320 600 C 2380 720, 2400 800, 2400 900" strokeWidth="9" />
              <path d="M 600 0 C 760 380, 880 680, 1080 980 C 1230 1200, 1380 1360, 1700 1500" strokeWidth="8" />
            </g>
            <g stroke="#cdeef5" strokeLinecap="round" fill="none" opacity="0.85">
              {windingRoads.map((r, i) => (
                <path key={`wrl-${i}`} d={r.d} strokeWidth={r.w} />
              ))}
              <path d="M 0 860 C 250 880, 380 820, 500 700 C 650 550, 700 320, 900 270 C 1200 230, 1500 250, 1750 260 C 2000 270, 2200 380, 2320 600 C 2380 720, 2400 800, 2400 900" strokeWidth="5" />
              <path d="M 600 0 C 760 380, 880 680, 1080 980 C 1230 1200, 1380 1360, 1700 1500" strokeWidth="4" />
            </g>

            {/* Junction dots — confirm every road segment actually meets another here */}
            {junctionDots.map((n, i) => (
              <circle key={`junction-${i}`} cx={n.x} cy={n.y} r="5" fill="#cdeef5" opacity="0.7" />
            ))}

            {/* Simple roundabout at a major intersection */}
            <circle cx={roundabout.cx} cy={roundabout.cy} r={roundabout.r} fill="none" stroke="#cdeef5" strokeWidth="4" opacity="0.8" />

            {/* Park — clean rounded shape with a few trees */}
            <ellipse cx={park.cx} cy={park.cy} rx={park.rx} ry={park.ry} fill="#163a36" stroke="#1f5c52" strokeWidth="3" opacity="0.85" />
            {parkTrees.map((t, i) => (
              <circle key={`tree-${i}`} cx={t.cx} cy={t.cy} r="9" fill="#1f5c52" opacity="0.9" />
            ))}

            {/* District labels */}
            <text x="60" y="220" fill="rgba(255, 255, 255, 0.25)" fontSize="20" fontFamily="Special Elite">DATA DISTRICT</text>
            <text x="820" y="220" fill="rgba(255, 255, 255, 0.25)" fontSize="20" fontFamily="Special Elite">AI ZONE</text>
            <text x="340" y="880" fill="rgba(255, 255, 255, 0.25)" fontSize="20" fontFamily="Special Elite">WEB DEV QUARTER</text>
            <text x="1180" y="600" fill="rgba(255, 255, 255, 0.25)" fontSize="20" fontFamily="Special Elite">CYBER SECTOR</text>
            <text x="1780" y="160" fill="rgba(255, 255, 255, 0.18)" fontSize="20" fontFamily="Special Elite">OUTSKIRTS</text>
            <text x="1780" y="970" fill="rgba(255, 255, 255, 0.18)" fontSize="16" fontFamily="Special Elite">RESERVED FOR FUTURE OPS</text>
            <text x="220" y="1280" fill="rgba(255, 255, 255, 0.18)" fontSize="20" fontFamily="Special Elite">UNCHARTED QUARTER</text>
          </svg>

          {/* Project markers — restyled as race checkpoints: checkered gate, neon beacon, diamond badge */}
          {projects.map((project) => {
            const CategoryIcon = categoryMeta[project.category].icon;
            const neon = project.status === 'solved' ? '#39ff8e' : '#ffe34d';
            return (
            <div
              key={project.id}
              className="project-marker absolute transform -translate-x-1/2 -translate-y-full cursor-pointer"
              style={{ left: `${project.x}%`, top: `${project.y}%` }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              onClick={() => openProject(project)}
            >
              {/* Checkered checkpoint gate at ground level */}
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex w-8 h-2 overflow-hidden rounded-[2px] shadow-[0_0_10px_rgba(0,0,0,0.9)]">
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <div key={i} className={i % 2 === 0 ? 'flex-1 h-full bg-white' : 'flex-1 h-full bg-black'} />
                ))}
              </div>

              {/* Neon beacon pillar rising from the gate */}
              <div
                className="absolute bottom-1 left-1/2 -translate-x-1/2 w-[3px] h-9"
                style={{ background: `linear-gradient(to top, ${neon}, transparent)`, filter: `drop-shadow(0 0 4px ${neon})` }}
              />

              {/* Ping ring (radar-style ground marker) */}
              <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex items-center justify-center">
                <div
                  className="w-10 h-10 rounded-full border-2 pulse-ring"
                  style={{ borderColor: neon }}
                />
              </div>

              {/* Diamond checkpoint badge */}
              <div className="relative flex flex-col items-center animate-float" style={{ marginBottom: '2.25rem' }}>
                <div
                  className="relative z-10 w-7 h-7 rotate-45 rounded-[3px] border-2 flex items-center justify-center bg-detective-void"
                  style={{ borderColor: neon, boxShadow: `0 0 16px ${neon}, 0 0 4px ${neon} inset` }}
                >
                  <CategoryIcon className="w-4 h-4 -rotate-45 text-white" strokeWidth={2.5} />
                </div>
              </div>

              {/* Hover tooltip */}
              {hoveredProject === project.id && (
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 whitespace-nowrap z-20">
                  <div
                    className="bg-black/80 border border-detective-red/40 rounded-sm px-3 py-2"
                    style={{ backdropFilter: 'blur(6px)' }}
                  >
                    <p className="font-mono text-xs text-white">{project.codeName}</p>
                    <p className="font-mono text-[10px] text-detective-red-glow">{categoryMeta[project.category].label}</p>
                  </div>
                </div>
              )}
            </div>
            );
          })}
          </div>
          {/* End world layer — everything below is fixed HUD, unaffected by pan/zoom */}

          {/* Night-city vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.55) 100%)' }}
          />

          {/* Compass rose */}
          <div className="absolute top-4 right-4 w-12 h-12 rounded-full border-2 border-gray-500/60 bg-black/30 flex items-center justify-center pointer-events-none">
            <svg viewBox="0 0 40 40" className="w-8 h-8">
              <polygon points="20,4 24,20 20,17 16,20" fill="#4F7680" />
              <polygon points="20,36 24,20 20,23 16,20" fill="#9ca3af" />
              <text x="20" y="11" textAnchor="middle" fontSize="7" fill="#e5e7eb" fontFamily="Special Elite">N</text>
            </svg>
          </div>

          {/* Watermark */}
          <div className="absolute top-4 left-4 text-xs font-typewriter text-gray-600 pointer-events-none">
            SECTOR 7 // CLASSIFIED
          </div>
          <div className="absolute bottom-4 right-4 text-xs font-typewriter text-gray-600 pointer-events-none">
            SCALE: 1:{Math.round(5000 / view.scale)}
          </div>

          {/* Zoom controls */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-1 z-30">
            <button
              onClick={() => zoomBy(1)}
              disabled={view.scale >= maxScale - 0.001}
              className="w-8 h-8 rounded bg-black/50 border border-gray-500/60 flex items-center justify-center text-white hover:bg-detective-red transition-colors disabled:opacity-30 disabled:hover:bg-black/50"
              aria-label="Zoom in"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              onClick={resetView}
              disabled={view.scale <= minScale + 0.001 && view.x === 0 && view.y === 0}
              className="w-8 h-8 rounded bg-black/50 border border-gray-500/60 flex items-center justify-center text-white hover:bg-detective-red transition-colors disabled:opacity-30 disabled:hover:bg-black/50"
              aria-label="Reset view"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => zoomBy(-1)}
              disabled={view.scale <= minScale + 0.001}
              className="w-8 h-8 rounded bg-black/50 border border-gray-500/60 flex items-center justify-center text-white hover:bg-detective-red transition-colors disabled:opacity-30 disabled:hover:bg-black/50"
              aria-label="Zoom out"
            >
              <Minus className="w-4 h-4" />
            </button>
          </div>

          {/* Interaction hint, fades once the user has explored the map */}
          {view.scale <= minScale + 0.001 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] font-typewriter text-gray-500 tracking-wide pointer-events-none">
              SCROLL TO ZOOM // DRAG TO PAN
            </div>
          )}

          {/* Legend */}
          <div
            className="!absolute bottom-4 left-4 bg-black/70 border border-detective-red/30 rounded-sm px-4 py-2 w-fit pointer-events-none"
            style={{ backdropFilter: 'blur(6px)' }}
          >
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#39ff8e] shadow-[0_0_6px_#39ff8e]" />
                <span className="font-mono text-gray-300 tracking-wide">SOLVED</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#ffe34d] shadow-[0_0_6px_#ffe34d]" />
                <span className="font-mono text-gray-300 tracking-wide">IN PROGRESS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Project list (mobile friendly) */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {projects.map((project) => {
            const CategoryIcon = categoryMeta[project.category].icon;
            const neon = project.status === 'solved' ? '#39ff8e' : '#ffe34d';
            return (
              <button
                key={project.id}
                onClick={() => openProject(project)}
                className="bg-black/50 border border-detective-red/30 rounded-sm p-3 text-left hover:border-detective-red/60 hover:bg-white/5 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ background: neon, boxShadow: `0 0 6px ${neon}` }}
                    />
                    <span className="font-mono text-xs text-gray-500">CASE #{project.id}</span>
                  </div>
                  <CategoryIcon className="w-3.5 h-3.5 text-detective-red-glow" />
                </div>
                <p className="font-sans text-sm font-semibold text-white">{project.title}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <>
          {/* Backdrop */}
          <div
            className="modal-backdrop fixed inset-0 bg-black/70 backdrop-blur-md z-40"
            onClick={closeProject}
          />

          {/* Modal */}
          <div className="project-modal fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <div
              className="relative w-full max-w-2xl max-h-[85vh] bg-black/90 border border-detective-red/40 rounded-sm shadow-2xl overflow-y-auto pointer-events-auto"
              style={{ backdropFilter: 'blur(8px)' }}
              onClick={(e) => e.stopPropagation()}
            >
            <div className="p-6">
              {/* Close button */}
              <button
                onClick={closeProject}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors duration-300"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              {/* Status badge */}
              <div className="mb-6">
                {selectedProject.status === 'solved' ? (
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#39ff8e]/10 border border-[#39ff8e]/50 rounded-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#39ff8e]" />
                    <span className="font-mono text-[#39ff8e] text-xs tracking-[0.15em] uppercase">SOLVED</span>
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#ffe34d]/10 border border-[#ffe34d]/50 rounded-sm">
                    <Clock className="w-4 h-4 text-[#ffe34d]" />
                    <span className="font-mono text-[#ffe34d] text-xs tracking-[0.15em] uppercase">IN PROGRESS</span>
                  </div>
                )}
              </div>

              {/* Title */}
              <h3 className="font-sans text-2xl font-bold text-white uppercase mb-1">
                {selectedProject.codeName}
              </h3>
              <p className="font-mono text-detective-red-glow text-base mb-6">
                {selectedProject.title}
              </p>

              {/* Case details */}
              <div className="bg-white/5 border border-white/10 rounded-sm p-6 mb-6">
                {/* Problem */}
                <div className="mb-4">
                  <h4 className="font-mono text-xs tracking-[0.15em] text-detective-red-glow uppercase mb-2">The Problem</h4>
                  <p className="font-mono text-sm text-gray-300">{selectedProject.problem}</p>
                </div>

                {/* Solution */}
                <div className="mb-4">
                  <h4 className="font-mono text-xs tracking-[0.15em] text-detective-red-glow uppercase mb-2">The Solution</h4>
                  <p className="font-mono text-sm text-gray-300">{selectedProject.solution}</p>
                </div>

                {/* Tech used */}
                <div>
                  <h4 className="font-mono text-xs tracking-[0.15em] text-detective-red-glow uppercase mb-2">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-white/10 border border-white/10 rounded-sm text-xs font-mono text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              {selectedProject.github && (
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-3 bg-detective-red/80 hover:bg-detective-red transition-colors duration-300 rounded-sm"
                >
                  <Github className="w-5 h-5 text-white" />
                  <span className="font-mono text-sm text-white">View on GitHub</span>
                  <ExternalLink className="w-4 h-4 text-white/70 ml-auto" />
                </a>
              )}

              {/* Evidence number */}
              <div className="mt-6 text-center">
                <span className="font-mono text-xs text-gray-500">
                  EVIDENCE #00{selectedProject.id} // CLASSIFIED
                </span>
              </div>
            </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ProjectSection;
