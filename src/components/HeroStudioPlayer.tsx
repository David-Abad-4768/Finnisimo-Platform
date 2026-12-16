import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { useLanguage } from '@/context/LanguageProvider'
import {
  HERO_STUDIO_DURATION,
  HERO_STUDIO_SCENES,
} from '@/data/studioDemos'

const FPS = 30
const TOTAL_FRAMES = HERO_STUDIO_DURATION * FPS

function formatTimecode(seconds: number): string {
  const clamped = Math.max(0, Math.min(seconds, HERO_STUDIO_DURATION))
  const totalFrames = Math.floor(clamped * FPS)
  const mins = Math.floor(totalFrames / (FPS * 60))
  const secs = Math.floor((totalFrames % (FPS * 60)) / FPS)
  const frames = totalFrames % FPS
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}:${String(frames).padStart(2, '0')}`
}

interface HeroStudioPlayerProps {
  externalFormat?: '16:9' | '9:16'
  onFormatChange?: (format: '16:9' | '9:16') => void
}

export function HeroStudioPlayer({
  externalFormat,
  onFormatChange,
}: HeroStudioPlayerProps) {
  const { locale, t } = useLanguage()
  const [internalFormat, setInternalFormat] = useState<'16:9' | '9:16'>('16:9')
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(1.45)
  const lastFrameRef = useRef<number | null>(null)

  const format = externalFormat ?? internalFormat
  const setFormat = (next: '16:9' | '9:16') => {
    setInternalFormat(next)
    onFormatChange?.(next)
  }

  useEffect(() => {
    if (!isPlaying) {
      lastFrameRef.current = null
      return
    }
    let rafId = 0
    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now
      }
      const deltaSec = (now - lastFrameRef.current) / 1000
      lastFrameRef.current = now
      setCurrentTime((prev) => {
        const next = prev + deltaSec
        return next >= HERO_STUDIO_DURATION ? 0 : next
      })
      rafId = window.requestAnimationFrame(tick)
    }
    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [isPlaying])

  const scenes = HERO_STUDIO_SCENES[format]
  const activeSceneIndex = useMemo(() => {
    const idx = scenes.findIndex(
      (s) => currentTime >= s.startSec && currentTime < s.endSec,
    )
    return idx === -1 ? scenes.length - 1 : idx
  }, [scenes, currentTime])

  const activeScene = scenes[activeSceneIndex] ?? scenes[0]!
  const sceneProgress = Math.max(
    0,
    Math.min(
      1,
      (currentTime - activeScene.startSec) /
        (activeScene.endSec - activeScene.startSec),
    ),
  )

  const currentFrame = Math.min(TOTAL_FRAMES, Math.floor(currentTime * FPS))
  const words = activeScene.words[locale]
  const progressPct = (currentTime / HERO_STUDIO_DURATION) * 100

  return (
    <div className="relative p-1.5">
      {/* Halo-Style Tactical Corner Targeting Brackets (┌ ┐ └ ┘) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-20 h-5 w-5 border-t-2 border-l-2 border-[#2E7BFF]/80 dark:border-[#60A5FA]/80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 z-20 h-5 w-5 border-t-2 border-r-2 border-[#2E7BFF]/80 dark:border-[#60A5FA]/80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-20 h-5 w-5 border-b-2 border-l-2 border-[#2E7BFF]/80 dark:border-[#60A5FA]/80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 z-20 h-5 w-5 border-r-2 border-b-2 border-[#2E7BFF]/80 dark:border-[#60A5FA]/80"
      />

      <div className="studio-card overflow-hidden rounded-xl">
        {/* Top Tactical HUD Transport Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC]/90 px-3 py-2.5 sm:px-4 dark:border-[#D6E2FF]/12 dark:bg-[#080E1E]/90">
          <div className="flex flex-wrap items-center gap-2">
            <span
              aria-hidden="true"
              className={`h-2 w-2 shrink-0 rounded-full ${
                isPlaying ? 'bg-[#2E7BFF]' : 'bg-[#64748B]'
              }`}
            />
            <span className="font-mono text-[10px] font-semibold tracking-wider text-[#19295A] dark:text-[#D6E2FF]">
              FRM {String(currentFrame).padStart(4, '0')} /{' '}
              {String(TOTAL_FRAMES).padStart(4, '0')} · 30.00 FPS
            </span>
            <span className="hidden rounded border border-[#2E7BFF]/30 bg-[#2E7BFF]/10 px-1.5 py-0.5 font-mono text-[10px] text-[#2E7BFF] xl:inline dark:text-[#60A5FA]">
              H.264 · -16 LUFS
            </span>
          </div>

          {/* Aspect Ratio Switcher with shared-element layoutId */}
          <div
            role="group"
            aria-label="Aspect ratio"
            className="inline-flex max-w-full rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] p-0.5 font-mono text-[10px] dark:border-[#D6E2FF]/15 dark:bg-[#060A14]"
          >
            {(
              [
                { id: '16:9', label: t.hero.formatDocumentary },
                { id: '9:16', label: t.hero.formatPromo },
              ] as const
            ).map((option) => {
              const active = format === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setFormat(option.id)}
                  aria-pressed={active}
                  className={`relative rounded-md px-2 py-1.5 transition-colors duration-150 sm:px-2.5 sm:py-1 ${
                    active
                      ? 'text-[#FFFFFF]'
                      : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-aspect-pill"
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-md bg-[#2E7BFF]"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Studio Viewport Canvas Stage */}
        <div className="flex min-h-[300px] items-center justify-center bg-[#050912] px-3 py-4 sm:min-h-[390px] sm:px-5 sm:py-5">
          <motion.div
            layout
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className={`relative flex flex-col overflow-hidden rounded-lg border border-[#D6E2FF]/15 bg-[#091124] shadow-2xl ${
              format === '16:9'
                ? 'min-h-[268px] w-full sm:aspect-video sm:min-h-0'
                : 'aspect-[9/16] w-full max-w-[236px] sm:w-[248px] sm:max-w-none'
            }`}
          >
            {/* Subtle animated camera pan/zoom optical backdrop */}
            <div
              aria-hidden="true"
              style={{
                transform: `scale(${1 + sceneProgress * 0.045}) translate3d(${(sceneProgress - 0.5) * -10}px, ${(sceneProgress - 0.5) * -6}px, 0)`,
              }}
              className="pointer-events-none absolute inset-0 transition-transform duration-100 ease-linear"
            >
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 75% 22%, rgba(46, 123, 255, 0.28), transparent 55%), radial-gradient(circle at 20% 80%, rgba(25, 41, 90, 0.58), transparent 60%), radial-gradient(rgba(214, 226, 255, 0.16) 1px, transparent 1px)',
                  backgroundSize: '100% 100%, 100% 100%, 20px 20px',
                }}
              />
            </div>

            {/* Inner HUD framing ticks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 border border-[#D6E2FF]/10"
            />

            {/* Top overlay: Brand watermark + live timecode */}
            <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-4">
              <div className="flex items-center gap-2">
                <img
                  src="/branding/SF_Rev1_Transparent-02.png"
                  alt=""
                  aria-hidden="true"
                  className="h-3.5 w-auto"
                />
                <span className="font-mono text-[10px] tracking-wider text-[#D6E2FF]/85">
                  {format} · 18.4 Mbps
                </span>
              </div>
              <span className="rounded border border-[#D6E2FF]/15 bg-[#060A14]/85 px-2 py-0.5 font-mono text-[10px] tabular-nums text-[#D6E2FF]">
                TC {formatTimecode(currentTime)}
              </span>
            </div>

            {/* Center Animated Editorial Scene */}
            <div
              className={`relative z-10 flex flex-1 flex-col justify-between ${
                format === '16:9'
                  ? 'px-4 pb-4 pt-3 sm:px-6'
                  : 'px-3.5 pb-3.5 pt-3'
              }`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${format}-${activeScene.id}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className={
                    format === '16:9'
                      ? 'grid grid-cols-1 gap-3.5 sm:grid-cols-12 sm:items-center'
                      : 'flex flex-col gap-2.5'
                  }
                >
                  <div
                    className={
                      format === '16:9'
                        ? 'space-y-1.5 sm:col-span-8'
                        : 'space-y-1.5'
                    }
                  >
                    <span className="inline-block rounded bg-[#2E7BFF]/22 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-[#D6E2FF]">
                      {activeScene.tag[locale]}
                    </span>
                    <h3
                      className={`font-display font-bold tracking-tight text-[#FFFFFF] ${
                        format === '16:9'
                          ? 'text-lg leading-tight sm:text-2xl'
                          : 'text-base leading-snug'
                      }`}
                    >
                      {activeScene.headline[locale]}
                    </h3>

                    <div className="border-l-2 border-[#2E7BFF] bg-[#060A14]/75 px-2.5 py-1.5">
                      <p className="font-mono text-[9px] font-semibold tracking-wider text-[#D6E2FF]">
                        {activeScene.lowerThirdTitle[locale]}
                      </p>
                      <p className="mt-0.5 text-[10px] leading-snug text-[#94A3B8]">
                        {activeScene.lowerThirdSub[locale]}
                      </p>
                    </div>
                  </div>

                  {/* Animated Data Callout Card */}
                  <div
                    className={`rounded-md border border-[#2E7BFF]/35 bg-[#0C1326]/90 p-2.5 ${
                      format === '16:9' ? 'sm:col-span-4' : ''
                    }`}
                  >
                    <p className="font-mono text-[9px] uppercase tracking-wider text-[#94A3B8]">
                      {activeScene.calloutLabel[locale]}
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-semibold text-[#FFFFFF] sm:text-sm">
                      {activeScene.calloutValue}
                    </p>
                    <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#19295A]">
                      <div
                        style={{ width: `${Math.round(sceneProgress * 100)}%` }}
                        className="h-full bg-[#2E7BFF] transition-all duration-75"
                      />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Word-by-Word WhisperX Synchronized Captions + Audio Frequency Bars */}
              <div className="mt-auto flex items-end justify-between gap-2.5 pt-2.5">
                <div className="flex-1 rounded-md border border-[#D6E2FF]/15 bg-[#060A14]/88 px-3 py-2">
                  <div className="flex flex-wrap items-center gap-x-1 gap-y-0.5">
                    {words.map((item, idx) => {
                      const isActive =
                        currentTime >= item.startSec &&
                        currentTime < item.endSec
                      const isPast = currentTime >= item.endSec
                      return (
                        <span
                          key={`${activeScene.id}-${idx}`}
                          className={`rounded px-1 py-0.5 font-display transition-colors duration-100 ${
                            format === '16:9' ? 'text-xs' : 'text-[10px]'
                          } ${
                            isActive
                              ? 'bg-[#2E7BFF] font-semibold text-[#FFFFFF]'
                              : isPast
                                ? 'font-medium text-[#F8FAFC]'
                                : 'text-[#94A3B8]'
                          }`}
                        >
                          {item.word}
                        </span>
                      )
                    })}
                  </div>
                </div>

                {/* Synced audio frequency bars */}
                <div
                  aria-hidden="true"
                  className="hidden h-9 items-end gap-0.5 rounded-md border border-[#D6E2FF]/15 bg-[#060A14]/85 px-2 py-1.5 sm:flex"
                >
                  {[0.55, 0.9, 0.4, 0.85, 0.65, 0.95, 0.5, 0.78].map(
                    (amp, i) => {
                      const h = isPlaying
                        ? Math.max(
                            22,
                            Math.round(
                              (0.35 +
                                0.65 *
                                  Math.abs(
                                    Math.sin(currentTime * 7.5 + i * 1.15) *
                                      amp,
                                  )) *
                                100,
                            ),
                          )
                        : 20
                      return (
                        <span
                          key={i}
                          style={{ height: `${h}%` }}
                          className="w-[3px] rounded-full bg-[#2E7BFF] transition-all duration-75"
                        />
                      )
                    },
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scrubbable Timeline Controls */}
        <div className="border-t border-[#E2E8F0] bg-[#FFFFFF]/90 px-3 py-3 sm:px-4 dark:border-[#D6E2FF]/10 dark:bg-[#0B1224]/90">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? t.hero.pauseLabel : t.hero.playLabel}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2E7BFF] text-[#FFFFFF] transition-opacity duration-150 hover:opacity-90 sm:h-8 sm:w-8"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setCurrentTime(0)
                setIsPlaying(true)
              }}
              aria-label={t.hero.restartLabel}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A] transition-colors duration-150 hover:border-[#2E7BFF] sm:h-8 sm:w-8 dark:border-[#D6E2FF]/15 dark:bg-[#111C38] dark:text-[#D6E2FF]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <div className="min-w-[160px] flex-1 space-y-1">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#475569] dark:text-[#94A3B8]">
                <div className="flex items-center gap-1.5">
                  {scenes.map((scene, idx) => (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() => setCurrentTime(scene.startSec + 0.05)}
                      className={`rounded px-1.5 py-0.5 transition-colors duration-150 ${
                        idx === activeSceneIndex
                          ? 'bg-[#2E7BFF]/15 font-semibold text-[#2E7BFF] dark:text-[#60A5FA]'
                          : 'hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                      }`}
                    >
                      SC.0{idx + 1}
                    </button>
                  ))}
                </div>
                <span className="tabular-nums text-[#0F172A] dark:text-[#D6E2FF]">
                  {formatTimecode(currentTime)} /{' '}
                  {formatTimecode(HERO_STUDIO_DURATION)}
                </span>
              </div>

              <div className="relative flex items-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 h-[3px] rounded-full bg-[#2E7BFF]"
                  style={{ width: `${progressPct}%` }}
                />
                <input
                  type="range"
                  min={0}
                  max={HERO_STUDIO_DURATION}
                  step={0.05}
                  value={currentTime}
                  onChange={(e) => setCurrentTime(Number(e.target.value))}
                  aria-label={t.hero.timelineLabel}
                  className="scrubber relative z-10 w-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Live Multi-Model Attribution Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC]/90 px-4 py-2 font-mono text-[10px] dark:border-[#D6E2FF]/10 dark:bg-[#070C18]/90">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span
              className={
                activeSceneIndex === 0
                  ? 'font-semibold text-[#2E7BFF] dark:text-[#60A5FA]'
                  : 'text-[#64748B] dark:text-[#94A3B8]'
              }
            >
              Gemini Neon
            </span>
            <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#1E293B]">
              ·
            </span>
            <span
              className={
                activeSceneIndex === 1
                  ? 'font-semibold text-[#2E7BFF] dark:text-[#60A5FA]'
                  : 'text-[#64748B] dark:text-[#94A3B8]'
              }
            >
              Claude
            </span>
            <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#1E293B]">
              ·
            </span>
            <span
              className={
                activeSceneIndex === 2
                  ? 'font-semibold text-[#2E7BFF] dark:text-[#60A5FA]'
                  : 'text-[#64748B] dark:text-[#94A3B8]'
              }
            >
              Gemini Carbon / Mistral
            </span>
          </div>
          <span className="font-medium text-[#0F172A] dark:text-[#D6E2FF]">
            {activeScene.voiceEngine}
          </span>
        </div>
      </div>
    </div>
  )
}
