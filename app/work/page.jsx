
"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import ProjectCarousel from "../../components/work/ProjectCarousel.jsx";
import ProjectDetails from "../../components/work/ProjectDetails.jsx";
import ProjectModal from "../../components/work/ProjectModal.jsx";
import { projects } from "../../lib/data/projects.js";

const Work = () => {

    const [project, setProject] = useState(projects[0]);
    const [selectedProject, setSelectedProject] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSlideChange = (swiper) => {
        const currentIndex = swiper.realIndex;
        setProject(projects[currentIndex]);
    }

    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ 
                opacity: 1, 
                transition: { delay: 2.0, duration: 0.4, ease: "easeIn" } 
            }}
            className="min-h-[80vh] flex flex-col justify-center pt-6 pb-6 xl:px-0"
        >
            <div className="container mx-auto">
                <div className="flex flex-col gap-10 xl:flex-row xl:gap-[30px]">

                    <div className="w-full xl:w-[50%] xl:min-h-[500px] flex flex-col order-2 xl:order-none">
                        <ProjectDetails
                            project={project}
                            onOpenDetails={() => {
                                setSelectedProject(project);
                                setIsModalOpen(true);
                            }}
                        />
                    </div>

                    <div className="w-full xl:w-[50%]">
                        <ProjectCarousel
                            projects={projects}
                            activeProject={project}
                            onSlideChange={handleSlideChange}
                        />
                    </div>
                </div>
            </div>
            <ProjectModal
                project={selectedProject}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onExited={() => setSelectedProject(null)}
            />
        </motion.section>
    )
}

export default Work;
