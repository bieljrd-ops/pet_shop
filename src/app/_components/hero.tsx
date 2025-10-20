import { FaWhatsapp } from "react-icons/fa"
import heroImg from '../../../public/iamgemhero1.jpg'
import catImg from '../../../public/cat-hero.png'
import heroImg2 from '../../../public/imagemhero2.jpg'
import heroImg3 from '../../../public/imagemhero3.jpg'
import bgImg from '../../../public/imagembg.jpg'
import Image from 'next/image'

export function Hero(){
    return(

        <section className="bg-[#250e2c] bg-image text-white relative overflow-hidden">
            
            <div>
                        <Image 
                            src={bgImg}
                            alt='Foto BG'
                            className=" opacity-40 "
                        />
            </div>

            <div>

                <Image 
                    src={heroImg}
                    alt='Foto do Hero.'
                    fill
                    sizes="100vw"
                    priority
                    className="object-cover opacity-60 lg:hidden"    
                />

                <div className="absolute inset-0 bg-black opacity-40 md:hidden">

                </div>

            </div>

            <div className="mx-auto pt-16 pb-16 md:pb-0 px-4 absolute">

                

                <article className="grid grid-cols-1 lg:grid-cols-2 gap-8  ">

                    

                    <div className="space-y-6">
                        
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-10 "
                            data-aos="fade-down"
                        >

                            Teste Landing Page de Alta Conversão!
                     
                        </h1>

                        <p className="lg:text-lg " data-aos="fade-right">

                            Lorem Ipsum é um texto fictício e 
                            comumente usado como espaço reservado
                            (placeholder) em design gráfico, 
                            editoração e desenvolvimento web para 
                            preencher o conteúdo visual de um projeto 
                            antes que o texto real seja incluído

                        </p>

                        
                        <a href={ 'https://wa.me/5561996341490?text=Olá vim pelo site e gostaria de mais informações.'}
                            target="_blank"
                            className="bg-green-500 px-5 py-2 
                                rounded-md font-semibold flex items-center
                                 w-fit gap-2"
                                 data-aos="fade-up-right"
                                 data-aos-delay="500"
                        >
                            
                            <FaWhatsapp className="w-5 h-5" />
                            Contato Via WhatsApp
                       
                        </a>

                         <div className="mt-8" data-aos="fade-up-right" data-aos-delay="400">
                            <p className="text-sm mb-4">
                                <b className="bg-black text-white px-2 py-1 rounded-md">5%</b> de desconto na primeira compra.
                            </p>
                            <div className="flex mt-4">
                                <div className="w-32 hidden lg:block">
                                    <Image 
                                        src={catImg}
                                        alt='Foto Gato'
                                        quality={100}
                                        className="object-fill"
                                     />
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className="hidden md:block h-full relative">

                        <Image src={heroImg}
                        alt='Foto do dog'
                        className="object-contain"
                        fill
                        sizes="(max-width: 768px) 0vw 50vw"
                        quality={100}
                        priority />

                    </div>

                </article>

            </div>
        
        </section>
    )
}