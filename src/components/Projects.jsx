import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaExternalLinkAlt, FaGithub, FaTrophy, FaRocket } from 'react-icons/fa';
import { featuredProjects, projects } from '../data/portfolioData';
import SectionTitle from './SectionTitle';

const ease = [0.22, 1, 0.36, 1];

const linkIcon = (label) => (label.toLowerCase().includes('code') ? FaGithub : FaExternalLinkAlt);

const LinkRow = ({ links }) => (
  <div className="flex flex-wrap gap-2.5">
    {links.map((link, index) => {
      const Icon = linkIcon(link.label);
      return (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 ${
            index === 0
              ? 'bg-ink text-cream hover:bg-coral'
              : 'border border-ink/15 bg-cream text-ink hover:border-coral hover:text-coral'
          }`}
        >
          <Icon size={13} /> {link.label}
        </a>
      );
    })}
  </div>
);

const TechList = ({ items }) => (
  <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
    {items.map((tech) => (
      <li key={tech} className="rounded-full bg-mist/70 px-2.5 py-1 text-xs font-semibold text-teal">
        {tech}
      </li>
    ))}
  </ul>
);

/* ---------- FarCare visual: sustained-threshold heart-rate alert ---------- */

const ECG_PATH =
  'M0 72 L36 72 L44 64 L50 80 L56 26 L62 90 L68 72 L116 72 L124 64 L130 80 L136 26 L142 90 L148 72 L196 72 L204 64 L210 80 L216 26 L222 90 L228 72 L276 72 L284 64 L290 80 L296 26 L302 90 L308 72 L340 72';

const FarCareVisual = () => (
  <div className="flex h-full flex-col justify-center gap-6 rounded-2xl bg-lab p-5 text-cream sm:p-7">
    <div>
      <div className="flex items-center justify-between text-xs text-cream/65">
        <span>Heart rate from watch</span>
        <span className="flex items-center gap-1.5 text-teal-bright">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-bright" /> Live
        </span>
      </div>
      <svg viewBox="0 0 340 110" className="mt-3 w-full" role="img" aria-label="Heart-rate trace with brief spikes above a 120 bpm threshold that do not trigger an alert">
        <line x1="0" y1="40" x2="340" y2="40" stroke="#c9a24a" strokeDasharray="5 5" strokeWidth="1.2" />
        <text x="2" y="34" fill="#c9a24a" fontSize="10" fontFamily="Inter, sans-serif">
          120 bpm
        </text>
        <path d={ECG_PATH} fill="none" stroke="#2a9b8a" strokeWidth="2.4" strokeLinejoin="round" opacity="0.25" />
        <path
          d={ECG_PATH}
          pathLength="640"
          className="ecg-line"
          fill="none"
          stroke="#e45a3c"
          strokeWidth="2.4"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <p className="mt-2 text-xs leading-relaxed text-cream/60">
        Spikes cross the line, but an alert fires only when every reading in the window does.
      </p>
    </div>
    <ol className="grid gap-2 text-xs sm:grid-cols-3">
      {['Check-in by text', 'Sustained alert', 'Escalate to Care Circle'].map((step, index) => (
        <li key={step} className="flex items-center gap-2 rounded-lg border border-cream/12 bg-cream/5 px-2.5 py-2 text-cream/85">
          <span className="font-semibold text-gold">{index + 1}.</span>
          {step}
        </li>
      ))}
    </ol>
  </div>
);

/* ---------- Togress visual: live status board ---------- */

const STATUSES = [
  { label: 'To Do', tone: 'bg-sand text-ink' },
  { label: 'On Track', tone: 'bg-teal text-cream' },
  { label: 'Need Help', tone: 'bg-gold text-ink' },
  { label: 'Blocked', tone: 'bg-coral text-cream' },
  { label: 'Completed', tone: 'bg-ink text-cream' },
];

const TASKS = [
  { task: 'Book venue for Cultural Night', role: 'Events Lead', start: 1 },
  { task: 'Submit budget request', role: 'Treasurer', start: 4 },
  { task: 'Update sponsor list', role: 'President', start: 2 },
];

const TogressVisual = () => {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setInterval(() => setTick((value) => value + 1), 1800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex h-full flex-col justify-center gap-4 rounded-2xl border border-ink/8 bg-parchment p-5 sm:p-7">
      <div className="flex items-center justify-between text-xs text-ink-soft">
        <span>Student organization workspace</span>
        <span>This term</span>
      </div>
      <ul className="space-y-2.5">
        {TASKS.map((item, index) => {
          const status = STATUSES[(item.start + Math.floor((tick + index) / 2)) % STATUSES.length];
          return (
            <li key={item.task} className="flex items-center justify-between gap-3 rounded-xl bg-cream px-3.5 py-3 shadow-sm">
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-ink">{item.task}</span>
                <span className="block text-xs text-ink-soft">{item.role}</span>
              </span>
              <motion.span
                key={status.label}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${status.tone}`}
              >
                {status.label}
              </motion.span>
            </li>
          );
        })}
      </ul>
      <div className="flex items-center justify-between rounded-xl border border-dashed border-teal/40 bg-mist/40 px-3.5 py-2.5 text-xs font-semibold text-teal">
        <span>Handover ready</span>
        <span className="inline-flex items-center gap-1.5">
          Next Treasurer <FaArrowRight size={10} />
        </span>
      </div>
    </div>
  );
};

const visuals = { farcare: FarCareVisual, togress: TogressVisual };
const badgeIcon = { farcare: FaTrophy, togress: FaRocket };

/* ---------- section ---------- */

const Projects = () => (
  <section id="projects" aria-labelledby="projects-title" className="relative py-16 sm:py-24">
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <SectionTitle
        id="projects-title"
        title="Projects"
        subtitle="Selected products and projects, including an award-winning AI care platform and a startup I founded."
      />

      <div className="space-y-6">
        {featuredProjects.map((project, index) => {
          const Visual = visuals[project.id];
          const BadgeIcon = badgeIcon[project.id];
          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease }}
              className="grid gap-6 rounded-[2rem] border border-ink/8 bg-cream p-5 shadow-[0_24px_60px_rgba(27,61,58,0.09)] sm:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10"
            >
              <div className={`flex flex-col ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <p className="inline-flex w-fit items-center gap-2 rounded-full bg-coral/10 px-3 py-1.5 text-xs font-bold text-coral">
                  <BadgeIcon size={12} /> {project.badge}
                </p>
                <p className="mt-2 text-sm text-ink-soft">
                  {project.badgeDetail}
                </p>
                <h3 className="mt-4 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-lg font-semibold text-teal">{project.tagline}</p>
                <p className="mt-4 leading-relaxed text-ink-soft">{project.description}</p>
                <ul className="mt-5 space-y-2.5">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                      <span aria-hidden className="mt-0.5 text-teal">
                        ▹
                      </span>
                      {highlight}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <TechList items={project.techStack} />
                </div>
                <div className="mt-6">
                  <LinkRow links={project.links} />
                </div>
              </div>
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <Visual />
              </div>
            </motion.article>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => {
          const wide = Boolean(project.images);
          return (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.07, ease }}
              whileHover={{ y: -6 }}
              className={`flex flex-col rounded-3xl border border-ink/8 bg-cream p-5 shadow-[0_16px_40px_rgba(27,61,58,0.07)] sm:p-6 ${
                wide ? 'md:col-span-2' : ''
              }`}
            >
              <div className={`flex-1 ${wide ? 'grid gap-5 lg:grid-cols-[1fr_1fr]' : ''}`}>
                {wide && (
                  <div className="grid grid-cols-2 gap-2 lg:order-2">
                    {project.images.map((image) => (
                      <img
                        key={image.src}
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        loading="lazy"
                        decoding="async"
                        className={`h-36 w-full rounded-2xl object-cover sm:h-44 lg:h-full ${image.position}`}
                      />
                    ))}
                  </div>
                )}
                <div className="flex flex-col">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-coral/10 px-2.5 py-1 text-xs font-semibold text-coral">
                      {project.badge}
                    </span>
                    <span className="text-xs text-ink-soft">{project.category}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-semibold text-ink">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{project.description}</p>
                  <div className="mt-4">
                    <TechList items={project.techStack} />
                  </div>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-4 border-t border-ink/8 pt-4">
                {project.links.map((link) => {
                  const Icon = linkIcon(link.label);
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-coral"
                    >
                      <Icon size={13} /> {link.label}
                    </a>
                  );
                })}
                {project.note && <span className="text-sm font-medium text-ink-soft">{project.note}</span>}
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Projects;
