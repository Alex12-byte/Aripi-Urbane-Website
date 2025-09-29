import React, { useState, useEffect, useRef } from 'react';
import { TransparencyIcon, ResponsibilityIcon, InvolvementIcon, InnovationIcon } from '../constants';

const values = [
    { 
        icon: <TransparencyIcon className="w-8 h-8 text-teal-600" />, 
        title: "Transparență", 
        description: "Comunicăm deschis despre activitățile și rezultatele noastre.",
        animation: 'fly-in-tl'
    },
    { 
        icon: <ResponsibilityIcon className="w-8 h-8 text-teal-600" />, 
        title: "Responsabilitate", 
        description: "Ne asumăm angajamentul față de mediu și comunitate.",
        animation: 'fly-in-tr'
    },
    { 
        icon: <InvolvementIcon className="w-8 h-8 text-teal-600" />, 
        title: "Implicare", 
        description: "Încurajăm participarea activă a cetățenilor.",
        animation: 'fly-in-bl'
    },
    { 
        icon: <InnovationIcon className="w-8 h-8 text-teal-600" />, 
        title: "Inovație", 
        description: "Căutăm soluții creative și sustenabile pentru problemele urbane.",
        animation: 'fly-in-br'
    }
];

const MissionAndValues: React.FC = () => {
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
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section id="mission-values" ref={sectionRef} className="py-16 md:py-20 bg-gray-50 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12 lg:mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Misiune, Viziune și Valori</h2>
                    <p className="text-gray-600 mt-2 max-w-2xl mx-auto">Fundamentul care ne definește și ne motivează acțiunile.</p>
                </div>
                
                {/* On desktop, this container enables the 3D perspective for animations */}
                <div className="lg:perspective-container">
                    {/* Container for animations: flex column for mobile, relative for desktop absolute positioning */}
                    <div className="relative flex flex-col items-center gap-8 lg:min-h-[600px]" style={{ transformStyle: 'preserve-3d' }}>
                        
                        {/* Central Mission & Vision Circle */}
                        <div 
                            className={`
                                flex flex-col justify-center items-center bg-white rounded-lg shadow-2xl 
                                p-6 w-full max-w-md 
                                lg:p-8 lg:w-80 lg:h-80 lg:rounded-full lg:absolute lg:top-1/2 lg:left-1/2
                                duration-1000 ease-out 
                                ${isVisible ? 'opacity-100' : 'opacity-0'}
                            `} 
                            style={{ animation: isVisible ? `fade-in-center 1s ease-out 0.2s forwards` : 'none' }}
                        >
                            <h3 className="text-xl lg:text-2xl font-bold text-teal-600 mb-2 text-center">Misiunea Noastră</h3>
                            <p className="text-gray-600 leading-snug text-center text-sm lg:text-base">
                                Este de a proteja mediul urban și de a sprijini dezvoltarea comunităților locale.
                            </p>
                            <div className="w-16 border-t border-gray-200 my-3 lg:my-4"></div>
                            <h3 className="text-xl lg:text-2xl font-bold text-teal-600 mb-2 text-center">Viziunea</h3>
                            <p className="text-gray-600 leading-snug text-center text-sm lg:text-base">
                                Orașe mai verzi, curate și prietenoase pentru toți.
                            </p>
                        </div>

                        {/* Value Cards */}
                        {values.map((value, index) => (
                            <div 
                                key={value.title}
                                className={`
                                    bg-white shadow-lg w-full max-w-md flex flex-row items-center p-4 rounded-lg 
                                    lg:w-56 lg:h-56 lg:p-6 lg:flex-col lg:justify-center lg:rounded-full
                                    lg:absolute lg:top-1/2 lg:left-1/2
                                    transition-opacity duration-1000 ease-in-out
                                    ${isVisible ? 'opacity-100' : 'opacity-0'}
                                `}
                                style={{ 
                                    animation: isVisible ? `${value.animation} 1s cubic-bezier(0.25, 1, 0.5, 1) forwards` : 'none', 
                                    animationDelay: `${0.4 + index * 0.15}s` 
                                }}
                            >
                                <div className="bg-teal-100 p-4 rounded-full mr-4 lg:mr-0 lg:mb-3 flex-shrink-0">
                                    {value.icon}
                                </div>
                                <div className="text-left lg:text-center">
                                    <h4 className="text-lg font-bold text-gray-800">{value.title}</h4>
                                    {/* Description is only visible on mobile layout and full desktop bubble */}
                                    <p className="text-gray-600 text-sm lg:hidden">{value.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MissionAndValues;
