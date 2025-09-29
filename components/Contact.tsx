import React, { useState, useRef } from 'react';

const Contact: React.FC = () => {
    const form = useRef<HTMLFormElement>(null);
    const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (formState === 'submitting' || !form.current) return;

        setFormState('submitting');
        setErrorMessage('');

        const formData = new FormData(form.current);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch('/api/contact/send-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'A apărut o eroare la server.');
            }

            setFormState('success');

        } catch (error) {
            console.error('FAILED TO SEND EMAIL...', error);
            setErrorMessage((error as Error).message || 'Nu am putut trimite mesajul. Încearcă din nou.');
            setFormState('error');
        }
    };

    const handleResetForm = () => {
        if (form.current) {
            form.current.reset();
        }
        setFormState('idle');
        setErrorMessage('');
    }

    const renderFormContent = () => {
        switch (formState) {
            case 'success':
                return (
                    <div className="bg-teal-50 border-l-4 border-teal-500 text-teal-900 p-6 rounded-lg shadow-md flex flex-col items-center text-center h-full justify-center">
                        <svg className="w-16 h-16 text-teal-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h2 className="text-2xl font-bold mb-2">Mesajul a fost trimis!</h2>
                        <p className="mb-6">Vă mulțumim pentru că ne-ați contactat. Vom reveni cu un răspuns în cel mai scurt timp posibil.</p>
                        <button onClick={handleResetForm} className="bg-teal-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-teal-600 transition-colors">
                            Trimite un alt mesaj
                        </button>
                    </div>
                );
            case 'error':
                 return (
                    <div className="bg-red-50 border-l-4 border-red-500 text-red-900 p-6 rounded-lg shadow-md flex flex-col items-center text-center h-full justify-center">
                        <svg className="w-16 h-16 text-red-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h2 className="text-2xl font-bold mb-2">A apărut o eroare</h2>
                        <p className="mb-6">{errorMessage || "Ne pare rău, mesajul nu a putut fi trimis. Vă rugăm să încercați din nou mai târziu."}</p>
                        <button onClick={handleResetForm} className="bg-red-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-red-600 transition-colors">
                            Încearcă din nou
                        </button>
                    </div>
                );
            case 'idle':
            case 'submitting':
            default:
                return (
                    <>
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Trimite-ne un mesaj</h2>
                        <form ref={form} onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nume</label>
                                    <input type="text" name="name" id="name" required className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 bg-white text-gray-900"/>
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input type="email" name="email" id="email" required className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 bg-white text-gray-900"/>
                                </div>
                            </div>
                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subiect</label>
                                <input type="text" name="subject" id="subject" required className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 bg-white text-gray-900"/>
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Mesaj</label>
                                <textarea name="message" id="message" rows={5} required className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 bg-white text-gray-900"></textarea>
                            </div>
                            <div>
                                <button type="submit" disabled={formState === 'submitting'} className="bg-teal-500 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-teal-600 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg disabled:bg-gray-400 disabled:scale-100 disabled:cursor-wait">
                                    {formState === 'submitting' ? 'Se trimite...' : 'Trimite Mesajul'}
                                </button>
                            </div>
                        </form>
                    </>
                );
        }
    };


    return (
        <div className="pt-24 bg-white">
            <section id="contact-header" className="py-16 text-center bg-gray-50">
                <div className="container mx-auto px-6">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Contactează-ne</h1>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Ai o întrebare, o propunere de proiect sau vrei să devii voluntar? Suntem aici să te ascultăm.
                    </p>
                </div>
            </section>

            <section id="contact-content" className="py-20">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row gap-12">
                        
                        <div className="lg:w-2/3">
                            {renderFormContent()}
                        </div>

                        {/* Contact Info & Map */}
                        <div className="lg:w-1/3 space-y-8">
                            <div className="bg-gray-50 p-8 rounded-lg">
                                <h2 className="text-2xl font-bold text-gray-800 mb-6">Informații</h2>
                                <div className="space-y-6">
                                    <div className="flex items-start">
                                        <svg className="w-6 h-6 text-teal-600 mr-4 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                        <div>
                                            <h3 className="font-semibold">Adresă</h3>
                                            <p className="text-gray-600">Str. Viitorului Nr. 123, Popesti-Leordeni, România</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <svg className="w-6 h-6 text-teal-600 mr-4 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                        <div>
                                            <h3 className="font-semibold">Email</h3>
                                            <p className="text-gray-600">contact@aripiurbane.ro</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <svg className="w-6 h-6 text-teal-600 mr-4 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                        <div>
                                            <h3 className="font-semibold">Telefon</h3>
                                            <p className="text-gray-600">+40 123 456 789</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                             <div className="w-full h-64 rounded-lg overflow-hidden shadow-md">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2848.832924151785!2d26.10253841552309!3d44.43966397910126!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1ff4a9a08e689%3A0x695e8b83e6d2c4f8!2sUniversity%20Square!5e0!3m2!1sen!2sro!4v1626947935401!5m2!1sen!2sro"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen={false}
                                    loading="lazy"
                                    title="Sediul Aripi-Urbane"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;