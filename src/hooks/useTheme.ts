import { useCallback, useState } from "react"

type Theme = "light" | "dark"

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains("dark") ? "dark" : "light"
  )

  const toggle = useCallback(
    (x: number, y: number) => {
      const next: Theme = theme === "dark" ? "light" : "dark"

      const apply = () => {
        document.documentElement.classList.toggle("dark", next === "dark")
        localStorage.setItem("theme", next)
      }

      const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches
      if (!("startViewTransition" in document) || reduceMotion) {
        apply()
        setTheme(next)
        return
      }

      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      )

      const transition = document.startViewTransition(apply)
      setTheme(next)

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 1000,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        )
      })
    },
    [theme]
  )

  return { theme, toggle }
}