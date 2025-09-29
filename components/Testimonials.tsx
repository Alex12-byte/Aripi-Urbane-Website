import React, { useState, useEffect, useRef } from 'react';

const testimonials = [
    {
        quote: "Implicarea la Aripi-Urbane mi-a arătat ce înseamnă cu adevărat puterea comunității. Fiecare proiect la care am participat a adus o schimbare vizibilă și pozitivă în orașul nostru.",
        name: "Andreea Popescu",
        role: "Voluntar",
        avatar: "https://i.pravatar.cc/150?img=1"
    },
    {
        quote: "Colaborarea cu Aripi-Urbane a fost o experiență extraordinară. Profesionalismul și pasiunea echipei sunt molipsitoare și ne-au inspirat să ne implicăm mai mult.",
        name: "Mihai Ionescu",
        role: "Partener Local",
        avatar: "https://i.pravatar.cc/150?img=2"
    },
    {
        quote: "Grădina comunitară din cartierul nostru este acum locul preferat al copiilor mei. Mulțumim Aripi-Urbane pentru că ați transformat un spațiu anost într-o oază de verdeață.",
        name: "Elena Stan",
        role: "Membru al Comunității",
        avatar: "https://i.pravatar.cc/150?img=3"
    }
];

const QuoteIcon: React.FC = () => (
    <svg className="w-24 h-24 sm:w-32 sm:h-32" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.5 10c-1.11 0-2 .9-2 2s.89 2 2 2 2-.9 2-2-.89-2-2-2zm11 0c-1.11 0-2 .9-2 2s.89 2 2 2 2-.9 2-2-.89-2-2-2zm-11 7c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm11 0c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zM21 3H3c-1.11 0-2 .89-2 2v12c0 1.1.89 2 2 2h4v-2H3V5h18v12h-4v2h4c1.1 0 2-.9 2-2V5c0-1.11-.9-2-2-2z" />
    </svg>
);

const TestimonialCard: React.FC<{ testimonial: typeof testimonials[0]; isVisible: boolean; delay: number }> = ({ testimonial, isVisible, delay }) => {
    const { quote, name, role, avatar } = testimonial;
    return (
        <div 
            className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-lg h-full group relative overflow-hidden transition-shadow duration-300 hover:shadow-2xl">
                <div className="absolute -top-6 -left-6 sm:-top-8 sm:-left-8 text-teal-50 opacity-90 z-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-3deg]">
                    <QuoteIcon />
                </div>
                <div className="relative z-10 flex flex-col h-full">
                    <p className="text-gray-600 italic text-md sm:text-lg mb-6 flex-grow">"{quote}"</p>
                    <div className="flex items-center mt-auto">
                        <img src={avatar} alt={name} className="w-12 h-12 sm:w-14 sm:h-14 rounded-full mr-4 border-2 border-teal-200 object-cover" />
                        <div>
                            <h4 className="font-bold text-gray-800 text-md sm:text-lg">{name}</h4>
                            <p className="text-teal-600 font-semibold">{role}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Testimonials: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section id="testimonials" ref={sectionRef} className="py-16 md:py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Ce Spun Oamenii Despre Noi</h2>
                    <p className="text-gray-600 mt-2 max-w-2xl mx-auto">Mărturii de la cei care au fost parte din povestea noastră.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <TestimonialCard 
                            key={index} 
                            testimonial={testimonial}
                            isVisible={isVisible}
                            delay={index * 150}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;