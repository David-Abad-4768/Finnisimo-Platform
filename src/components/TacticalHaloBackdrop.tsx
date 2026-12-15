import { motion, type MotionValue } from 'framer-motion'

interface TacticalHaloBackdropProps {
  scrollY?: MotionValue<number>
  scrollOpacity?: MotionValue<number>
}

export function TacticalHaloBackdrop({
  scrollY,
  scrollOpacity,
}: TacticalHaloBackdropProps) {
  return (
    <motion.div
      aria-hidden="true"
      style={{ y: scrollY, opacity: scrollOpacity }}
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[580px] overflow-hidden will-change-transform"
    >
      {/* Single soft static sapphire radial glow behind Hero */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 62% at 62% 12%, rgba(46, 123, 255, 0.08), transparent 72%)',
        }}
      />

      {/* Two razor-thin static geometric arc lines (strictly Hero top) */}
      <svg
        viewBox="0 0 1440 580"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
        className="h-full w-full text-[#19295A] opacity-[0.08] dark:text-[#D6E2FF] dark:opacity-[0.07]"
      >
        <circle
          cx="1020"
          cy="110"
          r="520"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <circle
          cx="1020"
          cy="110"
          r="350"
          stroke="#2E7BFF"
          strokeWidth="1"
          strokeOpacity="0.85"
        />
      </svg>
    </motion.div>
  )
}
