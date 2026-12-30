import { useState, useEffect, useRef } from "react"
import { motion } from "motion/react"
import { useTextReveal } from "@/hooks/useTextReveal"
import { TfiArrowRight, TfiArrowTopRight } from "react-icons/tfi"

export const Projects = () => {
    const ref = useRef<HTMLElement>(null)
    useTextReveal(ref)

    const getColumns = () => {
        if (window.matchMedia("(min-width: 80rem)").matches) return 4 // xl
        if (window.matchMedia("(min-width: 64rem)").matches) return 3 // lg
        if (window.matchMedia("(min-width: 48rem)").matches) return 2 // md
        return 1
    }

    function useColumns() {
        const [cols, setCols] = useState(getColumns());

        useEffect(() => {
            const update = () => setCols(getColumns())
            window.addEventListener("resize", update)
            return () => window.removeEventListener("resize", update)
        }, []);

        return cols;
    }

    type ProjectsItem = {
        id: string;
        projectTitle: string,
        description: string,
        background: {
            subtitle: string,
            text: string,
            keywords: string[],
        },
        features: string[],
        walkthrough: string,
        reflection: string,
        techstack: string[],
        link: string,
    }

    const projects: ProjectsItem[] = [
        {
            id: "01",
            projectTitle: "Project Title",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
            background: {
                subtitle: "Subtitle",
                text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
                keywords: ["Keyword 1", "Keyword 2", "Keyword 3"]
            },
            features: ["Feature 1", "Feature 2", "Feature 3"],
            walkthrough: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
            reflection: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
            techstack: ["Tech 1", "Tech 2", "Tech 3"],
            link: "https://example.com"
        },
        {
            id: "02",
            projectTitle: "Project Title",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
            background: {
                subtitle: "Subtitle",
                text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
                keywords: ["Keyword 1", "Keyword 2", "Keyword 3"]
            },
            features: ["Feature 1", "Feature 2", "Feature 3"],
            walkthrough: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
            reflection: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
            techstack: ["Tech 1", "Tech 2", "Tech 3"],
            link: "https://example.com"
        }
    ]

    const cols = useColumns();
    const remainder = projects.length % cols;
    const fillers = remainder ? cols - remainder : 0;

    return (
        <motion.section ref={ref} id="projects" className="flex flex-col gap-16 p-5 md:p-10 lg:p-[80px]">
            <div className="flex flex-row justify-center xl:justify-between items-end font-sans text-primary">
                <div></div>
                <div className="flex flex-col items-center xl:items-end text-center xl:text-right leading-tight">
                    <p data-reveal-02="lines" data-scroll data-duration="0.8" className="text-base">The curated archive</p>
                    <h1 data-reveal-02="lines" data-scroll data-duration="0.8" data-delay="0.1" className="font-bold text-[clamp(2.5rem,5.5vw,5rem)]">PROJECTS.</h1>
                    <h2 data-reveal-02="lines" data-scroll data-duration="0.8" data-delay="0.2" className="text-xl whitespace-nowrap">Interfaces and research. From concept to code.</h2>
                </div>
            </div>

            <div className="grid border-t border-l border-white/25 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {projects.map((item) => (
                    <div key={item.id} className="group relative isolate cursor-pointer flex flex-col p-8 border-b border-r border-white/25">
                        <span
                            aria-hidden
                            className="absolute inset-0 -z-10 bg-accent [clip-path:circle(0%)] group-hover:[clip-path:circle(75%)] transition-[clip-path] duration-600 ease-out"
                        />
                        <div className="flex flex-row justify-between items-center">
                            <p className="text-primary group-hover:text-foreground dark:group-hover:text-background font-serif text-sm transition-colors duration-300 ease-out">{item.id}</p>
                            <TfiArrowRight size={16} className="text-primary group-hover:text-foreground dark:group-hover:text-background -rotate-45 group-hover:rotate-0 transition-[rotate,color] duration-300 ease-out will-change-transform"/>
                        </div>
                        <div className="flex flex-col mt-16 mb-8 gap-2">
                            <h5 className="text-primary group-hover:text-foreground dark:group-hover:text-background font-semibold text-4xl transition-colors duration-300 ease-out">{item.projectTitle}</h5>
                            <p className="text-primary group-hover:text-foreground dark:group-hover:text-background text-base transition-colors duration-300 ease-out">{item.description}</p>
                        </div>
                    </div>
                ))}
                {fillers > 0 && (
                    <div
                        style={{ gridColumn: `span ${fillers}` }}
                        className="flex flex-col justify-between gap-8 p-8 border-b border-r border-white/25 pointer-events-none"
                    >
                        <p className="font-serif text-sm text-secondary">A note on what’s next</p>
                        <p className="max-w-lg font-serif italic text-4xl leading-tight text-primary">
                            The next chapter is still being written.
                        </p>
                        <p className="text-base text-secondary">New projects will appear here.</p>
                    </div>
                )}
            </div>
        </motion.section>
    );
}