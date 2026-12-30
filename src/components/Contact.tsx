import { useState, useEffect, useRef } from "react"
import { motion } from "motion/react"
import { useTextReveal } from "@/hooks/useTextReveal"
import { TfiArrowRight, TfiArrowTopRight } from "react-icons/tfi";
import { RxCopy } from "react-icons/rx";
import { FiCheck } from "react-icons/fi";

export const Contact = () => {
    const EMAIL = "kenzie.junaidi2@gmail.com"
    const [copied, setCopied] = useState(false)

    useEffect(() => {
        if (!copied) return
        const timer = setTimeout(() => setCopied(false), 2000)
        return () => clearTimeout(timer)
    }, [copied])

    const handleCopy = async () => {
        await navigator.clipboard.writeText(EMAIL);
        setCopied(true);
    };


    const ref = useRef<HTMLElement>(null)
    useTextReveal(ref)

    return (
        <motion.section ref={ref} id="contact" className="flex flex-col gap-16 p-5 md:p-10 lg:p-[80px]">
            <div className="flex flex-wrap justify-between font-sans text-primary">
                <div className="flex flex-col">
                    <p data-reveal-02="lines" data-scroll data-duration="0.8" className="text-base">The best ideas start as a conversation</p>
                    <div className="group flex flex-col cursor-pointer">
                        <h1 data-reveal-02="lines" data-scroll data-duration="0.8" data-delay="0.1" className="font-bold text-[clamp(1.5rem,6vw,2rem)] md:text-[clamp(2.5rem,5.5vw,5rem)] whitespace-nowrap group-hover:text-accent">Whatever you're building next,</h1>
                        <div className="flex flex-row items-end gap-1">
                            <h1 data-reveal-02="lines" data-scroll data-duration="0.8" data-delay="0.1" className="font-bold text-[clamp(1.5rem,6vw,2rem)] md:text-[clamp(2.5rem,5.5vw,5rem)] leading-none whitespace-nowrap group-hover:text-accent">I'd love to be part of it.</h1>
                            <TfiArrowTopRight viewBox="0 -2 17 17" className="text-end h-full w-auto lg:py-2 text-accent group-hover:animate-[shake_0.4s_ease-in-out]"/>
                        </div>
                    </div>
                </div>
                <div className="group flex flex-row gap-4 items-end justify-end mt-8">
                    <motion.button
                        onClick={handleCopy}
                        whileTap={{ scale: 0.98 }}
                        className={`group flex flex-row justify-center items-center gap-2 px-6 py-3 border ${copied ? "bg-foreground border-foreground dark:bg-accent dark:border-accent" : "bg-primary border-primary"} cursor-pointer transition-colors duration-300`}
                    >
                        <span className="grid">
                            <FiCheck size={24} className={`col-start-1 row-start-1 text-secondary dark:text-primary transition duration-300 ${copied ? "opacity-100 scale-100" : "opacity-0 scale-50 "}`}/>
                            <RxCopy size={24} className={`col-start-1 row-start-1 text-background transition duration-300 group-hover:animate-[shake_0.4s_ease-in-out] ${copied ? "opacity-0 scale-50" : "opacity-100 scale-100"}`}/>
                        </span>
                        <span className="grid overflow-hidden text-center text-lg whitespace-nowrap">
                            <span aria-hidden={copied} className={`col-start-1 row-start-1 text-background transition duration-300 ${copied ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"}`}>
                                Copy Email
                            </span>
                            <span aria-hidden={!copied} className={`col-start-1 row-start-1 text-secondary dark:text-primary transition duration-300 ${copied ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}`}>
                                Email Copied!
                            </span>
                        </span>
                    </motion.button>
                    <button className="flex flex-row justify-center items-center gap-2 px-6 py-3 border border-primary cursor-pointer">
                        <span className="text-lg text-primary">Resume</span>
                        <TfiArrowRight size={24} className="text-primary"/>
                    </button>
                </div>
            </div>
        </motion.section>
    );
}