import ProjectActions from "./ProjectActions.jsx";
import ProjectHighlights from "./ProjectHighlights.jsx";
import ProjectStack from "./ProjectStack.jsx";
import ProjectStatusStamp from "./ProjectStatusStamp.jsx";
import { FiInfo } from "react-icons/fi";

const ProjectDetails = ({ project, onOpenDetails }) => {
    return (
        <div className="flex h-full flex-col justify-between gap-8 rounded-lg border border-[#2DAECC]/15 bg-[linear-gradient(135deg,rgba(45,174,204,0.08),rgba(245,212,93,0.035)_45%,rgba(35,35,41,0.38))] p-6 shadow-[0_18px_50px_rgba(0,0,0,0.18)] md:p-8 xl:bg-transparent xl:p-0 xl:border-0 xl:shadow-none">
            <div className="flex flex-col gap-5 xl:gap-6">
                {project.status && project.status !== "completed" ? (
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-4">
                            <div className="flex min-w-0 flex-col gap-3">
                                <div className="text-7xl xl:text-8xl leading-none font-extrabold text-transparent text-outline">
                                    {project.num}
                                </div>
                                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8DE6F4]">
                                    {project.category}
                                </span>
                            </div>
                            <ProjectStatusStamp status={project.status} />
                        </div>
                        <div className="flex flex-col gap-2">
                            <h2 className="text-[32px] md:text-[38px] xl:text-[42px] font-bold leading-tight text-white transition-all duration-500">
                                {project.title}
                            </h2>
                            <p className="text-base font-medium text-white/70">
                                {project.subtitle}
                            </p>
                        </div>
                        {project.conceptualLabel && (
                            <p className="flex items-center gap-2 text-xs text-white/50">
                                <FiInfo aria-hidden="true" className="shrink-0" />
                                <span>{project.conceptualLabel}</span>
                            </p>
                        )}
                    </div>
                ) : (
                    <>
                        <div className="text-7xl xl:text-8xl leading-none font-extrabold text-transparent text-outline">
                            {project.num}
                        </div>
                        <div className="flex flex-col gap-3">
                            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8DE6F4]">
                                {project.category}
                            </span>
                            <div className="flex flex-col gap-2">
                                <h2 className="text-[32px] md:text-[38px] xl:text-[42px] font-bold leading-tight text-white transition-all duration-500">
                                    {project.title}
                                </h2>
                                <p className="text-base font-medium text-white/70">
                                    {project.subtitle}
                                </p>
                            </div>
                        </div>
                    </>
                )}

                <p className="max-w-[620px] text-sm md:text-base leading-relaxed text-white/60">
                    {project.shortDescription}
                </p>

                <ProjectHighlights highlights={project.highlights} />

                <ProjectStack technologies={project.technologies} compact />
            </div>

            <div className="flex flex-col gap-5">
                <div className="border-b border-[#2DAECC]/20"></div>
                <ProjectActions project={project} onOpenDetails={onOpenDetails} />
            </div>
        </div>
    )
}

export default ProjectDetails;
