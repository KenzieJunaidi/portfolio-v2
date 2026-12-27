import { useRef } from "react"
import { motion } from "motion/react"
import { useTextReveal } from "@/hooks/useTextReveal"
import { TfiArrowRight } from "react-icons/tfi";
import EmptySlot from "@/components/ui/EmptySlot"

export const Experience = () => {
    const ref = useRef<HTMLElement>(null)
    useTextReveal(ref)

    type ExperienceItem = {
        id: string;
        period: string;
        role: string;
        company: string;
        description: string;
    }

    const experiences: ExperienceItem[] = [
        {
            id: "III.",
            period: "FEB 2026 - FEB 2027",
            role: "Data Engineer / Internship",
            company: "PT Bank Central Asia",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        },
        {
            id: "II.",
            period: "MAY 2025 - DEC 2025",
            role: "Sales Manager / Part-time",
            company: "Mulai.com",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        },
        {
            id: "I.",
            period: "MAR 2024 - FEB 2026",
            role: "Activist → Advisor / Organization",
            company: "HIMTI",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        }
    ]

    return (
        <motion.section ref={ref} id="projects" className="relative flex flex-col gap-16 p-5 md:p-10 xl:p-[80px]">
            <div className="flex flex-row justify-center xl:justify-between xl:items-end font-sans text-primary">
                <div className="flex flex-col leading-tight text-center xl:text-left">
                    <p data-reveal-02="lines" data-scroll data-duration="0.8" className="text-base">The running log</p>
                    <h1 data-reveal-02="lines" data-scroll data-duration="0.8" data-delay="0.1" className="font-bold text-[clamp(2.5rem,5.5vw,5rem)]">EXPERIENCE.</h1>
                    <h2 data-reveal-02="lines" data-scroll data-duration="0.8" data-delay="0.2" className="text-xl whitespace-nowrap">Professional and organizational. Built since 2024.</h2>
                </div>
                <div className="hidden xl:block">
                    <p data-reveal-02="lines" data-scroll data-duration="0.8" data-delay="0.3" className="text-xl">More chapters ahead, the best ones take work.</p>
                </div>
            </div>

            <div className="">
                {experiences.map((item) => (
                    <div key={item.id} className="grid grid-cols-1 border-y border-white/25 xl:h-56 xl:grid-cols-[14rem_1fr]">
                        {/* Number */}
                        <div className="hidden items-center justify-center py-4 xl:flex xl:py-0">
                            <p className="font-serif italic text-[clamp(2.5rem,8vw,6rem)] text-accent/50">{item.id}</p>
                        </div>

                        {/* Content */}
                        <div className="grid grid-cols-1 gap-4 p-4 xl:grid-cols-[1fr_2fr_auto]">
                            <p className="font-serif font-light text-primary text-base">{item.period}</p>

                            <div className="flex flex-col gap-4">
                                <div className="flex flex-col gap-2">
                                    <h5 className="text-primary font-semibold text-4xl">{item.company}</h5>
                                    <p className="text-primary text-base">{item.role}</p>
                                </div>
                                <p className="text-secondary text-base xl:line-clamp-3">{item.description}</p>
                            </div>

                            <div className="hidden aspect-video w-full xl:block xl:h-48 xl:w-auto">
                                <EmptySlot className="opacity-25"/>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </motion.section>
    );
}