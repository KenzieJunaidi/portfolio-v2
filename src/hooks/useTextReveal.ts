import { useEffect, type RefObject } from "react"
import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(SplitText, ScrollTrigger)

type SplitKind = "lines" | "words" | "chars"

const CONFIG = {
  lines: { duration: 0.04, stagger: 0.03, ease: "power1.out" },
  words: { duration: 0.04, stagger: 0.03, ease: "power1.out" },
  chars: { duration: 0.04, stagger: 0.03, ease: "power1.out" },
  scrollStart: "top 90%",
  scrubStart: "top 80%",
  scrubEnd: "top 20%",
  once: true,
  markers: false,
}

const SPLIT_TYPES: Record<SplitKind, string> = {
  lines: "lines",
  words: "words, lines",
  chars: "chars, words, lines",
}

function textReveal02(scope: HTMLElement, delay = 0, ignoreManual = false) {
  const allSplitEls = [...scope.querySelectorAll<HTMLElement>("[data-reveal-02]")]
  const autoEls = ignoreManual
    ? allSplitEls
    : allSplitEls.filter((el) => !el.hasAttribute("data-manual"))

  gsap.set(autoEls, { visibility: "visible" })

  allSplitEls.forEach((el) => {
    const splitType = el.getAttribute("data-reveal-02") as SplitKind | null
    if (!splitType || !(splitType in SPLIT_TYPES)) return
    const c = CONFIG[splitType]

    const classes = {
      linesClass: "line",
      ...(splitType !== "lines" && { wordsClass: "word" }),
      ...(splitType === "chars" && { charsClass: "char" }),
    }

    if (!ignoreManual && el.hasAttribute("data-manual")) {
      SplitText.create(el, { type: SPLIT_TYPES[splitType], autoSplit: true, ...classes })
      return
    }

    const scrollMode = el.getAttribute("data-scroll")
    const useScroll = el.hasAttribute("data-scroll")
    const useScrub = scrollMode === "scrub"

    SplitText.create(el, {
      type: SPLIT_TYPES[splitType],
      autoSplit: true,
      ...classes,
      onSplit(instance) {
        const durationValue = parseFloat(el.dataset.duration ?? "")
        const staggerValue = parseFloat(el.dataset.stagger ?? "")
        const delayValue = parseFloat(el.dataset.delay ?? "")
        const duration = Number.isNaN(durationValue) ? c.duration : durationValue
        const stagger = Number.isNaN(staggerValue) ? c.stagger : staggerValue
        const elDelay = Number.isNaN(delayValue) ? 0 : delayValue
        const ease = el.dataset.ease || c.ease

        const targets = instance[splitType]
        const once = el.hasAttribute("data-once")
          ? el.getAttribute("data-once") !== "false"
          : CONFIG.once

        const tween: gsap.TweenVars = {
          opacity: 0.1,
          duration,
          stagger,
          delay: useScroll ? elDelay : elDelay + delay,
          immediateRender: true,
          ease,
        }

        if (useScrub) {
          tween.scrollTrigger = {
            trigger: el,
            start: CONFIG.scrubStart,
            end: CONFIG.scrubEnd,
            scrub: true,
            markers: CONFIG.markers,
            ...(once && { onLeave: (self: ScrollTrigger) => self.kill(false) }),
          }
        } else if (useScroll) {
          const start = scrollMode && scrollMode !== "true" ? scrollMode : CONFIG.scrollStart
          tween.scrollTrigger = {
            trigger: el,
            start: `clamp(${start})`,
            markers: CONFIG.markers,
            ...(once ? { once: true } : { toggleActions: "play none none reverse" }),
          }
        }

        return gsap.from(targets, tween)
      },
    })
  })
}

export const useTextReveal = (ref: RefObject<HTMLElement | null>, delay = 0) => {
  useEffect(() => {
    const scope = ref.current
    if (!scope) return

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      scope
        .querySelectorAll<HTMLElement>("[data-reveal-02]")
        .forEach((el) => (el.style.visibility = "visible"))
      return
    }

    let cancelled = false
    let ctx: gsap.Context | undefined

    // Wait for fonts so line breaks are measured with Geist/Lora, not a fallback
    document.fonts.ready.then(() => {
      if (cancelled) return
      ctx = gsap.context(() => textReveal02(scope, delay), scope)
    })

    return () => {
      cancelled = true
      ctx?.revert()
    }
  }, [ref, delay])
}