"use client";

import { BsArrowDownRight } from "react-icons/bs";
import Link from "next/link";
import { motion } from "framer-motion";

const services = [
    {
        num: '01',
        title: 'Data Analytics',
        description: 'Transformo datos en información estratégica mediante análisis exploratorio, interpretación de indicadores y visualización para respaldar la toma de decisiones. 📊',
        href: ""
    },
    {
        num: '02',
        title: 'Data Engineering',
        description: 'Diseño pipelines ETL/ELT, implemento procesos de ingesta incremental y automatizo flujos de datos mediante arquitecturas escalables y confiables. ⚙️',
        href: ""
    },
    {
        num: '03',
        title: 'Business Intelligence',
        description: 'Desarrollo modelos dimensionales y dashboards interactivos en Power BI para transformar datos en indicadores e insights que impulsan decisiones de negocio. 📈',
        href: ""
    },
    {
        num: '04',
        title: 'Data Platforms & AI',
        description: 'Implemento soluciones analíticas en Databricks y Azure, integrando arquitecturas de datos, recursos semánticos y agentes de IA para facilitar la exploración de información mediante lenguaje natural. 🌐',
        href: ""
    },
]


const Services = () => {
    return (
        <section className="min-h-[80vh] flex flex-col justify-center py-12 xl:py-0">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{
                        opacity: 1,
                        transition: { delay: 1.7, duration: 0.4, ease: "easeIn" }
                    }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-[60px] md:gap-[100px]"
                >
                    {services.map((service, index) => {
                        return (
                            <div
                                key={index}
                                className="flex-1 flex flex-col justify-center gap-6 group"
                            >
                                {/* Top */}
                                <div className="w-full flex justify-between items-center">
                                    <div className="text-5xl font-extrabold text-outline text-transparent transition-all duration-500 group-hover:bg-gradient-to-r group-hover:from-[#F0B45C] group-hover:to-[#F5D45D] group-hover:bg-clip-text group-hover:text-transparent">
                                        {service.num}
                                    </div>
                                    <Link
                                        className="w-[70px] h-[70px] rounded-full bg-[linear-gradient(135deg,#2DAECC,#8DE6F4)]
                                        group-hover:bg-[linear-gradient(135deg,#F0B45C,#F5D45D)] transition-all duration-500 flex
                                        justify-center items-center hover:-rotate-45"
                                        href={service.href}
                                    >
                                        <BsArrowDownRight className="text-primary text-3xl"/>
                                    </Link>
                                </div>
                                {/* titulo */}
                                <h2 className="text-[42px] font-bold leading-none text-white transition-all duration-500 group-hover:bg-gradient-to-r group-hover:from-[#F0B45C] group-hover:to-[#F5D45D] group-hover:bg-clip-text group-hover:text-transparent">
                                    {service.title}
                                </h2>
                                {/* descripcion */}
                                <p className="text-white/70">{service.description}</p>
                                {/* Border */}
                                <div className="border-b border-[#2DAECC]/20 w-full group-hover:border-[#F5D45D]/35 transition-colors duration-500"></div>
                            </div>
                        )
                    })}
                </motion.div>
            </div>
        </section>
    )
}

export default Services;
