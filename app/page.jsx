
import { Button } from "../components/ui/button";
import { FiDownload } from "react-icons/fi";
import Social from "../components/Social.jsx";
import Photo from "../components/Photo.jsx";
import Stats from "../components/Stats.jsx";

export default function Home() {
  return (
      <section className="h-full">
          <div className="container mx-auto h-full">
              <div className="flex flex-col xl:flex-row items-center justify-between
                   xl:pt-8 xl:pb-24">

                  {/* text */}
                  <div className="text-center xl:text-left order-2 xl:order-none">
                      <span className="text-[1.385rem] bg-gradient-to-r from-[#299AD4] to-[#34BDEB] bg-clip-text text-transparent">Software Developer</span>
                      <h1 className="h1 mb-6 font-bold [word-spacing:-23px]">
                            Hola soy<br/> 
                            <span className="font-extrabold bg-gradient-to-r from-[#299AD4] to-[#34BDEB] bg-clip-text text-transparent">
                                Luis Jiménez
                            </span>
                      </h1>
                      <p className="max-w-[500px] mb-9 text-white/80">
                          Ingeniero de Software y Analista de Datos, enfocado en ingeniería de datos, automatización de procesos y soluciones de Business Intelligence.
                      </p>

                      {/* buttons and socials */}
                      <div className="flex flex-col xl:flex-row items-center gap-9">
                            <a
                                href={process.env.NEXT_PUBLIC_CV_URL}
                                download
                            >
                                <Button
                                    variant="outline"
                                    size="lg"
                                    className="uppercase flex items-center gap-2 rounded-[10px] text-white
                                    bg-[linear-gradient(135deg,rgba(41,154,212,0.92),rgba(52,189,235,0.96))]
                                    hover:border-[#F5D45D]/60 hover:bg-[linear-gradient(135deg,#F0B45C,#F5D45D)] hover:text-primary hover:-translate-y-[1px]
                                    transition-all duration-500 shadow-[0_12px_30px_rgba(41,154,212,0.22)] hover:shadow-[0_14px_34px_rgba(245,212,93,0.2)]"
                                >
                                    <span className="font-[800] text-[16px]">Descargar CV</span>
                                    <FiDownload className="text-xl w-6 h-6" />
                                </Button>
                            </a>
                            <div className="mb-8 xl:mb-0">
                                <Social
                                    containerStyles="flex gap-5"
                                    iconStyles="w-11 h-11 border border-[#34BDEB]/35 rounded-[10px]
                                    flex justify-center items-center text-white text-base bg-[linear-gradient(135deg,rgba(41,154,212,0.92),rgba(52,189,235,0.96))]
                                    hover:border-[#F5D45D]/60 hover:bg-[linear-gradient(135deg,#F0B45C,#F5D45D)] hover:text-primary hover:-translate-y-[1px]
                                    hover:transition-all duration-500 shadow-[0_12px_30px_rgba(41,154,212,0.22)] hover:shadow-[0_14px_34px_rgba(245,212,93,0.2)]"
                                />
                      </div>
                  </div>
                  </div>

                  {/* imagen */}
                  <div className="order-1 xl:order-none mb-8 xl:mb-0">
                      <Photo />
                  </div>
                  </div>
              </div>

          <Stats />
      </section>
  );
}
