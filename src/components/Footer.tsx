import { motion } from "motion/react"
import Logo from "@/assets/logo.svg?react"

export const Footer = () => {
    const footerLink =
        "font-serif text-secondary/50 dark:text-background/75 text-xs md:text-base " +
        "relative w-fit after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-current " +
        "after:origin-right after:scale-x-0 after:transition-transform after:duration-300 " +
        "hover:after:origin-left hover:after:scale-x-100";

    return (
        <motion.section id="footer" className="flex flex-col bg-foreground px-5 py-2.5 md:px-10 md:pt-5 lg:px-[80px] lg:pt-[40px] max-w-[1920px] overflow-hidden">
            <div className="flex flex-col gap-8 lg:flex-row lg:justify-between">
                {/* Left */}
                <div className="flex flex-row gap-8 items-center justify-center lg:gap-16 lg:items-start lg:justify-start">
                    <Logo className="size- md:size-14 text-primary dark:text-background"/>
                    <div className="flex flex-col gap-1">
                        <p className="text-primary dark:text-background text-base md:text-xl whitespace-nowrap">Ideate. Design. Develop. Deliver.</p>
                        <p className="text-secondary/50 dark:text-background/75 text-xs md:text-base whitespace-nowrap">Kenzie Junaidi © 2026</p>
                    </div>
                </div>
                {/* Right */}
                <div className="flex flex-col lg:flex-row justify-center gap-4 lg:gap-16 lg:justify-end">
                    <div className="flex flex-col gap-1 hidden lg:block">
                        <p className="text-primary dark:text-background whitespace-nowrap">Jakarta, Indonesia</p>
                        <p className="font-serif text-secondary/50 dark:text-background/75">11:03 AM</p>
                    </div>
                    <div className="flex flex-row justify-center lg:justify-start gap-4 lg:flex-col lg:gap-1">
                        <p className="text-primary dark:text-background hidden lg:block">Pages</p>
                        <a href="#home" className={footerLink}>Home</a>
                        <a href="#experience" className={footerLink}>Experience</a>
                        <a href="#projects" className={footerLink}>Projects</a>
                        <a href="#contact" className={footerLink}>Contact</a>
                    </div>
                    <div className="flex flex-row justify-center lg:justify-start gap-4 lg:flex-col lg:gap-1">
                        <p className="text-primary dark:text-background hidden lg:block">Socials</p>
                        <a href="https://www.linkedin.com/in/kenziejunaidi/" className={footerLink}>LinkedIn</a>
                        <a href="https://github.com/KenzieJunaidi" className={footerLink}>GitHub</a>
                    </div>
                </div>
            </div>
            <div className="@container hidden lg:block mt-8 lg:mt-12">
                <p className="sr-only">Portfolio</p>
                <div
                    aria-hidden="true"
                    className="-mb-[0.18em] flex justify-between font-serif font-semibold text-[22cqw] leading-[0.8] text-primary dark:text-background"
                >
                    {[..."Portfolio"].map((letter, i) => (
                        <span key={i} className="transition-opacity duration-300 hover:opacity-30">
                            {letter}
                        </span>
                    ))}
                </div>
            </div>
        </motion.section>
    );
}