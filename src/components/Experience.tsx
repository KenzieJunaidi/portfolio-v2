import { useState, useRef } from "react"
import { motion } from "motion/react"
import { useTextReveal } from "@/hooks/useTextReveal"
import { TfiArrowRight } from "react-icons/tfi";
import EmptySlot from "@/components/ui/EmptySlot"

export const Experience = () => {
    const [active, setActive] = useState<number | null>(null);
    const ref = useRef<HTMLElement>(null)
    useTextReveal(ref)

    type ExperienceItem = {
        id: number;
        period: string;
        role: string;
        company: string;
        description: string;
    }

    const experiences: ExperienceItem[] = [
        {
            id: 3,
            period: "FEB 2026 - FEB 2027",
            role: "Data Engineer / Internship",
            company: "PT Bank Central Asia",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        },
        {
            id: 2,
            period: "MAY 2025 - DEC 2025",
            role: "Sales Manager / Part-time",
            company: "Mulai.com",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        },
        {
            id: 1,
            period: "MAR 2024 - FEB 2026",
            role: "Activist → Advisor / Organization",
            company: "HIMTI",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        }
    ]

    const roles = [
        {
            company: "Cobalt Systems",
            role: "QA Engineer / Internship",
            period: "Sep 2024 – Jan 2025",
            description: "Wrote automated tests that caught bugs before each release.",
            photo: "https://picsum.photos/seed/cobalt/800/500",
        },
        {
            company: "Fernway Academy",
            role: "Teaching Assistant / Part-time",
            period: "Mar 2024 – Aug 2024",
            description: "Helped students debug their first programs during weekly lab sessions.",
            photo: "https://picsum.photos/seed/fernway/800/500",
        },
        {
            company: "Northwind Labs",
            role: "Machine Learning Engineer / Internship",
            period: "Jun 2026 – Present",
            description: "Built a text classifier that sorts incoming support tickets by topic.",
            photo: "https://picsum.photos/seed/northwind/800/500",
        },
        {
            company: "Paperkite Studio",
            role: "Frontend Developer / Part-time",
            period: "Jan 2026 – May 2026",
            description: "Rebuilt the studio website with reusable React components.",
            photo: "https://picsum.photos/seed/paperkite/800/500",
        },
        {
            company: "Lumen Analytics",
            role: "Data Analyst / Freelance",
            period: "Jul 2025 – Dec 2025",
            description: "Designed dashboards that tracked weekly sales for a retail client.",
            photo: "https://picsum.photos/seed/lumen/800/500",
        },
        {
            company: "Orbit Society",
            role: "Head of Events / Organization",
            period: "Feb 2025 – Jan 2026",
            description: "Led a small team that ran coding workshops for new students.",
            photo: "https://picsum.photos/seed/orbit/800/500",
        },
    ];

    return (
        <motion.section ref={ref} id="experience" className="grid grid-cols-1 xl:grid-cols-2 gap-16 px-5 md:px-10 xl:px-[80px]">
            {/* Left */}
            <div className="flex flex-col text-primary justify-between xl:sticky xl:top-0 xl:h-screen xl:max-h-[1080px] xl:self-start py-5 md:py-10 xl:py-[80px]">
                <div className="flex flex-col text-center xl:text-left">
                    <p data-reveal-02="lines" data-scroll data-duration="0.8" className="text-base">The running log</p>
                    <h1 data-reveal-02="lines" data-scroll data-duration="0.8" data-delay="0.1" className="font-bold text-[clamp(2.5rem,5.5vw,5rem)]">EXPERIENCE.</h1>
                    <h2 data-reveal-02="lines" data-scroll data-duration="0.8" data-delay="0.2" className="text-xl whitespace-nowrap">Professional and organizational. Built since 2024.</h2>
                </div>
                <div className="hidden xl:block self-start h-64 aspect-[8/5]">
                    {active !== null ? (
                        <img src={roles[active].photo} alt={roles[active].company} className="h-full w-full object-cover" />
                    ) : (
                        <EmptySlot className="opacity-25" />
                    )}
                </div>
                <p data-reveal-02="lines" data-scroll data-duration="0.8" data-delay="0.3" className="hidden text-xl xl:block font-serif italic">More chapters ahead, the best ones take work.</p>
            </div>

            {/* Right */}
            <div className="max-w-[1920px] overflow-x-hidden [&:has(>article:hover)>article:not(:hover)>div>*]:opacity-30 border-t border-white/25 pb-5 md:pb-10 xl:pb-[80px] mt-5 md:mt-10 xl:mt-[80px]">
                {experiences.map((item) => (
                    <article
                        key={item.id}
                        onMouseEnter={() => setActive(item.id - 1)}
                        onMouseLeave={() => setActive(null)}
                        className="group flex flex-col justify-center"
                    >
                        <motion.div
                            initial={{ x: 120, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="flex flex-col py-8 gap-8 border-b border-white/25 *:transition-opacity *:duration-300"
                        >
                            <div className="relative overflow-hidden">
                                <TfiArrowRight
                                    size={16}
                                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full text-secondary opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100"
                                />
                                <p className="font-serif italic font-light text-secondary text-base transition-all duration-300 ease-out group-hover:translate-x-8">
                                    {item.period}
                                </p>
                            </div>
                            <div className="flex flex-col gap-4">
                                <div className="flex flex-col gap-1">
                                    <h5 className="text-primary font-semibold text-4xl">{item.company}</h5>
                                    <p className="text-primary text-base">{item.role}</p>
                                </div>
                                <p className="text-secondary text-base xl:line-clamp-3">{item.description}</p>
                            </div>
                        </motion.div>
                    </article>
                ))}
            </div>
        </motion.section>
    );
}