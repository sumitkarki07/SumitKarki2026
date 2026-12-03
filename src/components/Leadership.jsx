import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaQuoteLeft } from 'react-icons/fa';
import { hackgb, leadership } from '../data/portfolioData';
import SectionTitle from './SectionTitle';

const ease = [0.22, 1, 0.36, 1];

const HackGBSpotlight = () => (
  <motion.article
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.6, ease }}
    className="grid overflow-hidden rounded-[2rem] border border-ink/8 bg-cream shadow-[0_24px_60px_rgba(27,61,58,0.1)] lg:grid-cols-[1.15fr_0.85fr]"
  >
    <figure className="relative">
      <div className="overflow-hidden lg:absolute lg:inset-0">
        <motion.img
          src={hackgb.image.src}
          alt={hackgb.image.alt}
          width={hackgb.image.width}
          height={hackgb.image.height}
          loading="lazy"
          decoding="async"
          initial={{ scale: 1.08 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease }}
          className="aspect-[1307/800] w-full object-cover object-[center_60%] lg:aspect-auto lg:h-full"
        />
      </div>
      <figcaption className="absolute bottom-3 left-3 rounded-full bg-ink/80 px-3 py-1 text-xs text-cream/90 backdrop-blur">
        HackGB 2026 organizing team · {hackgb.image.credit}
      </figcaption>
    </figure>

    <div className="flex flex-col p-6 sm:p-8">
      <p className="text-sm font-medium text-coral">
        {hackgb.dates} · Green Bay, WI
      </p>
      <h3 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{hackgb.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-[15px]">{hackgb.description}</p>

      <dl className="mt-5 grid grid-cols-2 gap-2.5">
        {hackgb.stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 + index * 0.08 }}
            className="flex flex-col-reverse rounded-xl bg-parchment px-3.5 py-3"
          >
            <dt className="text-xs text-ink-soft">{stat.label}</dt>
            <dd className="text-2xl font-bold tabular-nums text-ink">{stat.value}</dd>
          </motion.div>
        ))}
      </dl>

      <blockquote className="mt-5 rounded-xl border-l-4 border-teal bg-mist/40 px-4 py-3">
        <FaQuoteLeft aria-hidden className="text-teal/60" size={12} />
        <p className="mt-1 text-sm italic leading-relaxed text-ink">{hackgb.quote}</p>
        <footer className="mt-1.5 text-xs text-ink-soft">— {hackgb.quoteSource}</footer>
      </blockquote>

      <div className="mt-auto flex flex-wrap gap-4 pt-5">
        {hackgb.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-coral"
          >
            {link.label} <FaExternalLinkAlt size={10} />
          </a>
        ))}
      </div>
    </div>
  </motion.article>
);

const Leadership = () => (
  <section id="leadership" aria-labelledby="leadership-title" className="relative bg-sand/40 py-16 sm:py-24">
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <SectionTitle
        id="leadership-title"
        title="Leadership"
        subtitle="Community building, event organization and student government at UW–Green Bay."
      />

      <HackGBSpotlight />

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {leadership.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: (index % 2) * 0.08, ease }}
            whileHover={{ y: -4 }}
            className={`rounded-3xl border bg-cream p-5 shadow-sm sm:p-6 ${
              item.featured ? 'border-coral/25 md:col-span-2' : 'border-ink/8'
            }`}
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-ink sm:text-xl">{item.title}</h3>
                <p className="font-semibold text-teal">{item.organization}</p>
              </div>
              <span className="w-fit shrink-0 rounded-full bg-peach px-3 py-1 text-xs font-medium text-ink">
                {item.duration}
              </span>
            </div>
            <ul className={`mt-4 gap-x-8 space-y-2 ${item.featured ? 'md:grid md:grid-cols-2 md:space-y-0 md:gap-y-2' : ''}`}>
              {item.achievements.map((achievement) => (
                <li key={achievement} className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                  {achievement}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Leadership;
