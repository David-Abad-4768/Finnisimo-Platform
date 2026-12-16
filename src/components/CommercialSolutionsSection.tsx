import {
  SectionReveal,
  StaggerGrid,
  StaggerItem,
} from '@/components/ScrollReveal'
import { SpotlightCard } from '@/components/SpotlightCard'
import { useLanguage } from '@/context/LanguageProvider'

export function CommercialSolutionsSection() {
  const { t } = useLanguage()

  return (
    <section
      id="commercial-solutions"
      className="scroll-mt-20 border-b border-[#E2E8F0] py-14 sm:py-24 dark:border-[#D6E2FF]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="max-w-3xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-wider text-[#2E7BFF] dark:text-[#60A5FA]">
            {t.solutions.eyebrow}
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]">
            {t.solutions.heading}
          </h2>
          <p className="text-sm leading-relaxed text-[#475569] sm:text-base dark:text-[#94A3B8]">
            {t.solutions.description}
          </p>
        </SectionReveal>

        <StaggerGrid className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.solutions.items.map((item) => (
            <StaggerItem key={item.index}>
              <SpotlightCard className="flex h-full flex-col justify-between rounded-xl p-4 sm:p-6">
                <div className="space-y-4">
                  <span className="font-mono text-[11px] font-medium text-[#2E7BFF] dark:text-[#60A5FA]">
                    {item.index}
                  </span>

                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                      {item.title}
                    </h3>
                    <p className="text-sm font-medium text-[#19295A] dark:text-[#D6E2FF]">
                      {item.subtitle}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 space-y-3 border-t border-[#E2E8F0] pt-4 dark:border-[#D6E2FF]/10">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      {t.solutions.deliverableLabel}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                      {item.deliverable}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {item.formats.map((format) => (
                      <span
                        key={format}
                        className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10px] text-[#334155] dark:border-[#D6E2FF]/10 dark:bg-[#111C38] dark:text-[#D6E2FF]"
                      >
                        {format}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  )
}
