"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import {
    FiChevronLeft,
    FiChevronRight,
    FiX,
    FiZoomIn,
    FiZoomOut,
} from "react-icons/fi";

const CertificateViewer = ({ course, onClose }) => {
    const certificates = course?.certificates ?? [];
    const [activeIndex, setActiveIndex] = useState(0);
    const [isZoomed, setIsZoomed] = useState(false);
    const [zoomDimensions, setZoomDimensions] = useState(null);
    const imageRef = useRef(null);
    const activeCertificate = certificates[activeIndex];

    useEffect(() => {
        setActiveIndex(0);
        setIsZoomed(false);
        setZoomDimensions(null);
    }, [course]);

    if (!activeCertificate) {
        return null;
    }

    const navigate = (direction) => {
        setActiveIndex((index) => (
            index + direction + certificates.length
        ) % certificates.length);
        setIsZoomed(false);
        setZoomDimensions(null);
    };

    const toggleZoom = () => {
        if (isZoomed) {
            setIsZoomed(false);
            setZoomDimensions(null);
            return;
        }

        if (needsExplicitZoomWidth) {
            const bounds = imageRef.current?.getBoundingClientRect();
            if (bounds) {
                setZoomDimensions({ width: bounds.width, height: bounds.height });
            }
        }
        setIsZoomed(true);
    };

    const handleKeyDown = (event) => {
        if (certificates.length < 2) {
            return;
        }

        if (event.key === "ArrowRight") {
            event.preventDefault();
            navigate(1);
        } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            navigate(-1);
        }
    };

    const needsExplicitZoomWidth = activeCertificate.forceExplicitZoomWidth
        ?? activeCertificate.src.width < 1000;
    const imageScale = isZoomed && !needsExplicitZoomWidth ? 1.5 : 1;
    const imageWidth = Math.round(activeCertificate.src.width * imageScale);
    const imageHeight = Math.round(activeCertificate.src.height * imageScale);
    const counter = `${String(activeIndex + 1).padStart(2, "0")} / ${String(certificates.length).padStart(2, "0")}`;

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
                    className="fixed left-1/2 top-1/2 z-[101] flex h-[92dvh] max-h-[900px] w-[min(96vw,1400px)] -translate-x-1/2 -translate-y-1/2 flex-col rounded-xl border border-[#34BDEB]/25 bg-[#11151c] p-3 shadow-[0_24px_90px_rgba(0,0,0,0.75)] focus:outline-none sm:p-5"
                    onKeyDown={handleKeyDown}
                >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
                        <div className="min-w-0 flex-1">
                            <Dialog.Title className="truncate text-base font-semibold text-white sm:text-lg">
                                {course.company}
                            </Dialog.Title>
                            <Dialog.Description className="sr-only">
                                Visor de certificados. Usa las flechas izquierda y derecha para navegar, y el botón de zoom para ampliar la imagen.
                            </Dialog.Description>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                            {certificates.length > 1 && (
                                <button
                                    type="button"
                                    aria-label="Certificado anterior"
                                    onClick={() => navigate(-1)}
                                    className="rounded-lg border border-white/10 p-2 text-white/75 transition-colors hover:border-[#34BDEB]/50 hover:text-[#8DE6F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D45D]"
                                >
                                    <FiChevronLeft aria-hidden="true" className="h-5 w-5" />
                                </button>
                            )}
                            <span
                                aria-live="polite"
                                aria-atomic="true"
                                className="min-w-[68px] text-center text-sm font-semibold tabular-nums text-[#8DE6F4]"
                            >
                                {counter}
                            </span>
                            {certificates.length > 1 && (
                                <button
                                    type="button"
                                    aria-label="Siguiente certificado"
                                    onClick={() => navigate(1)}
                                    className="rounded-lg border border-white/10 p-2 text-white/75 transition-colors hover:border-[#34BDEB]/50 hover:text-[#8DE6F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D45D]"
                                >
                                    <FiChevronRight aria-hidden="true" className="h-5 w-5" />
                                </button>
                            )}
                            <button
                                type="button"
                                aria-label={isZoomed ? "Reducir certificado" : "Ampliar certificado"}
                                aria-pressed={isZoomed}
                                onClick={toggleZoom}
                                className="rounded-lg border border-white/10 p-2 text-white/75 transition-colors hover:border-[#F5D45D]/50 hover:text-[#F5D45D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D45D]"
                            >
                                {isZoomed
                                    ? <FiZoomOut aria-hidden="true" className="h-5 w-5" />
                                    : <FiZoomIn aria-hidden="true" className="h-5 w-5" />}
                            </button>
                            <Dialog.Close asChild>
                                <button
                                    type="button"
                                    aria-label="Cerrar visor de certificados"
                                    className="rounded-lg border border-white/10 p-2 text-white/75 transition-colors hover:border-[#F5D45D]/50 hover:text-[#F5D45D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D45D]"
                                >
                                    <FiX aria-hidden="true" className="h-5 w-5" />
                                </button>
                            </Dialog.Close>
                        </div>
                    </div>

                    <div className="min-h-0 flex-1 overflow-auto rounded-lg border border-white/10 bg-[#080b11]">
                        <div className={`flex items-center justify-center p-2 sm:p-4 ${isZoomed ? "min-h-max min-w-max" : "min-h-full min-w-full"}`}>
                            <Image
                                src={activeCertificate.src}
                                alt={activeCertificate.alt}
                                width={imageWidth}
                                height={imageHeight}
                                ref={imageRef}
                                style={isZoomed && needsExplicitZoomWidth
                                    ? {
                                        width: `${(zoomDimensions?.width ?? activeCertificate.src.width) * 1.5}px`,
                                        height: `${(zoomDimensions?.height ?? activeCertificate.src.height) * 1.5}px`,
                                        maxWidth: "none",
                                        maxHeight: "none",
                                    }
                                    : undefined}
                                unoptimized={activeCertificate.unoptimized}
                                sizes={isZoomed
                                    ? "(max-width: 768px) 150vw, 1500px"
                                    : "(max-width: 768px) 96vw, 1280px"}
                                loading="eager"
                                draggable="false"
                                className={isZoomed
                                    ? `block h-auto w-auto max-h-none max-w-none object-contain ${needsExplicitZoomWidth ? "shrink-0" : ""}`
                                    : "block h-auto w-full max-h-[calc(92dvh-180px)] max-w-full object-contain"}
                            />
                        </div>
                    </div>

                    <p className="pt-3 text-center text-xs text-white/45">
                        {certificates.length > 1 && "Usa ← y → para navegar · "}
                        Escape para cerrar · Amplía la imagen para leer sus detalles
                    </p>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
};

export default CertificateViewer;
