import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import { useLanguage } from '@/context/LanguageProvider'

function ResearchPage() {
  const { t } = useLanguage()
  const research = t.researchPage

  return (
    <article className="pb-16 sm:pb-24">
      <header className="border-b border-[#E2E8F0] py-10 sm:py-20 dark:border-[#D6E2FF]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs text-[#475569] transition-colors duration-150 hover:text-[#0F172A] sm:min-h-0 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{research.backToOverview}</span>
          </Link>

          <div className="mt-4 max-w-3xl space-y-4 sm:mt-6">
            <p className="font-mono text-xs uppercase tracking-wider text-[#2E7BFF] dark:text-[#5B9BFF]">
              {research.eyebrow}
            </p>
            <h1 className="font-display text-3xl font-extrabold leading-tight tracking-[-0.03em] text-[#0F172A] sm:text-5xl dark:text-[#F8FAFC]">
              {research.title}
            </h1>
            <p className="text-sm leading-relaxed text-[#475569] sm:text-lg dark:text-[#94A3B8]">
              {research.lead}
            </p>
          </div>

          <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-[#E2E8F0] pt-6 sm:mt-10 sm:grid-cols-2 md:grid-cols-4 dark:border-[#D6E2FF]/10">
            {research.metadata.map((item) => (
              <div key={item.label} className="min-w-0 space-y-1">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                  {item.label}
                </dt>
                <dd className="break-words font-mono text-xs font-medium text-[#0F172A] dark:text-[#D6E2FF]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12">
          <aside className="min-w-0 lg:col-span-3">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                {research.tocLabel}
              </p>
              <nav aria-label={research.tocLabel} className="mt-3">
                <ul className="space-y-2.5 border-l border-[#E2E8F0] pl-4 dark:border-[#D6E2FF]/12">
                  {research.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="block text-xs leading-snug text-[#475569] transition-colors duration-150 hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
                      >
                        <span className="mr-1.5 font-mono text-[11px] text-[#2E7BFF] dark:text-[#5B9BFF]">
                          {section.number}
                        </span>
                        {section.heading}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#tts-comparison"
                      className="block text-xs leading-snug text-[#475569] transition-colors duration-150 hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
                    >
                      <span className="mr-1.5 font-mono text-[11px] text-[#2E7BFF] dark:text-[#5B9BFF]">
                        05
                      </span>
                      {research.comparisonHeading}
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </aside>

          <div className="min-w-0 space-y-12 sm:space-y-16 lg:col-span-9">
            {research.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 space-y-5 border-b border-[#E2E8F0] pb-12 sm:pb-14 dark:border-[#D6E2FF]/10"
              >
                <div className="space-y-1.5">
                  <span className="font-mono text-xs text-[#2E7BFF] dark:text-[#5B9BFF]">
                    § {section.number}
                  </span>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]">
                    {section.heading}
                  </h2>
                </div>

                <div className="max-w-3xl space-y-4">
                  {section.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-base leading-[1.75] text-[#1E293B] dark:text-[#CBD5E1]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {section.bullets && (
                  <div className="studio-card max-w-3xl divide-y divide-[#E2E8F0] overflow-hidden rounded-xl dark:divide-[#D6E2FF]/10">
                    {section.bullets.map((bullet) => (
                      <div key={bullet.label} className="space-y-1 p-4">
                        <p className="font-mono text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                          {bullet.label}
                        </p>
                        <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                          {bullet.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {section.codeBlock && (
                  <div className="studio-card w-full max-w-full overflow-hidden rounded-xl">
                    {section.codeCaption && (
                      <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 font-mono text-[11px] text-[#475569] dark:border-[#D6E2FF]/10 dark:bg-[#0B1224] dark:text-[#94A3B8]">
                        {section.codeCaption}
                      </div>
                    )}
                    <div
                      data-lenis-prevent
                      className="w-full max-w-full overflow-x-auto bg-[#F8FAFC] p-4 dark:bg-[#070C18]"
                    >
                      <pre className="font-mono text-xs leading-relaxed text-[#0F172A] dark:text-[#D6E2FF]">
                        <code>{section.codeBlock}</code>
                      </pre>
                    </div>
                  </div>
                )}
              </section>
            ))}

            <section id="tts-comparison" className="scroll-mt-24 space-y-5">
              <div className="space-y-1.5">
                <span className="font-mono text-xs text-[#2E7BFF] dark:text-[#5B9BFF]">
                  § 05
                </span>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]">
                  {research.comparisonHeading}
                </h2>
                <p className="max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base dark:text-[#94A3B8]">
                  {research.comparisonIntro}
                </p>
              </div>

              <div
                data-lenis-prevent
                className="studio-card w-full max-w-full overflow-x-auto rounded-xl"
              >
                <table className="w-full min-w-[740px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-mono text-[11px] uppercase tracking-wider text-[#475569] dark:border-[#D6E2FF]/10 dark:bg-[#0B1224] dark:text-[#94A3B8]">
                      <th className="px-4 py-3 font-medium">
                        {research.comparisonHeaders.model}
                      </th>
                      <th className="px-4 py-3 font-medium">
                        {research.comparisonHeaders.architecture}
                      </th>
                      <th className="px-4 py-3 font-medium">
                        {research.comparisonHeaders.bilingual}
                      </th>
                      <th className="px-4 py-3 font-medium">
                        {research.comparisonHeaders.latency}
                      </th>
                      <th className="px-4 py-3 font-medium">
                        {research.comparisonHeaders.eval}
                      </th>
                      <th className="px-4 py-3 font-medium">
                        {research.comparisonHeaders.role}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#D6E2FF]/10">
                    {research.comparisonRows.map((row) => (
                      <tr key={row.model} className="align-top">
                        <td className="px-4 py-3.5 font-mono text-xs font-semibold text-[#2E7BFF] dark:text-[#5B9BFF]">
                          {row.model}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-[#0F172A] dark:text-[#F8FAFC]">
                          {row.architecture}
                        </td>
                        <td className="px-4 py-3.5 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                          {row.bilingual}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-[#475569] dark:text-[#94A3B8]">
                          {row.latencyProfile}
                        </td>
                        <td className="px-4 py-3.5 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                          {row.benchmarkTag}
                        </td>
                        <td className="px-4 py-3.5 text-xs leading-relaxed text-[#0F172A] dark:text-[#E2E8F0]">
                          {row.primaryUse}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>
      </div>
    </article>
  )
}

export const Route = createFileRoute('/research')({
  component: ResearchPage,
})
