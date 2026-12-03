import { motion } from 'framer-motion';

const SectionTitle = ({ title, subtitle, tone = 'light', align = 'left', id }) => {
  const dark = tone === 'dark';
  const centered = align === 'center';

  return (
    <motion.header
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-10 max-w-3xl sm:mb-12 ${centered ? 'mx-auto text-center' : ''}`}
    >
      <h2
        id={id}
        className={`text-3xl font-bold tracking-tight sm:text-4xl ${dark ? 'text-cream' : 'text-ink'}`}
      >
        {title}
      </h2>
      <motion.span
        aria-hidden
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className={`mt-4 block h-1 w-12 rounded-full ${centered ? 'mx-auto origin-center' : 'origin-left'} ${
          dark ? 'bg-gold' : 'bg-coral'
        }`}
      />
      {subtitle && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'} ${
            dark ? 'text-cream/75' : 'text-ink-soft'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.header>
  );
};

export default SectionTitle;
