import { useEffect, type RefObject } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { noiseUrl } from "@/lib/noise"

gsap.registerPlugin(ScrollTrigger)

const DEFAULTS = {
  resolution: 20,
  spread: 5,
  fillDuration: 0.03,
  layerHeight: "64vh",
  start: "bottom bottom",
  mobileBreakpoint: 768,
}

const toNumber = (value: string | null | undefined, fallback: number) => {
  const n = Number.parseFloat(value ?? "")
  return Number.isFinite(n) && n > 0 ? n : fallback
}

const isTransparent = (c: string) =>
  c === "transparent" || /^rgba\(\s*0,\s*0,\s*0,\s*0\s*\)$/.test(c)

const sampleColor = (el: Element) => {
  for (const node of [el, el.parentElement, document.body, document.documentElement]) {
    if (!node) continue
    const bg = getComputedStyle(node).backgroundColor
    if (!isTransparent(bg)) return bg
  }
  return "rgb(255, 255, 255)"
}

const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

function sectionTransition(scope: HTMLElement): () => void {
  const isMobile = matchMedia(`(max-width: ${DEFAULTS.mobileBreakpoint}px)`).matches

  const ctx = gsap.context(() => {
    scope.querySelectorAll<HTMLElement>("[data-st-03]").forEach((section) => {
      const next = section.nextElementSibling
      if (!next) return

      const desktop = toNumber(section.getAttribute("data-st-03"), DEFAULTS.resolution)
      const columns = Math.round(
        isMobile ? toNumber(section.dataset.stMobileResolution, desktop) : desktop
      )
      const spread = toNumber(section.dataset.stSpread, DEFAULTS.spread)
      const fillDuration = toNumber(section.dataset.stFillDuration, DEFAULTS.fillDuration)
      const fill = section.dataset.stFillColor ?? sampleColor(next)

      if (getComputedStyle(section).position === "static") {
        section.style.position = "relative"
      }
      section.style.isolation = "isolate"
      section.style.overflow = "hidden"

      const layer = document.createElement("div")
      layer.setAttribute("data-st-03-pixels", "")
      layer.setAttribute("aria-hidden", "true")
      Object.assign(layer.style, {
        position: "absolute",
        inset: "auto 0 0 0",
        height: DEFAULTS.layerHeight,
        zIndex: "20",
        pointerEvents: "none",
      })
      section.append(layer)
      layer.style.setProperty("--noise", `url(${noiseUrl})`)

      const cellSize = layer.offsetWidth / columns
      const rows = Math.max(Math.ceil(layer.offsetHeight / cellSize), 1)
      Object.assign(layer.style, {
        display: "grid",
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
      })

      const cells = Array.from({ length: columns * rows }, () => {
        const span = document.createElement("span")
        Object.assign(span.style, { 
          display: "block", 
          background: fill,
          backgroundImage: "var(--noise)",
          backgroundAttachment: "fixed",
          imageRendering: "pixelated",
        })
        layer.append(span)
        return span
      })
      gsap.set(cells, { opacity: 0 })

      const maxDelay = Math.max(rows - 1 + spread, 1)
      const delays = cells.map((_, i) => {
        const rowFromBottom = rows - 1 - Math.floor(i / columns)
        return (rowFromBottom + hash(i) * spread) / maxDelay
      })

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: DEFAULTS.start,
            end: () => `+=${Math.max(layer.offsetHeight, 1)}`,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        })
        .to(cells, { opacity: 1, duration: fillDuration, stagger: (i: number) => delays[i] }, 0)
    })
  }, scope)

  return () => {
    ctx.revert()
    scope.querySelectorAll("[data-st-03-pixels]").forEach((el) => el.remove())
  }
}

export const useSectionTransition = (ref: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const scope = ref.current
    if (!scope || matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let cleanup = sectionTransition(scope)
    let width = window.innerWidth
    let timer = 0

    const onResize = () => {
      if (window.innerWidth === width) return // ignore mobile address-bar resizes
      width = window.innerWidth
      clearTimeout(timer)
      timer = window.setTimeout(() => {
        cleanup()
        cleanup = sectionTransition(scope)
      }, 250)
    }

    window.addEventListener("resize", onResize)
    return () => {
      window.removeEventListener("resize", onResize)
      clearTimeout(timer)
      cleanup()
    }
  }, [ref])
}