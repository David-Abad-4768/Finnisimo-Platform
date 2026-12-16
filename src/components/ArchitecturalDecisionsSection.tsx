import { useLanguage } from '@/context/LanguageProvider'

export function ArchitecturalDecisionsSection() {
  const { t } = useLanguage()

  return (
    <section className="border-b border-[#E2E8F0] py-14 sm:py-24 dark:border-[#D6E2FF]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-wider text-[#2E7BFF] dark:text-[#5B9BFF]">
            {t.decisions.eyebrow}
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]">
            {t.decisions.heading}
          </h2>
          <p className="text-sm leading-relaxed text-[#475569] sm:text-base dark:text-[#94A3B8]">
            {t.decisions.description}
          </p>
        </div>

        <div className="mt-12 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] dark:divide-[#D6E2FF]/10 dark:border-[#D6E2FF]/10">
          {t.decisions.items.map((item) => (
            <article
              key={item.index}
              className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:gap-8"
            >
              <div className="space-y-2 lg:col-span-4">
                <p className="font-mono text-xs text-[#2E7BFF] dark:text-[#5B9BFF]">
                  {item.index}
                </p>
                <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
                  {item.subtitle}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {item.components.map((comp) => (
                    <span
                      key={comp}
                      className="rounded border border-[#E2E8F0] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[11px] text-[#334155] dark:border-[#D6E2FF]/12 dark:bg-[#111C38] dark:text-[#D6E2FF]"
                    >
                      {comp}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-8">
                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                    {t.decisions.problemLabel}
                  </p>
                  <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {item.problem}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#0F172A] dark:text-[#F8FAFC]">
                    {t.decisions.decisionLabel}
                  </p>
                  <p className="text-sm leading-relaxed text-[#0F172A] dark:text-[#E2E8F0]">
                    {item.decision}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                    {t.decisions.tradeoffLabel}
                  </p>
                  <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {item.tradeoff}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
