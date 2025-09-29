import React from 'react';

interface ProjectCardProps {
  imageSrc: string;
  title: string;
  description: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ imageSrc, title, description }) => (
  <div className="bg-white rounded-lg overflow-hidden shadow-lg group">
    <div className="overflow-hidden">
      <img src={imageSrc} alt={title} className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"/>
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  </div>
);

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Proiectele Noastre</h2>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto">Câteva dintre inițiativele noastre menite să aducă o schimbare pozitivă în comunitatea din Popesti-Leordeni.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ProjectCard 
            imageSrc="https://picsum.photos/seed/gardens/400/300"
            title="Grădini Urbane Comunitare"
            description="Transformăm spațiile neutilizate în grădini verzi, unde comunitatea poate cultiva legume și socializa."
          />
          <ProjectCard 
            imageSrc="https://picsum.photos/seed/recycle/400/300"
            title="Reciclare Creativă"
            description="Ateliere de upcycling și campanii de conștientizare pentru a reduce deșeurile și a promova un consum responsabil."
          />
          <ProjectCard 
            imageSrc="https://picsum.photos/seed/education/400/300"
            title="Educație Ecologică"
            description="Programe interactive în școli și licee pentru a educa tânăra generație despre importanța protejării mediului."
          />
        </div>
      </div>
    </section>
  );
};

export default Projects;