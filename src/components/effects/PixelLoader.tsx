import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { motion, useReducedMotion } from "motion/react"
import { noiseUrl } from "@/lib/noise"

const CELL = 56         // Pixel Size
const SPREAD = 600      // Duration (ms)
const JITTER = 0.35     // Scatter Randomness
const TEXT_DELAY = 400  // Text Fade-out
const SHIFT_LEAD = 100  // Color Shift Duration
const SHIFT_COLOR =     // Shifted Tone
  "color-mix(in oklab, var(--background) 50%, transparent)"

type Props = {
  reveal: boolean
  children?: ReactNode
}

export const PixelLoader = ({ reveal, children }: Props) => {
  const gridRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(true)
  const [size] = useState(() => ({
    cols: Math.ceil(window.innerWidth / CELL),
    rows: Math.ceil(window.innerHeight / CELL),
  }))

  useEffect(() => {
    const grid = gridRef.current
    if (!reveal || !grid) return

    const { cols, rows } = size
    const maxDistance = Math.hypot(cols / 2, rows / 2)
    let longest = 0

    Array.from(grid.children).forEach((node, i) => {
      const cell = node as HTMLElement
      const dx = (i % cols) + 0.5 - cols / 2
      const dy = Math.floor(i / cols) + 0.5 - rows / 2
      const distance = Math.hypot(dx, dy) / maxDistance
      const noise = (Math.random() - 0.5) * JITTER
      const delay = (TEXT_DELAY / 2) + (reduceMotion ? 0 : Math.max(0, distance + noise) * SPREAD)

      longest = Math.max(longest, delay)

      if (reduceMotion) {
        cell.style.transition = `opacity 0ms linear ${delay}ms`
      } else {
        const lead = Math.max(0, delay - SHIFT_LEAD)
        cell.style.transition = `background-color ${SHIFT_LEAD}ms linear ${lead}ms, opacity 0ms linear ${lead + SHIFT_LEAD}ms`
        cell.style.backgroundColor = SHIFT_COLOR
      }
      cell.style.opacity = "0"
    })

    const timer = setTimeout(() => setVisible(false), longest + 100)
    return () => clearTimeout(timer)
  }, [reveal, size, reduceMotion])

  if (!visible) return null

  return (
    <div role="status" className="fixed inset-0 z-50">
      <div
        ref={gridRef}
        className="absolute inset-0 grid [image-rendering:pixelated]"
        style={{
          "--noise": `url(${noiseUrl})`,
          gridTemplateColumns: `repeat(${size.cols}, 1fr)`,
          gridTemplateRows: `repeat(${size.rows}, 1fr)`,
        } as CSSProperties}
      >
        {Array.from({ length: size.cols * size.rows }, (_, i) => (
          <div key={i} className="-m-px bg-background bg-(image:--noise) bg-fixed" />
        ))}
      </div>

      <motion.div
        animate={{ opacity: reveal ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 flex items-center justify-center text-white"
      >
        {children}
      </motion.div>
    </div>
  )
}