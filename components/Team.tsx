import React from 'react';
import { FacebookIcon, InstagramIcon } from '../constants';

const leaders = [
   {
        name: "Hesso Mustafa",
        role: "Vicepreședinte",
        avatar: "https://res.cloudinary.com/dc0xld5g6/image/upload/v1758871739/Hesso_ndhhap.jpg",
        socials: {
            facebook: " https://www.facebook.com/hessomustafa/",
            instagram: "https://www.instagram.com/hesso__mustafa/"
        }
    },
     {
        name: "Andrei Filip",
        role: "Fondator & Președinte",
        avatar: "https://res.cloudinary.com/dc0xld5g6/image/upload/v1758871738/Filip_f7btwu.jpg",
        socials: {
            facebook: "https://www.facebook.com/andrey.filip.71",
            instagram: "https://www.instagram.com/andreifilipp/"
        }
    },
    {
        name: "Roata Mara",
        role: "Secretar",
        avatar: "https://res.cloudinary.com/dc0xld5g6/image/upload/v1758871742/Roata_nj6nml.jpg",
        socials: {
            facebook: " https://www.facebook.com/mara.ioana.773",
            instagram: "https://www.instagram.com/maraioana26/"
        }
    }
];

const volunteers = [
    {
        name: "Bonea Sabin",
        role: "Voluntar",
        avatar: "https://res.cloudinary.com/dc0xld5g6/image/upload/v1758871737/Bonea_gh1yzf.jpg",
        socials: {
            facebook: "https://www.facebook.com/sabin.bonea",
            instagram: "https://www.instagram.com/sabinbonea/"
        }
    },
    {
        name: "Aionitoaie Antonia",
        role: "Voluntar",
        avatar: "https://res.cloudinary.com/dc0xld5g6/image/upload/v1758871737/Aionitoaie_bvxjkt.jpg",
        socials: {
            facebook: "https://www.facebook.com/antonia.camelia",
            instagram: "https://www.instagram.com/cameliaantonia/"
        }
    },
    {
        name: "Tutulescu Ingrid",
        role: "Voluntar",
        avatar: "https://res.cloudinary.com/dc0xld5g6/image/upload/v1758871742/Tutulescu_r2ytt0.jpg",
        socials: {
            facebook: "https://www.facebook.com/ingrid.marya.969",
            instagram: "https://www.instagram.com/ingriiid__m/"
        }
    },
    {
        name: "Cozianu Emilios",
        role: "Voluntar",
        avatar: "https://res.cloudinary.com/dc0xld5g6/image/upload/v1758871738/Cozianu_ewypxs.jpg",
        socials: {
            facebook: "https://www.facebook.com/emilios.cozianu",
            instagram: "https://www.instagram.com/c.emilioss/"
        }
    },
    {
        name: "Rasu Andrei",
        role: "Voluntar",
        avatar: "https://res.cloudinary.com/dc0xld5g6/image/upload/v1758871741/Rasu_hgcld2.jpg",
        socials: {
            facebook: "https://www.facebook.com/andrei.rasu.31",
            instagram: "https://www.instagram.com/rasu_andrei/"
        }
    },
    {
        name: "Ioan Lukas",
        role: "Voluntar",
        avatar: "https://res.cloudinary.com/dc0xld5g6/image/upload/v1758871740/Ioan_mhvzfs.jpg",
        socials: {
            facebook: "https://www.facebook.com/lukas.ioan.7",
            instagram: "https://www.instagram.com/lukasdaniell06/"
        }
    }
];

const LeaderCard: React.FC<typeof leaders[0]> = ({ name, role, avatar, socials }) => (
    <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-in-out text-center">
        <img src={avatar} alt={`Fotografie ${name}`} className="w-32 h-32 mx-auto rounded-full mb-4 object-cover border-4 border-gray-100" />
        <h3 className="text-xl font-bold text-gray-800 mb-1">{name}</h3>
        <p className="text-teal-600 font-semibold mb-4">{role}</p>
        <div className="flex justify-center space-x-4">
            {socials.facebook && (
                 <a href={socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-gray-400 hover:text-teal-500 transition-colors">
                    <FacebookIcon className="w-6 h-6" />
                 </a>
            )}
            {socials.instagram && (
                 <a href={socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-400 hover:text-teal-500 transition-colors">
                    <InstagramIcon className="w-6 h-6" />
                 </a>
            )}
        </div>
    </div>
);

const VolunteerCard: React.FC<typeof volunteers[0]> = ({ name, role, avatar, socials }) => (
    <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-in-out text-center">
        <img src={avatar} alt={`Fotografie ${name}`} className="w-24 h-24 mx-auto rounded-full mb-3 object-cover border-4 border-gray-100" />
        <h3 className="text-lg font-bold text-gray-800 mb-1">{name}</h3>
        <p className="text-teal-600 font-semibold text-sm mb-3">{role}</p>
        <div className="flex justify-center space-x-3">
             {socials.facebook && (
                 <a href={socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-gray-400 hover:text-teal-500 transition-colors">
                    <FacebookIcon className="w-5 h-5" />
                 </a>
            )}
            {socials.instagram && (
                 <a href={socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-400 hover:text-teal-500 transition-colors">
                    <InstagramIcon className="w-5 h-5" />
                 </a>
            )}
        </div>
    </div>
);


const Team: React.FC = () => {
    return (
        <section id="team" className="py-16 md:py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Echipa Noastră</h2>
                    <p className="text-gray-600 mt-2 max-w-2xl mx-auto">Oamenii pasionați din spatele proiectelor Aripi-Urbane.</p>
                </div>
                
                {/* Leadership Section */}
                <div className="max-w-4xl mx-auto mb-16">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                        {leaders.map((member) => (
                            <LeaderCard key={member.name} {...member} />
                        ))}
                    </div>
                </div>

                {/* Volunteers Section */}
                <div className="max-w-7xl mx-auto">
                    <h3 className="text-2xl font-bold text-gray-700 text-center mb-10">Voluntari Dedicați</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
                        {volunteers.map((member) => (
                            <VolunteerCard key={member.name} {...member} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Team;