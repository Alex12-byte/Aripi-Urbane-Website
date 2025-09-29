import React from 'react';

interface FloatingContactButtonProps {
    navigateTo: (page: string) => void;
}

const FloatingContactButton: React.FC<FloatingContactButtonProps> = ({ navigateTo }) => {
    return (
        <button
            onClick={() => navigateTo('contact')}
            className="fixed bottom-6 right-6 bg-teal-500 text-white p-4 rounded-full shadow-lg hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-transform duration-300 ease-in-out transform hover:scale-110 z-40"
            aria-label="Contactează-ne"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        </button>
    );
};

export default FloatingContactButton;