import type { ComponentProps } from "react"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

export const GlassButton = ({
  className,
  children,
  ...props
}: ComponentProps<typeof motion.button>) => (
  <motion.button
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.97 }}
    transition={{ type: "spring", stiffness: 400, damping: 30 }}
    className={cn(
      "relative inline-flex cursor-pointer items-center justify-center rounded-full p-3 text-sm font-medium text-white outline-none",
      "bg-white/10 backdrop-blur-sm",
      "border border-white/25",
      "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.5),inset_0_-1px_0_0_rgba(255,255,255,0.1),0_8px_24px_rgba(0,0,0,0.15)]",
      "focus-visible:ring-2 focus-visible:ring-white/60",
      className
    )}
    {...props}
  >
    {children}
  </motion.button>
)