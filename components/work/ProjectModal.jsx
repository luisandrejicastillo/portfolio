"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { BsArrowUpRight, BsDiagram3, BsGithub } from "react-icons/bs";
import { IoCloudUploadOutline } from "react-icons/io5";
import { SlLayers } from "react-icons/sl";
import { TbBrandGoogleAnalytics, TbDatabase } from "react-icons/tb";
import {
    LuCloudDownload,
    LuFileCheck2,
    LuWorkflow,
    LuClipboardCheck,
    LuChartNoAxesCombined,
    LuTableProperties,
    LuCodeXml,
    LuSparkles,
} from "react-icons/lu";
import * as Dialog from "@radix-ui/react-dialog";
import {
    FiActivity,
    FiBarChart2,
    FiCheck,
    FiArrowRight,
    FiDatabase,
    FiDownload,
    FiFile,
    FiFileText,
    FiMapPin,
    FiRefreshCw,
    FiShare2,
    FiStar,
    FiTrendingUp,
    FiX,
    FiPlay,
    FiZoomIn,
    FiZoomOut,
} from "react-icons/fi";
import ProjectHighlights from "./ProjectHighlights.jsx";
import ProjectStack from "./ProjectStack.jsx";

const iconMap = {
    activity: FiActivity,
    barChart: FiBarChart2,
    check: FiCheck,
    database: FiDatabase,
    diagram: BsDiagram3,
    download: FiDownload,
    file: FiFile,
    cloudUpload: IoCloudUploadOutline,
    layers: SlLayers,
    dimensionalModel: TbDatabase,
    analytics: TbBrandGoogleAnalytics,
    mapPin: FiMapPin,
    refresh: FiRefreshCw,
    share: FiShare2,
    star: FiStar,
    trending: FiTrendingUp,
};

const getIcon = (icon) => iconMap[icon] || FiCheck;

const PipelineFlow = ({ steps }) => {
    if (!steps?.length) {
        return null;
    }

    return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-6">
            {steps.map((step, index) => {
                const Icon = getIcon(step.icon);

                return (
                    <div key={step.title} className="relative flex min-h-[112px] items-center gap-3 rounded-lg border border-[#2DAECC]/20 bg-[linear-gradient(135deg,rgba(45,174,204,0.075),rgba(35,35,41,0.85))] p-4 xl:flex-col xl:items-start">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F5D45D]/30 bg-[#F5D45D]/10 text-[#F5D45D]">
                            <Icon aria-hidden="true" className="text-lg" />
                        </span>
                        <span>
                            <span className="block text-sm font-semibold text-white">{step.title}</span>
                            {step.detail && <span className="mt-1 block text-xs leading-relaxed text-white/55">{step.detail}</span>}
                        </span>
                        {index < steps.length - 1 && (
                            <FiArrowRight aria-hidden="true" className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-[#F5D45D] xl:block" />
                        )}
                    </div>
                );
            })}
        </div>
    );
};

const DimensionalModel = ({ model }) => {
    if (!model?.fact || !model.dimensions?.length) {
        return null;
    }

    return (
        <div className="rounded-lg border border-[#2DAECC]/15 bg-[linear-gradient(135deg,rgba(45,174,204,0.06),rgba(255,255,255,0.025))] p-5 shadow-[0_18px_45px_rgba(0,0,0,0.16)]">
            {/* <h4 className="mb-5 text-lg font-semibold text-white">{model.title}</h4> */}
            <div className="relative grid grid-cols-1 gap-4 md:grid-cols-[1fr_1.15fr_1fr] md:items-center">
                <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-px w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#2DAECC]/35 to-transparent md:block"></div>
                <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[70%] w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-[#F5D45D]/30 to-transparent md:block"></div>

                <div className="relative z-10 grid gap-4">
                    {model.dimensions.slice(0, 2).map((dimension) => {
                        return (
                            <div key={dimension} className="rounded-md border border-[#2DAECC]/20 bg-[#232329] px-4 py-3 text-center text-sm text-white/75 shadow-[0_10px_28px_rgba(0,0,0,0.12)]">
                                {dimension}
                            </div>
                        )
                    })}
                </div>

                <div className="relative z-10 flex min-h-[140px] items-center justify-center rounded-lg border border-[#F5D45D]/45 bg-[linear-gradient(135deg,rgba(245,212,93,0.14),rgba(45,174,204,0.08))] px-6 py-6 text-center shadow-[0_0_36px_rgba(245,212,93,0.08)]">
                    <div>
                        <FiDatabase className="mx-auto mb-3 text-2xl text-[#F5D45D]" />
                        <p className="font-semibold text-white">{model.fact}</p>
                    </div>
                </div>

                <div className="relative z-10 grid gap-4">
                    {model.dimensions.slice(2).map((dimension) => {
                        return (
                            <div key={dimension} className="rounded-md border border-[#2DAECC]/20 bg-[#232329] px-4 py-3 text-center text-sm text-white/75 shadow-[0_10px_28px_rgba(0,0,0,0.12)]">
                                {dimension}
                            </div>
                        )
                    })}
                </div>
            </div>
            {model.description && (
                <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-relaxed text-white/60">
                    {model.description}
                </p>
            )}
        </div>
    )
}

const MetricsGrid = ({ metrics }) => {
    if (!metrics?.length) {
        return null;
    }

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {metrics.map((metric) => {
                const Icon = getIcon(metric.icon);

                return (
                    <div key={`${metric.value}-${metric.label}`} className="rounded-lg border border-[#2DAECC]/20 bg-[linear-gradient(135deg,rgba(35,35,41,0.95),rgba(45,174,204,0.055))] p-5 shadow-[0_16px_38px_rgba(0,0,0,0.16)] transition-all duration-300 hover:border-[#F5D45D]/50 hover:shadow-[0_18px_44px_rgba(45,174,204,0.12)]">
                        <Icon className="mb-4 text-2xl text-[#F5D45D]" />
                        <div className="text-2xl font-bold leading-none text-white">{metric.value}</div>
                        <p className="mt-2 text-sm leading-relaxed text-white/60">{metric.label}</p>
                    </div>
                )
            })}
        </div>
    )
}

const ExperienceCards = ({ items, showResults = true }) => {
    if (!items?.length) {
        return null;
    }

    return (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {items.map((item, index) => (
                <ExperienceCard
                    key={item.title}
                    item={item}
                    index={index}
                    showResult={showResults}
                    className={items.length === 3 && index === 2 ? "lg:col-span-2" : ""}
                />
            ))}
        </div>
    )
}

const ExperienceCard = ({ item, index, showResult, className = "" }) => {
    return (
        <article className={`rounded-lg border border-[#2DAECC]/20 bg-[linear-gradient(145deg,rgba(35,35,41,0.96),rgba(45,174,204,0.06),rgba(245,212,93,0.025))] p-5 shadow-[0_16px_38px_rgba(0,0,0,0.16)] transition-all duration-300 hover:border-[#2DAECC]/40 ${className}`}>
            <div className="mb-4 flex items-baseline gap-2">
                <span className="shrink-0 text-sm font-bold text-[#F5D45D]">
                    {String(index + 1).padStart(2, "0")}.
                </span>
                <h4 className="font-semibold leading-tight text-white">{item.title}</h4>
            </div>

            <ul className="space-y-2">
                <li className="relative pl-5 text-sm leading-relaxed text-white/60 before:absolute before:left-1 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[#2DAECC]">
                    <span className="font-medium text-[#8DE6F4]">Problema:</span> {item.problem}
                </li>
                <li className="relative pl-5 text-sm leading-relaxed text-white/60 before:absolute before:left-1 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[#2DAECC]">
                    <span className="font-medium text-[#8DE6F4]">Solución:</span> {item.solution}
                </li>
                {showResult && (
                    <li className="relative pl-5 text-sm leading-relaxed text-white/60 before:absolute before:left-1 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[#F5D45D]">
                        <span className="font-medium text-[#F5D45D]">Resultado:</span> {item.result}
                    </li>
                )}
            </ul>
        </article>
    )
}

const FeatureCards = ({ items, layout = "compact", iconOverrides }) => {
    if (!items?.length) {
        return null;
    }

    const columnStyles = layout === "analytics" ? "xl:grid-cols-2" : "xl:grid-cols-4";

    return (
        <div className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${columnStyles}`}>
            {items.map((item) => {
                const Icon = iconOverrides?.[item.icon] ?? getIcon(item.icon);

                return (
                    <article
                        key={`${item.title}-${item.detail ?? ""}`}
                        className="flex min-h-[112px] items-start gap-3 rounded-lg border border-[#2DAECC]/20 bg-[linear-gradient(135deg,rgba(45,174,204,0.07),rgba(35,35,41,0.8))] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F5D45D]/45 hover:shadow-[0_12px_30px_rgba(45,174,204,0.1)]"
                    >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F5D45D]/30 bg-[#F5D45D]/10 text-[#F5D45D]">
                            <Icon aria-hidden="true" className="text-lg" />
                        </span>
                        <span>
                            <span className="block text-sm font-semibold text-white">{item.title}</span>
                            {item.detail && (
                                <span className="mt-1 block text-xs text-white/55">{item.detail}</span>
                            )}
                        </span>
                    </article>
                );
            })}
        </div>
    );
};

const engineeringIconMap = {
    cloudDownload: LuCloudDownload,
    fileCheck2: LuFileCheck2,
    workflow: LuWorkflow,
    clipboardCheck: LuClipboardCheck,
};

const analyticsIconMap = {
    chartNoAxesCombined: LuChartNoAxesCombined,
    tableProperties: LuTableProperties,
    codeXml: LuCodeXml,
    sparkles: LuSparkles,
};

const DataEngineeringCards = ({ items }) => {
    if (!items?.length) {
        return null;
    }

    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {items.map((item) => {
                const Icon = engineeringIconMap[item.icon];
                const iconColor = item.icon === "fileCheck2" || item.icon === "clipboardCheck"
                    ? "text-[#F5D45D]"
                    : "text-[#34BDEB]";

                return (
                    <article
                        key={`${item.title}-${item.detail ?? ""}`}
                        className="group flex h-full min-h-[220px] flex-col rounded-lg border border-[#2DAECC]/20 bg-[linear-gradient(135deg,rgba(45,174,204,0.07),rgba(35,35,41,0.8))] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F5D45D]/45"
                    >
                        <div className="flex min-h-[72px] items-center gap-4">
                            <Icon aria-hidden="true" className={`h-8 w-8 shrink-0 transition-transform duration-300 group-hover:scale-110 ${iconColor}`} />
                            <h3 className="text-sm font-semibold leading-snug text-white">{item.title}</h3>
                        </div>
                        {item.detail && (
                            <p className="mt-4 text-xs leading-relaxed text-white/55">{item.detail}</p>
                        )}
                    </article>
                );
            })}
        </div>
    );
};

const DiagramCards = ({ diagrams, onSelect }) => {
    if (!diagrams?.length) {
        return null;
    }

    return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-6">
            {diagrams.map((diagram, index) => {
                const Icon = getIcon(diagram.icon);

                return (
                    <button
                        key={diagram.src}
                        type="button"
                        aria-label={`Abrir diagrama: ${diagram.title}`}
                        onClick={() => onSelect(diagram)}
                        className={`group flex min-h-[188px] flex-col rounded-lg border border-[#2DAECC]/20 bg-[linear-gradient(135deg,rgba(45,174,204,0.07),rgba(35,35,41,0.8))] p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F5D45D]/50 hover:shadow-[0_14px_34px_rgba(45,174,204,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D45D] ${
                            index < 3 ? "xl:col-span-2" : "xl:col-span-3"
                        }`}
                    >
                        <span className="mb-3 flex items-start justify-between gap-3">
                            <Icon aria-hidden="true" className="h-10 w-10 text-[#21D4DE] transition-transform duration-300 group-hover:scale-105" />
                            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#F5D45D]/70 bg-[#F5D45D]/10 text-[#F5D45D]">
                                <FiPlay aria-hidden="true" className="ml-0.5 h-3.5 w-3.5" />
                            </span>
                        </span>
                        <span className="block text-base font-semibold leading-snug text-white">
                            <span className="mr-1 text-white/55">{String(index + 1).padStart(2, "0")}.</span>
                            {diagram.title}
                        </span>
                        <span className="mt-2 block text-sm leading-relaxed text-white/60">{diagram.description}</span>
                        <span className="mt-auto flex items-center gap-2 pt-3 text-sm font-semibold text-[#F5D45D]">
                            Ver diagrama
                            <FiArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                        </span>
                    </button>
                );
            })}
        </div>
    );
};

const ChallengeList = ({ challenges }) => {
    if (!challenges?.length) {
        return null;
    }

    return (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {challenges.map((challenge) => (
                <li key={challenge} className="flex items-center gap-3 rounded-lg border border-[#2DAECC]/20 bg-[#2DAECC]/[0.045] px-4 py-3 text-sm text-white/70">
                    <FiCheck className="shrink-0 text-[#F5D45D]" />
                    <span>{challenge}</span>
                </li>
            ))}
        </ul>
    )
}

const ModalSection = ({ title, children }) => {
    if (!children) {
        return null;
    }

    return (
        <section className="flex flex-col gap-5">
            <h3 className="text-xl font-semibold text-white">
                <span className="mr-3 inline-block h-[10px] w-[10px] rounded-full bg-[#F5D45D] shadow-[0_0_16px_rgba(245,212,93,0.35)]"></span>
                {title}
            </h3>
            {children}
        </section>
    )
}

const ProjectLinks = ({ project }) => {
    const links = [
        {
            label: "GitHub",
            href: project.github,
            icon: BsGithub,
        },
        {
            label: "Demo",
            href: project.live,
            icon: BsArrowUpRight,
        },
        {
            label: "Documentación",
            href: project.documentation,
            icon: FiFileText,
        },
    ].filter((link) => link.href);

    if (!links.length) {
        return null;
    }

    return (
        <div className="flex flex-wrap gap-3">
            {links.map((link) => {
                const Icon = link.icon;

                return (
                    <Link
                        key={link.label}
                        href={link.href}
                        className="inline-flex h-11 items-center gap-2 rounded-full border border-[#2DAECC]/35 bg-[#2DAECC]/10 px-4 text-sm font-medium text-white transition-all duration-300 hover:border-[#F5D45D]/60 hover:bg-[#F5D45D]/15 hover:text-[#F5D45D]"
                    >
                        <Icon className="text-lg" />
                        <span>{link.label}</span>
                    </Link>
                )
            })}
        </div>
    )
}

const DiagramViewer = ({ diagram, onClose }) => {
    const [hasPlaybackError, setHasPlaybackError] = useState(false);
    const [zoomLevel, setZoomLevel] = useState(0);
    const [zoomedSize, setZoomedSize] = useState(null);
    const videoRef = useRef(null);
    const viewportRef = useRef(null);
    const isZoomed = zoomLevel > 0;
    const maxZoomLevel = 3;

    useEffect(() => {
        setHasPlaybackError(false);
        setZoomLevel(0);
        setZoomedSize(null);
    }, [diagram?.src]);

    useEffect(() => {
        const video = videoRef.current;

        return () => {
            if (video) {
                video.pause();
                video.removeAttribute("src");
                video.load();
            }
        };
    }, [diagram?.src]);

    useEffect(() => {
        if (!isZoomed) {
            setZoomedSize(null);
            return;
        }

        const video = videoRef.current;
        const viewport = viewportRef.current;

        if (!video || !viewport) {
            return;
        }

        const updateZoomedSize = () => {
            if (!video.videoWidth || !video.videoHeight) {
                return;
            }

            const fitScale = Math.min(
                viewport.clientWidth / video.videoWidth,
                viewport.clientHeight / video.videoHeight,
            );
            const zoomScale = fitScale * (1 + zoomLevel * 0.5);

            setZoomedSize({
                width: Math.ceil(video.videoWidth * zoomScale),
                height: Math.ceil(video.videoHeight * zoomScale),
            });
        };

        updateZoomedSize();
        video.addEventListener("loadedmetadata", updateZoomedSize);
        const resizeObserver = new ResizeObserver(updateZoomedSize);
        resizeObserver.observe(viewport);

        return () => {
            video.removeEventListener("loadedmetadata", updateZoomedSize);
            resizeObserver.disconnect();
        };
    }, [diagram?.src, isZoomed, zoomLevel]);

    if (!diagram) {
        return null;
    }

    return (
        <Dialog.Root
            open
            onOpenChange={(isOpen) => {
                if (!isOpen) {
                    onClose();
                }
            }}
        >
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm" />
                <Dialog.Content
                    data-project-diagram-dialog=""
                    onEscapeKeyDown={(event) => event.stopPropagation()}
                    className="fixed left-1/2 top-1/2 z-[101] flex h-[90dvh] max-h-[900px] w-[min(96vw,1280px)] -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-xl border border-[#2DAECC]/25 bg-[#11151c] p-3 shadow-[0_24px_90px_rgba(0,0,0,0.75)] focus:outline-none sm:gap-5 sm:p-5"
                >
                    <header className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                            <Dialog.Title className="text-lg font-semibold text-white sm:text-xl">
                                {diagram.title}
                            </Dialog.Title>
                            <Dialog.Description className="mt-1 text-sm text-white/50">
                                Diagrama animado. Amplíalo para explorar sus detalles.
                            </Dialog.Description>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                            {isZoomed && (
                                <>
                                    <span
                                        aria-live="polite"
                                        className="min-w-[48px] text-center text-xs font-semibold tabular-nums text-[#8DE6F4]"
                                    >
                                        {100 + zoomLevel * 50}%
                                    </span>
                                    <button
                                        type="button"
                                        aria-label="Reducir diagrama un nivel"
                                        onClick={() => setZoomLevel((level) => Math.max(0, level - 1))}
                                        className="rounded-lg border border-white/10 p-2 text-white/75 transition-colors hover:border-[#F5D45D]/50 hover:text-[#F5D45D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D45D]"
                                    >
                                        <FiZoomOut aria-hidden="true" className="h-5 w-5" />
                                    </button>
                                </>
                            )}
                            <button
                                type="button"
                                aria-label={zoomLevel === maxZoomLevel
                                    ? "Nivel máximo de ampliación"
                                    : `Ampliar diagrama a ${150 + zoomLevel * 50}%`}
                                aria-pressed={isZoomed}
                                disabled={zoomLevel === maxZoomLevel}
                                onClick={() => setZoomLevel((level) => Math.min(maxZoomLevel, level + 1))}
                                className="rounded-lg border border-white/10 p-2 text-white/75 transition-colors hover:border-[#F5D45D]/50 hover:text-[#F5D45D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D45D] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <FiZoomIn aria-hidden="true" className="h-5 w-5" />
                            </button>
                            <Dialog.Close asChild>
                                <button
                                    type="button"
                                    aria-label="Cerrar diagrama"
                                    className="shrink-0 rounded-lg border border-white/10 p-2 text-white/75 transition-colors hover:border-[#F5D45D]/50 hover:text-[#F5D45D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D45D]"
                                >
                                    <FiX aria-hidden="true" className="h-5 w-5" />
                                </button>
                            </Dialog.Close>
                        </div>
                    </header>

                    <div
                        ref={viewportRef}
                        className={`relative min-h-0 flex-1 overflow-auto rounded-lg border border-white/10 bg-[#080b11] ${
                            isZoomed ? "case-study-scrollbar" : ""
                        }`}
                    >
                        <div className={`flex items-center justify-center p-2 ${
                            isZoomed ? "min-h-max min-w-max" : "h-full w-full"
                        }`}>
                            <video
                                key={diagram.src}
                                ref={videoRef}
                                src={diagram.src}
                                aria-label={`Diagrama animado: ${diagram.title}`}
                                autoPlay
                                loop
                                muted
                                playsInline
                                preload="metadata"
                                controls
                                className={isZoomed
                                    ? "block max-w-none object-contain"
                                    : "h-full w-full object-contain"}
                                style={isZoomed && zoomedSize ? zoomedSize : undefined}
                                onError={() => setHasPlaybackError(true)}
                            />
                        </div>
                        {hasPlaybackError && (
                            <p
                                role="alert"
                                className="absolute inset-0 flex items-center justify-center bg-[#080b11]/90 px-6 text-center text-sm text-white/70"
                            >
                                No se pudo reproducir este WEBM. El navegador debe admitir el códec VP9.
                            </p>
                        )}
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
};

const ProjectModal = ({ project, isOpen, onClose, onExited }) => {
    const closeButtonRef = useRef(null);
    const [selectedDiagram, setSelectedDiagram] = useState(null);
    const selectedDiagramRef = useRef(null);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const handleKeyDown = (event) => {
            const isDiagramDialogEvent = event.target instanceof Element
                && event.target.closest("[data-project-diagram-dialog]");

            if (event.key === "Escape" && !selectedDiagramRef.current && !isDiagramDialogEvent) {
                onClose();
            }
        };

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);
        closeButtonRef.current?.focus();

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, onClose]);

    useEffect(() => {
        if (!isOpen && selectedDiagramRef.current) {
            selectedDiagramRef.current = null;
            setSelectedDiagram(null);
        }
    }, [isOpen]);

    if (!project) {
        return null;
    }

    const openDiagram = (diagram) => {
        selectedDiagramRef.current = diagram;
        setSelectedDiagram(diagram);
    };

    const closeDiagram = () => {
        selectedDiagramRef.current = null;
        setSelectedDiagram(null);
    };

    return (
        <>
            <AnimatePresence onExitComplete={onExited}>
                {isOpen && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onMouseDown={onClose}
                        role="presentation"
                    >
                        <motion.div
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby={`${project.id}-case-study-title`}
                            className="case-study-scrollbar relative max-h-[90vh] w-full max-w-[1080px] overflow-y-auto rounded-lg border border-[#2DAECC]/20 bg-[linear-gradient(145deg,#181C24,rgba(45,174,204,0.045),#181C24_48%,rgba(245,212,93,0.03))] shadow-[0_28px_90px_rgba(0,0,0,0.48)]"
                            initial={{ opacity: 0, y: 24, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 24, scale: 0.98 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            onMouseDown={(event) => event.stopPropagation()}
                        >
                        <button
                            ref={closeButtonRef}
                            type="button"
                            aria-label="Cerrar Case Study"
                            onClick={onClose}
                            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#2DAECC]/25 bg-[#2DAECC]/10 text-white transition-all duration-300 hover:border-[#F5D45D]/50 hover:text-[#F5D45D]"
                        >
                            <FiX className="text-xl" />
                        </button>

                        <div className="grid gap-9 p-5 md:p-8 xl:gap-10 xl:p-10">
                            <header className="grid gap-7 xl:grid-cols-[0.95fr_1.05fr] xl:items-end">
                                <div className="flex flex-col gap-4">
                                    <div className="text-6xl font-extrabold leading-none text-transparent text-outline">
                                        {project.num}
                                    </div>
                                    <div>
                                        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8DE6F4]">
                                            {project.category}
                                        </span>
                                        <h2 id={`${project.id}-case-study-title`} className="mt-3 text-[32px] font-bold leading-tight text-white md:text-[42px]">
                                            {project.title}
                                        </h2>
                                        <p className="mt-2 text-white/70">{project.subtitle}</p>
                                    </div>
                                </div>

                                <div className="relative flex h-[240px] items-center justify-center overflow-hidden rounded-lg border border-[#2DAECC]/20 bg-[#080b11] shadow-[0_20px_55px_rgba(0,0,0,0.24)] md:h-[320px]">
                                    <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_22%_18%,rgba(45,174,204,0.12),transparent_34%),radial-gradient(circle_at_85%_76%,rgba(245,212,93,0.1),transparent_32%)]"></div>
                                    <Image
                                        src={project.image}
                                        alt={`${project.title} - captura del dashboard`}
                                        fill
                                        className="object-contain"
                                        sizes="(min-width: 1200px) 50vw, 100vw"
                                    />
                                    <span className="absolute bottom-3 left-3 z-20 rounded-full border border-white/10 bg-[#080b11]/85 px-3 py-1 text-xs text-white/70 backdrop-blur">
                                        Captura del dashboard
                                    </span>
                                </div>
                            </header>

                            {project.longDescription?.length > 0 && (
                                <ModalSection title="Resumen">
                                    <div className="grid max-w-[900px] gap-4 text-sm leading-relaxed text-white/65 md:text-base">
                                        {(Array.isArray(project.longDescription)
                                            ? project.longDescription
                                            : [project.longDescription]
                                        ).map((paragraph) => (
                                            <p key={paragraph}>{paragraph}</p>
                                        ))}
                                    </div>
                                </ModalSection>
                            )}

                            {project.objective && (
                                <ModalSection title="Objetivo">
                                    <p className="max-w-[850px] text-sm leading-relaxed text-white/65 md:text-base">
                                        {project.objective}
                                    </p>
                                </ModalSection>
                            )}

                            {project.diagrams?.length > 0 && (
                                <ModalSection title="Arquitectura de la solución">
                                    <DiagramCards diagrams={project.diagrams} onSelect={openDiagram} />
                                </ModalSection>
                            )}

                            {project.dataEngineering?.length > 0 && (
                                <ModalSection title="Ingeniería de datos">
                                    <DataEngineeringCards items={project.dataEngineering} />
                                </ModalSection>
                            )}

                            {project.pipeline?.steps?.length > 0 && (
                                <ModalSection title="Flujo del pipeline">
                                    <PipelineFlow steps={project.pipeline.steps} />
                                </ModalSection>
                            )}

                            {project.dimensionalModel?.fact && (
                                <ModalSection title="Modelo dimensional · esquema estrella">
                                    <DimensionalModel model={project.dimensionalModel} />
                                </ModalSection>
                            )}

                            {project.analyticConsumption?.length > 0 && (
                                <ModalSection title="Analítica y consumo">
                                    <FeatureCards
                                        items={project.analyticConsumption}
                                        layout="analytics"
                                        iconOverrides={analyticsIconMap}
                                    />
                                    <p className="text-xs leading-relaxed text-white/45">
                                        El pipeline está automatizado en Databricks. Los recursos semánticos, el dashboard de Power BI y el espacio Genie se prepararon manualmente en sus respectivas plataformas.
                                    </p>
                                </ModalSection>
                            )}

                            {project.featuredExperiences?.length > 0 && (
                                <ModalSection title="Retos técnicos y soluciones">
                                    <ExperienceCards items={project.featuredExperiences} />
                                </ModalSection>
                            )}

                            {project.technicalChallenges?.length > 0 && (
                                <ModalSection title="Retos técnicos">
                                    <ChallengeList challenges={project.technicalChallenges} />
                                </ModalSection>
                            )}

                            {project.implementations?.length > 0 && (
                                <ModalSection title="Hallazgos / Insights">
                                    <ProjectHighlights highlights={project.implementations} />
                                </ModalSection>
                            )}

                            {project.metrics?.length > 0 && (
                                <ModalSection title="Resultados técnicos">
                                    <MetricsGrid metrics={project.metrics} />
                                </ModalSection>
                            )}

                            {(project.caseStudyTechnologies ?? project.technologies)?.length > 0 && (
                                <ModalSection title="Tecnologías">
                                    <ProjectStack technologies={project.caseStudyTechnologies ?? project.technologies} />
                                </ModalSection>
                            )}

                            {(project.github || project.live || project.documentation) && (
                                <ModalSection title="Enlaces">
                                    <ProjectLinks project={project} />
                                </ModalSection>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
                )}
            </AnimatePresence>
            <DiagramViewer
                diagram={isOpen ? selectedDiagram : null}
                onClose={closeDiagram}
            />
        </>
    )
}

export default ProjectModal;
