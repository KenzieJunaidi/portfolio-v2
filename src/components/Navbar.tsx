import { motion } from "motion/react"
import { useState } from "react"
import Logo from "@/assets/logo.svg?react"
import { LinkedinIcon, GithubIcon } from "@animateicons/react/lucide";

export const Navbar = () => {
    const [open, setOpen] = useState(false)

    const navItems = [
        { label: "Home", href: "#home" },
        { label: "Experience", href: "#experience" },
        { label: "Projects", href: "#projects" },
        { label: "Contact", href: "#contact" },
    ]

    return (
        <motion.nav
            onClick={() => setOpen((o) => !o)}
            animate={{
                width: open ? "30rem" : "24rem",
                height: open ? "22rem" : "3.5rem",
                borderRadius: open ? 8 : 16,
            }}
            transition={{
                width: {
                    duration: open ? 0.3 : 0.2,
                    ease: "easeOut",
                    delay: open ? 0 : 0.12,
                },
                    height: {
                    duration: open ? 0.3 : 0.2,
                    ease: "easeOut",
                    delay: open ? 0.16 : 0,
                },
                borderRadius: {
                    duration: open ? 0.3 : 0.2,
                    ease: "easeOut",
                    delay: open ? 0.16 : 0,
                },
            }}
            className="flex flex-col gap-6 overflow-clip px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/25 cursor-pointer shadow-[inset_0_1px_0_0_rgba(255,255,255,0.5),inset_0_-1px_0_0_rgba(255,255,255,0.1),0_8px_24px_rgba(0,0,0,0.15)]"
        >
            <div className="grid grid-cols-[28px_1fr_28px] items-center justify-items-center">
                <Logo className="size-6 text-primary"/>
                <p className="text-primary font-medium text-xl">Portfolio</p>
                <div className="w-full flex flex-col">
                    <motion.div
                        animate={open ? { y: 0, rotate: 45} : { y: -4, rotate: 0}}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute w-[24px] h-[2px] rounded-full bg-primary origin-center"
                    />
                    <motion.div
                        animate={open ? { y: 0, rotate: -45} : { y: 4, rotate: 0}}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute w-[24px] h-[2px] rounded-full bg-primary origin-center"
                    />
                </div>
            </div>

            <div inert={!open} className="flex flex-row w-full h-full">
                {/* Left */}
                <div className="flex flex-col flex-1 justify-between">
                    <ul className="group/list flex w-fit flex-col gap-4">
                        {navItems.map((item) => (
                        <li
                            key={item.label}
                            className="group/item transition-opacity duration-300 group-hover/list:opacity-50 hover:!opacity-100 focus:ring-none"
                        >
                            <a
                                href={item.href}
                                className="flex flex-row items-center font-serif text-4xl font-light text-primary text-medium"
                            >
                            <span className="h-[2px] w-0 bg-primary transition-all duration-300 ease-out group-hover/item:mr-4 group-hover/item:w-[16px]" />
                            {item.label}
                            </a>
                        </li>
                        ))}
                    </ul>
                    <div className="flex flex-row gap-2 mb-3">
                        <a
                            href="https://www.linkedin.com/in/kenziejunaidi/"
                            className="flex"
                            target="_blank"
                        >
                            <LinkedinIcon size={20} duration={1} className="text-primary"/>
                        </a>
                        <a
                            href="https://github.com/KenzieJunaidi"
                            className="flex"
                            target="_blank"
                        >
                            <GithubIcon size={20} duration={1} className="text-primary"/>   
                        </a>                     
                    </div>
                </div>

                {/* Right */}
                <div className="flex-1">

                </div>
            </div>
        </motion.nav>
    );
}