import { motion } from 'framer-motion';
import {
  FaBookOpen,
  FaGlobeAmericas,
  FaHandshake,
  FaMedal,
  FaRocket,
  FaStar,
  FaTrophy,
} from 'react-icons/fa';
import { awards } from '../data/portfolioData';
import SectionTitle from './SectionTitle';

const iconMap = {
  trophy: FaTrophy,
  rocket: FaRocket,
  paper: FaBookOpen,
  medal: FaMedal,
  star: FaStar,
  globe: FaGlobeAmericas,
  people: FaHandshake,
};

const featured = awards.filter((award) => award.featured);
const others = awards.filter((award) => !award.featured);

const Awards = () => (
  <section id="awards" aria-labelledby="awards-title" className="relative bg-sand/40 py-16 sm:py-24">
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <SectionTitle
        id="awards-title"
        title="Honors and Awards"
        subtitle="Competition results, scholarships and publications."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {featured.map((award, index) => {
          const Icon = iconMap[award.icon];
          return (
            <motion.article
              key={award.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="relative overflow-hidden rounded-3xl bg-ink p-6 text-cream shadow-[0_24px_50px_rgba(27,61,58,0.22)] sm:p-7"
            >
              <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-coral/30 blur-2xl" />
              <div className="relative flex items-start gap-4">
                <motion.span
                  whileHover={{ rotate: -12, scale: 1.1 }}
                  className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gold text-xl text-ink"
                >
                  {Icon && <Icon />}
                </motion.span>
                <div>
                  <p className="text-sm font-medium text-gold">{award.result}</p>
                  <h3 className="mt-1 text-xl font-semibold sm:text-2xl">{award.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/75">{award.description}</p>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {others.map((award, index) => {
          const Icon = iconMap[award.icon];
          return (
            <motion.article
              key={award.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.07 }}
              whileHover={{ y: -5 }}
              className="flex items-start gap-4 rounded-3xl border border-ink/8 bg-cream p-5 shadow-sm"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold/20 text-coral">
                {Icon && <Icon />}
              </span>
              <div>
                <h3 className="text-base font-semibold leading-snug text-ink">{award.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{award.description}</p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Awards;
