import { BriefcaseBusiness, CalendarDays, MapPin } from 'lucide-react';

interface Experience {
  role: string;
  organization: string;
  period?: string;
  location?: string;
  details: string[];
  current?: boolean;
}

const experiences: Experience[] = [
  {
    role: 'Security Device Management Engineer',
    organization: 'Defenxor (PT Defender Nusa Semesta)',
    period: 'August 2026 – Present · 5 months',
    location: 'South Jakarta, Jakarta, Indonesia',
    details: [
      'Monitor and manage enterprise Firewall, WAF, EDR, and PAM solutions on a shift basis in accordance with established SLAs.',
      'Handle customer requests for security device administration, configuration, troubleshooting, and operational support.',
      'Execute IP blocking, security rule enforcement, and access management across Firewall and WAF platforms based on SOC requests.',
      'Apply security patches, update attack signatures, and tune policies to address emerging threats and vulnerabilities.',
    ],
    current: true,
  },
  {
    role: 'Teaching Assistant, Basic Programming Practicum',
    organization: 'Universitas Gadjah Mada',
    period: 'February 2026 – June 2026 · 5 months',
    location: 'Yogyakarta, Indonesia',
    details: [
      'Assisted students in learning programming fundamentals using C++.',
      'Guided students in implementing algorithms, data structures, and object-oriented programming concepts.',
      'Provided support for debugging, code optimization, and problem-solving activities.',
      'Evaluated programming assignments and practical examinations.',
      'Collaborated with instructors in preparing laboratory modules and assessment materials.',
    ],
  },
  {
    role: 'Teaching Assistant, Basic Science Practicum',
    organization: 'Universitas Gadjah Mada · Department of Electrical Engineering and Information Technology',
    period: 'August 2025 – December 2025 · 5 months',
    location: 'Yogyakarta, Indonesia',
    details: [
      'Assisted lecturers in conducting Basic Science Practicum sessions for undergraduate students.',
      'Guided students in laboratory activities, experiments, and scientific data analysis.',
      'Evaluated laboratory reports and provided academic feedback.',
      'Supported laboratory preparation, equipment management, and practical assessments.',
      'Facilitated student understanding of scientific concepts through hands-on learning activities.',
    ],
  },
  {
    role: 'Back End Developer',
    organization: 'Pusat Pertahanan Siber Indonesia',
    period: 'December 2024 – January 2025 · 2 months',
    location: 'Jakarta, Indonesia',
    details: [
      'Designed and developed a secure CSIRT web portal in accordance with government cybersecurity standards.',
      'Built RESTful APIs to support data integration and system scalability.',
      'Implemented a web-based cybersecurity incident reporting and management system.',
      'Optimized application performance, database structure, and system security.',
    ],
  },
  {
    role: 'Assistant Tutor, Probability and Random Variables',
    organization: 'DTETI FT UGM',
    period: 'February 2024 – July 2024',
    details: [
      'Conducted tutoring sessions on probability concepts and distributions.',
      'Prepared, evaluated, and graded quizzes and assignments to assess student understanding.',
    ],
  },
  {
    role: 'Cyber Security Student',
    organization: 'Night Login DTETI FT UGM',
    period: 'January 2024 – June 2024 · 6 months',
    location: 'Indonesia',
    details: [],
  },
];

const ExperienceSection = () => (
  <div className="min-h-screen flex items-center justify-center py-20 px-4 md:pl-56 lg:pl-64">
    <div className="max-w-4xl w-full">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-3 mb-3">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-detective-red" />
          <span className="font-mono text-[11px] tracking-[0.3em] text-detective-red uppercase">
            PROFESSIONAL HISTORY
          </span>
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-detective-red" />
        </div>
        <h2
          className="font-sans text-4xl md:text-5xl font-bold tracking-wide text-white uppercase"
          style={{ textShadow: '0 2px 24px rgba(0,0,0,0.9)' }}
        >
          Experience
        </h2>
      </div>

      <div className="border border-detective-red/30 bg-black/50 divide-y divide-white/10">
        {experiences.map((experience) => (
          <article key={`${experience.organization}-${experience.role}`} className="relative p-5 md:p-7">
            <div className="flex gap-4">
              <div className="w-10 h-10 shrink-0 border border-detective-red/40 bg-detective-red/10 flex items-center justify-center text-detective-red-glow">
                <BriefcaseBusiness className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-sans text-lg md:text-xl font-semibold text-white">{experience.role}</h3>
                    <p className="font-mono text-sm text-gray-300 mt-1">{experience.organization}</p>
                  </div>
                  {experience.current && (
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-green-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      Current
                    </span>
                  )}
                </div>

                {(experience.period || experience.location) && (
                  <div className="flex flex-wrap gap-x-5 gap-y-2 mt-3 text-xs font-mono text-gray-500">
                    {experience.period && (
                      <span className="inline-flex items-center gap-2">
                        <CalendarDays className="w-3.5 h-3.5 text-detective-red" />
                        {experience.period}
                      </span>
                    )}
                    {experience.location && (
                      <span className="inline-flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-detective-red" />
                        {experience.location}
                      </span>
                    )}
                  </div>
                )}

                {experience.details.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-gray-400 list-disc pl-4 marker:text-detective-red">
                    {experience.details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </div>
);

export default ExperienceSection;