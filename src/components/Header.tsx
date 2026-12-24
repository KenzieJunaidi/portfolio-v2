import { motion } from "motion/react"
import { Navbar } from "@/components/Navbar"
import { ThemeToggle } from "@/components/ThemeToggle"

export const Header = () => {
    return (
        <motion.header className="fixed max-w-[1920px] h-fit inset-0 p-[40px] mx-auto z-50">
            <motion.nav className="grid grid-cols-[60px_1fr_60px] justify-items-center">
                <div></div>
                <Navbar/>
                <ThemeToggle/>
            </motion.nav>
        </motion.header>
    );
}