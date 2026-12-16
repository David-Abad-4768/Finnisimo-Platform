import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { ArchitecturalDecisionsSection } from '@/components/ArchitecturalDecisionsSection'
import { PipelineExplorer } from '@/components/PipelineExplorer'
import { ReadinessSection } from '@/components/ReadinessSection'
import { useLanguage } from '@/context/LanguageProvider'
import { PIPELINE_STAGES } from '@/data/pipeline'

function ArchitecturePage() {
  const { t } = useLanguage()
  const arch = t.architecturePage

  return (
    <div>
      {/* Header band + Fixed Non-Clipping 5-Stage Topology Grid */}
      <section className="border-b border-[#E2E8F0] py-10 sm:py-20 dark:border-[#D6E2FF]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs text-[#475569] transition-colors duration-150 hover:text-[#0F172A] sm:min-h-0 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{arch.backToOverview}</span>
          </Link>

          <div className="mt-4 max-w-3xl space-y-4 sm:mt-6">
            <p className="font-mono text-xs uppercase tracking-wider text-[#2E7BFF] dark:text-[#5B9BFF]">
              {arch.eyebrow}
            </p>
            <h1 className="font-display text-3xl font-extrabold leading-tight tracking-[-0.03em] text-[#0F172A] sm:text-5xl dark:text-[#F8FAFC]">
              {arch.title}
            </h1>
            <p className="text-sm leading-relaxed text-[#475569] sm:text-lg dark:text-[#94A3B8]">
              {arch.lead}
            </p>
          </div>

          {/* 5-Stage End-to-End Execution Topology (Responsive CSS Grid — Zero Clipping) */}
          <div className="studio-card mt-8 w-full max-w-full overflow-hidden rounded-xl sm:mt-12">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 font-mono text-[11px] dark:border-[#D6E2FF]/10 dark:bg-[#0B1224]">
              <span className="uppercase tracking-wider text-[#19295A] dark:text-[#D6E2FF]">
                {arch.flowLabel}
              </span>
              <span className="text-[#475569] dark:text-[#94A3B8]">
                {arch.backboneValue}
              </span>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x dark:divide-[#D6E2FF]/10">
              {PIPELINE_STAGES.map((stage, index) => (
                <div
                  key={stage.id}
                  className="flex flex-col justify-between gap-2 bg-[#FFFFFF] p-4 sm:border-b sm:border-[#E2E8F0] lg:border-b-0 dark:bg-[#0C1326] sm:dark:border-[#D6E2FF]/10"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      0{stage.order} · {t.pipeline.stages[stage.id].shortName}
                    </span>
                    {index < PIPELINE_STAGES.length - 1 && (
                      <ArrowRight
                        className="hidden h-3.5 w-3.5 shrink-0 text-[#2E7BFF] lg:inline dark:text-[#5B9BFF]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <code className="break-words font-mono text-xs font-semibold leading-snug text-[#0F172A] dark:text-[#F8FAFC]">
                    {stage.flowNode}
                  </code>
                  <span className="truncate font-mono text-[10px] text-[#2E7BFF] dark:text-[#5B9BFF]">
                    {stage.kafkaTopic}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-xs text-[#475569] dark:border-[#D6E2FF]/10 dark:bg-[#080E1E] dark:text-[#94A3B8]">
              {arch.flowNote}
            </div>
          </div>
        </div>
      </section>

      <PipelineExplorer />
      <ArchitecturalDecisionsSection />

      {/* 03 · Kafka Topology */}
      <section className="border-b border-[#E2E8F0] py-14 sm:py-16 dark:border-[#D6E2FF]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]">
              {arch.topologyHeading}
            </h2>
            <p className="text-sm leading-relaxed text-[#475569] sm:text-base dark:text-[#94A3B8]">
              {arch.topologyIntro}
            </p>
          </div>

          <div
            data-lenis-prevent
            className="studio-card mt-8 w-full max-w-full overflow-x-auto rounded-xl"
          >
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-mono text-[11px] uppercase tracking-wider text-[#475569] dark:border-[#D6E2FF]/10 dark:bg-[#0B1224] dark:text-[#94A3B8]">
                  <th className="px-4 py-3 font-medium">
                    {arch.kafkaTableHeaders.topic}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {arch.kafkaTableHeaders.producerConsumer}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {arch.kafkaTableHeaders.dlq}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {arch.kafkaTableHeaders.retry}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {arch.kafkaTableHeaders.guarantee}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#D6E2FF]/10">
                {arch.kafkaTopics.map((row) => (
                  <tr key={row.topic} className="align-top">
                    <td className="px-4 py-3.5 font-mono text-xs font-medium text-[#2E7BFF] dark:text-[#5B9BFF]">
                      {row.topic}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#0F172A] dark:text-[#F8FAFC]">
                      {row.producer}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                      {row.dlqTopic}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#475569] dark:text-[#94A3B8]">
                      {row.retryPolicy}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[#0F172A] dark:text-[#D6E2FF]">
                      {row.guarantee}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 04 · MinIO Bucket Hierarchy */}
      <section className="border-b border-[#E2E8F0] py-14 sm:py-16 dark:border-[#D6E2FF]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]">
              {arch.storageHeading}
            </h2>
            <p className="text-sm leading-relaxed text-[#475569] sm:text-base dark:text-[#94A3B8]">
              {arch.storageIntro}
            </p>
          </div>

          <div
            data-lenis-prevent
            className="studio-card mt-8 w-full max-w-full overflow-x-auto rounded-xl"
          >
            <table className="w-full min-w-[740px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-mono text-[11px] uppercase tracking-wider text-[#475569] dark:border-[#D6E2FF]/10 dark:bg-[#0B1224] dark:text-[#94A3B8]">
                  <th className="px-4 py-3 font-medium">
                    {arch.storageTableHeaders.prefix}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {arch.storageTableHeaders.stage}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {arch.storageTableHeaders.format}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {arch.storageTableHeaders.retention}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {arch.storageTableHeaders.contents}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#D6E2FF]/10">
                {arch.minioBuckets.map((bucket) => (
                  <tr key={bucket.prefix} className="align-top">
                    <td className="px-4 py-3.5 font-mono text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {bucket.prefix}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                      {bucket.stage}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                      {bucket.contentType}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#0F172A] dark:text-[#D6E2FF]">
                      {bucket.immutability}
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                      {bucket.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 05 · Model & Runtime Matrix */}
      <section className="border-b border-[#E2E8F0] py-14 sm:py-16 dark:border-[#D6E2FF]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]">
              {arch.inventoryHeading}
            </h2>
            <p className="text-sm leading-relaxed text-[#475569] sm:text-base dark:text-[#94A3B8]">
              {arch.inventoryIntro}
            </p>
          </div>

          <div
            data-lenis-prevent
            className="studio-card mt-8 w-full max-w-full overflow-x-auto rounded-xl"
          >
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-mono text-[11px] uppercase tracking-wider text-[#475569] dark:border-[#D6E2FF]/10 dark:bg-[#0B1224] dark:text-[#94A3B8]">
                  <th className="px-4 py-3 font-medium">
                    {arch.inventoryTableHeaders.stage}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {arch.inventoryTableHeaders.model}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {arch.inventoryTableHeaders.runtime}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {arch.inventoryTableHeaders.responsibility}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {arch.inventoryTableHeaders.artifacts}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#D6E2FF]/10">
                {arch.modelInventory.map((item) => (
                  <tr key={item.component} className="align-top">
                    <td className="px-4 py-3.5 font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                      {item.component}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs font-medium text-[#2E7BFF] dark:text-[#5B9BFF]">
                      {item.modelId}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[#0F172A] dark:text-[#F8FAFC]">
                      {item.runtime}
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                      {item.role}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                      {item.artifactIO}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Replayability & Failure Containment */}
      <section className="border-b border-[#E2E8F0] py-14 sm:py-16 dark:border-[#D6E2FF]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]">
            {arch.observabilityHeading}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {arch.observabilityItems.map((item) => (
              <div
                key={item.title}
                className="studio-card space-y-2 rounded-xl p-4 sm:p-6"
              >
                <h3 className="font-display text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ReadinessSection />
    </div>
  )
}

export const Route = createFileRoute('/architecture')({
  component: ArchitecturePage,
})
