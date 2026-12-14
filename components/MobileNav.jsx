"use client";

import {Sheet, SheetContent, SheetTrigger} from "./ui/sheet.jsx";
import {usePathname} from "next/navigation";
import Link from "next/link";
import {CiMenuFries} from "react-icons/ci";

const links = [
    { name: "inicio", path: "/" },
    { name: "servicios", path: "/services" },
    { name: "resumen", path: "/resume" },
    { name: "proyectos", path: "/work" },
    { name: "contacto", path: "/contact" },
]

const MobileNav = () => {
    const pathname = usePathname();

    return (
        <Sheet>
            <SheetTrigger className="flex justify-center items-center">
                <CiMenuFries className="text-[32px] text-[#8DE6F4]"/>
            </SheetTrigger>

            <SheetContent className="flex flex-col">
            {/* Logo */}
            <div className="mt-32 mb-40 text-center text-2xl">
                <Link href="/">
                    <h1 className="text-4xl font-semibold">
                        Andre <span className="text-[#F5D45D]">.</span>
                    </h1>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex flex-col gap-8 items-center justify-center">
                {links.map((link) => (
                    <Link
                        key={link.name}
                        href={link.path}
                        className={`${pathname === link.path ? "text-[#F5D45D] border-b-2 border-[#2DAECC]" : ""} 
                        capitalize font-medium hover:text-[#8DE6F4] transition-all duration-250`}
                    >
                        {link.name}
                    </Link>
                ))}
            </nav>
            </SheetContent>
        </Sheet>
    )
}

export default MobileNav;
