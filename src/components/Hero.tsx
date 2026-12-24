import { useState } from "react"
import { motion, useMotionValueEvent, useScroll } from "motion/react"
import { TfiArrowRight } from "react-icons/tfi";
import heroLight from "@/assets/background-1.jpg"
import heroDark from "@/assets/background-2.jpg"
import profile from "@/assets/profile.png"
import { cn } from "@/lib/utils"

export const Hero = () => {
    const ARROW_SHIFT = 32
    const COVER_AT = 0.2 // fraction of the screen height scrolled before the buttons count as covered
    const { scrollY } = useScroll()
    const [ctaCovered, setCtaCovered] = useState(false)

    useMotionValueEvent(scrollY, "change", (y) => {
    setCtaCovered(y > window.innerHeight * COVER_AT)
    })
    return (
        <motion.section id="hero" data-st-03="20" data-st-fill-color="var(--background)" className="relative flex flex-col h-dvh w-full overflow-hidden items-center">
            {/* Background */}
            <img src={heroLight} alt="" fetchPriority="high" className="dark:hidden absolute inset-0 h-full w-full object-cover object-center pointer-events-none"/>
            <img src={heroDark} alt="" fetchPriority="high" className="hidden dark:block absolute inset-0 h-full w-full object-cover object-center pointer-events-none"/>
            <div aria-hidden className="absolute inset-0 bg-background/25"/>

            {/* Main Content */}
            <motion.div className="relative grid h-full w-screen max-w-[1920px] grid-rows-[1fr_auto_1fr] grid-cols-1 justify-center items-center py-[80px]">
                <div aria-hidden="true"/>

                <div className="w-full max-w-[1920px] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]">
                    <div className="flex w-max animate-marquee">
                        <p className="pr-[0.5em] text-transparent [-webkit-text-stroke:clamp(2px,0.0167em,4px)_var(--color-primary)] text-shadow-sm dark:text-shadow-lg font-bold text-[clamp(2rem,12.5vw,15rem)] leading-none whitespace-nowrap select-none">
                        KENZIE JUNAIDI
                        </p>
                        <p
                        aria-hidden="true"
                        className="pr-[0.5em] text-transparent [-webkit-text-stroke:clamp(2px,0.0167em,4px)_var(--color-primary)] text-shadow-sm dark:text-shadow-lg font-bold text-[clamp(2rem,12.5vw,15rem)] leading-none whitespace-nowrap select-none"
                        >
                        KENZIE JUNAIDI
                        </p>
                    </div>
                </div>

                <div
                    inert={ctaCovered}
                    className={cn(
                        "flex flex-row gap-4 items-end justify-end self-stretch px-[40px]",
                        ctaCovered && "pointer-events-none"
                    )}
                >
                    {/* CTA - Explore Work */}
                    <motion.button
                        initial="rest"
                        whileHover="hover"
                        whileTap={{ scale: 0.98 }}
                        className={cn(
                            "relative flex flex-row gap-2 items-center overflow-hidden cursor-pointer text-primary font-medium text-xl rounded-full px-6 py-3",
                            "bg-black/10 backdrop-blur-sm",
                            "border border-black/25",
                            "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2),inset_0_-1px_0_0_rgba(0,0,0,0.35),0_8px_24px_rgba(0,0,0,0.5)]"
                        )}
                    >
                        <motion.span
                            aria-hidden="true"
                            className="pointer-events-none absolute left-6 flex items-center"
                            variants={{
                                rest: { x: -ARROW_SHIFT, opacity: 0 },
                                hover: { x: 0, opacity: 1 },
                            }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <TfiArrowRight size={24} />
                        </motion.span>

                        <motion.span
                            className="relative whitespace-nowrap"
                            variants={{
                                rest: { x: 0 },
                                hover: { x: ARROW_SHIFT },
                            }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        >
                            Explore Work
                        </motion.span>

                        <motion.span
                            aria-hidden="true"
                            className="relative flex items-center"
                            variants={{
                                rest: { x: 0, opacity: 1 },
                                hover: { x: ARROW_SHIFT, opacity: 0 },
                            }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <TfiArrowRight size={24} />
                        </motion.span>
                    </motion.button>

                    {/* CTA - View Resume */}
                    <motion.button
                        initial="rest"
                        whileHover="hover"
                        whileTap={{ scale: 0.98 }}
                        className={cn(
                            "relative flex flex-row gap-2 items-center overflow-hidden cursor-pointer text-primary font-medium text-xl rounded-full px-6 py-3",
                            "bg-white/10 backdrop-blur-sm",
                            "border border-white/25",
                            "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.5),inset_0_-1px_0_0_rgba(255,255,255,0.1),0_8px_24px_rgba(0,0,0,0.15)]"
                        )}
                    >
                        <motion.span
                            aria-hidden="true"
                            className="pointer-events-none absolute left-6 flex items-center"
                            variants={{
                                rest: { x: -ARROW_SHIFT, opacity: 0 },
                                hover: { x: 0, opacity: 1 },
                            }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <TfiArrowRight size={24} />
                        </motion.span>

                        <motion.span
                            className="relative whitespace-nowrap"
                            variants={{
                                rest: { x: 0 },
                                hover: { x: ARROW_SHIFT },
                            }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        >
                            View Resume
                        </motion.span>

                        <motion.span
                            aria-hidden="true"
                            className="relative flex items-center"
                            variants={{
                                rest: { x: 0, opacity: 1 },
                                hover: { x: ARROW_SHIFT, opacity: 0 },
                            }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <TfiArrowRight size={24} />
                        </motion.span>
                    </motion.button>
                </div>
            </motion.div>

            {/* Portrait Stage */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="relative w-[clamp(16rem,26vw,32rem)]">
                    {/* Backing Box */}
                    <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[clamp(16rem,26vw,32rem)] rounded-md border-y border-white/15 bg-white/5 dark:bg-black/15 shadow-xl backdrop-blur-xs"
                    />

                    {/* Portrait */}
                    <img
                        src={profile}
                        alt="Profile Portrait"
                        className="relative block h-auto w-full"
                    />

                    {/* Gradient Layer */}
                    <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[80%] rounded-sm bg-gradient-to-b from-transparent from-50% to-white/75 dark:to-black/95 dark:to-90%"
                    />
                </div>
            </div>
        </motion.section>
    );
}