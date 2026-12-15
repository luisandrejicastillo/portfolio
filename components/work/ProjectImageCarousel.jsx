"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from "react-icons/fi";

const getProjectImages = (project) => {
    const images = project.gallery?.length ? project.gallery : [project.image];

    return images.filter(Boolean);
}

const ProjectImageCarousel = ({ project }) => {
    const images = useMemo(() => getProjectImages(project), [project]);
    const [activeImage, setActiveImage] = useState(0);
    const [lightboxIndex, setLightboxIndex] = useState(null);
    const hasMultipleImages = images.length > 1;
    const isStockPro = project.id === "stockpro";
    const isRetailAnalytics = project.id === "retail-sales-intelligence";

    useEffect(() => {
        setActiveImage(0);
        setLightboxIndex(null);
    }, [project.id]);

    useEffect(() => {
        if (!hasMultipleImages || lightboxIndex !== null) {
            return;
        }

        const intervalId = window.setInterval(() => {
            setActiveImage((current) => (current + 1) % images.length);
        }, 3600);

        return () => window.clearInterval(intervalId);
    }, [hasMultipleImages, images.length, lightboxIndex]);

    const goToPrevious = () => {
        setActiveImage((current) => (current - 1 + images.length) % images.length);
    }

    const goToNext = () => {
        setActiveImage((current) => (current + 1) % images.length);
    }

    if (!images.length) {
        return null;
    }

    return (
        <>
            <div className="relative h-full w-full overflow-hidden">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={images[activeImage]}
                        className="absolute inset-0"
                        initial={{ opacity: 0, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.985 }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                    >
                        <Image
                            src={images[activeImage]}
                            alt={project.imageAlt ?? `${project.title} - imagen ${activeImage + 1}`}
                            fill
                            className={isRetailAnalytics ? "object-contain" : "object-cover transition-transform duration-700 group-hover:scale-[1.03]"}
                            sizes="(min-width: 1200px) 50vw, 100vw"
                            preload={project.num === "01" && activeImage === 0}
                        />
                    </motion.div>
                </AnimatePresence>

                <button
                    type="button"
                    aria-label={`Ampliar imagen de ${project.title}`}
                    className="absolute inset-0 z-10 cursor-zoom-in"
                    onClick={() => setLightboxIndex(activeImage)}
                >
                    <span className="sr-only">Ver imagen completa</span>
                </button>

                <button
                    type="button"
                    aria-label={`Abrir galería de ${project.title}`}
                    className="absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#2DAECC]/25 bg-primary/70 text-white/80 backdrop-blur transition-all duration-300 hover:border-[#F5D45D]/55 hover:text-[#F5D45D] group-hover:border-[#F5D45D]/45 group-hover:text-[#F5D45D]"
                    onClick={(event) => {
                        event.stopPropagation();
                        setLightboxIndex(activeImage);
                    }}
                >
                    <FiMaximize2 className="text-lg" />
                </button>

                {hasMultipleImages && (
                    <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#2DAECC]/20 bg-primary/70 px-3 py-2 backdrop-blur">
                        {images.map((image, index) => (
                            <span
                                key={image}
                                className={`h-2 rounded-full transition-all duration-300 ${
                                    index === activeImage
                                        ? "w-6 bg-[#F5D45D] shadow-[0_0_14px_rgba(245,212,93,0.35)]"
                                        : "w-2 bg-white/35"
                                }`}
                            />
                        ))}
                    </div>
                )}
            </div>

            {hasMultipleImages && (
                <div className={`absolute inset-y-0 left-3 right-3 z-20 hidden items-center justify-between opacity-0 transition-opacity duration-300 group-hover:flex group-hover:opacity-100 ${isStockPro ? "pointer-events-none" : ""}`}>
                    <button
                        type="button"
                        aria-label="Imagen anterior"
                        className={`flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#34BDEB]/35 bg-primary/75 text-white backdrop-blur transition-all duration-300 hover:border-[#F5D45D]/55 hover:text-[#F5D45D] ${isStockPro ? "pointer-events-auto" : ""}`}
                        onClick={(event) => {
                            event.stopPropagation();
                            goToPrevious();
                        }}
                    >
                        <FiChevronLeft className="text-xl" />
                    </button>
                    <button
                        type="button"
                        aria-label="Imagen siguiente"
                        className={`flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#34BDEB]/35 bg-primary/75 text-white backdrop-blur transition-all duration-300 hover:border-[#F5D45D]/55 hover:text-[#F5D45D] ${isStockPro ? "pointer-events-auto" : ""}`}
                        onClick={(event) => {
                            event.stopPropagation();
                            goToNext();
                        }}
                    >
                        <FiChevronRight className="text-xl" />
                    </button>
                </div>
            )}

            <ImageLightbox
                project={project}
                images={images}
                activeIndex={lightboxIndex}
                onClose={() => setLightboxIndex(null)}
                onChange={setLightboxIndex}
            />
        </>
    )
}

const ImageLightbox = ({ project, images, activeIndex, onClose, onChange }) => {
    const isOpen = activeIndex !== null;
    const [isMounted, setIsMounted] = useState(false);
    const hasMultipleImages = images.length > 1;

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const previousOverflow = document.body.style.overflow;

        const goToPrevious = () => {
            onChange((current) => (current - 1 + images.length) % images.length);
        }

        const goToNext = () => {
            onChange((current) => (current + 1) % images.length);
        }

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onClose();
            }

            if (event.key === "ArrowLeft" && hasMultipleImages) {
                goToPrevious();
            }

            if (event.key === "ArrowRight" && hasMultipleImages) {
                goToNext();
            }
        }

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [hasMultipleImages, images.length, isOpen, onChange, onClose]);

    const goToPrevious = () => {
        onChange((current) => (current - 1 + images.length) % images.length);
    }

    const goToNext = () => {
        onChange((current) => (current + 1) % images.length);
    }

    if (!isMounted) {
        return null;
    }

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-[999] flex items-center justify-center bg-black/85 px-4 py-6 backdrop-blur-md"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onMouseDown={onClose}
                    role="presentation"
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label={`Galería de imágenes de ${project.title}`}
                        className="relative flex h-full max-h-[88vh] w-full max-w-[1180px] items-center justify-center rounded-lg border border-[#2DAECC]/20 bg-[#181C24] p-3 shadow-[0_28px_90px_rgba(0,0,0,0.55)] md:p-5"
                        initial={{ opacity: 0, y: 18, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 18, scale: 0.98 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        onMouseDown={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            aria-label="Cerrar galería"
                            className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#2DAECC]/25 bg-[#2DAECC]/10 text-white transition-all duration-300 hover:border-[#F5D45D]/50 hover:text-[#F5D45D]"
                            onClick={onClose}
                        >
                            <FiX className="text-xl" />
                        </button>

                        {hasMultipleImages && (
                            <button
                                type="button"
                                aria-label="Imagen anterior"
                                className="absolute left-4 z-20 flex h-11 w-11 items-center justify-center rounded-[8px] border border-[#34BDEB]/35 bg-primary/80 text-white backdrop-blur transition-all duration-300 hover:border-[#F5D45D]/55 hover:text-[#F5D45D]"
                                onClick={goToPrevious}
                            >
                                <FiChevronLeft className="text-2xl" />
                            </button>
                        )}

                        <div className="relative h-full w-full overflow-hidden rounded-md bg-black/20">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={images[activeIndex]}
                                    className="absolute inset-0"
                                    initial={{ opacity: 0, scale: 0.99 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 1.01 }}
                                    transition={{ duration: 0.25, ease: "easeOut" }}
                                >
                                    <Image
                                        src={images[activeIndex]}
                                        alt={project.imageAlt ? `Vista ampliada: ${project.imageAlt}` : `${project.title} - imagen ampliada ${activeIndex + 1}`}
                                        fill
                                        className="object-contain"
                                        sizes="100vw"
                                    />
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {hasMultipleImages && (
                            <button
                                type="button"
                                aria-label="Imagen siguiente"
                                className="absolute right-4 z-20 flex h-11 w-11 items-center justify-center rounded-[8px] border border-[#34BDEB]/35 bg-primary/80 text-white backdrop-blur transition-all duration-300 hover:border-[#F5D45D]/55 hover:text-[#F5D45D]"
                                onClick={goToNext}
                            >
                                <FiChevronRight className="text-2xl" />
                            </button>
                        )}

                        <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#2DAECC]/20 bg-primary/80 px-4 py-2 text-xs text-white/65 backdrop-blur">
                            <span className="font-semibold text-[#F5D45D]">{String(activeIndex + 1).padStart(2, "0")}</span>
                            <span>/</span>
                            <span>{String(images.length).padStart(2, "0")}</span>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    )
}

export default ProjectImageCarousel;
