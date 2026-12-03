import { motion } from 'framer-motion';
import { FaArrowRight, FaExternalLinkAlt } from 'react-icons/fa';
import { experience } from '../data/portfolioData';
import { scrollToSection } from '../utils/scroll';
import SectionTitle from './SectionTitle';

const Experience = () => (
  <section id="experience" aria-labelledby="experience-title" className="relative bg-sand/40 py-16 sm:py-24">
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <SectionTitle
        id="experience-title"
        title="Experience"
        subtitle="Professional, entrepreneurial and teaching roles. Research positions are listed in the Research section."
      />

      <ol className="relative mx-auto max-w-4xl space-y-6 border-l-2 border-dashed border-ink/15 pl-6 sm:pl-10">
        {experience.map((exp, index) => (
          <motion.li
            key={exp.title}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className="relative"
          >
            <span
              aria-hidden
              className={`absolute -left-[33px] top-7 h-4 w-4 rounded-full border-[3px] border-parchment sm:-left-[49px] ${
                index === 0 ? 'bg-coral shadow-[0_0_0_6px_rgba(228,90,60,0.18)]' : 'bg-teal'
              }`}
            />
            <article className="rounded-3xl border border-ink/8 bg-cream p-5 shadow-[0_18px_44px_rgba(27,61,58,0.07)] transition hover:shadow-[0_22px_50px_rgba(27,61,58,0.12)] sm:p-7">
              <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-ink sm:text-2xl">{exp.title}</h3>
                  <p className="mt-0.5 font-semibold text-teal">
                    {exp.companyUrl ? (
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-coral"
                      >
                        {exp.company} <FaExternalLinkAlt size={11} />
                      </a>
                    ) : (
                      exp.company
                    )}
                  </p>
                  <p className="mt-1.5 text-sm text-ink-soft">{exp.summary}</p>
                </div>
                <span className="w-fit shrink-0 rounded-full bg-peach px-3 py-1 text-xs font-medium text-ink">
                  {exp.duration}
                </span>
              </header>

              <ul className="mt-5 space-y-2.5">
                {exp.achievements.map((achievement) => (
                  <li key={achievement} className="flex items-start gap-3 text-[15px] leading-relaxed text-ink-soft">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>

              {exp.tags && (
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Skills used">
                  {exp.tags.map((tag) => (
                    <li key={tag} className="rounded-full bg-mist/70 px-2.5 py-1 text-xs font-semibold text-teal">
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </motion.li>
        ))}
      </ol>

      <div className="mx-auto mt-8 max-w-4xl pl-6 sm:pl-10">
        <a
          href="#research"
          onClick={(event) => {
            event.preventDefault();
            scrollToSection('#research');
          }}
          className="group inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-coral"
        >
          View my research experience
          <FaArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </div>
  </section>
);

export default Experience;
