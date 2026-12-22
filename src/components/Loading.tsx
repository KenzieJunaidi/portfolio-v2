import { motion } from "motion/react";

export const Loading = () => {
    return (
        <motion.p
            initial={{ opacity: 0, letterSpacing: "0.7em", marginRight: "-0.7em" }}
            animate={{ opacity: 1, letterSpacing: "0.12em", marginRight: "-0.12em" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans text-2xl font-extralight text-primary"
        >
        WELCOME
        </motion.p>
    );
}