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
                <p data-reveal-02="lines" data-scroll data-duration="0.8" data-delay="0.3" className="hidden text-xl xl:block">More chapters ahead, the best ones take work.</p>
            </div>

            {/* Right */}
            <div className="[&:has(>article:hover)>article:not(:hover)]:opacity-30 border-t border-white/25 pb-5 md:pb-10 xl:pb-[80px] mt-5 md:mt-10 xl:mt-[80px]">
                {experiences.map((item) => (
                    <article
                        key={item.id}
                        onMouseEnter={() => setActive(item.id - 1)}
                        onMouseLeave={() => setActive(null)}
                        className="group flex flex-col justify-center gap-8 py-8 border-b border-white/25 transition-opacity"
                    >
                        <div className="relative overflow-hidden">
                            <TfiArrowRight
                                size={16}
                                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full text-secondary opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100"
                            />
                            <p className="font-serif font-light text-secondary text-base transition-all duration-300 ease-out group-hover:translate-x-8">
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
                    </article>
                ))}
            </div>
        </motion.section>
        // <section className="grid gap-16 px-14 lg:grid-cols-2">
        //     <div className="flex flex-col justify-between py-20 lg:sticky lg:top-0 lg:h-screen lg:self-start">
        //     <header>{/* title and caption */}</header>
        //     <div className="h-64">
        //         {active !== null && <img src={roles[active].photo} alt="" className="h-full object-cover" />}
        //     </div>
        //     <p>More chapters ahead, the best ones take work.</p>
        //     </div>

        //     <div className="py-20 [&:has(>article:hover)>article:not(:hover)]:opacity-30">
        //     {roles.map((role, i) => (
        //         <article
        //         key={role.company}
        //         onMouseEnter={() => setActive(i)}
        //         onMouseLeave={() => setActive(null)}
        //         className="flex min-h-[60vh] flex-col justify-center border-t transition-opacity"
        //         >
        //         {/* period, company, role, description */}
        //         </article>
        //     ))}
        //     </div>
        // </section>
        // <motion.section ref={ref} id="projects" className="relative flex flex-col gap-16 p-5 md:p-10 xl:p-[80px]">
            // <div className="flex flex-row justify-center xl:justify-between xl:items-end font-sans text-primary">
            //     <div className="flex flex-col leading-tight text-center xl:text-left">
            //         <p data-reveal-02="lines" data-scroll data-duration="0.8" className="text-base">The running log</p>
            //         <h1 data-reveal-02="lines" data-scroll data-duration="0.8" data-delay="0.1" className="font-bold text-[clamp(2.5rem,5.5vw,5rem)]">EXPERIENCE.</h1>
            //         <h2 data-reveal-02="lines" data-scroll data-duration="0.8" data-delay="0.2" className="text-xl whitespace-nowrap">Professional and organizational. Built since 2024.</h2>
            //     </div>
            //     <div className="hidden xl:block">
            //         <p data-reveal-02="lines" data-scroll data-duration="0.8" data-delay="0.3" className="text-xl">More chapters ahead, the best ones take work.</p>
            //     </div>
            // </div>

        //     <div className="">
        //         {experiences.map((item) => (
        //             <div key={item.id} className="grid grid-cols-1 border-y border-white/25 xl:h-56 xl:grid-cols-[14rem_1fr]">
        //                 {/* Number */}
        //                 <div className="hidden items-center justify-center py-4 xl:flex xl:py-0">
        //                     <p className="font-serif italic text-[clamp(2.5rem,8vw,6rem)] text-accent/50">{item.id}</p>
        //                 </div>

        //                 {/* Content */}
        //                 <div className="grid grid-cols-1 gap-4 p-4 xl:grid-cols-[1fr_2fr_auto]">
        //                     <p className="font-serif font-light text-primary text-base">{item.period}</p>

        //                     <div className="flex flex-col gap-4">
        //                         <div className="flex flex-col gap-2">
        //                             <h5 className="text-primary font-semibold text-4xl">{item.company}</h5>
        //                             <p className="text-primary text-base">{item.role}</p>
        //                         </div>
        //                         <p className="text-secondary text-base xl:line-clamp-3">{item.description}</p>
        //                     </div>

        //                     <div className="hidden aspect-video w-full xl:block xl:h-48 xl:w-auto">
        //                         <EmptySlot className="opacity-25"/>
        //                     </div>
        //                 </div>
        //             </div>
        //         ))}
        //     </div>
        // </motion.section>
    );
}