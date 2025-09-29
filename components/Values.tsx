import React, { useState, useEffect, useRef } from 'react';
import { TransparencyIcon, ResponsibilityIcon, InvolvementIcon, InnovationIcon } from '../constants';

interface ValueCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
  isVisible: boolean;
}

const ValueCard: React.FC<ValueCardProps> = ({ icon, title, description, delay, isVisible }) => (
  <div 
    className={`bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-in-out text-center ${isVisible ? 'animate-card' : 'opacity-0'}`}
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="flex justify-center mb-4">
      <div className="bg-teal-100 p-4 rounded-full">
        {icon}
      </div>
    </div>
    <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const Values: React.FC = () => {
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

  const values = [
    { icon: <TransparencyIcon className="w-8 h-8 text-teal-600" />, title: "Transparență", description: "Comunicăm deschis despre activitățile și rezultatele noastre." },
    { icon: <ResponsibilityIcon className="w-8 h-8 text-teal-600" />, title: "Responsabilitate", description: "Ne asumăm angajamentul față de mediu și comunitate." },
    { icon: <InvolvementIcon className="w-8 h-8 text-teal-600" />, title: "Implicare", description: "Încurajăm participarea activă a cetățenilor în proiectele noastre." },
    { icon: <InnovationIcon className="w-8 h-8 text-teal-600" />, title: "Inovație", description: "Căutăm soluții creative și sustenabile pentru problemele urbane." }
  ];

  return (
    <section id="values" ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">Valorile Noastre</h2>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto">Principiile care ne ghidează fiecare acțiune și proiect.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <ValueCard 
              key={value.title}
              icon={value.icon} 
              title={value.title} 
              description={value.description}
              isVisible={isVisible}
              delay={index * 150}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;