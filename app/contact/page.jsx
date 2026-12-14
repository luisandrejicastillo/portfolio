
"use client";

import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
    SelectGroup
} from "../../components/ui/select";

import { motion } from "framer-motion";

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const info = [
    {
        icon: <FaPhoneAlt />,
        title: "Telefono",
        description: "+51 951321378",
    },
    {
        icon: <FaEnvelope />,
        title: "Email",
        description: "andre.ac679@gmail.com",
    },
    {
        icon: <FaMapMarkerAlt />,
        title: "Dirección",
        description: "San Martin de Porres, Lima, Perú",
    },
];

const Contact = () => {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{
                opacity: 1,
                transition: { delay: 2.0, duration: 0.4, ease: "easeIn" }
            }}
            className="py-1"
        >
            <div className="container mx-auto">
                <div className="flex flex-col xl:flex-row gap-[20px]">

                    {/*  Formulario  */}
                    <div className="xl:w-[54%] order-2 xl:order-none">
                        <form className="flex flex-col gap-6 p-10 bg-[linear-gradient(145deg,rgba(39,39,44,0.98),rgba(45,174,204,0.06),rgba(245,212,93,0.025))] rounded-xl shadow-[0_24px_70px_rgba(0,0,0,0.24)]">
                            <h3 className="text-4xl font-extrabold bg-gradient-to-r from-[#299AD4] to-[#34BDEB] bg-clip-text text-transparent">Vamos a trabajar juntos</h3>
                            <p className="text-white/60">
                                Si buscas optimizar procesos y automatizar flujos de información, estoy aquí 
                                para ayudarte. Como Analista de Datos e Ingeniero de Software, desarrollo 
                                soluciones estratégicas mediante ETL y dashboards interactivos.
                            </p>
                            {/*  input  */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input className="border-transparent focus:border-[#2DAECC]/60" type="firstname" placeholder="Nombre" />
                                <Input className="border-transparent focus:border-[#2DAECC]/60" type="lastname" placeholder="Apellidos" />
                                <Input className="border-transparent focus:border-[#2DAECC]/60" type="email" placeholder="Email address" />
                                <Input className="border-transparent focus:border-[#2DAECC]/60" type="phone" placeholder="Phone number" />
                            </div>
                            {/*  Select  */}
                            <Select>
                                <SelectTrigger className="w-full border-transparent focus:border-[#2DAECC]/60">
                                    <SelectValue placeholder="Seleccione un servicio" />
                                </SelectTrigger>
                                <SelectContent >
                                    <SelectGroup>
                                        <SelectItem value="DataAnalytics" >Data Analytics</SelectItem>
                                        <SelectItem value="Ingenieria de datos" >Ingenieria de Datos</SelectItem>
                                        <SelectItem value="DataPlatforms" >Data Platforms</SelectItem>
                                        <SelectItem value="BI" >Business Intelligence</SelectItem>
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                            {/*  Textarea  */}
                            <Textarea
                                className="h-[160px] border-transparent focus-visible:ring-[#2DAECC]/60"
                                placeholder="Describe tu proyecto"
                            />
                            {/*  Button  */}
                            <Button
                                size="md"
                                className="max-w-40 rounded-[10px] text-white
                                bg-[linear-gradient(135deg,rgba(41,154,212,0.92),rgba(52,189,235,0.96))]
                                hover:border-[#F5D45D]/60 hover:bg-[linear-gradient(135deg,#F0B45C,#F5D45D)] hover:text-primary hover:-translate-y-[1px]
                                transition-all duration-500 shadow-[0_12px_30px_rgba(41,154,212,0.22)] hover:shadow-[0_14px_34px_rgba(245,212,93,0.2)]"
                            >
                                Enviar
                            </Button>
                        </form>
                    </div>

                    {/*  Info  */}
                    <div className="flex-1 flex items-center xl:justify-end order-1 xl:order-none mb-8 xl:mb-0">
                        <ul className="flex flex-col gap-10">
                            {info.map((item, index) => {
                                return (
                                    <li key={index} className="flex items-center gap-6">
                                        <div className="w-[52px] h-[52px] xl:w-[72px] xl:h-[72px] bg-[#2DAECC]/10 text-[#8DE6F4]
                                            rounded-md flex items-center justify-center shadow-[0_0_24px_rgba(45,174,204,0.09)]">
                                            <div>{item.icon}</div>
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-white/60">{item.title}</p>
                                            <h3 className="text-xl">{item.description}</h3>
                                        </div>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                </div>
            </div>
        </motion.section>
    )
}

export default Contact;
