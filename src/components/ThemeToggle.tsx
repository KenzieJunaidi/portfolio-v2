import type { MouseEvent } from "react"
import { GlassButton } from "./effects/GlassButton"
import { SunIcon, MoonIcon } from "@animateicons/react/lucide"
import { useTheme } from "@/hooks/useTheme"

export const ThemeToggle = () => {
  const { toggle } = useTheme()

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    toggle(rect.left + rect.width / 2, rect.top + rect.height / 2)
  }

  return (
    <div className="justify-center">
      <GlassButton
        onClick={handleClick}
        aria-label="Switch to dark mode"
        className="dark:hidden"
      >
        <SunIcon className="text-primary hover:text-yellow-200" size={24} duration={1} />
      </GlassButton>
      <GlassButton
        onClick={handleClick}
        aria-label="Switch to light mode"
        className="hidden dark:inline-flex"
      >
        <MoonIcon className="text-primary hover:text-blue-200" size={24} duration={1} />
      </GlassButton>
    </div>
  )
}