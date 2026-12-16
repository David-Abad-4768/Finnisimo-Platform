import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import {
  LongFormCinemaShowcase,
  ShortsReelsGrid,
} from '@/components/RealOutputsGallery'
import { SectionReveal } from '@/components/ScrollReveal'
import { SpotlightCard } from '@/components/SpotlightCard'
import { useLanguage } from '@/context/LanguageProvider'
import {
  COMMERCIAL_CASES,
  type CommercialCaseId,
} from '@/data/studioDemos'
import type { Locale } from '@/i18n/types'

type ShowcaseFilter = 'all' | 'long' | 'shorts' | 'simulator'

const WAVEFORM_BARS = [
  0.28, 0.42, 0.68, 0.85, 0.55, 0.92, 0.74, 0.36, 0.62, 0.88, 0.96, 0.58,
  0.44, 0.79, 0.91, 0.64, 0.38, 0.72, 0.86, 0.52, 0.94, 0.77, 0.48, 0.66,
  0.89, 0.71, 0.41, 0.83, 0.95, 0.61, 0.45, 0.76, 0.84, 0.53, 0.67, 0.34,
]

function playSubtleStudioTick() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(520, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.045)
    gain.gain.setValueAtTime(0.035, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.055)
    window.setTimeout(() => ctx.close().catch(() => {}), 120)
  } catch {
    // Web Audio unavailable
  }
}

function InteractiveStoryboardSimulator() {
  const { locale, t } = useLanguage()
  const [selectedId, setSelectedId] = useState<CommercialCaseId>('launch-ad')
  const [narrationLocale, setNarrationLocale] = useState<Locale>(locale)
  const [isPlaying, setIsPlaying] = useState(false)
  const [elapsedSec, setElapsedSec] = useState(2.2)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const lastFrameRef = useRef<number | null>(null)
  const prevBeatRef = useRef<number>(0)

  useEffect(() => {
    setNarrationLocale(locale)
  }, [locale])

  const activeCase =
    COMMERCIAL_CASES.find((c) => c.id === selectedId) ?? COMMERCIAL_CASES[0]!
  const activeCopy = t.examples.cases[activeCase.id]

  useEffect(() => {
    setElapsedSec(0)
    prevBeatRef.current = 0
  }, [selectedId])

  useEffect(() => {
    if (!isPlaying) {
      lastFrameRef.current = null
      return
    }
    let rafId = 0
    const tick = (now: number) => {
      if (lastFrameRef.current === null) lastFrameRef.current = now
      const dt = (now - lastFrameRef.current) / 1000
      lastFrameRef.current = now
      setElapsedSec((prev) => {
        const next = prev + dt
        return next >= activeCase.durationSec ? 0 : next
      })
      rafId = window.requestAnimationFrame(tick)
    }
    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [isPlaying, activeCase.durationSec])

  const frameDuration = activeCase.durationSec / activeCase.frames.length
  const activeFrameIndex = Math.min(
    activeCase.frames.length - 1,
    Math.floor(elapsedSec / frameDuration),
  )
  const activeFrame = activeCase.frames[activeFrameIndex] ?? activeCase.frames[0]!

  useEffect(() => {
    if (soundEnabled && isPlaying && prevBeatRef.current !== activeFrameIndex) {
      playSubtleStudioTick()
    }
    prevBeatRef.current = activeFrameIndex
  }, [activeFrameIndex, soundEnabled, isPlaying])

  const progressRatio = useMemo(
    () => Math.max(0, Math.min(1, elapsedSec / activeCase.durationSec)),
    [elapsedSec, activeCase.durationSec],
  )

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
          {t.examples.simulatorSectionTitle}
        </h3>
        <p className="max-w-3xl text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
          {t.examples.simulatorSectionSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12">
        {/* Left column: 3 selectable studio cases */}
        <div className="flex min-w-0 flex-col gap-3 lg:col-span-4">
          {COMMERCIAL_CASES.map((item) => {
            const copy = t.examples.cases[item.id]
            const isSelected = item.id === activeCase.id

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedId(item.id)
                  setIsPlaying(true)
                }}
                aria-pressed={isSelected}
                className={`relative rounded-xl border p-4 text-left transition-colors duration-150 sm:p-5 ${
                  isSelected
                    ? 'border-[#2E7BFF]/60 bg-[#FFFFFF] dark:border-[#2E7BFF]/50 dark:bg-[#0C1326]'
                    : 'border-[#E2E8F0] bg-[#FFFFFF]/70 hover:border-[#94A3B8] dark:border-[#D6E2FF]/10 dark:bg-[#0C1326]/60 dark:hover:border-[#D6E2FF]/25'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="case-selector-accent"
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-y-3 left-0 w-[3px] rounded-r bg-[#2E7BFF]"
                  />
                )}
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium text-[#2E7BFF] dark:text-[#5B9BFF]">
                    {copy.badge}
                  </span>
                  <span className="font-mono text-[10px] text-[#64748B] dark:text-[#94A3B8]">
                    {item.voiceModel}
                  </span>
                </div>
                <h4 className="mt-1.5 font-display text-lg font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {copy.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {copy.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.models.map((m) => (
                    <span
                      key={m}
                      className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10px] text-[#334155] dark:border-[#D6E2FF]/10 dark:bg-[#111C38] dark:text-[#D6E2FF]"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </button>
            )
          })}
        </div>

        {/* Right column: Playable Storyboard Stage + Synced Waveform */}
        <SpotlightCard className="flex min-w-0 flex-col justify-between rounded-xl lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 sm:px-5 dark:border-[#D6E2FF]/10 dark:bg-[#0B1224]">
            <div className="flex items-center gap-2">
              <span className="rounded bg-[#2E7BFF]/15 px-2 py-0.5 font-mono text-[10px] font-medium text-[#2E7BFF] dark:text-[#5B9BFF]">
                {t.examples.interactiveCanvasBadge}
              </span>
              <span className="font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                {activeCase.resolution}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-md border border-[#E2E8F0] bg-[#FFFFFF] p-0.5 font-mono text-[10px] dark:border-[#D6E2FF]/12 dark:bg-[#060A14]">
                {(['en', 'es'] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setNarrationLocale(lang)}
                    aria-pressed={narrationLocale === lang}
                    className={`rounded px-2 py-0.5 uppercase transition-colors duration-150 ${
                      narrationLocale === lang
                        ? 'bg-[#2E7BFF] text-[#FFFFFF]'
                        : 'text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  const next = !soundEnabled
                  setSoundEnabled(next)
                  if (next) playSubtleStudioTick()
                }}
                aria-label={
                  soundEnabled
                    ? t.examples.soundOnLabel
                    : t.examples.soundOffLabel
                }
                title={
                  soundEnabled
                    ? t.examples.soundOnLabel
                    : t.examples.soundOffLabel
                }
                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#FFFFFF] text-[#0F172A] transition-colors duration-150 hover:border-[#2E7BFF] dark:border-[#D6E2FF]/12 dark:bg-[#111C38] dark:text-[#D6E2FF]"
              >
                {soundEnabled ? (
                  <Volume2
                    className="h-3.5 w-3.5 text-[#2E7BFF] dark:text-[#5B9BFF]"
                    aria-hidden="true"
                  />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <div className="flex min-h-[300px] items-center justify-center bg-[#060A14] p-4 sm:min-h-[340px] sm:p-6">
            <motion.div
              layout
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex flex-col justify-between overflow-hidden rounded-lg border border-[#D6E2FF]/15 bg-[#0A1328] p-4 sm:p-5 ${
                activeCase.aspect === '16:9'
                  ? 'min-h-[250px] w-full max-w-[640px] sm:aspect-video sm:min-h-0'
                  : 'aspect-[9/16] w-full max-w-[232px] sm:w-[244px] sm:max-w-none'
              }`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 82% 18%, rgba(46, 123, 255, 0.25), transparent 55%), radial-gradient(rgba(214, 226, 255, 0.14) 1px, transparent 1px)',
                  backgroundSize: '100% 100%, 18px 18px',
                }}
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-wider text-[#D6E2FF]">
                  {activeFrame.timeLabel}
                </span>
                <span className="rounded border border-[#2E7BFF]/35 bg-[#2E7BFF]/15 px-1.5 py-0.5 font-mono text-[9px] text-[#D6E2FF]">
                  {activeCase.aspect} · {narrationLocale.toUpperCase()}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeCase.id}-${activeFrameIndex}-${narrationLocale}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 my-auto space-y-2.5 py-3"
                >
                  <p className="font-mono text-[10px] font-medium tracking-wider text-[#5B9BFF]">
                    {activeFrame.kicker[narrationLocale]}
                  </p>
                  <h4
                    className={`font-display font-bold leading-snug text-[#FFFFFF] ${
                      activeCase.aspect === '16:9'
                        ? 'text-lg sm:text-2xl'
                        : 'text-base'
                    }`}
                  >
                    {activeFrame.title[narrationLocale]}
                  </h4>

                  <div className="inline-flex items-center gap-2 rounded border border-[#D6E2FF]/15 bg-[#060A14]/75 px-2.5 py-1">
                    <span className="font-mono text-[9px] text-[#94A3B8]">
                      {activeFrame.metricLabel[narrationLocale]}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#FFFFFF]">
                      {activeFrame.metricValue}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="relative z-10 rounded border border-[#D6E2FF]/12 bg-[#060A14]/85 px-3 py-2">
                <p className="font-display text-xs leading-snug text-[#F8FAFC]">
                  “{activeFrame.caption[narrationLocale]}”
                </p>
              </div>
            </motion.div>
          </div>

          <div className="border-t border-[#E2E8F0] bg-[#FFFFFF] p-4 sm:p-5 dark:border-[#D6E2FF]/10 dark:bg-[#0C1326]">
            <div className="flex items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? t.examples.pauseLabel : t.examples.playLabel}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2E7BFF] text-[#FFFFFF] transition-opacity duration-150 hover:opacity-90"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="text-[#0F172A] dark:text-[#D6E2FF]">
                    {activeCopy.title} · {activeCase.voiceModel}
                  </span>
                  <span className="tabular-nums text-[#64748B] dark:text-[#94A3B8]">
                    00:{String(Math.floor(elapsedSec)).padStart(2, '0')} / 00:
                    {String(activeCase.durationSec).padStart(2, '0')}
                  </span>
                </div>

                <div
                  role="group"
                  aria-label={t.examples.waveformLabel}
                  className="flex h-10 items-end gap-[3px]"
                >
                  {WAVEFORM_BARS.map((baseAmp, idx) => {
                    const barRatio = idx / WAVEFORM_BARS.length
                    const passed = barRatio <= progressRatio
                    const dynamicAmp = isPlaying
                      ? baseAmp *
                        (0.65 +
                          0.35 *
                            Math.abs(Math.sin(elapsedSec * 5 + idx * 0.55)))
                      : baseAmp * 0.65
                    const heightPct = Math.max(16, Math.round(dynamicAmp * 100))

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          setElapsedSec(barRatio * activeCase.durationSec)
                        }
                        aria-label={`Jump to ${Math.round(barRatio * 100)}%`}
                        className="group flex h-full flex-1 items-end focus:outline-none"
                      >
                        <span
                          style={{ height: `${heightPct}%` }}
                          className={`w-full rounded-xs transition-all duration-75 ${
                            passed
                              ? 'bg-[#2E7BFF]'
                              : 'bg-[#CBD5E1] group-hover:bg-[#94A3B8] dark:bg-[#1E293B] dark:group-hover:bg-[#334155]'
                          }`}
                        />
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </div>
  )
}

export function ProductionExamplesSection() {
  const { t } = useLanguage()
  const [filter, setFilter] = useState<ShowcaseFilter>('all')

  const filterTabs: readonly { id: ShowcaseFilter; label: string }[] = [
    { id: 'all', label: t.examples.filterAll },
    { id: 'long', label: t.examples.filterLong },
    { id: 'shorts', label: t.examples.filterShorts },
    { id: 'simulator', label: t.examples.filterSimulator },
  ]

  return (
    <section
      id="production-examples"
      className="scroll-mt-20 border-b border-[#E2E8F0] py-14 sm:py-24 dark:border-[#D6E2FF]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 sm:gap-6 lg:flex-row lg:items-end">
          <SectionReveal className="max-w-3xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-[#2E7BFF] dark:text-[#60A5FA]">
              {t.examples.eyebrow}
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]">
              {t.examples.heading}
            </h2>
            <p className="text-sm leading-relaxed text-[#475569] sm:text-base dark:text-[#94A3B8]">
              {t.examples.description}
            </p>
          </SectionReveal>

          {/* Segmented View Switcher with Framer Motion layoutId */}
          <div
            role="tablist"
            aria-label="Output gallery filter"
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
                      layoutId="showcase-view-pill"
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

        <div className="mt-12 space-y-16">
          {(filter === 'all' || filter === 'long') && <LongFormCinemaShowcase />}
          {(filter === 'all' || filter === 'shorts') && <ShortsReelsGrid />}
          {(filter === 'all' || filter === 'simulator') && (
            <InteractiveStoryboardSimulator />
          )}
        </div>
      </div>
    </section>
  )
}
