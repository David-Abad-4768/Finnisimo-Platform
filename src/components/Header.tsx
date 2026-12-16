import { useEffect, useState } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'framer-motion'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { useLanguage } from '@/context/LanguageProvider'
import { useTheme } from '@/context/ThemeProvider'
import { CONTACT_INFO } from '@/data/studioDemos'

export function Header() {
  const { locale, setLocale, t } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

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

  // Close mobile drawer automatically on route change or Escape
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileMenuOpen])

  const closeMobileMenu = () => setMobileMenuOpen(false)

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-200 ${
        isScrolled || mobileMenuOpen
          ? 'border-[#CBD5E1] bg-[#FFFFFF]/95 shadow-xs dark:border-[#D6E2FF]/16 dark:bg-[#060A14]/95'
          : 'border-[#E2E8F0] bg-[#F8FAFC] dark:border-[#D6E2FF]/10 dark:bg-[#060A14]'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-4 sm:h-16 sm:gap-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-4 md:gap-8">
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="flex min-w-0 items-center gap-2 transition-opacity duration-150 hover:opacity-85 sm:gap-2.5"
          >
            <img
              src="/branding/SF_Rev1_Transparent-02.png"
              alt="SoftFinn"
              className="h-5 w-auto shrink-0"
            />
            <span className="flex min-w-0 items-center gap-1.5 font-mono text-xs tracking-tight sm:text-sm">
              <span className="hidden font-semibold text-[#19295A] sm:inline dark:text-[#D6E2FF]">
                {t.meta.organization}
              </span>
              <span
                aria-hidden="true"
                className="hidden text-[#94A3B8] sm:inline"
              >
                /
              </span>
              <span className="truncate font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                {t.meta.siteName}
              </span>
            </span>
          </Link>

          <nav
            aria-label={t.nav.primaryNavLabel}
            className="hidden items-center gap-6 md:flex"
          >
            <Link
              to="/"
              hash="deployment"
              className="text-sm text-[#475569] transition-colors duration-150 hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
            >
              {t.nav.deployment}
            </Link>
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
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-[#475569] transition-colors duration-150 hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
            >
              <span>{t.nav.github}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="inline-flex items-center rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] p-0.5 font-mono text-[11px] sm:text-xs dark:border-[#D6E2FF]/15 dark:bg-[#0C1326]"
          >
            {(['en', 'es'] as const).map((lang) => {
              const active = locale === lang
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLocale(lang)}
                  aria-pressed={active}
                  className={`relative rounded-md px-2 py-1 uppercase transition-colors duration-150 sm:px-2.5 ${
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] text-[#0F172A] transition-colors duration-150 hover:border-[#2E7BFF] sm:h-8 sm:w-8 dark:border-[#D6E2FF]/15 dark:bg-[#0C1326] dark:text-[#D6E2FF] dark:hover:border-[#60A5FA]"
          >
            <span className="inline-flex">
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </span>
          </button>

          {/* 44x44px Mobile Hamburger Toggle (< md) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={t.nav.mobileNavLabel}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] text-[#0F172A] transition-colors duration-150 hover:border-[#2E7BFF] md:hidden dark:border-[#D6E2FF]/15 dark:bg-[#0C1326] dark:text-[#F8FAFC] dark:hover:border-[#60A5FA]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Clean, High-Contrast Mobile Navigation Drawer (< md) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label={t.nav.mobileNavLabel}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#CBD5E1] bg-[#FFFFFF] md:hidden dark:border-[#D6E2FF]/15 dark:bg-[#080E1E]"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
              <Link
                to="/"
                onClick={closeMobileMenu}
                activeOptions={{ exact: true }}
                activeProps={{
                  className:
                    'bg-[#2E7BFF]/10 text-[#2E7BFF] dark:bg-[#2E7BFF]/15 dark:text-[#60A5FA] font-semibold',
                }}
                inactiveProps={{
                  className:
                    'text-[#0F172A] hover:bg-[#F1F5F9] dark:text-[#E2E8F0] dark:hover:bg-[#111C38]',
                }}
                className="flex min-h-[44px] w-full items-center rounded-lg px-3.5 text-sm transition-colors duration-150"
              >
                {t.nav.overview}
              </Link>
              <Link
                to="/"
                hash="deployment"
                onClick={closeMobileMenu}
                className="flex min-h-[44px] w-full items-center rounded-lg px-3.5 text-sm text-[#0F172A] transition-colors duration-150 hover:bg-[#F1F5F9] dark:text-[#E2E8F0] dark:hover:bg-[#111C38]"
              >
                {t.nav.deployment}
              </Link>
              <Link
                to="/architecture"
                onClick={closeMobileMenu}
                activeProps={{
                  className:
                    'bg-[#2E7BFF]/10 text-[#2E7BFF] dark:bg-[#2E7BFF]/15 dark:text-[#60A5FA] font-semibold',
                }}
                inactiveProps={{
                  className:
                    'text-[#0F172A] hover:bg-[#F1F5F9] dark:text-[#E2E8F0] dark:hover:bg-[#111C38]',
                }}
                className="flex min-h-[44px] w-full items-center rounded-lg px-3.5 text-sm transition-colors duration-150"
              >
                {t.nav.architecture}
              </Link>
              <Link
                to="/research"
                onClick={closeMobileMenu}
                activeProps={{
                  className:
                    'bg-[#2E7BFF]/10 text-[#2E7BFF] dark:bg-[#2E7BFF]/15 dark:text-[#60A5FA] font-semibold',
                }}
                inactiveProps={{
                  className:
                    'text-[#0F172A] hover:bg-[#F1F5F9] dark:text-[#E2E8F0] dark:hover:bg-[#111C38]',
                }}
                className="flex min-h-[44px] w-full items-center rounded-lg px-3.5 text-sm transition-colors duration-150"
              >
                {t.nav.research}
              </Link>
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMobileMenu}
                className="mt-1 flex min-h-[44px] w-full items-center justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#2E7BFF] dark:border-[#D6E2FF]/15 dark:bg-[#0C1326] dark:text-[#F8FAFC] dark:hover:border-[#60A5FA]"
              >
                <span>{t.nav.github}</span>
                <ArrowUpRight className="h-4 w-4 text-[#2E7BFF] dark:text-[#60A5FA]" aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Razor-thin 2px Scroll Progress Bar docked along bottom edge */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progressScaleX }}
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-gradient-to-r from-[#2E7BFF] via-[#2E7BFF] to-[#60A5FA]"
      />
    </header>
  )
}
