"use client";

import Link from "next/link";
import { usePathname } from "next/navigation.js";

const links = [
    { name: "inicio", path: "/" },
    { name: "servicios", path: "/services" },
    { name: "resumen", path: "/resume" },
    { name: "proyectos", path: "/work" },
    { name: "contacto", path: "/contact" },
]

const Nav = () => {
    const pathname = usePathname();

    return (
        <nav className="flex gap-8">
            {links.map((link) => (
                <Link
                    key={link.name}
                    href={link.path}
                    className={
                        `${pathname === link.path ? "text-[#F5D45D] border-b-2 border-[#2DAECC]" : ""}
                        capitalize font-medium hover:text-[#8DE6F4] transition-all duration-250`
                    }
                >
                    {link.name}
                </Link>
            ))}
        </nav>
    )
}

export default Nav;
