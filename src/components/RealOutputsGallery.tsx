import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { StaggerGrid, StaggerItem } from '@/components/ScrollReveal'
import { SpotlightCard } from '@/components/SpotlightCard'
import { useLanguage } from '@/context/LanguageProvider'
import {
  REAL_LONG_FORM_OUTPUTS,
  REAL_SHORTS_OUTPUTS,
  type ShortReelOutput,
} from '@/data/realOutputs'

/** Single Active Audio Rule: pauses every other <video> element on the page */
export function pauseAllOtherVideos(activeVideo: HTMLVideoElement | null) {
  const videos = document.querySelectorAll('video')
  videos.forEach((video) => {
    if (video !== activeVideo && !video.paused) {
      video.pause()
    }
  })
}

export function LongFormCinemaShowcase() {
  const { locale, t } = useLanguage()
  const [selectedId, setSelectedId] = useState(REAL_LONG_FORM_OUTPUTS[0]!.id)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  const activeProject =
    REAL_LONG_FORM_OUTPUTS.find((p) => p.id === selectedId) ??
    REAL_LONG_FORM_OUTPUTS[0]!

  useEffect(() => {
    setIsPlaying(false)
    setIsMuted(true)
  }, [selectedId])

  const handleTogglePlay = () => {
    const el = videoRef.current
    if (!el) return
    if (el.paused) {
      pauseAllOtherVideos(el)
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => {})
    } else {
      el.pause()
      setIsPlaying(false)
    }
  }

  const handleToggleMute = () => {
    const el = videoRef.current
    if (!el) return
    el.muted = !el.muted
    setIsMuted(el.muted)
  }

  const handleChapterSeek = (startSec: number) => {
    const el = videoRef.current
    if (!el) return
    pauseAllOtherVideos(el)
    el.currentTime = startSec
    el.play()
      .then(() => setIsPlaying(true))
      .catch(() => {})
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
          {t.examples.longSectionTitle}
        </h3>
        <p className="max-w-3xl text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
          {t.examples.longSectionSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Main 16:9 Cinema Stage */}
        <SpotlightCard className="overflow-hidden rounded-xl lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 dark:border-[#D6E2FF]/10 dark:bg-[#0B1224]">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="rounded bg-[#2E7BFF]/15 px-2 py-0.5 font-medium text-[#2E7BFF] dark:text-[#5B9BFF]">
                {activeProject.badge[locale]}
              </span>
              <span className="text-[#475569] dark:text-[#94A3B8]">
                {activeProject.durationLabel}
              </span>
            </div>

            {activeProject.videoSrc && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? t.examples.pauseLabel : t.examples.playLabel}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#FFFFFF] text-[#0F172A] transition-colors duration-150 hover:border-[#2E7BFF] sm:h-7 sm:w-7 dark:border-[#D6E2FF]/12 dark:bg-[#111C38] dark:text-[#D6E2FF]"
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleToggleMute}
                  aria-label={isMuted ? t.examples.unmuteLabel : t.examples.muteLabel}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#FFFFFF] text-[#0F172A] transition-colors duration-150 hover:border-[#2E7BFF] sm:h-7 sm:w-7 dark:border-[#D6E2FF]/12 dark:bg-[#111C38] dark:text-[#D6E2FF]"
                >
                  {isMuted ? (
                    <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5 text-[#2E7BFF] dark:text-[#5B9BFF]" aria-hidden="true" />
                  )}
                </button>
              </div>
            )}
          </div>

          {/* 16:9 Video Frame */}
          <div className="relative aspect-video w-full overflow-hidden bg-[#060A14]">
            {activeProject.videoSrc ? (
              <>
                <video
                  ref={videoRef}
                  key={activeProject.videoSrc}
                  src={activeProject.videoSrc}
                  poster={activeProject.posterSrc}
                  controls
                  playsInline
                  muted={isMuted}
                  preload="metadata"
                  onPlay={(e) => {
                    pauseAllOtherVideos(e.currentTarget)
                    setIsPlaying(true)
                  }}
                  onPause={() => setIsPlaying(false)}
                  onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
                  className="h-full w-full bg-[#060A14] object-contain"
                />

                {!isPlaying && (
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={t.examples.longPlayOverlay}
                    className="group absolute inset-0 flex items-center justify-center bg-[#060A14]/35 px-4 transition-colors duration-150 hover:bg-[#060A14]/20"
                  >
                    <span className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#D6E2FF]/25 bg-[#060A14]/85 px-4 py-2.5 font-mono text-xs font-medium text-[#FFFFFF] transition-transform duration-150 group-hover:scale-105 sm:px-5 sm:py-3">
                      <Play className="h-4 w-4 shrink-0 fill-[#2E7BFF] text-[#2E7BFF]" aria-hidden="true" />
                      <span>{t.examples.longPlayOverlay}</span>
                    </span>
                  </button>
                )}
              </>
            ) : (
              <div className="relative flex h-full w-full flex-col justify-between overflow-hidden p-4 sm:p-6">
                {activeProject.posterSrc && (
                  <img
                    src={activeProject.posterSrc}
                    alt={activeProject.title[locale]}
                    className="absolute inset-0 h-full w-full object-cover opacity-30"
                  />
                )}
                <div className="absolute inset-0 bg-[#060A14]/70" />
                <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-[#D6E2FF]">
                  <span>{activeProject.resolution} · {activeProject.fps} fps</span>
                  <span>{activeProject.durationLabel}</span>
                </div>
                <div className="relative z-10 my-auto max-w-xl space-y-2">
                  <h4 className="font-display text-2xl font-bold text-[#FFFFFF]">
                    {activeProject.title[locale]}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#CBD5E1]">
                    {activeProject.description[locale]}
                  </p>
                  <p className="pt-1 font-mono text-xs text-[#5B9BFF]">
                    {t.examples.longSourceSpecNote}
                  </p>
                </div>
                <div className="relative z-10 flex flex-wrap gap-1.5">
                  {activeProject.models.map((m) => (
                    <span
                      key={m}
                      className="rounded border border-[#D6E2FF]/20 bg-[#0C1326]/90 px-2 py-0.5 font-mono text-[10px] text-[#D6E2FF]"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Chapter quick-jump strip for real MP4 */}
          {activeProject.chapters && activeProject.videoSrc && (
            <div className="border-t border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3.5 dark:border-[#D6E2FF]/10 dark:bg-[#0C1326]">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                {t.examples.longChaptersLabel}
              </p>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {activeProject.chapters.map((chapter) => (
                  <button
                    key={chapter.timecode}
                    type="button"
                    onClick={() => handleChapterSeek(chapter.startSec)}
                    className="flex flex-col rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-left transition-colors duration-150 hover:border-[#2E7BFF] dark:border-[#D6E2FF]/10 dark:bg-[#080E1E] dark:hover:border-[#5B9BFF]"
                  >
                    <span className="font-mono text-[10px] font-semibold text-[#2E7BFF] dark:text-[#5B9BFF]">
                      {chapter.timecode}
                    </span>
                    <span className="mt-0.5 truncate text-xs text-[#0F172A] dark:text-[#F8FAFC]">
                      {chapter.label[locale]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </SpotlightCard>

          {/* Project Selector Cards (Right Column) */}
        <div className="flex flex-col gap-4 lg:col-span-4">
          {REAL_LONG_FORM_OUTPUTS.map((project, idx) => {
            const active = project.id === activeProject.id
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedId(project.id)}
                aria-pressed={active}
                className={`relative flex flex-col justify-between gap-3 rounded-xl border p-4 text-left transition-colors duration-150 sm:p-5 ${
                  active
                    ? 'border-[#2E7BFF]/70 bg-[#FFFFFF] dark:border-[#2E7BFF]/60 dark:bg-[#0C1326]'
                    : 'border-[#E2E8F0] bg-[#FFFFFF]/70 hover:border-[#94A3B8] dark:border-[#D6E2FF]/10 dark:bg-[#0C1326]/55 dark:hover:border-[#D6E2FF]/25'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="long-project-pill"
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-y-3 left-0 w-[3px] rounded-r bg-[#2E7BFF]"
                  />
                )}

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                    <span className="font-medium text-[#2E7BFF] dark:text-[#5B9BFF]">
                      0{idx + 1} · {project.resolution} @ {project.fps}fps
                    </span>
                    <span className="text-[#64748B] dark:text-[#94A3B8]">
                      {project.durationLabel}
                    </span>
                  </div>

                  <h4 className="font-display text-base font-bold leading-snug text-[#0F172A] dark:text-[#F8FAFC]">
                    {project.title[locale]}
                  </h4>
                  <p className="text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {project.description[locale]}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.models.map((model) => (
                    <span
                      key={model}
                      className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10px] text-[#334155] dark:border-[#D6E2FF]/10 dark:bg-[#111C38] dark:text-[#D6E2FF]"
                    >
                      {model}
                    </span>
                  ))}
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

interface ShortCardProps {
  reel: ShortReelOutput
  isActiveReel: boolean
  onActivate: () => void
  onDeactivate: () => void
}

function ShortReelCard({
  reel,
  isActiveReel,
  onActivate,
  onDeactivate,
}: ShortCardProps) {
  const { locale, t } = useLanguage()
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [isMuted, setIsMuted] = useState(true)
  const [previewTick, setPreviewTick] = useState(0)

  // Pause HTML5 video if another card becomes active
  useEffect(() => {
    const el = videoRef.current
    if (!isActiveReel && el && !el.paused) {
      el.pause()
    }
  }, [isActiveReel])

  // Animate interactive Remotion storyboard preview when active without exported MP4
  useEffect(() => {
    if (!isActiveReel || reel.videoSrc) return
    const id = window.setInterval(() => {
      setPreviewTick((prev) => (prev + 1) % 100)
    }, 120)
    return () => window.clearInterval(id)
  }, [isActiveReel, reel.videoSrc])

  const handleTogglePlay = () => {
    if (reel.videoSrc && videoRef.current) {
      const el = videoRef.current
      if (el.paused) {
        pauseAllOtherVideos(el)
        onActivate()
        el.play().catch(() => {})
      } else {
        el.pause()
        onDeactivate()
      }
      return
    }

    if (isActiveReel) {
      onDeactivate()
    } else {
      pauseAllOtherVideos(null)
      onActivate()
    }
  }

  const handleToggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted
      setIsMuted(videoRef.current.muted)
    } else {
      setIsMuted((m) => !m)
    }
  }

  const words = reel.openingLine[locale].split(' ')
  const activeWordIdx = isActiveReel
    ? Math.floor((previewTick / 100) * words.length)
    : -1

  return (
    <div className="studio-card mx-auto flex h-full w-full max-w-[340px] flex-col overflow-hidden rounded-xl sm:max-w-none">
      {/* 9:16 Vertical Stage */}
      <div className="relative aspect-[9/16] max-h-[520px] w-full overflow-hidden bg-[#060A14] sm:max-h-none">
        {reel.videoSrc ? (
          <video
            ref={videoRef}
            src={reel.videoSrc}
            poster={reel.posterSrc}
            playsInline
            preload="metadata"
            muted={isMuted}
            onPlay={(e) => {
              pauseAllOtherVideos(e.currentTarget)
              onActivate()
            }}
            onPause={onDeactivate}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between p-4">
            {/* Optical-fiber vertical canvas */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 20% 15%, rgba(34, 197, 94, 0.16), transparent 45%), radial-gradient(circle at 82% 20%, rgba(239, 68, 68, 0.16), transparent 45%), radial-gradient(circle at 50% 85%, rgba(46, 123, 255, 0.22), transparent 55%), radial-gradient(rgba(214, 226, 255, 0.12) 1px, transparent 1px)',
                backgroundSize: '100% 100%, 100% 100%, 100% 100%, 18px 18px',
              }}
            />

            {/* Top Safe-Zone Metadata Bar */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="rounded border border-[#D6E2FF]/15 bg-[#060A14]/80 px-2 py-0.5 font-mono text-[10px] font-medium text-[#D6E2FF]">
                {reel.badge}
              </span>
              <span className="font-mono text-[10px] text-[#94A3B8]">
                {reel.durationSec}s · {reel.fps}fps
              </span>
            </div>

            {/* Center Vertical Hook & Dual-Brand Telemetry */}
            <div className="relative z-10 my-auto space-y-3 py-4">
              <div className="flex items-center gap-2 font-mono text-[10px]">
                <span className="rounded bg-[#22C55E]/15 px-1.5 py-0.5 text-[#86EFAC]">
                  RTX 5070
                </span>
                <span className="text-[#64748B]">VS</span>
                <span className="rounded bg-[#EF4444]/15 px-1.5 py-0.5 text-[#FCA5A5]">
                  RX 9070
                </span>
              </div>

              <h4 className="font-display text-lg font-extrabold leading-tight tracking-tight text-[#FFFFFF]">
                {reel.hookDisplay[locale]}
              </h4>

              <div className="rounded-lg border border-[#D6E2FF]/12 bg-[#060A14]/82 p-3">
                <p className="flex flex-wrap gap-x-1 gap-y-0.5 font-display text-xs leading-snug">
                  {words.map((word, idx) => (
                    <span
                      key={idx}
                      className={`rounded px-0.5 transition-colors duration-100 ${
                        idx === activeWordIdx
                          ? 'bg-[#2E7BFF] font-semibold text-[#FFFFFF]'
                          : idx < activeWordIdx
                            ? 'text-[#F8FAFC]'
                            : 'text-[#CBD5E1]'
                      }`}
                    >
                      {word}
                    </span>
                  ))}
                </p>
              </div>
            </div>

            {/* Bottom progress hairline */}
            <div className="relative z-10 space-y-2">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#94A3B8]">
                <span>{reel.compositionId} · {reel.sceneCount} {t.examples.shortsScenesUnit}</span>
                <span>{reel.resolution}</span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-[#19295A]">
                <div
                  style={{ width: `${isActiveReel ? previewTick : 0}%` }}
                  className="h-full bg-[#2E7BFF] transition-all duration-100"
                />
              </div>
            </div>
          </div>
        )}

        {/* Top-right Controls Overlay (Play/Pause + Mute/Unmute) */}
        <div className="absolute right-3 bottom-3 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isActiveReel ? t.examples.pauseLabel : t.examples.playLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D6E2FF]/25 bg-[#060A14]/85 text-[#FFFFFF] transition-colors duration-150 hover:border-[#2E7BFF] hover:bg-[#2E7BFF] sm:h-8 sm:w-8"
          >
            {isActiveReel ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={isMuted ? t.examples.unmuteLabel : t.examples.muteLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D6E2FF]/25 bg-[#060A14]/85 text-[#FFFFFF] transition-colors duration-150 hover:border-[#2E7BFF] sm:h-8 sm:w-8"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#5B9BFF]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Card Footer Metadata */}
      <div className="flex flex-1 flex-col justify-between gap-3 border-t border-[#E2E8F0] bg-[#FFFFFF] p-4 dark:border-[#D6E2FF]/10 dark:bg-[#0C1326]">
        <div className="space-y-1">
          <p className="font-mono text-[10px] font-medium text-[#2E7BFF] dark:text-[#5B9BFF]">
            {reel.badge}
          </p>
          <h4 className="font-display text-sm font-bold leading-snug text-[#0F172A] dark:text-[#F8FAFC]">
            {reel.title[locale]}
          </h4>
          <p className="text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
            {reel.description[locale]}
          </p>
        </div>

        <div className="flex flex-wrap gap-1">
          {reel.models.map((m) => (
            <span
              key={m}
              className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 font-mono text-[10px] text-[#334155] dark:border-[#D6E2FF]/10 dark:bg-[#111C38] dark:text-[#D6E2FF]"
            >
              {m}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ShortsReelsGrid() {
  const { t } = useLanguage()
  const [activeReelId, setActiveReelId] = useState<string | null>(null)

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
          {t.examples.shortsSectionTitle}
        </h3>
        <p className="max-w-3xl text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
          {t.examples.shortsSectionSubtitle}
        </p>
      </div>

      <StaggerGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {REAL_SHORTS_OUTPUTS.map((reel) => (
          <StaggerItem key={reel.id}>
            <ShortReelCard
              reel={reel}
              isActiveReel={activeReelId === reel.id}
              onActivate={() => setActiveReelId(reel.id)}
              onDeactivate={() =>
                setActiveReelId((prev) => (prev === reel.id ? null : prev))
              }
            />
          </StaggerItem>
        ))}
      </StaggerGrid>
    </div>
  )
}
