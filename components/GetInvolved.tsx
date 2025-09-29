import React, { useState } from 'react';
import { PersonalDevelopmentIcon, CommunityImpactIcon, TeamworkIcon } from '../constants';

interface GetInvolvedProps {
    navigateTo: (page: string) => void;
}

const faqs = [
    { question: "Cât timp trebuie să dedic voluntariatului?", answer: "Flexibilitatea este cheia. Poți alege să te implici în funcție de programul tău, fie că este vorba de câteva ore pe lună la evenimente punctuale, fie de un angajament regulat în cadrul unui proiect pe termen lung." },
    { question: "Am nevoie de experiență anterioară pentru a fi voluntar?", answer: "Nu este necesară experiența! Căutăm oameni pasionați și dornici să învețe. Oferim training și suport pentru toate rolurile, deci tot ce ai nevoie este entuziasm și dorința de a contribui." },
    { question: "Cum sunt folosite donațiile?", answer: "Transparența este una dintre valorile noastre de bază. 100% din donații sunt direcționate către proiectele noastre. Publicăm rapoarte anuale detaliate despre cum sunt alocate fondurile." },
    { question: "Compania mea poate deveni partener? Ce implică acest lucru?", answer: "Absolut! Parteneriatele cu companiile sunt vitale. Acestea pot lua forma sponsorizărilor, programelor de voluntariat pentru angajați sau donațiilor în natură. Contactează-ne pentru a stabili o colaborare personalizată." }
];

const FAQItem: React.FC<{ faq: typeof faqs[0]; isOpen: boolean; onClick: () => void }> = ({ faq, isOpen, onClick }) => (
    <div className="border-b border-gray-200 py-4">
        <button onClick={onClick} className="w-full flex justify-between items-center text-left text-lg font-semibold text-gray-800 focus:outline-none">
            <span>{faq.question}</span>
            <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
                <svg className="w-6 h-6 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </span>
        </button>
        <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
            <p className="pt-2 text-gray-600">{faq.answer}</p>
        </div>
    </div>
);

const GetInvolved: React.FC<GetInvolvedProps> = ({ navigateTo }) => {
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    const toggleFaq = (index: number) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    return (
        <div className="pt-24 bg-white">
            {/* Hero Section */}
            <section id="get-involved-hero" className="relative py-20 md:py-28 bg-gray-50 text-center overflow-hidden">
                <div className="absolute inset-0 bg-teal-800 opacity-10"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-800 mb-4">Implică-te. Inspiră. Transformă.</h1>
                    <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                        Fiecare acțiune contează. Fiecare mână de ajutor construiește un viitor mai bun. Alătură-te mișcării Aripi-Urbane și fii catalizatorul schimbării în comunitatea ta.
                    </p>
                </div>
            </section>
            
            {/* Why Get Involved Section */}
            <section id="why-get-involved" className="py-16 md:py-20 bg-white">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">De ce să te alături?</h2>
                        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">Implicarea ta aduce beneficii atât comunității, cât și ție.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        <div className="text-center p-6 border border-gray-100 rounded-lg hover:shadow-xl transition-shadow duration-300">
                           <div className="flex justify-center mb-4"><div className="bg-teal-100 p-4 rounded-full"><PersonalDevelopmentIcon className="w-10 h-10 text-teal-600" /></div></div>
                           <h3 className="text-xl font-bold text-gray-800 mb-2">Dezvoltare Personală</h3>
                           <p className="text-gray-600">Dobândește noi abilități, cunoaște oameni cu viziuni similare și ieși din zona de confort. Voluntariatul este o investiție în tine.</p>
                        </div>
                         <div className="text-center p-6 border border-gray-100 rounded-lg hover:shadow-xl transition-shadow duration-300">
                           <div className="flex justify-center mb-4"><div className="bg-teal-100 p-4 rounded-full"><CommunityImpactIcon className="w-10 h-10 text-teal-600" /></div></div>
                           <h3 className="text-xl font-bold text-gray-800 mb-2">Impact în Comunitate</h3>
                           <p className="text-gray-600">Contribuie direct la proiecte care îmbunătățesc calitatea vieții în orașul tău. Vezi rezultatele muncii tale în zâmbetele vecinilor.</p>
                        </div>
                         <div className="text-center p-6 border border-gray-100 rounded-lg hover:shadow-xl transition-shadow duration-300">
                           <div className="flex justify-center mb-4"><div className="bg-teal-100 p-4 rounded-full"><TeamworkIcon className="w-10 h-10 text-teal-600" /></div></div>
                           <h3 className="text-xl font-bold text-gray-800 mb-2">Conexiuni Autentice</h3>
                           <p className="text-gray-600">Fă parte dintr-o echipă unită de aceleași valori. La Aripi-Urbane, legăm prietenii și construim punți între oameni.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Ways to Get Involved */}
            <section id="ways-to-get-involved" className="py-16 md:py-20 bg-gray-50">
                <div className="container mx-auto px-6">
                     <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Cum poți ajuta?</h2>
                    </div>
                    <div className="space-y-12 max-w-4xl mx-auto">
                        {/* Volunteer */}
                        <div className="flex flex-col md:flex-row items-center gap-8 bg-white p-6 sm:p-8 rounded-lg shadow-lg">
                            <img src="https://picsum.photos/seed/volunteer-group/400/400" alt="Volunteers working" className="w-full md:w-1/3 h-64 object-cover rounded-md"/>
                            <div className="md:w-2/3">
                                <h3 className="text-2xl font-bold text-teal-600 mb-3">Devino Voluntar</h3>
                                <p className="text-gray-600 mb-6">Timpul și talentul tău sunt neprețuite. Fie că ești bun la grădinărit, organizare de evenimente sau comunicare, avem un loc pentru tine în echipă. Participă la acțiuni de plantare, workshopuri sau campanii de conștientizare.</p>
                                <a onClick={() => navigateTo('contact')} className="bg-teal-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-teal-600 transition-colors cursor-pointer">Aplică Acum</a>
                            </div>
                        </div>
                        {/* Donate */}
                        <div className="flex flex-col md:flex-row-reverse items-center gap-8 bg-white p-6 sm:p-8 rounded-lg shadow-lg">
                            <img src="https://picsum.photos/seed/donation-box/400/400" alt="Donation concept" className="w-full md:w-1/3 h-64 object-cover rounded-md"/>
                            <div className="md:w-2/3">
                                <h3 className="text-2xl font-bold text-teal-600 mb-3">Fă o Donație</h3>
                                <p className="text-gray-600 mb-6">Fiecare contribuție financiară ne permite să cumpărăm unelte, puieți, materiale educaționale și să ne extindem proiectele. Susținerea ta alimentează direct motorul schimbării.</p>
                                <a onClick={() => navigateTo('donate')} className="bg-teal-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-teal-600 transition-colors cursor-pointer">Donează Acum</a>
                            </div>
                        </div>
                        {/* Partner */}
                        <div className="flex flex-col md:flex-row items-center gap-8 bg-white p-6 sm:p-8 rounded-lg shadow-lg">
                            <img src="https://picsum.photos/seed/partnership/400/400" alt="Business partnership" className="w-full md:w-1/3 h-64 object-cover rounded-md"/>
                            <div className="md:w-2/3">
                                <h3 className="text-2xl font-bold text-teal-600 mb-3">Devino Partener</h3>
                                <p className="text-gray-600 mb-6">Companiile responsabile pot avea un rol crucial. Oferim oportunități de parteneriat strategic, sponsorizări de proiecte și programe de CSR. Hai să construim împreună un impact durabil.</p>
                                <a onClick={() => navigateTo('contact')} className="bg-teal-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-teal-600 transition-colors cursor-pointer">Discută cu Noi</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section id="faq" className="py-16 md:py-20 bg-white">
                <div className="container mx-auto px-6 max-w-3xl">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Întrebări Frecvente</h2>
                    </div>
                    <div className="space-y-2">
                        {faqs.map((faq, index) => (
                           <FAQItem key={index} faq={faq} isOpen={openFaq === index} onClick={() => toggleFaq(index)} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default GetInvolved;