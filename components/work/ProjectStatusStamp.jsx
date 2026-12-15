"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const STATUS_STAMPS = {
    "in-development": {
        src: "/assets/projects/work-in-progress-cyan.svg",
        alt: "Work in progress — en desarrollo",
    },
    "coming-soon": {
        src: "/assets/projects/coming-soon-gold.svg",
        alt: "Coming soon — próximamente",
    },
};

const ProjectStatusStamp = ({ status }) => {
    const stamp = STATUS_STAMPS[status];
    const shouldReduceMotion = useReducedMotion();

    if (status === "completed" || !stamp) {
        return null;
    }

    const stampImage = (
        <Image
            src={stamp.src}
            alt={stamp.alt}
            width={150}
            height={150}
            className="h-[96px] w-[96px] object-contain sm:h-[112px] sm:w-[112px] md:h-[150px] md:w-[150px]"
        />
    );

    return (
        <motion.div
            aria-label={stamp.alt}
            className="shrink-0"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.35, ease: "easeOut" }}
        >
            {status === "coming-soon" ? (
                <motion.div
                    key="coming-soon-entry"
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.35, ease: "easeOut" }}
                >
                    {stampImage}
                </motion.div>
            ) : (
                stampImage
            )}
        </motion.div>
    );
};

export default ProjectStatusStamp;
