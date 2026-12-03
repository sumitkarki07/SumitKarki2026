import { motion } from 'framer-motion';
import {
  FaArrowRight,
  FaEnvelope,
  FaFileAlt,
  FaGithub,
  FaLinkedin,
  FaRocket,
  FaTrophy,
} from 'react-icons/fa';
import { hero, personalInfo } from '../data/portfolioData';
import { scrollToSection } from '../utils/scroll';
import CountUp from './CountUp';

const ease = [0.22, 1, 0.36, 1];

const badgeIcons = { trophy: FaTrophy, paper: FaFileAlt, rocket: FaRocket };

const badgePlacement = [
  'left-0 top-6 sm:-left-8 animate-float-slow',
  'right-0 top-[44%] sm:-right-8 animate-float-slow delay-1',
  'bottom-6 left-2 sm:-left-4 animate-float-slow delay-2',
];

const badgeTone = ['bg-gold/25 text-coral-deep', 'bg-mist text-teal', 'bg-coral/15 text-coral'];

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
});

const Hero = () => (
  <section
    id="top"
    aria-labelledby="hero-title"
    className="relative overflow-hidden pt-24 pb-14 sm:pt-32 sm:pb-20"
  >
    <div className="absolute -left-24 top-32 hidden h-72 w-72 rounded-full bg-peach/70 blur-3xl sm:block" />
    <div className="absolute -right-16 bottom-20 hidden h-80 w-80 rounded-full bg-mist/80 blur-3xl sm:block" />
    <div className="absolute left-1/3 top-1/2 h-40 w-40 rounded-full bg-gold/20 blur-3xl sm:h-56 sm:w-56" />

    <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
      <div>
        <motion.p
          {...fadeUp(0)}
          className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-teal/25 bg-cream/90 px-3 py-1.5 text-xs font-semibold text-teal sm:text-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
          </span>
          Open to internships and research roles
        </motion.p>

        <motion.h1
          id="hero-title"
          {...fadeUp(0.05)}
          className="text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl"
        >
          Sumit Karki
        </motion.h1>

        <motion.p {...fadeUp(0.12)} className="mt-3 text-base font-medium text-teal sm:text-lg">
          {hero.role}
        </motion.p>

        <motion.p
          {...fadeUp(0.2)}
          className="mt-7 max-w-xl text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl"
        >
          {hero.statementLead}{' '}
          <span className="relative inline-block whitespace-nowrap text-coral">
            {hero.statementAccent}
            <motion.svg
              aria-hidden
              viewBox="0 0 300 14"
              preserveAspectRatio="none"
              className="absolute -bottom-1.5 left-0 h-2.5 w-full"
            >
              <motion.path
                d="M3 9c60-9 120 5 180-2 40-5 80 1 114 0"
                fill="none"
                stroke="#1a7a6d"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: 0.8, ease }}
              />
            </motion.svg>
          </span>
          .
        </motion.p>

        <motion.p
          {...fadeUp(0.3)}
          className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg"
        >
          {hero.intro}
        </motion.p>

        <motion.div
          {...fadeUp(0.4)}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
        >
          <button
            type="button"
            onClick={() => scrollToSection('#projects')}
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-coral px-6 py-3.5 font-semibold text-cream shadow-[0_14px_30px_rgba(228,90,60,0.3)] transition hover:-translate-y-0.5 hover:bg-coral-deep sm:px-7"
          >
            View my work
            <FaArrowRight className="transition-transform group-hover:translate-x-1" size={13} />
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('#contact')}
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink/15 bg-cream px-6 py-3 font-semibold text-ink transition hover:-translate-y-0.5 hover:border-teal hover:text-teal sm:px-7"
          >
            Contact me
          </button>
          <div className="flex gap-2.5 sm:ml-2">
            {[
              { icon: FaLinkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
              { icon: FaGithub, href: personalInfo.github, label: 'GitHub' },
              { icon: FaEnvelope, href: `mailto:${personalInfo.email}`, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'me noopener noreferrer' : undefined}
                aria-label={`Sumit Karki on ${label}`}
                className="grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-cream text-ink-soft transition hover:-translate-y-1 hover:border-coral hover:text-coral"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.figure
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease }}
        className="relative mx-auto w-full max-w-[300px] sm:max-w-[380px] lg:max-w-none"
      >
        <div className="absolute -inset-3 rotate-3 rounded-[2.4rem] bg-gradient-to-br from-coral/40 via-gold/30 to-teal/40" />
        <div className="relative overflow-hidden rounded-[2rem] border-4 border-cream bg-sand shadow-[0_28px_60px_rgba(27,61,58,0.22)]">
          <img
            src={personalInfo.profileImage}
            alt="Portrait of Sumit Karki, software engineering student at the University of Wisconsin–Green Bay"
            width="900"
            height="900"
            fetchPriority="high"
            decoding="async"
            className="aspect-[4/5] w-full object-cover object-[50%_30%]"
          />
        </div>

        {hero.badges.map((badge, index) => {
          const Icon = badgeIcons[badge.icon];
          return (
            <motion.div
              key={badge.detail}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.7 + index * 0.15, ease }}
              className={`absolute ${badgePlacement[index]}`}
            >
              <div className="flex items-center gap-2.5 rounded-2xl border border-ink/8 bg-cream/95 py-2 pl-2 pr-3.5 shadow-[0_14px_30px_rgba(27,61,58,0.16)] backdrop-blur">
                <span className={`grid h-9 w-9 place-items-center rounded-xl ${badgeTone[index]}`}>
                  <Icon size={15} />
                </span>
                <span className="leading-tight">
                  <span className="block text-[11px] font-medium text-ink-soft">{badge.label}</span>
                  <span className="block text-sm font-semibold text-ink">{badge.detail}</span>
                </span>
              </div>
            </motion.div>
          );
        })}
        <figcaption className="sr-only">
          Sumit Karki at the University of Wisconsin–Green Bay. HackPrinceton Fall 2026 winner, ICMLA 2026
          co-author and founder of Togress.
        </figcaption>
      </motion.figure>
    </div>

    <motion.dl
      {...fadeUp(0.6)}
      className="relative z-10 mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-3 px-4 sm:mt-20 sm:px-6 lg:grid-cols-4"
    >
      {hero.stats.map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col-reverse rounded-2xl border border-ink/8 bg-cream/90 p-4 shadow-sm sm:p-5"
        >
          <dt className="mt-1 text-sm leading-snug text-ink-soft">{stat.label}</dt>
          <dd className="text-3xl font-bold tabular-nums tracking-tight text-ink sm:text-4xl">
            <CountUp end={stat.value} decimals={stat.decimals ?? 0} suffix={stat.suffix ?? ''} />
          </dd>
        </div>
      ))}
    </motion.dl>
  </section>
);

export default Hero;
