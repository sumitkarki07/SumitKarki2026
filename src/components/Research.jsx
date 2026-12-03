import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaArrowRight, FaCheck, FaCopy, FaExternalLinkAlt } from 'react-icons/fa';
import { research } from '../data/portfolioData';
import { scrollToSection } from '../utils/scroll';
import SectionTitle from './SectionTitle';
import CountUp from './CountUp';

const ease = [0.22, 1, 0.36, 1];

const statusStyles = {
  Ongoing: 'border-teal-bright/50 bg-teal-bright/15 text-mist',
  'Under review': 'border-gold/50 bg-gold/15 text-gold',
  Complete: 'border-cream/25 bg-cream/10 text-cream/80',
  Published: 'border-coral/50 bg-coral/15 text-peach',
};

const StatusChip = ({ status }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusStyles[status]}`}
  >
    {status === 'Ongoing' && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-bright" />}
    {status}
  </span>
);

/* ---------- figures ---------- */

const PipelineFigure = ({ figure }) => (
  <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
    {figure.steps.map((step, index) => (
      <motion.li
        key={step}
        initial={{ opacity: 0, x: -8 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35, delay: index * 0.12 }}
        className="flex items-center gap-1.5"
      >
        <span className="rounded-md border border-cream/15 bg-lab px-2 py-1 text-xs text-cream/85">
          {step}
        </span>
        {index < figure.steps.length - 1 && (
          <span aria-hidden className="text-xs text-gold">
            →
          </span>
        )}
      </motion.li>
    ))}
  </ol>
);

const MetricsFigure = ({ figure }) => (
  <dl className="space-y-2.5">
    {figure.metrics.map((metric, index) => (
      <div key={metric.label}>
        <div className="mb-1 flex justify-between text-xs">
          <dt className="text-cream/70">{metric.label}</dt>
          <dd className="font-semibold tabular-nums text-gold">{metric.value.toFixed(2)}%</dd>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-cream/10">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${metric.value}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: index * 0.12, ease }}
            className="h-full rounded-full bg-gradient-to-r from-coral via-gold to-teal-bright"
          />
        </div>
      </div>
    ))}
  </dl>
);

const ReductionFigure = ({ figure }) => (
  <div className="space-y-2.5 text-xs">
    {[
      { label: figure.beforeLabel, value: figure.before, tone: 'bg-cream/35' },
      { label: figure.afterLabel, value: figure.after, tone: 'bg-gradient-to-r from-teal-bright to-gold' },
    ].map((bar, index) => (
      <div key={bar.label}>
        <div className="mb-1 flex justify-between text-cream/70">
          <span>{bar.label}</span>
          <span className={index === 1 ? 'font-semibold text-gold' : ''}>{index === 1 ? figure.delta : 'Reference'}</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-cream/10">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${bar.value * 100}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: index * 0.2, ease }}
            className={`h-full rounded-full ${bar.tone}`}
          />
        </div>
      </div>
    ))}
    <p className="pt-1 text-xs leading-relaxed text-cream/55">Bar length shows relative MAE; shorter is better.</p>
  </div>
);

const figures = { pipeline: PipelineFigure, metrics: MetricsFigure, reduction: ReductionFigure };

/* ---------- panels ---------- */

const ProjectsPanel = () => (
  <div className="grid gap-5 md:grid-cols-2">
    {research.projects.map((project, index) => {
      const Figure = figures[project.figure.type];
      return (
        <motion.article
          key={project.title}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: index * 0.08, ease }}
          className="flex flex-col rounded-2xl border border-cream/12 bg-lab-soft/80 p-5 backdrop-blur-sm transition hover:border-gold/40 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <StatusChip status={project.status} />
            <span className="text-xs text-cream/60">{project.duration}</span>
          </div>
          <h3 className="mt-3 text-xl font-semibold leading-snug text-cream">{project.title}</h3>
          <p className="mt-1 text-sm text-cream/65">{project.org}</p>
          <p className="mt-0.5 text-sm font-medium text-teal-bright">{project.role}</p>

          <p className="mt-4 text-sm leading-relaxed text-cream/80">
            <span className="font-semibold text-cream">Objective: </span>
            {project.objective}
          </p>

          <figure className="mt-5 rounded-xl border border-dashed border-cream/15 bg-black/10 p-4">
            <Figure figure={project.figure} />
            <figcaption className="mt-3 text-xs text-cream/55">Figure: {project.figure.caption}</figcaption>
          </figure>

          <ul className="mt-5 space-y-2">
            {project.contributions.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-cream/75">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <ul className="mt-auto flex flex-wrap gap-1.5 pt-5" aria-label="Topics">
            {project.tags.map((tag) => (
              <li key={tag} className="rounded-full bg-cream/10 px-2.5 py-1 text-xs text-cream/80">
                {tag}
              </li>
            ))}
          </ul>
        </motion.article>
      );
    })}
  </div>
);

const toCitationName = (fullName) => {
  const parts = fullName.split(' ');
  const last = parts.pop();
  const initials = parts.map((part) => (part.endsWith('.') ? part : `${part[0]}.`)).join(' ');
  return `${last}, ${initials}`;
};

const formatCitation = (pub) => {
  const names = pub.authors.map(toCitationName);
  const authorList =
    names.length > 1 ? `${names.slice(0, -1).join(', ')}, & ${names[names.length - 1]}` : names[0];
  const status = pub.status === 'Published' ? '' : ` Manuscript ${pub.status.toLowerCase()}.`;
  return `${authorList} (${pub.year}). ${pub.title}. ${pub.venue}.${status}`;
};

const PublicationsPanel = () => {
  const [copied, setCopied] = useState(null);

  const copy = async (pub) => {
    try {
      await navigator.clipboard.writeText(formatCitation(pub));
      setCopied(pub.title);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied(null);
    }
  };

  return (
    <ol className="space-y-5">
      {research.publications.map((pub, index) => (
        <motion.li
          key={pub.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: index * 0.1, ease }}
          className="grid gap-4 rounded-2xl border border-cream/12 bg-lab-soft/80 p-5 sm:grid-cols-[auto_1fr] sm:gap-6 sm:p-7"
        >
          <span className="text-2xl font-semibold tabular-nums text-gold">[{index + 1}]</span>
          <article>
            <div className="flex flex-wrap items-center gap-2">
              <StatusChip status={pub.status} />
              <span className="text-xs text-cream/60">{pub.statusNote}</span>
              <span className="rounded-full bg-cream/10 px-2.5 py-0.5 text-xs font-medium text-cream/85">
                {pub.role}
              </span>
            </div>
            <h3 className="mt-3 text-lg font-semibold leading-snug text-cream sm:text-xl">{pub.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-cream/70">
              {pub.authors.map((author, authorIndex) => (
                <span key={author}>
                  {author === 'Sumit Karki' ? (
                    <strong className="font-semibold text-gold">{author}</strong>
                  ) : (
                    author
                  )}
                  {authorIndex < pub.authors.length - 1 ? ', ' : ''}
                </span>
              ))}
            </p>
            <p className="mt-1 text-sm italic text-cream/60">
              {pub.venue}, {pub.year}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {pub.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-cream/20 px-3 py-1.5 text-xs font-semibold text-cream transition hover:border-gold hover:text-gold"
                >
                  {link.label} <FaExternalLinkAlt size={9} />
                </a>
              ))}
              <button
                type="button"
                onClick={() => copy(pub)}
                className="inline-flex items-center gap-1.5 rounded-full bg-cream/10 px-3 py-1.5 text-xs font-semibold text-cream transition hover:bg-cream/20"
              >
                {copied === pub.title ? <FaCheck size={10} /> : <FaCopy size={10} />}
                {copied === pub.title ? 'Citation copied' : 'Copy citation'}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied === pub.title ? 'Citation copied to clipboard' : ''}
              </span>
            </div>
          </article>
        </motion.li>
      ))}
    </ol>
  );
};

const InterestsPanel = () => (
  <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease }}
      className="rounded-2xl border border-cream/12 bg-lab-soft/80 p-5 sm:p-7"
    >
      <h3 className="text-base font-semibold text-gold">Research interests</h3>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {research.interests.map((interest, index) => (
          <motion.li
            key={interest.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 + index * 0.06 }}
            className="rounded-xl border border-cream/10 bg-black/10 p-4"
          >
            <p className="text-base font-semibold text-cream">{interest.name}</p>
            <p className="mt-1 text-sm leading-relaxed text-cream/65">{interest.note}</p>
          </motion.li>
        ))}
      </ul>
    </motion.div>

    <div className="grid gap-5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.1, ease }}
        className="rounded-2xl border border-cream/12 bg-lab-soft/80 p-5 sm:p-6"
      >
        <h3 className="text-base font-semibold text-gold">Methods</h3>
        <ul className="mt-4 space-y-2">
          {research.methods.map((method) => (
            <li key={method} className="flex items-center gap-3 text-sm text-cream/80">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
              {method}
            </li>
          ))}
        </ul>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.18, ease }}
        className="rounded-2xl border border-cream/12 bg-lab-soft/80 p-5 sm:p-6"
      >
        <h3 className="text-base font-semibold text-gold">Tools</h3>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {research.toolkit.map((tool) => (
            <li key={tool} className="rounded-full bg-cream/10 px-2.5 py-1 text-xs text-cream/85">
              {tool}
            </li>
          ))}
        </ul>
      </motion.div>
      <a
        href="#contact"
        onClick={(event) => {
          event.preventDefault();
          scrollToSection('#contact');
        }}
        className="group flex items-center justify-between gap-3 rounded-2xl bg-gold px-5 py-4 font-semibold text-lab transition hover:bg-peach"
      >
        Open to research collaborations
        <FaArrowRight className="transition-transform group-hover:translate-x-1" />
      </a>
    </div>
  </div>
);

const tabs = [
  { id: 'projects', label: 'Research projects', short: 'Projects', count: research.projects.length, Panel: ProjectsPanel },
  { id: 'publications', label: 'Publications', short: 'Papers', count: research.publications.length, Panel: PublicationsPanel },
  { id: 'interests', label: 'Interests & methods', short: 'Interests', Panel: InterestsPanel },
];

/* ---------- section ---------- */

const Research = () => {
  const [active, setActive] = useState(tabs[0].id);
  const tabRefs = useRef({});

  const onKeyDown = (event) => {
    const current = tabs.findIndex((tab) => tab.id === active);
    let next = null;
    if (event.key === 'ArrowRight') next = (current + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next === null) return;
    event.preventDefault();
    setActive(tabs[next].id);
    tabRefs.current[tabs[next].id]?.focus();
  };

  const ActivePanel = tabs.find((tab) => tab.id === active).Panel;

  return (
    <section
      id="research"
      aria-labelledby="research-title"
      className="lab-grid relative overflow-hidden py-16 text-cream sm:py-24"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="lab-scan absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-transparent via-teal-bright/10 to-transparent" />
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-teal/25 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-coral/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle id="research-title" title="Research" subtitle={research.intro} tone="dark" />

        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {research.keyResults.map((result, index) => (
            <motion.div
              key={result.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08, ease }}
              className="flex flex-col-reverse rounded-2xl border border-cream/12 bg-lab-soft/70 p-4 sm:p-5"
            >
              <dt className="mt-2">
                <span className="block text-sm font-semibold text-cream">{result.label}</span>
                <span className="mt-1 block text-xs leading-snug text-cream/55">{result.context}</span>
              </dt>
              <dd className="text-3xl font-bold tabular-nums tracking-tight text-gold sm:text-4xl">
                <CountUp end={result.value} decimals={result.decimals ?? 0} suffix={result.suffix ?? ''} />
              </dd>
            </motion.div>
          ))}
        </dl>

        <div
          role="tablist"
          aria-label="Research content"
          onKeyDown={onKeyDown}
          className="mt-12 flex w-full gap-1 overflow-x-auto rounded-full border border-cream/12 bg-black/15 p-1 sm:w-fit"
        >
          {tabs.map((tab) => {
            const selected = tab.id === active;
            return (
              <button
                key={tab.id}
                ref={(node) => {
                  tabRefs.current[tab.id] = node;
                }}
                type="button"
                role="tab"
                id={`research-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`research-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(tab.id)}
                className={`relative flex-1 whitespace-nowrap rounded-full px-3 py-2.5 text-sm font-semibold transition-colors sm:flex-none sm:px-5 ${
                  selected ? 'text-lab' : 'text-cream/70 hover:text-cream'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="research-tab-pill"
                    className="absolute inset-0 rounded-full bg-cream"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">
                  <span className="sm:hidden">{tab.short}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                  {tab.count !== undefined && (
                    <span className={`ml-1.5 text-xs font-semibold ${selected ? 'text-coral' : 'text-gold'}`}>
                      {tab.count}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            role="tabpanel"
            id={`research-panel-${active}`}
            aria-labelledby={`research-tab-${active}`}
            tabIndex={0}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-6 focus-visible:outline-gold"
          >
            <ActivePanel />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Research;
