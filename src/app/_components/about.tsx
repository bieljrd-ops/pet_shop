import Image from "next/image"
import about1img from '../../../public/about-1.png'
import about2img from '../../../public/about-2.png'
import { Check, MapIcon } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"
export function About (){
    return (

        <section className="bg-[#FDF6ec] py-16 ">
            <div className="container px-4 mx-auto ">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
                    data-aos="fade-down-left"
                    data-aos-delay="500"    
                >
                     <div className="relative">   
                    <div className="relative w-full h-[400px] rounded-3xl overflow-hidden">
                    <Image
                        src={about1img}
                        alt="Foto do Cachorro Sobre"
                        fill
                        quality={100}
                        className="object-cover hover:scale-110 duration-300"
                        priority
                        />  
                    </div>
                    <div className="absolute w-40 h-40 right-4 -bottom-8 border-4 overflow-hidden rounded-lg">
                    <Image
                        src={about2img}
                        alt="Foto do Cachorro Sobre 2"
                        fill
                        quality={100}
                        priority
                        />  
                    </div>
                </div>

                <div className="space-y-6 mt-10 " data-aos="fade-up-right">
                    <h2 className="text-4xl font-bold">
                        SOBRE
                    </h2>

                    <p>
                        Lorem Ipsum é um texto fictício e
                         comumente usado como espaço reservado 
                         (placeholder) em design gráfico, editoração 
                         e desenvolvimento web para preencher 
                         o conteúdo visual de um projeto antes que o 
                         texto real seja incluído
                    </p>

                    <ul className="space-y-4">
                        <li className="flex items-center gap-2">
                            <Check className="text-red-500"/>
                            Aberto desde 2006.
                        </li>
                         <li className="flex items-center gap-2">
                            <Check className="text-red-500"/>
                            Equipe com x profissionais.
                        </li>
                         <li className="flex items-center gap-2">
                            <Check className="text-red-500"/>
                            Qualidade é nossa prioridade.
                        </li>
                    </ul>

                   <div className="flex gap-2 ">
                         <a 
                            href={ `https://wa.me/5561996341490?text=Olá vim pelo site e gostaria de mais informações.`}
                            target="_blank"
                        className="bg-[#EB4C3D] text-white flex items-center justify-center w-fit gap-2 py-2 px-3 rounded-md"    
                    >
                            <FaWhatsapp className="w-5 h-5 text-white"/>
                            Contato via WhatsApp
                        </a>

                        <a 
                        href=""
                        className=" text-black flex items-center justify-center w-fit gap-2 py-2 rounded-md"    
                    >
                            <MapIcon className="w-5 h-5 text-black"/>
                         Endereço da Loja
                         </a>

                   </div>
                </div>
                </div>
               

            </div>
        </section>

    )


}