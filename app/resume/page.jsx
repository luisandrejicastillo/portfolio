'use client';

import { useState } from "react";
import {
    FaHtml5,
    FaCss3,
    FaJs,
    FaReact,
    FaNodeJs,
    FaFigma
} from "react-icons/fa";

import PowerBIIcon from "../../components/icons/PowerBIIcon";
import { RiSupabaseFill } from "react-icons/ri";
import { SiClaudecode } from "react-icons/si";
import { TbBrandDatabricks } from "react-icons/tb";
import { PiMicrosoftExcelLogoFill } from "react-icons/pi";
import { SiOpenaigym } from "react-icons/si";
import { DiMsqlServer } from "react-icons/di";
import { VscAzure, VscPython } from "react-icons/vsc";

import { SiTailwindcss, SiNextdotjs } from "react-icons/si";

import { Tabs, TabsList, TabsContent, TabsTrigger } from "../../components/ui/tabs";

import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "../../components/ui/tooltip";

import { ScrollArea } from "../../components/ui/scroll-area";
import CertificateViewer from "../../components/resume/CertificateViewer";
import { FiZoomIn } from "react-icons/fi";

import { motion } from "framer-motion";

import sqlModelamientoCertificate from "../../components/resources/certificates/sql-modelamiento-datos.png";
import transactSqlCertificate from "../../components/resources/certificates/transact-sql-advanced-SQL.png";
import pythonAnalysisCertificate from "../../components/resources/certificates/python-analisis-datos.png";
import statisticsCertificate from "../../components/resources/certificates/estadistica-descriptiva-e-inferencial-con-python.png";
import excelPowerBiCertificate from "../../components/resources/certificates/Análisis de datos con Microsoft Excel y Power BI.png";
import sqlDataModelingCertificate from "../../components/resources/certificates/sql-y-modelamiento-de-datos.png";
import azureDataAnalystCertificate from "../../components/resources/certificates/azure-data-analyst.png";
import awsDataAnalystCertificate from "../../components/resources/certificates/aws-data-analyst.png";
import powerBiCertificate from "../../components/resources/certificates/power-bi.png";

// Acerca de mi
const acerca = {
    title: "Acerca de mi",
    description: "Apasionado por la tecnología, la Ingeniería de Datos y el análisis de información. Actualmente me especializo en el desarrollo de soluciones de datos utilizando Azure, Databricks, Spark, SQL y Power BI, creando pipelines ETL, modelos de datos y dashboards que apoyan la toma de decisiones. 🚀",
    info: [
        {
            fieldName: "Nombre",
            fieldValue: "Luis Jiménez"
        },
        {
            fieldName: "Teléfono",
            fieldValue: "(+01) 6592300"
        },
        {
            fieldName: "Experiencia",
            fieldValue: "1+ Años"
        },
        {
            fieldName: "Nacionalidad", 
            fieldValue: "Perú"
        },
        {
            fieldName: "Gmail",
            fieldValue: "andre.ac679"
        },
        // {
        //     fieldName: "Lenguajes",
        //     fieldValue: "Ingles, Español"
        // }
    ]
}

// Experiencia
const aprendizaje = {
    icon: "/assets/resume/badge.svg",
    title: "Mi Trayectoria de Aprendizaje",
    description: "Apasionado por el análisis de datos y el desarrollo de soluciones tecnológicas. " +
        "En constante aprendizaje de herramientas de Data Analytics, Ingeniería de Datos y Business Intelligence " +
        "para transformar información en decisiones estratégicas. 📊",
    items: [
        {
            company: "SQL y Modelamiento de datos - SQL Server 2016",
            position: "CIBERTEC - Alberto B.",
            duration: "Noviembre 2018 • 48 horas",
            certificates: [
                {
                    src: sqlDataModelingCertificate,
                    alt: "Certificado Modelamiento de Datos con SQL - Data Science Research Peru",
                    forceExplicitZoomWidth: true,
                },
            ],
        },
        {
            company: "Transact SQL Advanced SQL Server 2016",
            position: "CIBERTEC - Alberto B.",
            duration: "Febrero 2019 • 36 horas",
            certificates: [
                {
                    src: transactSqlCertificate,
                    alt: "Certificado CIBERTEC: Transact-SQL Advanced SQL Server 2016",
                    forceExplicitZoomWidth: true,
                },
            ],
        },
        {
            company: "Python para Análisis de Datos",
            position: "Data Science Research Peru - Bernick L.",
            duration: "Marzo 2026 • 40 horas",
            certificates: [
                {
                    src: pythonAnalysisCertificate,
                    alt: "Certificado Python para el Análisis de Datos - Data Science Research Peru",
                },
            ],
        },
        {
            company: "Estadistica Descriptiva e Inferencial con Python",
            position: "Data Science Research Peru - Ernesto P.",
            duration: "Abril 2026 • 32 horas",
            certificates: [
                {
                    src: statisticsCertificate,
                    alt: "Certificado Estadistica Descriptiva e Inferencial con Python - Data Science Research Peru",
                },
            ],
        },
        {
            company: "Análisis de datos con Microsoft Excel y Power BI",
            position: "Udemy - Juan H.",
            duration: "Mayo 2026 • 34 horas",
            certificates: [
                {
                    src: excelPowerBiCertificate,
                    alt: "Certificado de Análisis de datos con Microsoft Excel y Power BI - Udemy",
                    unoptimized: true,
                },
            ],
        },
        {
            company: "Modelamiento de datos con SQL Server",
            position: "Data Science Research Peru - Kevin R.",
            duration: "Mayo 2026 • 40 horas",
            certificates: [
                {
                    src: sqlModelamientoCertificate,
                    alt: "Certificado CIBERTEC: SQL y Modelamiento de datos - SQL Server 2016",
                },
            ],
        },
        {
            company: "Azure Data Analyst",
            position: "Data Science Research Peru - Jerson B.",
            duration: "Junio 2026 • 32 horas",
            certificates: [
                {
                    src: azureDataAnalystCertificate,
                    alt: "Certificado Azure Data Analyst - Data Science Research Peru",
                },
            ],
        },
        {
            company: "AWS Data Analyst",
            position: "Data Science Research Peru - Roberto L.",
            duration: "Julio 2026 • 32 horas",
            certificates: [
                {
                    src: awsDataAnalystCertificate,
                    alt: "Certificado AWS Data Analyst - Data Science Research Peru",
                },
            ],
        },
        {
            company: "Power BI",
            position: "Data Science Research Peru - Telvy P.",
            duration: "Noviembre 2026 • 45 horas",
            certificates: [
                {
                    src: powerBiCertificate,
                    alt: "Certificado Power BI - Data Science Research Peru",
                },
            ],
        },
        {
            company: "AI Data Analyst",
            position: "Data Science Research Peru",
            duration: "450 horas",
            specialization: true,
            certificates: [],
        },
        
    ]
}

// Skills data
const skills = {
    title: "Mis Skills",
    description: "Profesional orientado al Análisis e Ingeniería de Datos, con conocimientos en el ecosistema Microsoft Azure. He desarrollado proyectos aplicados que incluyen pipelines ETL, arquitecturas Medallion, procesamiento de datos con Spark y Databricks, y dashboards interactivos con Power BI. 🚀",
    skillList: [
        {
            icon: <VscAzure />,
            name: "Azure"
        },
        {
            icon: <DiMsqlServer />,
            name: "SQL Server"
        },
        {
            icon: <SiOpenaigym />,
            name: "Codex IA"
        },
        // {
        //     icon: <RiSupabaseFill />,
        //     name: "Supabase"
        // },
        {
            icon: <PiMicrosoftExcelLogoFill />,
            name: "Excel"
        },
        {
            icon: <PowerBIIcon size={45} />,
            name: "Power BI"
        },
        {
            icon: <TbBrandDatabricks />,
            name: "DataBricks"
        },
        {
            icon: <SiClaudecode />,
            name: "Claudecode IA"
        },
        {
            icon: <VscPython />,
            name: "Python"
        },
    ]
}

const Resume = () => {
    const [selectedCourse, setSelectedCourse] = useState(null);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{
                opacity: 1,
                transition: { delay: 1.8, duration: 0.4, ease: "easeIn" }
            }}
            className="min-h-[80vh] flex items-center justify-center py-12 xl:py-0"
        >
            <div className="container mx-auto">
                <Tabs
                    defaultValue="aprendizaje"
                    className="flex flex-col xl:flex-row gap-[60px]"
                >
                    <TabsList
                        className="flex flex-col w-full max-w-[380px] mx-auto xl:mx-0 gap-6"
                    >
                        <TabsTrigger value="aprendizaje">Aprendizaje</TabsTrigger>
                        <TabsTrigger value="Skills">Skills</TabsTrigger>
                        <TabsTrigger value="Acerca">Acerca de mi</TabsTrigger>
                    </TabsList>

                    {/* Contenido */}
                    <div className="min-h-[70vh] w-full">

                        <TabsContent
                            value="aprendizaje"
                            className="w-full"
                        >
                            {/* Aprendizaje */}
                            <div className="flex flex-col gap-[30px] text-center xl:text-left">
                                <h3 className="text-4xl font-bold">{aprendizaje.title}</h3>
                                <p className="max-w-[700px] text-white/60 mx-auto xl:mx-0">
                                    {aprendizaje.description}
                                </p>

                                <ScrollArea className="h-[400px]">
                                    <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px] p-2">
                                        {aprendizaje.items.map((item) => {
                                            const hasCertificate = item.certificates.length > 0;
                                            const Card = hasCertificate ? "button" : "div";
                                            const cardClasses = [
                                                "group relative flex h-[184px] w-full flex-col items-center justify-center gap-1 overflow-hidden rounded-xl border px-8 py-6 text-center transition-all duration-300 xl:text-left",
                                                item.specialization
                                                    ? "border-transparent bg-[linear-gradient(135deg,rgba(45,174,204,0.14),rgba(35,35,41,0.98))] shadow-[0_16px_38px_rgba(0,0,0,0.2)] hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(45,174,204,0.2)]"
                                                    : "border-[#2DAECC]/15 bg-[linear-gradient(135deg,rgba(45,174,204,0.08),rgba(35,35,41,0.96))] shadow-[0_16px_38px_rgba(0,0,0,0.16)]",
                                                hasCertificate
                                                    ? "cursor-pointer hover:-translate-y-1 hover:border-[#F5D45D]/45 hover:shadow-[0_20px_48px_rgba(45,174,204,0.16),0_0_24px_rgba(245,212,93,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D45D]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                                                    : "cursor-default",
                                            ].join(" ");

                                            return (
                                                <li
                                                    key={item.company}
                                                    className={item.specialization
                                                        ? "rounded-xl bg-gradient-to-br from-[#34BDEB]/65 via-[#2DAECC]/35 to-[#F5D45D]/65 p-px"
                                                        : undefined}
                                                >
                                                    <Card
                                                        className={cardClasses}
                                                        {...(hasCertificate
                                                            ? {
                                                                type: "button",
                                                                "aria-label": `Ver certificado de ${item.company}`,
                                                                onClick: () => setSelectedCourse(item),
                                                            }
                                                            : {})}
                                                    >
                                                        {hasCertificate && (
                                                            <span
                                                                aria-hidden="true"
                                                                className="absolute right-4 top-4 rounded-full border border-[#34BDEB]/25 bg-[#181C24]/75 p-1.5 text-[#8DE6F4]/75 transition-colors group-hover:border-[#F5D45D]/40 group-hover:text-[#F5D45D]"
                                                            >
                                                                <FiZoomIn className="h-4 w-4" />
                                                            </span>
                                                        )}
                                                        {item.specialization && (
                                                            <span className="rounded-full border border-[#F5D45D]/30 bg-[#F5D45D]/10 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-[#F5D45D]">
                                                                ESPECIALIZACIÓN
                                                            </span>
                                                        )}
                                                        <span className="text-sm text-[#F5D45D]">{item.duration}</span>
                                                        <h3 className={item.specialization
                                                            ? "max-w-[300px] text-2xl font-extrabold bg-gradient-to-r from-[#8DE6F4] to-[#F5D45D] bg-clip-text text-transparent xl:text-[28px]"
                                                            : "text-xl max-w-[260px] min-h-[60px]"}
                                                        >
                                                            {item.specialization ? item.company : item.position}
                                                        </h3>
                                                        <div className="flex items-center gap-3">
                                                            <span className="h-[6px] w-[6px] rounded-full bg-[#2DAECC] shadow-[0_0_12px_rgba(45,174,204,0.35)]" />
                                                            <p className={item.specialization ? "text-xs text-white/65" : "text-white/60"}>
                                                                {item.specialization ? item.position : item.company}
                                                            </p>
                                                        </div>
                                                        {item.specialization && (
                                                            <span className="text-xs font-medium text-white/45">
                                                                Certificado pendiente
                                                            </span>
                                                        )}
                                                    </Card>
                                                </li>
                                            )
                                        })}
                                    </ul>
                                </ScrollArea>
                            </div>
                        </TabsContent>

                        {selectedCourse && (
                            <CertificateViewer
                                course={selectedCourse}
                                onClose={() => setSelectedCourse(null)}
                            />
                        )}

                        <TabsContent
                            value="Skills"
                            className="w-full"
                        >
                            {/* Skills */}
                            <div className="flex flex-col gap-[30px]">

                                <div className="flex flex-col gap-[30px] text-center xl:text-left">
                                    <h3 className="text-4xl font-bold">{skills.title}</h3>
                                    <p className="max-w-[700px] text-white/60 mx-auto xl:mx-0">
                                        {skills.description}
                                    </p>
                                </div>

                                <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:gap-[30px] gap-4">
                                    {skills.skillList.map((skill, index) => {
                                        return (
                                            <li key={index}>
                                                <TooltipProvider delayDuration={100}>
                                                    <Tooltip>
                                                        <TooltipTrigger
                                                            className="w-full h-[150px] bg-[#232329] rounded-xl flex
                                                            justify-center items-center group border border-[#2DAECC]/15 shadow-[0_16px_38px_rgba(0,0,0,0.14)]"
                                                        >
                                                            <div className="text-6xl group-hover:text-[#F5D45D]
                                                            transition-all duration-300">
                                                                {skill.icon}
                                                            </div>
                                                        </TooltipTrigger>
                                                        <TooltipContent>
                                                            <p className="capitalize">{skill.name}</p>
                                                        </TooltipContent>
                                                    </Tooltip>
                                                </TooltipProvider>
                                            </li>
                                        )
                                    })}
                                </ul>
                            </div>
                        </TabsContent>

                        <TabsContent
                            value="Acerca"
                            className="w-full text-center xl:text-left"
                        >
                            <div className="flex flex-col gap-[30px]">
                                <h3 className="text-4xl font-bold">{acerca.title}</h3>
                                <p className="max-w-[700px] text-white/60 mx-auto xl:mx-0">
                                    {acerca.description}
                                </p>
                                <ul className="grid grid-cols-1 xl:grid-cols-2 gap-y-6 max-w-[620px]
                                mx-auto xl:mx-0">
                                    {acerca.info.map((item, index) => {
                                        return (
                                            <li
                                                key={index}
                                                className="flex items-center justify-center xl:justify-start
                                                gap-4"
                                            >
                                                <span className="text-white/60">{item.fieldName}</span>
                                                <span className="text-xl">{item.fieldValue}</span>
                                            </li>
                                        )
                                    })}
                                </ul>
                            </div>
                        </TabsContent>

                    </div>

                </Tabs>
            </div>
        </motion.div>
    )
}

export default Resume
