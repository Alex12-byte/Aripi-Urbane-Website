import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800">Misiune și Viziune</h2>
            <p className="text-gray-600 mt-2 max-w-2xl mx-auto">Fundamentul care ne definește și ne motivează acțiunile.</p>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://picsum.photos/seed/community/800/600" 
              alt="Community action" 
              className="rounded-lg shadow-2xl w-full"
            />
          </div>
          <div className="md:w-1/2">
            <h3 className="text-2xl font-bold text-gray-800 mb-3 text-teal-600">Misiunea Noastră</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Este de a proteja mediul urban și de a sprijini dezvoltarea comunităților locale prin acțiuni sustenabile și colaborative. Credem în puterea schimbării venite de la firul ierbii.
            </p>
            <h3 className="text-2xl font-bold text-gray-800 mb-3 text-teal-600">Viziunea Noastră</h3>
            <p className="text-gray-600 leading-relaxed">
              Ne dorim orașe mai verzi, mai curate și mai prietenoase pentru toți locuitorii, unde natura și comunitatea prosperă în armonie.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;