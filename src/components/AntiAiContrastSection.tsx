import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { SectionReveal } from '@/components/ScrollReveal'
import { SpotlightCard } from '@/components/SpotlightCard'
import { useLanguage } from '@/context/LanguageProvider'

type ViewMode = 'compare' | 'generic' | 'platform'

export function AntiAiContrastSection() {
  const { t } = useLanguage()
  const [activeIndex, setActiveIndex] = useState(0)
  const [viewMode, setViewMode] = useState<ViewMode>('compare')

  const activeItem = t.antiAi.items[activeIndex] ?? t.antiAi.items[0]!

  return (
    <section className="border-b border-[#E2E8F0] py-14 sm:py-24 dark:border-[#D6E2FF]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="max-w-3xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-wider text-[#2E7BFF] dark:text-[#60A5FA]">
            {t.antiAi.eyebrow}
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]">
            {t.antiAi.heading}
          </h2>
          <p className="text-sm leading-relaxed text-[#475569] sm:text-base dark:text-[#94A3B8]">
            {t.antiAi.description}
          </p>
        </SectionReveal>

        {/* Controls Bar: Discipline Tabs + Comparison Mode Switcher */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 sm:mt-10">
          <div
            role="tablist"
            aria-label="Comparison discipline"
            className="flex flex-wrap gap-2"
          >
            {t.antiAi.items.map((item, idx) => {
              const active = idx === activeIndex
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative rounded-lg border px-3.5 py-2 font-mono text-xs transition-colors duration-150 ${
                    active
                      ? 'border-[#2E7BFF] text-[#FFFFFF]'
                      : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#475569] hover:border-[#94A3B8] hover:text-[#0F172A] dark:border-[#D6E2FF]/12 dark:bg-[#0C1326] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="anti-ai-tab"
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-lg bg-[#2E7BFF]"
                    />
                  )}
                  <span className="relative z-10">{item.tabLabel}</span>
                </button>
              )
            })}
          </div>

          <div
            role="group"
            aria-label="Comparison view mode"
            className="inline-flex max-w-full flex-wrap rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-0.5 font-mono text-[11px] dark:border-[#D6E2FF]/12 dark:bg-[#0C1326]"
          >
            {(
              [
                { id: 'compare', label: t.antiAi.modeCompare },
                { id: 'generic', label: t.antiAi.modeGeneric },
                { id: 'platform', label: t.antiAi.modePlatform },
              ] as const
            ).map((opt) => {
              const active = viewMode === opt.id
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setViewMode(opt.id)}
                  aria-pressed={active}
                  className={`relative rounded-md px-2.5 py-1 transition-colors duration-150 ${
                    active
                      ? 'text-[#0F172A] dark:text-[#FFFFFF]'
                      : 'text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="anti-ai-mode"
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-md bg-[#E2E8F0] dark:bg-[#19295A]"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Animated Comparison Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 space-y-6"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E2E8F0] pb-4 dark:border-[#D6E2FF]/10">
              <div className="space-y-1">
                <p className="font-mono text-[11px] text-[#2E7BFF] dark:text-[#5B9BFF]">
                  {activeItem.index}
                </p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
                  {activeItem.subtitle}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeItem.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-0.5 font-mono text-[11px] text-[#19295A] dark:border-[#D6E2FF]/12 dark:bg-[#111C38] dark:text-[#D6E2FF]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div
              className={`grid grid-cols-1 gap-4 sm:gap-6 ${
                viewMode === 'compare' ? 'lg:grid-cols-2' : ''
              }`}
            >
              {/* Generic AI Video side */}
              {(viewMode === 'compare' || viewMode === 'generic') && (
                <motion.div
                  layout
                  className="flex min-w-0 flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F1F5F9] p-4 sm:p-6 dark:border-[#D6E2FF]/10 dark:bg-[#080E1C]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                        {activeItem.genericLabel}
                      </span>
                      <span className="rounded border border-[#CBD5E1] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[10px] text-[#64748B] dark:border-[#D6E2FF]/12 dark:bg-[#0C1326] dark:text-[#94A3B8]">
                        UNVERIFIED
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                      {activeItem.genericDetail}
                    </p>

                    {/* Sample output box */}
                    <div className="rounded-lg border border-dashed border-[#CBD5E1] bg-[#FFFFFF] p-4 dark:border-[#D6E2FF]/15 dark:bg-[#060A14]">
                      <p className="font-mono text-xs font-semibold text-[#64748B] line-through decoration-[#94A3B8] dark:text-[#94A3B8]">
                        {activeItem.genericSampleHeadline}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                        {activeItem.genericSampleBody}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-[#E2E8F0] pt-4 dark:border-[#D6E2FF]/10">
                    {activeItem.genericIssues.map((issue) => (
                      <li
                        key={issue}
                        className="flex items-center gap-2 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]"
                      >
                        <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{issue}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {/* finnisimo-platform side */}
              {(viewMode === 'compare' || viewMode === 'platform') && (
                <motion.div layout className="min-w-0">
                  <SpotlightCard className="flex h-full flex-col justify-between rounded-xl border-[#2E7BFF]/40 p-4 sm:p-6 dark:border-[#2E7BFF]/40">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2E7BFF] dark:text-[#5B9BFF]">
                          {activeItem.platformLabel}
                        </span>
                        <span className="rounded bg-[#2E7BFF]/15 px-2 py-0.5 font-mono text-[10px] font-medium text-[#2E7BFF] dark:text-[#5B9BFF]">
                          STUDIO VERIFIED
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed text-[#0F172A] dark:text-[#E2E8F0]">
                        {activeItem.platformDetail}
                      </p>

                      {/* Verified studio output box */}
                      <div className="rounded-lg border border-[#2E7BFF]/30 bg-[#F8FAFC] p-4 dark:bg-[#060A14]">
                        <p className="font-mono text-xs font-semibold text-[#19295A] dark:text-[#FFFFFF]">
                          {activeItem.platformSampleHeadline}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#334155] dark:text-[#D6E2FF]">
                          {activeItem.platformSampleBody}
                        </p>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2 border-t border-[#E2E8F0] pt-4 dark:border-[#D6E2FF]/10">
                      {activeItem.platformProofs.map((proof) => (
                        <li
                          key={proof}
                          className="flex items-center gap-2 font-mono text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]"
                        >
                          <Check
                            className="h-3.5 w-3.5 shrink-0 text-[#2E7BFF] dark:text-[#5B9BFF]"
                            aria-hidden="true"
                          />
                          <span>{proof}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </motion.div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
