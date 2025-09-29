import React from 'react';
import { VolunteerIcon, DonateIcon } from '../constants';

interface JoinUsProps {
    navigateTo: (page: string) => void;
}

const JoinUs: React.FC<JoinUsProps> = ({ navigateTo }) => {
    return (
        <section id="join-us" className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-800">Alătură-te Comunității Noastre</h2>
                    <p className="text-gray-600 mt-2 max-w-2xl mx-auto">Implicarea ta este esențială pentru a construi un viitor mai verde. Alege cum vrei să contribui.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    
                    {/* Volunteer Card */}
                    <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-in-out flex flex-col items-center text-center">
                        <div className="bg-teal-100 p-4 rounded-full mb-4">
                            <VolunteerIcon className="w-10 h-10 text-teal-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-3">Devino Voluntar</h3>
                        <p className="text-gray-600 mb-6 flex-grow">
                            Timpul și talentul tău sunt cele mai valoroase resurse. Alătură-te echipei noastre pentru a participa direct la acțiuni de ecologizare, plantare sau evenimente educaționale.
                        </p>
                        <a onClick={() => navigateTo('get-involved')} className="mt-auto bg-white text-teal-600 px-8 py-3 rounded-full text-md font-semibold border-2 border-teal-500 hover:bg-teal-500 hover:text-white transition-colors duration-300 ease-in-out cursor-pointer">
                            Vreau să ajut
                        </a>
                    </div>

                    {/* Donate Card */}
                    <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-in-out flex flex-col items-center text-center">
                        <div className="bg-teal-100 p-4 rounded-full mb-4">
                            <DonateIcon className="w-10 h-10 text-teal-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-3">Susține-ne cu o Donație</h3>
                        <p className="text-gray-600 mb-6 flex-grow">
                            Fiecare contribuție financiară ne ajută să ne extindem proiectele și să avem un impact mai mare. Susține-ne misiunea printr-o donație sigură și rapidă.
                        </p>
                         <a onClick={() => navigateTo('donate')} className="mt-auto bg-teal-500 text-white px-8 py-3 rounded-full text-md font-semibold hover:bg-teal-600 transition-transform duration-300 ease-in-out transform hover:scale-105 shadow-lg cursor-pointer">
                            Donează Acum
                        </a>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default JoinUs;