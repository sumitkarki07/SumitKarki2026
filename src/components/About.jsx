import { motion } from 'framer-motion';
import { FaCode, FaFlask, FaGraduationCap, FaProjectDiagram } from 'react-icons/fa';
import { about, personalInfo, education } from '../data/portfolioData';
import SectionTitle from './SectionTitle';

const pillarIcons = { network: FaProjectDiagram, flask: FaFlask, code: FaCode };

const About = () => (
  <section id="about" aria-labelledby="about-title" className="relative py-16 sm:py-24">
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <SectionTitle
        id="about-title"
        title="About"
        subtitle="Software engineering student at the University of Wisconsin–Green Bay, focused on applied AI for real-world business systems."
      />

      <div className="grid items-start gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <motion.figure
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto w-full max-w-[300px] sm:max-w-sm lg:sticky lg:top-28"
        >
          <div className="absolute -inset-2 -rotate-2 rounded-[2rem] bg-gradient-to-br from-teal/35 to-coral/35 sm:-inset-3" />
          <div className="relative overflow-hidden rounded-[1.7rem] bg-ink shadow-[0_22px_50px_rgba(27,61,58,0.18)]">
            <img
              src={personalInfo.aboutImage}
              alt="Sumit Karki at the Google Developer Groups North America Summit, May 2026"
              width="768"
              height="1024"
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover object-[52%_86%]"
            />
          </div>
          <figcaption className="relative mt-4 text-center text-sm text-ink-soft">
            GDG North America Summit · May 2026
          </figcaption>
        </motion.figure>

        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
          >
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="mb-5 text-base leading-relaxed text-ink-soft sm:text-lg"
                dangerouslySetInnerHTML={{
                  __html: paragraph.replace(/<strong>/g, '<strong class="font-semibold text-ink">'),
                }}
              />
            ))}
          </motion.div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {about.pillars.map((pillar, index) => {
              const Icon = pillarIcons[pillar.icon];
              return (
                <motion.article
                  key={pillar.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="rounded-2xl border border-ink/8 bg-cream p-5 shadow-sm"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-mist text-teal">
                    <Icon size={16} />
                  </span>
                  <h3 className="mt-4 text-base font-semibold leading-snug text-ink">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{pillar.text}</p>
                </motion.article>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="mt-6 rounded-2xl border border-teal/20 bg-mist/40 p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cream text-teal">
                  <FaGraduationCap size={18} />
                </span>
                <div>
                  <p className="text-lg font-semibold text-ink">{education.degree}</p>
                  <p className="text-sm text-ink-soft">
                    {education.school} · {education.graduation}
                  </p>
                </div>
              </div>
              <p className="rounded-full bg-cream px-3 py-1 text-sm font-semibold text-coral">
                GPA {education.gpa}
              </p>
            </div>
            <p className="mt-4 text-sm font-semibold text-teal">Relevant coursework</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {education.coursework.map((course) => (
                <li key={course} className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-ink">
                  {course}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-soft">{education.achievements.join(' · ')}</p>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
