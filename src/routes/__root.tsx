import {
  createRootRoute,
  Outlet,
  useRouterState,
} from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider'
import { LanguageProvider } from '@/context/LanguageProvider'
import { ThemeProvider } from '@/context/ThemeProvider'

function RootLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const hash = useRouterState({ select: (s) => s.location.hash })

  return (
    <ThemeProvider>
      <LanguageProvider>
        <SmoothScrollProvider pathname={pathname} hash={hash}>
          <div className="flex min-h-screen flex-col overflow-x-clip bg-[#F8FAFC] text-[#0F172A] dark:bg-[#060A14] dark:text-[#F8FAFC]">
            <Header />
            <motion.main
              key={pathname}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="min-w-0 flex-1"
            >
              <Outlet />
            </motion.main>
            <Footer />
          </div>
        </SmoothScrollProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}

export const Route = createRootRoute({
  component: RootLayout,
})
