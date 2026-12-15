import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'framer-motion'
import { ArrowUpRight, Moon, Sun } from 'lucide-react'
import { useLanguage } from '@/context/LanguageProvider'
import { useTheme } from '@/context/ThemeProvider'
import { CONTACT_INFO } from '@/data/studioDemos'

export function Header() {
  const { locale, setLocale, t } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const [isScrolled, setIsScrolled] = useState(false)

  const { scrollY, scrollYProgress } = useScroll()
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 24
    if (next !== isScrolled) setIsScrolled(next)
  })

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-200 ${
        isScrolled
          ? 'border-[#CBD5E1] bg-[#FFFFFF]/95 shadow-xs dark:border-[#D6E2FF]/16 dark:bg-[#060A14]/95'
          : 'border-[#E2E8F0] bg-[#F8FAFC] dark:border-[#D6E2FF]/10 dark:bg-[#060A14]'
      }`}
    >
      <div className="mx-auto flex h-15 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <div className="flex items-center gap-6 md:gap-8">
          <Link
            to="/"
            className="flex items-center gap-2.5 transition-opacity duration-150 hover:opacity-85"
          >
            <img
              src="/branding/SF_Rev1_Transparent-02.png"
              alt="SoftFinn"
              className="h-5 w-auto shrink-0"
            />
            <span className="flex items-center gap-1.5 font-mono text-sm tracking-tight">
              <span className="hidden font-semibold text-[#19295A] sm:inline dark:text-[#D6E2FF]">
                {t.meta.organization}
              </span>
              <span
                aria-hidden="true"
                className="hidden text-[#94A3B8] sm:inline"
              >
                /
              </span>
              <span className="font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                {t.meta.siteName}
              </span>
            </span>
          </Link>

          <nav
            aria-label={t.nav.primaryNavLabel}
            className="hidden items-center gap-6 sm:flex"
          >
            <a
              href="/#deployment"
              className="text-sm text-[#475569] transition-colors duration-150 hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
            >
              {t.nav.deployment}
            </a>
            <Link
              to="/architecture"
              activeProps={{
                className: 'text-[#2E7BFF] dark:text-[#60A5FA] font-medium',
              }}
              inactiveProps={{
                className:
                  'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]',
              }}
              className="text-sm transition-colors duration-150"
            >
              {t.nav.architecture}
            </Link>
            <Link
              to="/research"
              activeProps={{
                className: 'text-[#2E7BFF] dark:text-[#60A5FA] font-medium',
              }}
              inactiveProps={{
                className:
                  'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]',
              }}
              className="text-sm transition-colors duration-150"
            >
              {t.nav.research}
            </Link>
            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm text-[#475569] transition-colors duration-150 hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
            >
              <span>{t.nav.github}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="inline-flex items-center rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] p-0.5 font-mono text-xs dark:border-[#D6E2FF]/15 dark:bg-[#0C1326]"
          >
            {(['en', 'es'] as const).map((lang) => {
              const active = locale === lang
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLocale(lang)}
                  aria-pressed={active}
                  className={`relative rounded-md px-2.5 py-1 uppercase transition-colors duration-150 ${
                    active
                      ? 'text-[#FFFFFF]'
                      : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-lang-pill"
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-md bg-[#2E7BFF]"
                    />
                  )}
                  <span className="relative z-10">{lang}</span>
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? t.nav.toggleThemeToLight
                : t.nav.toggleThemeToDark
            }
            title={
              theme === 'dark'
                ? t.nav.toggleThemeToLight
                : t.nav.toggleThemeToDark
            }
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] text-[#0F172A] transition-colors duration-150 hover:border-[#2E7BFF] dark:border-[#D6E2FF]/15 dark:bg-[#0C1326] dark:text-[#D6E2FF] dark:hover:border-[#60A5FA]"
          >
            <span className="inline-flex">
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile navigation strip */}
      <nav
        aria-label={t.nav.mobileNavLabel}
        className="flex items-center gap-5 border-t border-[#E2E8F0] px-5 py-2 sm:hidden dark:border-[#D6E2FF]/10"
      >
        <a
          href="/#deployment"
          className="text-xs text-[#475569] dark:text-[#94A3B8]"
        >
          {t.nav.deployment}
        </a>
        <Link
          to="/architecture"
          activeProps={{
            className: 'text-[#2E7BFF] dark:text-[#60A5FA] font-medium',
          }}
          inactiveProps={{
            className: 'text-[#475569] dark:text-[#94A3B8]',
          }}
          className="text-xs"
        >
          {t.nav.architecture}
        </Link>
        <Link
          to="/research"
          activeProps={{
            className: 'text-[#2E7BFF] dark:text-[#60A5FA] font-medium',
          }}
          inactiveProps={{
            className: 'text-[#475569] dark:text-[#94A3B8]',
          }}
          className="text-xs"
        >
          {t.nav.research}
        </Link>
        <a
          href={CONTACT_INFO.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-xs text-[#475569] dark:text-[#94A3B8]"
        >
          <span>{t.nav.github}</span>
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </a>
      </nav>

      {/* Razor-thin 2px Scroll Progress Bar docked along bottom edge */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progressScaleX }}
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-gradient-to-r from-[#2E7BFF] via-[#2E7BFF] to-[#60A5FA]"
      />
    </header>
  )
}
