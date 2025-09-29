import React from 'react';

interface CTAProps {
    navigateTo: (page: string) => void;
}

const CTA: React.FC<CTAProps> = ({ navigateTo }) => {
  return (
    <section id="cta" className="py-16 md:py-20 bg-teal-600 text-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Fii parte din schimbare!</h2>
        <p className="text-md sm:text-lg mb-8 max-w-2xl mx-auto">
          Implicarea ta contează. Fie că oferi din timpul tău sau susții financiar, contribui direct la un viitor mai bun pentru orașul nostru, Popesti-Leordeni.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a onClick={() => navigateTo('get-involved')} className="bg-white text-teal-600 px-8 py-3 rounded-full text-md sm:text-lg font-semibold hover:bg-gray-100 transition-transform duration-300 ease-in-out transform hover:scale-105 shadow-lg cursor-pointer">
            Devino Voluntar
          </a>
          <a onClick={() => navigateTo('donate')} className="bg-teal-800 text-white px-8 py-3 rounded-full text-md sm:text-lg font-semibold hover:bg-teal-700 transition-transform duration-300 ease-in-out transform hover:scale-105 shadow-lg cursor-pointer">
            Donează Acum
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;