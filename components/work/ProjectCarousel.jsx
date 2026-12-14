"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import WorkSliderBtns from "../ui/WorkSliderBtns.jsx";
import ProjectImageCarousel from "./ProjectImageCarousel.jsx";

const ProjectCarousel = ({ projects, activeProject, onSlideChange }) => {
    return (
        <div className="w-full">
            <Swiper
                spaceBetween={30}
                slidesPerView={1}
                loop={projects.length > 1}
                className="mb-6 xl:h-[520px]"
                onSlideChange={onSlideChange}
            >
                {projects.map((project) => {
                    return (
                        <SwiperSlide className="w-full" key={project.id}>
                            <div className="h-[300px] md:h-[420px] xl:h-[460px] relative group flex justify-center items-center overflow-hidden border border-[#2DAECC]/15 bg-[linear-gradient(135deg,rgba(45,174,204,0.14),rgba(245,212,93,0.08))] shadow-[0_20px_60px_rgba(0,0,0,0.22)]">
                                <div className="absolute top-0 bottom-0 z-10 h-full w-full bg-black/10"></div>
                                <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(45,174,204,0.18),transparent_34%),radial-gradient(circle_at_85%_75%,rgba(245,212,93,0.14),transparent_32%)] opacity-70"></div>
                                <ProjectImageCarousel project={project} />
                            </div>
                        </SwiperSlide>
                    )
                })}
                
                <WorkSliderBtns
                    containerStyles="flex gap-2 absolute right-0 bottom-[calc(50%_-_22px)] xl:bottom-0 z-20 w-full justify-between xl:w-max xl:justify-none"
                    btnStyles="rounded-[8px] border border-[#34BDEB]/35 bg-[linear-gradient(135deg,#299AD4,#34BDEB)] hover:bg-[linear-gradient(135deg,#F0B45C,#F5D45D)] text-white hover:text-primary text-[22px] w-[44px] h-[44px] flex justify-center items-center transition-all shadow-[0_12px_30px_rgba(41,154,212,0.24)] hover:shadow-[0_14px_34px_rgba(245,212,93,0.22)] hover:-translate-y-[1.5px]"
                />

                <div aria-label="Proyecto activo" className="hidden xl:flex absolute left-0 bottom-0 z-20 h-[44px] items-center gap-2 rounded-r-full border border-[#2DAECC]/20 bg-primary/80 px-4 text-sm text-white/55 backdrop-blur">
                    <span className="font-semibold text-[#F5D45D]">{activeProject.num}</span>
                    <span className="text-[#2DAECC]/70">•</span>
                    <span>{activeProject.type}</span>
                </div>
            </Swiper>

            {/* <div aria-label="Proyecto activo" className="flex min-h-[44px] items-center justify-center gap-2 text-sm text-white/50 xl:hidden">
                <span className="font-semibold text-[#F5D45D]">{activeProject.num}</span>
                <span className="text-[#2DAECC]/70">•</span>
                <span>{activeProject.subtitle}</span>
            </div> */}
        </div>
    )
}

export default ProjectCarousel;
