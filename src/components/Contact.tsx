import { useRef } from "react"
import { motion } from "motion/react"
import { useTextReveal } from "@/hooks/useTextReveal"
import { TfiArrowRight, TfiArrowTopRight } from "react-icons/tfi";

export const Contact = () => {
    const ref = useRef<HTMLElement>(null)
    useTextReveal(ref)

    return (
        <motion.section ref={ref} id="contact" className="flex flex-col gap-16 p-5 md:p-10 lg:p-[80px]">
            <div className="flex flex-row justify-center xl:justify-between xl:items-end font-sans text-primary">
                <div className="flex flex-col leading-tight text-center xl:text-left">
                    <p data-reveal-02="lines" data-scroll data-duration="0.8" className="text-base">The running log</p>
                    <h1 data-reveal-02="lines" data-scroll data-duration="0.8" data-delay="0.1" className="font-bold text-[clamp(2.5rem,5.5vw,5rem)]">EXPERIENCE.</h1>
                    <h2 data-reveal-02="lines" data-scroll data-duration="0.8" data-delay="0.2" className="text-xl whitespace-nowrap">Professional and organizational. Built since 2024.</h2>
                </div>
                <div className="hidden xl:block">
                    <p data-reveal-02="lines" data-scroll data-duration="0.8" data-delay="0.2" className="text-xl">More chapters ahead, the best ones take work.</p>
                </div>
            </div>
        </motion.section>
    );
}