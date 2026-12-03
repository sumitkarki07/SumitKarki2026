import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';
import SectionTitle from './SectionTitle';

const questions = [
  {
    q: 'Who is Sumit Karki?',
    a: 'Sumit Karki is a software engineering student at the University of Wisconsin–Green Bay in Green Bay, Wisconsin, who builds AI that makes business systems intelligent. He is an applied-AI researcher (ICMLA 2026 co-author, and first author of an LLM-grading study under review), founder of Togress, a HackPrinceton Fall 2026 track winner, a Student Web Developer at UWGB, and co-founder and Vice President of GDG on Campus UW–Green Bay.',
  },
  {
    q: 'Who is Sumit Karki SK?',
    a: 'Sumit Karki SK is Sumit Karki. SK is the name used on LinkedIn (linkedin.com/in/sumit-karki-sk). He studies at UWGB in Green Bay, Wisconsin.',
  },
  {
    q: 'What does Sumit Karki research?',
    a: 'Computer vision, machine learning, LLM evaluation, intelligent sensing and digital twins. His projects include pixel-level pavement distress detection (ICMLA 2026), a real-time HVAC digital twin built on Honeywell telemetry, LLM-assisted mathematics grading, and UbiFaceTemp, non-contact temperature estimation from smartphone cameras.',
  },
  {
    q: 'Is Sumit Karki a UWGB student?',
    a: 'Yes. Sumit Karki is a University of Wisconsin–Green Bay software engineering student, expected to graduate in May 2028 with a 3.83 GPA. He works in UWGB’s Division of Information Technology on the university’s websites.',
  },
  {
    q: 'Where is Sumit Karki based?',
    a: 'Sumit Karki is based in Green Bay, Wisconsin, where he attends UW–Green Bay. He is open to internships and research roles.',
  },
];

const Faq = () => {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionTitle
          id="faq-title"
          title="Frequently Asked Questions"
          subtitle="Quick answers for recruiters and collaborators."
          align="center"
        />

        <div className="space-y-3">
          {questions.map((item, index) => {
            const expanded = open === index;
            return (
              <article key={item.q} className="overflow-hidden rounded-2xl border border-ink/8 bg-cream">
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? null : index)}
                    className="flex w-full items-center justify-between gap-4 p-4 text-left sm:p-5"
                  >
                    <span className="text-base font-semibold text-ink sm:text-lg">{item.q}</span>
                    <FaChevronDown
                      className={`shrink-0 text-coral transition-transform ${expanded ? 'rotate-180' : ''}`}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 pb-4 text-sm leading-relaxed text-ink-soft sm:px-5 sm:pb-5 sm:text-base">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
                {!expanded && <p className="sr-only">{item.a}</p>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Faq;
