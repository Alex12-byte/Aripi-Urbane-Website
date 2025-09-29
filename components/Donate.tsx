import React, { useState } from 'react';
import { NetopiaIcon } from '../constants';

const Donate: React.FC = () => {
    const [selectedPreset, setSelectedPreset] = useState<number | null>(100);
    const [customAmount, setCustomAmount] = useState('');
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
    });
    const [formError, setFormError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const presetAmounts = [25, 50, 100, 200];

    const handlePresetClick = (amount: number) => {
        setSelectedPreset(amount);
        setCustomAmount('');
    };

    const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (/^\d*$/.test(value)) {
             setCustomAmount(value);
             setSelectedPreset(null);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    
    const finalAmount = customAmount ? parseInt(customAmount, 10) : selectedPreset;

    const handleNetopiaPayment = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormError(null);

        if (!finalAmount || finalAmount <= 0) {
            setFormError('Te rugăm să selectezi sau să introduci o sumă validă.');
            return;
        }
        if (!formData.firstName || !formData.lastName || !formData.email) {
            setFormError('Te rugăm să completezi toate câmpurile: Nume, Prenume și Email.');
            return;
        }
        if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
            setFormError('Te rugăm să introduci o adresă de email validă.');
            return;
        }

        setIsLoading(true);

        try {
            // Pasul 1: Trimite datele către API-ul tău securizat (back-end)
            const response = await fetch('/api/netopia/prepare-payment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    amount: finalAmount,
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    email: formData.email,
                }),
            });

            const paymentData = await response.json();

            if (!response.ok) {
                // Afișează eroarea venită de la server (ex: "Lipsesc cheile API")
                throw new Error(paymentData.error || 'A apărut o eroare la server.');
            }

            // Pasul 2: Primește datele criptate de la API și construiește formularul
            const { env_key, data, merchant, url } = paymentData;

            const form = document.createElement('form');
            form.method = 'POST';
            form.action = url;
            form.style.display = 'none';

            const params = { env_key, data, merchant };

            for (const key in params) {
                const input = document.createElement('input');
                input.type = 'hidden';
                input.name = key;
                input.value = params[key as keyof typeof params];
                form.appendChild(input);
            }

            document.body.appendChild(form);
            form.submit(); // Redirecționează utilizatorul către Netopia
            
            setTimeout(() => document.body.removeChild(form), 500);

        } catch (error) {
            console.error('Eroare la inițierea plății:', error);
            const errorMessage = (error as Error).message;
            setFormError(`A apărut o eroare: ${errorMessage}. Te rugăm să încerci din nou.`);
            setIsLoading(false);
        }
    };

    return (
        <div className="pt-24 bg-gray-50">
            <section id="donate-hero" className="bg-teal-600 text-white py-20 text-center">
                <div className="container mx-auto px-6">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Susține Misiunea Noastră</h1>
                    <p className="text-lg max-w-3xl mx-auto">
                        Fiecare donație, indiferent de mărime, ne ajută să continuăm proiectele pentru un oraș mai verde și o comunitate mai puternică. Contribuția ta face diferența!
                    </p>
                </div>
            </section>

            <section id="donate-options" className="py-20">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto">
                        
                        <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Transfer Bancar</h2>
                            <p className="text-gray-600 mb-4">
                                Poți dona direct în contul nostru bancar. Te rugăm să specifici "Donație Aripi-Urbane" în detaliile transferului.
                            </p>
                            <div className="bg-gray-100 p-4 rounded-md">
                                <p className="font-semibold">Nume Beneficiar: <span className="font-normal">Asociația Aripi-Urbane</span></p>
                                <p className="font-semibold">IBAN: <span className="font-normal text-teal-600">ROXX XXXX XXXX XXXX XXXX XXXX</span></p>
                                <p className="font-semibold">Banca: <span className="font-normal">Numele Băncii SA</span></p>
                            </div>
                        </div>
                        
                        <form onSubmit={handleNetopiaPayment} className="bg-white p-8 rounded-lg shadow-lg mb-8">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-2xl font-bold text-gray-800">Donează Online</h2>
                                <NetopiaIcon className="h-8" />
                            </div>
                            <p className="text-gray-600 mb-6">Alege una dintre sumele predefinite sau introdu suma dorită. Procesare securizată prin Netopia Payments.</p>
                            
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                                {presetAmounts.map((amount) => (
                                    <button 
                                        type="button"
                                        key={amount}
                                        onClick={() => handlePresetClick(amount)}
                                        className={`p-4 border rounded-lg text-lg font-semibold transition-all duration-200 ${
                                            selectedPreset === amount 
                                            ? 'bg-teal-500 text-white border-teal-600 ring-2 ring-teal-300' 
                                            : 'bg-white text-gray-700 border-gray-200 hover:bg-teal-50 hover:border-teal-400'
                                        }`}
                                    >
                                        {amount} RON
                                    </button>
                                ))}
                            </div>
                            
                            <div className="mb-6">
                                <label htmlFor="custom-amount" className="sr-only">Donează o altă sumă</label>
                                <div className="relative">
                                    <input
                                        id="custom-amount"
                                        type="tel"
                                        pattern="[0-9]*"
                                        placeholder="Donează o altă sumă"
                                        value={customAmount}
                                        onChange={handleCustomAmountChange}
                                        onFocus={() => setSelectedPreset(null)}
                                        className={`w-full p-4 border rounded-lg text-lg font-semibold transition-all duration-200 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-400 ${
                                            customAmount
                                            ? 'border-teal-500'
                                            : 'border-gray-200'
                                        }`}
                                    />
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">RON</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                <input type="text" name="firstName" placeholder="Prenume" required value={formData.firstName} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500 bg-white text-gray-900" />
                                <input type="text" name="lastName" placeholder="Nume" required value={formData.lastName} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500 bg-white text-gray-900" />
                            </div>
                            <div className="mb-6">
                                <input type="email" name="email" placeholder="Adresă de email" required value={formData.email} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500 bg-white text-gray-900" />
                            </div>
                            
                            {formError && <p className="text-red-500 text-center mb-4">{formError}</p>}

                            <button 
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-teal-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-teal-600 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg disabled:bg-gray-400 disabled:cursor-wait disabled:transform-none"
                            >
                                {isLoading ? 'Se pregătește plata...' : (finalAmount && finalAmount > 0 ? `Donează ${finalAmount} RON în siguranță` : 'Alege o sumă')}
                            </button>
                        </form>

                        <div className="bg-white p-8 rounded-lg shadow-lg">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Sponsorizare Companii</h2>
                            <p className="text-gray-600">
                                Dacă reprezinți o companie și dorești să te implici, contactează-ne pentru a discuta despre oportunități de parteneriat și sponsorizare. Împreună putem construi proiecte cu impact major.
                            </p>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
};

export default Donate;