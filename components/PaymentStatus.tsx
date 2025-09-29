import React from 'react';

interface PaymentStatusProps {
    status: 'success' | 'error';
    navigateTo: (page: string) => void;
}

const SuccessContent: React.FC<{ navigateTo: (page: string) => void }> = ({ navigateTo }) => (
    <div className="bg-teal-50 border-l-4 border-teal-500 text-teal-900 p-8 rounded-lg shadow-2xl flex flex-col items-center text-center">
        <svg className="w-20 h-20 text-teal-500 mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h1 className="text-3xl font-bold mb-3">Vă mulțumim!</h1>
        <p className="text-lg mb-8 max-w-md">
            Donația dumneavoastră a fost procesată cu succes. Generozitatea dumneavoastră ne ajută să construim un viitor mai verde. Veți primi o confirmare pe email în scurt timp.
        </p>
        <button 
            onClick={() => navigateTo('home')} 
            className="bg-teal-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-teal-600 transition-colors duration-300 transform hover:scale-105"
        >
            Înapoi la pagina principală
        </button>
    </div>
);

const ErrorContent: React.FC<{ navigateTo: (page: string) => void }> = ({ navigateTo }) => (
    <div className="bg-red-50 border-l-4 border-red-500 text-red-900 p-8 rounded-lg shadow-2xl flex flex-col items-center text-center">
        <svg className="w-20 h-20 text-red-500 mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h1 className="text-3xl font-bold mb-3">A apărut o problemă</h1>
        <p className="text-lg mb-8 max-w-md">
            Ne pare rău, dar plata nu a putut fi procesată sau a fost anulată. Nicio sumă nu a fost extrasă din contul dumneavoastră. Vă rugăm să încercați din nou.
        </p>
        <button 
            onClick={() => navigateTo('donate')} 
            className="bg-red-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-red-600 transition-colors duration-300 transform hover:scale-105"
        >
            Încearcă din nou
        </button>
    </div>
);

const PaymentStatus: React.FC<PaymentStatusProps> = ({ status, navigateTo }) => {
    return (
        <div className="pt-24 bg-gray-50 min-h-screen flex items-center justify-center">
            <div className="container mx-auto px-6 py-20">
                <div className="max-w-xl mx-auto">
                    {status === 'success' ? <SuccessContent navigateTo={navigateTo} /> : <ErrorContent navigateTo={navigateTo} />}
                </div>
            </div>
        </div>
    );
};

export default PaymentStatus;