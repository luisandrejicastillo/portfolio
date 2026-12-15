"use client";

import Link from "next/link";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";
import { FiBookOpen, FiCalendar, FiTool } from "react-icons/fi";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger
} from "../ui/tooltip.jsx";

const actions = [
    {
        key: "details",
        label: "Ver detalles",
        tooltip: "Abrir caso de estudio",
        icon: FiBookOpen,
        type: "button",
    },
    {
        key: "github",
        label: "GitHub",
        tooltip: "Repositorio Github",
        icon: BsGithub,
    },
    {
        key: "live",
        label: "Ver Proyecto",
        tooltip: "Live Project",
        icon: BsArrowUpRight,
    },
];

const ProjectActions = ({ project, onOpenDetails }) => {
    if (project.id === "stockpro" && project.status === "in-development") {
        return (
            <div className="flex flex-wrap items-center gap-3">
                <div
                    role="status"
                    className="inline-flex min-h-11 items-center gap-3 rounded-[10px] border border-[#34BDEB]/20 bg-[#2DAECC]/[0.06] px-4 text-sm font-semibold text-white/65"
                >
                    <FiTool aria-hidden="true" className="text-lg text-[#8DE6F4]" />
                    <span>Proyecto en desarrollo</span>
                </div>
            </div>
        );
    }

    if (project.id === "retail-sales-intelligence" && project.status === "coming-soon") {
        return (
            <div className="flex flex-wrap items-center gap-3">
                <div
                    role="status"
                    className="inline-flex min-h-11 items-center gap-3 rounded-[10px] border border-[#F5D45D]/20 bg-[#F5D45D]/[0.06] px-4 text-sm font-semibold text-white/65"
                >
                    <FiCalendar aria-hidden="true" className="text-lg text-[#F5D45D]" />
                    <span>Proyecto planificado</span>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-wrap items-center gap-3">
            {actions.map((action) => {
                const Icon = action.icon;
                const isDetailsAction = action.key === "details";
                const href = project[action.key] || "#";
                const isDisabled = isDetailsAction ? !project.caseStudyAvailable : !project[action.key];
                const buttonStyles = `inline-flex h-11 items-center gap-3 rounded-[10px] border px-5 text-sm font-bold transition-all duration-500 ${
                    isDisabled
                        ? "cursor-not-allowed border-white/10 bg-white/5 text-white/35"
                        : "border-[#34BDEB]/35 bg-[linear-gradient(135deg,rgba(41,154,212,0.92),rgba(52,189,235,0.96))] text-white shadow-[0_12px_30px_rgba(41,154,212,0.22)] hover:border-[#F5D45D]/60 hover:bg-[linear-gradient(135deg,#F0B45C,#F5D45D)] hover:text-primary hover:shadow-[0_14px_34px_rgba(245,212,93,0.2)] hover:-translate-y-[1px]"
                }`;

                return (
                    <TooltipProvider key={action.key} delayDuration={100}>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                {isDetailsAction ? (
                                    <button
                                        type="button"
                                        disabled={isDisabled}
                                        onClick={onOpenDetails}
                                        className={buttonStyles}
                                    >
                                        <Icon className="text-lg" />
                                        <span>{action.label}</span>
                                    </button>
                                ) : (
                                    <Link
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-disabled={isDisabled}
                                        onClick={(event) => {
                                            if (isDisabled) {
                                                event.preventDefault();
                                            }
                                        }}
                                        className={buttonStyles}
                                    >
                                        <Icon className="text-lg" />
                                        <span>{action.label}</span>
                                    </Link>
                                )}
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>{isDisabled ? "Caso de estudio próximamente" : action.tooltip}</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                )
            })}
        </div>
    )
}

export default ProjectActions;
