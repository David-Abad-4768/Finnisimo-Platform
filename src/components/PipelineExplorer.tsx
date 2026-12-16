import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '@/context/LanguageProvider'
import { PIPELINE_STAGES } from '@/data/pipeline'
import type { StageId } from '@/i18n/types'
import { JsonCodeBlock } from '@/components/JsonCodeBlock'

export function PipelineExplorer() {
  const { t } = useLanguage()
  const [selectedId, setSelectedId] = useState<StageId>('research')

  const activeStage =
    PIPELINE_STAGES.find((stage) => stage.id === selectedId) ??
    PIPELINE_STAGES[0]!
  const activeCopy = t.pipeline.stages[activeStage.id]

  return (
    <section
      id="pipeline-explorer"
      className="scroll-mt-20 border-b border-[#E2E8F0] py-14 sm:py-24 dark:border-[#D6E2FF]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-wider text-[#2E7BFF] dark:text-[#5B9BFF]">
            {t.pipeline.eyebrow}
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]">
            {t.pipeline.heading}
          </h2>
          <p className="text-sm leading-relaxed text-[#475569] sm:text-base dark:text-[#94A3B8]">
            {t.pipeline.description}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-12">
          {/* Left column: Selectable stages */}
          <div
            role="tablist"
            aria-label={t.pipeline.stageListLabel}
            className="studio-card flex min-w-0 flex-col overflow-hidden rounded-xl lg:col-span-5"
          >
            {PIPELINE_STAGES.map((stage, idx) => {
              const copy = t.pipeline.stages[stage.id]
              const isActive = stage.id === activeStage.id

              return (
                <button
                  key={stage.id}
                  role="tab"
                  type="button"
                  id={`stage-tab-${stage.id}`}
                  aria-selected={isActive}
                  aria-controls={`stage-panel-${stage.id}`}
                  onClick={() => setSelectedId(stage.id)}
                  className={`relative flex flex-col gap-1.5 px-5 py-4 text-left transition-colors duration-150 ${
                    idx !== PIPELINE_STAGES.length - 1
                      ? 'border-b border-[#E2E8F0] dark:border-[#D6E2FF]/10'
                      : ''
                  } ${
                    isActive
                      ? 'bg-[#F8FAFC] dark:bg-[#111C38]'
                      : 'bg-transparent hover:bg-[#F8FAFC]/60 dark:hover:bg-[#111C38]/40'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="arch-stage-indicator"
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-y-0 left-0 w-[3px] bg-[#2E7BFF]"
                    />
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      {copy.stepLabel}
                    </span>
                    <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                      {stage.minioPrefix}
                    </span>
                  </div>

                  <span className="font-display text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {copy.title}
                  </span>

                  <code className="truncate font-mono text-xs text-[#2E7BFF] dark:text-[#5B9BFF]">
                    {stage.kafkaTopic}
                  </code>
                </button>
              )
            })}
          </div>

          {/* Right column: Stage inspector panel */}
          <div
            role="tabpanel"
            id={`stage-panel-${activeStage.id}`}
            aria-labelledby={`stage-tab-${activeStage.id}`}
            className="studio-card flex min-w-0 flex-col gap-5 rounded-xl p-4 sm:gap-6 sm:p-6 lg:col-span-7 lg:p-7"
          >
            <div className="space-y-2 border-b border-[#E2E8F0] pb-5 dark:border-[#D6E2FF]/10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-[#2E7BFF] dark:text-[#5B9BFF]">
                  {activeCopy.stepLabel} · {activeCopy.runtimeLabel}
                </span>
                <code className="max-w-full break-all rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] text-[#0F172A] dark:border-[#D6E2FF]/12 dark:bg-[#111C38] dark:text-[#D6E2FF]">
                  {activeStage.kafkaTopic}
                </code>
              </div>

              <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                {activeCopy.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                {activeCopy.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                  {t.pipeline.stackLabel}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeStage.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-xs text-[#0F172A] dark:border-[#D6E2FF]/12 dark:bg-[#111C38] dark:text-[#D6E2FF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                  {t.pipeline.minioContractLabel}
                </p>
                <code className="block break-all rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 font-mono text-[11px] text-[#0F172A] dark:border-[#D6E2FF]/12 dark:bg-[#070C18] dark:text-[#D6E2FF]">
                  {activeStage.minioArtifactPattern}
                </code>
                <p className="text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {activeCopy.artifactDescription}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 border-t border-[#E2E8F0] pt-5 sm:grid-cols-2 dark:border-[#D6E2FF]/10">
              <div className="space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                  {t.pipeline.rationaleLabel}
                </p>
                <p className="text-xs leading-relaxed text-[#0F172A] dark:text-[#E2E8F0]">
                  {activeCopy.rationale}
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                  {t.pipeline.failurePolicyLabel}
                </p>
                <p className="text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {activeCopy.failurePolicy}
                </p>
              </div>
            </div>

            <JsonCodeBlock
              data={activeStage.payload}
              label={`${t.pipeline.payloadLabel} · ${activeStage.kafkaTopic}`}
              copyLabel={t.pipeline.copyButton}
              copiedLabel={t.pipeline.copiedButton}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
