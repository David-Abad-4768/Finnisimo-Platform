import { useLanguage } from '@/context/LanguageProvider'

export function ReadinessSection() {
  const { t } = useLanguage()

  return (
    <section className="py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-wider text-[#2E7BFF] dark:text-[#5B9BFF]">
            {t.readiness.eyebrow}
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]">
            {t.readiness.heading}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-12">
          <div className="studio-card min-w-0 overflow-hidden rounded-xl lg:col-span-6">
            <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3.5 sm:px-5 dark:border-[#D6E2FF]/10 dark:bg-[#0B1224]">
              <p className="font-mono text-xs uppercase tracking-wider text-[#19295A] dark:text-[#D6E2FF]">
                {t.readiness.statusColumnTitle}
              </p>
            </div>
            <div className="divide-y divide-[#E2E8F0] dark:divide-[#D6E2FF]/10">
              {t.readiness.statusItems.map((item) => (
                <div key={item.label} className="space-y-1.5 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {item.label}
                    </h3>
                    <span
                      className={`rounded border px-2 py-0.5 font-mono text-[11px] ${
                        item.state === '[BENCHMARK_PENDING]'
                          ? 'border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] dark:border-[#D6E2FF]/12 dark:bg-[#111C38] dark:text-[#94A3B8]'
                          : 'border-[#2E7BFF]/30 bg-[#2E7BFF]/10 text-[#2E7BFF] dark:text-[#5B9BFF]'
                      }`}
                    >
                      {item.state}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="studio-card min-w-0 overflow-hidden rounded-xl lg:col-span-6">
            <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3.5 sm:px-5 dark:border-[#D6E2FF]/10 dark:bg-[#0B1224]">
              <p className="font-mono text-xs uppercase tracking-wider text-[#19295A] dark:text-[#D6E2FF]">
                {t.readiness.milestonesColumnTitle}
              </p>
            </div>
            <div className="divide-y divide-[#E2E8F0] dark:divide-[#D6E2FF]/10">
              {t.readiness.milestones.map((milestone) => (
                <div key={milestone.phase} className="flex gap-3.5 p-4 sm:gap-4 sm:p-5">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-[#2E7BFF] dark:text-[#5B9BFF]">
                    {milestone.phase}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-display text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {milestone.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                      {milestone.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
