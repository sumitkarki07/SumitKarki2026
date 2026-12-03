import { motion } from 'framer-motion';
import { FaBrain, FaChartLine, FaCode, FaEye, FaLayerGroup, FaTools } from 'react-icons/fa';
import { skills } from '../data/portfolioData';
import SectionTitle from './SectionTitle';

const iconMap = {
  code: FaCode,
  brain: FaBrain,
  eye: FaEye,
  chart: FaChartLine,
  layers: FaLayerGroup,
  tools: FaTools,
};

const Skills = () => (
  <section id="skills" aria-labelledby="skills-title" className="relative py-16 sm:py-24">
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <SectionTitle
        id="skills-title"
        title="Skills"
        subtitle="Languages, frameworks and methods I use across research and software development."
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {Object.entries(skills).map(([key, category], index) => {
          const Icon = iconMap[category.icon];
          return (
            <motion.article
              key={key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.07 }}
              whileHover={{ y: -5 }}
              className="rounded-3xl border border-ink/8 bg-cream p-5 shadow-sm sm:p-6"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-mist text-teal">
                  {Icon && <Icon />}
                </span>
                <h3 className="text-lg font-semibold text-ink">{category.title}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full bg-sand px-3 py-1 text-sm font-medium text-ink transition hover:bg-coral hover:text-cream"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Skills;
