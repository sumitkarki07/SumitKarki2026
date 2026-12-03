import { skills } from '../data/portfolioData';

const names = Object.values(skills).flatMap((category) => category.items);

const SkillsMarquee = () => (
  <div aria-hidden className="relative overflow-hidden border-y border-ink/8 bg-sand/60 py-3 sm:py-4">
    <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-parchment to-transparent" />
    <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-parchment to-transparent" />
    <div className="marquee-track flex w-max gap-3">
      {[...names, ...names].map((name, index) => (
        <span
          key={`${name}-${index}`}
          className="whitespace-nowrap rounded-full bg-cream px-4 py-1.5 text-sm font-semibold text-ink shadow-sm"
        >
          {name}
        </span>
      ))}
    </div>
  </div>
);

export default SkillsMarquee;
