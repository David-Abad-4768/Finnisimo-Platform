import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  SectionReveal,
  StaggerGrid,
  StaggerItem,
} from '@/components/ScrollReveal'
import { SpotlightCard } from '@/components/SpotlightCard'
import { useLanguage } from '@/context/LanguageProvider'
import {
  TECH_STACK_PILLARS,
  type TechPillarId,
} from '@/data/techStack'

type FilterOption = 'all' | TechPillarId

export function TechStackSection() {
  const { locale, t } = useLanguage()
  const [filter, setFilter] = useState<FilterOption>('all')

  const visiblePillars =
    filter === 'all'
      ? TECH_STACK_PILLARS
      : TECH_STACK_PILLARS.filter((pillar) => pillar.id === filter)

  const filterTabs: readonly { id: FilterOption; label: string }[] = [
    { id: 'all', label: t.techStack.filterAll },
    ...TECH_STACK_PILLARS.map((pillar) => ({
      id: pillar.id as FilterOption,
      label: pillar.filterLabel[locale],
    })),
  ]

  return (
    <section
      id="technology-stack"
      className="scroll-mt-20 border-b border-[#E2E8F0] py-14 sm:py-24 dark:border-[#D6E2FF]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 sm:gap-6 lg:flex-row lg:items-end">
          <SectionReveal className="max-w-3xl space-y-3">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#2E7BFF] dark:text-[#60A5FA]">
              {t.techStack.eyebrow}
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]">
              {t.techStack.heading}
            </h2>
            <p className="text-sm leading-relaxed text-[#475569] sm:text-base dark:text-[#94A3B8]">
              {t.techStack.description}
            </p>
          </SectionReveal>

          {/* Subtle Category Filter Tabs */}
          <div
            role="tablist"
            aria-label={t.techStack.filterAriaLabel}
            className="inline-flex max-w-full flex-wrap rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-1 font-mono text-xs dark:border-[#D6E2FF]/12 dark:bg-[#0C1326]"
          >
            {filterTabs.map((tab) => {
              const active = filter === tab.id
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`relative rounded-lg px-3 py-1.5 transition-colors duration-150 ${
                    active
                      ? 'text-[#FFFFFF]'
                      : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="tech-stack-filter"
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-lg bg-[#2E7BFF]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Calm 3-Column Static Structured Matrix with gentle stagger */}
        <StaggerGrid
          key={filter}
          className={`mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 ${
            visiblePillars.length === 1 ? 'max-w-3xl' : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visiblePillars.map((pillar, idx) => (
            <StaggerItem key={pillar.id} className="min-w-0">
              <SpotlightCard
                hudBrackets
                className="flex h-full flex-col rounded-xl p-4 sm:p-6"
              >
              <div className="border-b border-[#E2E8F0] pb-4 dark:border-[#D6E2FF]/10">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2E7BFF] dark:text-[#60A5FA]">
                  0{idx + 1} · {pillar.code}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                  {pillar.title[locale]}
                </h3>
              </div>

              <ul className="mt-4 flex flex-1 flex-col gap-3">
                {pillar.items.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start gap-3.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 transition-colors duration-150 hover:border-[#2E7BFF]/45 dark:border-[#D6E2FF]/10 dark:bg-[#080E1E] dark:hover:border-[#60A5FA]/40"
                  >
                    {/* Uniform 44x44px Official Logo Tile */}
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] dark:border-[#D6E2FF]/12 dark:bg-[#0F172A]">
                      {item.logoSrc ? (
                        <img
                          src={item.logoSrc}
                          alt={item.name}
                          loading="lazy"
                          className={`h-full w-full object-contain p-2 ${
                            item.invertInDark ? 'dark:invert' : ''
                          }`}
                        />
                      ) : (
                        <span className="font-mono text-xs font-bold tracking-tight text-[#2E7BFF] dark:text-[#60A5FA]">
                          {item.emblemLabel}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <p className="font-display text-sm font-semibold leading-snug text-[#0F172A] dark:text-[#F8FAFC]">
                          {item.name}
                        </p>
                      </div>
                      {item.emblemSub && (
                        <p className="font-mono text-[10px] font-medium text-[#2E7BFF] dark:text-[#60A5FA]">
                          {item.emblemSub}
                        </p>
                      )}
                      <p className="text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                        {item.role[locale]}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  )
}
