import { SKILL_CATEGORIES, type SkillCategory } from '@site/src/data/portfolioData';

interface SkillsGridProps {
  categories?: SkillCategory[];
}

export function SkillsGrid({ categories = SKILL_CATEGORIES }: SkillsGridProps) {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 flex flex-col gap-gutter-lg pt-gutter-xl border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
            Technical proficiencies
          </span>
          <h2
            id="skills-heading"
            className="font-headline font-expressive-soft text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface m-0"
          >
            Skills
          </h2>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md text-pretty m-0">
          Production primitives, storage engines, and systems languages used to build reliable infrastructure.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        {categories.map((category) => (
          <article
            key={category.id}
            className="h-full flex flex-col justify-between p-6 md:p-7 rounded-2xl glass-bento glass-bento-interactive gap-6"
          >
            <div className="flex flex-col gap-3">
              <header className="flex items-start justify-between gap-gutter-sm">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                    {category.eyebrow}
                  </span>
                  <h3 className="font-title font-expressive-soft text-title-lg text-light-on-surface dark:text-dark-on-surface m-0">
                    {category.title}
                  </h3>
                </div>
                <span
                  className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-primary dark:text-dark-primary shrink-0"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-[20px]">{category.icon}</span>
                </span>
              </header>

              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty m-0">
                {category.summary}
              </p>
            </div>

            <ul
              aria-label={`${category.title} skills`}
              className="grid grid-cols-2 gap-x-4 gap-y-2 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant list-none m-0 p-0"
            >
              {category.skills.map((skill) => (
                <li
                  key={skill}
                  className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface truncate"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
