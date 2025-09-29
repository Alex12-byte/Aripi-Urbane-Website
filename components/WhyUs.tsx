import React from 'react';
import { ImpactIcon, TransparencyIcon, InvolvementIcon } from '../constants';

const WhyUs: React.FC = () => {
    return (
        <section id="why-us" className="py-16 md:py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800">De ce Aripi Urbane?</h2>
                    <p className="text-gray-600 mt-2 max-w-2xl mx-auto">Credem într-o abordare diferită, centrată pe impact real și implicare directă. Susținerea ta este o investiție în viitorul comunității.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    <div className="text-center p-6">
                        <div className="flex justify-center mb-4">
                            <div className="bg-teal-100 p-5 rounded-full">
                                <ImpactIcon className="w-10 h-10 text-teal-600" />
                            </div>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">Impact Direct și Măsurabil</h3>
                        <p className="text-gray-600">Fiecare proiect este conceput pentru a aduce beneficii concrete și vizibile. De la spații verzi revitalizate la programe educaționale, rezultatele vorbesc de la sine.</p>
                    </div>
                    <div className="text-center p-6">
                        <div className="flex justify-center mb-4">
                            <div className="bg-teal-100 p-5 rounded-full">
                                <TransparencyIcon className="w-10 h-10 text-teal-600" />
                            </div>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">Transparență Totală</h3>
                        <p className="text-gray-600">Comunicăm deschis despre modul în care sunt folosite fondurile. Rapoartele noastre de activitate sunt publice, pentru că încrederea ta este esențială.</p>
                    </div>
                    <div className="text-center p-6">
                        <div className="flex justify-center mb-4">
                            <div className="bg-teal-100 p-5 rounded-full">
                                <InvolvementIcon className="w-10 h-10 text-teal-600" />
                            </div>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">Construim Comunități Puternice</h3>
                        <p className="text-gray-600">Nu plantăm doar copaci, ci și legături între oameni. Proiectele noastre încurajează colaborarea și întăresc sentimentul de apartenență la comunitate.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyUs;