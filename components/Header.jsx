import Link from "next/link";
import { Button } from "./ui/button";
import Nav from "../components/Nav.jsx";
import MobileNav from "../components/MobileNav.jsx";
import Image from "next/image";

const Header = () => {

    return (
        <header className="py-8 xl:py-12 text-white">
            <div className="container mx-auto flex items-center justify-between ">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3">
                    <Image src="/assets/icono.png" alt="AndreDev" width="45" height="45"/>
                    <h1 className="text-3xl font-semibold">
                        AndreDev <span className="text-[#F5D45D]">.</span>
                    </h1>
                </Link>

                {/* Navigation y botón de contactarme */}
                <div className="hidden xl:flex items-center gap-8">
                    <Nav />
                    <Link href="/contact">
                        <Button
                            className="rounded-[10px] text-white
                            bg-[linear-gradient(135deg,rgba(41,154,212,0.92),rgba(52,189,235,0.96))]
                            hover:border-[#F5D45D]/60 hover:bg-[linear-gradient(135deg,#F0B45C,#F5D45D)] hover:text-primary hover:-translate-y-[1px]
                            transition-all duration-500 shadow-[0_12px_30px_rgba(41,154,212,0.22)] hover:shadow-[0_14px_34px_rgba(245,212,93,0.2)]"
                        >
                            Contactarme
                        </Button>
                    </Link>
                </div>

                {/* Mobile Navigation */}
                <div className="xl:hidden">
                    <MobileNav />
                </div>
            </div>
        </header>
    );
}

export default Header;
