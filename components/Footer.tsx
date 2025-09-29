import React, { useState } from 'react';
import { FacebookIcon, InstagramIcon, TwitterIcon, SendIcon, NetopiaIcon, VisaIcon, MastercardIcon } from '../constants';

interface FooterProps {
    navigateTo: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ navigateTo }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error' | 'already_subscribed'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Use a simple regex for better email validation
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 3000);
        return;
    };
    setStatus('loading');
    
    // Simulate an API call with localStorage check
    setTimeout(() => {
      try {
        const subscribedEmails: string[] = JSON.parse(localStorage.getItem('subscribedEmails') || '[]');
        
        if (subscribedEmails.includes(email)) {
          setStatus('already_subscribed');
          setTimeout(() => setStatus('idle'), 4000);
        } else {
          // If not subscribed, add email and show success
          subscribedEmails.push(email);
          localStorage.setItem('subscribedEmails', JSON.stringify(subscribedEmails));
          setStatus('success');
          setEmail('');
          setTimeout(() => setStatus('idle'), 4000);
        }
      } catch (error) {
        console.error("Could not access localStorage. Defaulting to success.", error);
        // Fallback in case localStorage is disabled or fails
        setStatus('success');
        setEmail('');
        setTimeout(() => setStatus('idle'), 4000);
      }
    }, 1500);
  };

  return (
    <footer className="bg-teal-900 text-white pt-12 md:pt-16 pb-8 md:pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
            {/* About Section */}
            <div className="md:col-span-2">
                 <a onClick={() => navigateTo('home')} className="text-2xl font-bold text-white cursor-pointer inline-block mb-4">
                    Aripi<span className="text-teal-300">Urbane</span>
                </a>
                <p className="text-gray-300 max-w-md mx-auto md:mx-0">
                  Protejăm mediul urban și sprijinim dezvoltarea comunității locale din Popesti-Leordeni prin acțiuni sustenabile și colaborative.
                </p>
            </div>

            {/* Quick Links */}
            <div>
                <h3 className="font-bold text-lg mb-4">Linkuri Utile</h3>
                <nav className="flex flex-col space-y-2">
                    <a onClick={() => navigateTo('home')} className="text-gray-300 hover:text-white transition-colors cursor-pointer">Acasă</a>
                    <a onClick={() => navigateTo('blog')} className="text-gray-300 hover:text-white transition-colors cursor-pointer">Noutăți</a>
                    <a onClick={() => navigateTo('get-involved')} className="text-gray-300 hover:text-white transition-colors cursor-pointer">Implică-te</a>
                    <a onClick={() => navigateTo('donate')} className="text-gray-300 hover:text-white transition-colors cursor-pointer">Donează</a>
                </nav>
            </div>
            
            {/* Newsletter and Social Media */}
            <div>
                 <h3 className="font-bold text-lg mb-4">Abonează-te la Newsletter</h3>
                 <p className="text-gray-400 text-sm mb-4">Fii primul care află despre proiectele și evenimentele noastre.</p>
                 <form onSubmit={handleSubmit}>
                    <div className="relative">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="adresa.ta@email.com"
                            required
                            aria-label="Email pentru newsletter"
                            className="w-full bg-teal-800 text-white placeholder-gray-400 px-4 py-3 pr-12 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-400 disabled:opacity-70 transition-colors"
                            disabled={status === 'loading'}
                        />
                        <button
                            type="submit"
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full text-white bg-teal-600 hover:bg-teal-500 disabled:bg-gray-500 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-teal-800 focus:ring-white"
                            aria-label="Abonează-te"
                            disabled={status === 'loading'}
                        >
                            <SendIcon className="w-5 h-5" />
                        </button>
                    </div>
                     {status === 'success' && <p className="text-teal-300 text-sm mt-2">Mulțumim pentru abonare!</p>}
                     {status === 'error' && <p className="text-red-400 text-sm mt-2">Te rugăm să introduci o adresă de email validă.</p>}
                     {status === 'already_subscribed' && <p className="text-yellow-400 text-sm mt-2">Adresa de email este deja abonată!</p>}
                 </form>
                
                 <div className="mt-6">
                    <h4 className="font-semibold text-md mb-3">Urmărește-ne</h4>
                    <div className="flex justify-center md:justify-start space-x-6">
                      <a href="#" aria-label="Facebook" className="text-gray-300 hover:text-white transition-transform duration-300 hover:scale-110">
                        <FacebookIcon className="w-6 h-6" />
                      </a>
                      <a href="#" aria-label="Instagram" className="text-gray-300 hover:text-white transition-transform duration-300 hover:scale-110">
                        <InstagramIcon className="w-6 h-6" />
                      </a>
                      <a href="#" aria-label="Twitter" className="text-gray-300 hover:text-white transition-transform duration-300 hover:scale-110">
                        <TwitterIcon className="w-6 h-6" />
                      </a>
                    </div>
                 </div>

                 <div className="mt-8">
                    <h4 className="font-semibold text-md mb-4">Plăți Securizate</h4>
                    <div className="flex items-center justify-center md:justify-start space-x-4">
                        <NetopiaIcon className="h-8 w-auto" />
                        <div className="flex items-center space-x-2 text-gray-300">
                           <VisaIcon className="h-5 w-auto" />
                           <MastercardIcon className="h-5 w-auto" />
                        </div>
                    </div>
                </div>

            </div>

        </div>
        <div className="mt-12 border-t border-teal-700 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Aripi-Urbane. Toate drepturile rezervate.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;