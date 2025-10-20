"use client"

import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight, Scissors, Syringe, CarTaxiFront, Hotel, Clock } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'

const services = [
    {
        title: "Banho & Tosa",
        description:"Inclui banho com produtos específicos para o tipo de pelagem e pele do animal, corte de unhas, limpeza das orelhas e tosas apersonalizada (higiênica ou estilzada).",
        duration:"1h",
        price:"$50",
        icon:<Scissors />,
        linkText:"Olá, vi o site sobre Banho e tosa e fostaria de mais informações.",
    },

    {
        title:"Consulta Veterinária",
        description:"Oferece atendimento clínico básico ou especializado para cuidar da saúde do animal. Inclui diagnóstico de doenças, aplicação de vacinas obrigatórias.",
        duration:"1h",
        price:"$45",
        icon:<Syringe />,
        linkText:"Olá, vi no site sobre Consulta veterinária e gostaria de mais informações."

    },

    {
        title:"Táxi Pet",
        description:"Serviço de transporte para levar e buscar os pets no petshop, clínicas veterinárias ou outros locais. Ideal para tutors que não tem tempo ou transporte adequado para locomover os animais.",
        duration:"2h",
        price:"$80",
        icon:<CarTaxiFront />,
        linkText:"Olá, vi no site sobre Táxi Pet e gostaria de mais informações. "

    },

    {
        title:"Hotel para pets",
        description:"Serviço de hospedagem para animais de estimação, ideal para quando os tutores recisam viajar ou se ausentar por alguns dias. Os pets ficam acomodados em espaços seguros e confortáveis.",
        duration:"1h",
        price:"$60",
        icon:<Hotel />,
        linkText:"Olá, vi no site sobre Hotel para pets e gostaria de mais informações."
    },
]

export function Services(){
    const [emblaRef, emblaApi] = useEmblaCarousel ({
        loop: false,
        align: "start",
        slidesToScroll: 1,
        breakpoints:{
            "min-width: 768px": { slidesToScroll: 3 }
        }
    })

    function scrollPrev(){
        emblaApi?.scrollPrev();
    }
    
    function scrollNext(){
      emblaApi?.scrollNext();  
    }

    return(
        <section className="bg-white py-16">
            <div className="container mx-auto px-4" data-aos="fade-up">
                <div>
                    <h2 className="text-4xl font-bold mb-12">Serviços</h2>
                </div>
                <div className="relative">
                    <div className='overflow-hidden' ref={emblaRef}>
                        <div className='flex'>
                            {services.map((item, index) => (
                                <div key={index} className='flex-[0_0_100%] min-w-0 md:flex-[0_0_calc(100%/3)] px-3'>
                                   
                                    <article className="bg-[#1e293b] text-white rounded-2xl p-6 space-y-4 h-full flex flex-col">
                                        
                                        <div className='flex-1 flex items-start justify-between'>
                                            
                                            <div className='flex gap-3 '>
                                                <span className="text-3xl">{item.icon}</span>
                                                <div>
                                                   <h3 className='font-bold text-xl my-1 '>{item.title}</h3>
                                                   <p className='text-gray-400 text-sm select-none'>
                                                        {item.description}
                                                   </p>
                                                </div>
                                            
                                            </div>
                                        
                                        </div>

                                        <div className='borter-t border-gray-700 pt-4 flex items-center justify-between'>
                                            <div className='flex items-center gap-2 text-sm'>
                                                <Clock className='w-4 h-4'/>
                                                <span>{item.duration}</span>
                                            </div>

                                            <a href={ `https://wa.me/5561996341490?text=Olá vim pelo site e gostaria de mais informações sobre ${item.title}.`}
                                                target="_blank"
                                                className='flex items-center justify-center gap-2 hover:bg-green-500 rounded-md px-4 py-3 duration-300'>

                                             Entrar em Contato
                                             <FaWhatsapp className='w-5 h-5'/>   
                                            
                                            </a>    

                                        </div>
                                   
                                    </article>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button className=' bg-white flex items-center justify-center rounded-full shadow-lg w-10 h-10 absolute left-1  -translate-y-1/2 -traslate-x-1/2 top-1/2 z-10'
                            onClick={scrollPrev}        
                    >
                        <ChevronLeft 
                            className='w-6 h-6 text-gray-600'
                        />
                    </button>

                    <button className=' bg-white flex items-center justify-center rounded-full shadow-lg w-10 h-10 absolute right-0 -translate-y-1/2 -traslate-x-1/2 top-1/2 z-10'
                            onClick={scrollNext}        
                    >
                        <ChevronRight
                            className='w-6 h-6 text-gray-600'
                        />
                    </button>

                </div>
            </div>
        </section>
    )
}