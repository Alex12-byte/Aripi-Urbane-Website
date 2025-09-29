import React from 'react';

interface HeroProps {
    navigateTo: (page: string) => void;
}

const Hero: React.FC<HeroProps> = ({ navigateTo }) => {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
      {/* Advanced layered background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-teal-900 to-emerald-900"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-teal-800/30 to-cyan-600/20"></div>
      
      {/* Animated particle system - responsive count */}
      <div className="absolute inset-0">
        {[...Array(window.innerWidth < 768 ? 20 : 50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-teal-400 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${8 + Math.random() * 6}s`,
              opacity: 0.3 + Math.random() * 0.7
            }}
          />
        ))}
      </div>

      {/* Advanced geometric shapes - responsive sizing */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-48 h-48 md:w-96 md:h-96 border border-teal-400/10 rounded-full animate-rotate-slow">
          <div className="absolute top-1/2 left-1/2 w-24 h-24 md:w-48 md:h-48 border border-emerald-400/20 rounded-full -translate-x-1/2 -translate-y-1/2 animate-rotate-reverse">
            <div className="absolute top-1/2 left-1/2 w-12 h-12 md:w-24 md:h-24 bg-gradient-to-r from-teal-400/20 to-emerald-400/20 rounded-full -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
          </div>
        </div>
        
        <div className="absolute bottom-1/4 right-1/4 w-40 h-40 md:w-80 md:h-80 border border-cyan-400/10 rotate-45 animate-rotate-slow">
          <div className="absolute top-1/2 left-1/2 w-20 h-20 md:w-40 md:h-40 border border-teal-300/15 rotate-45 -translate-x-1/2 -translate-y-1/2 animate-rotate-reverse">
            <div className="absolute top-1/2 left-1/2 w-10 h-10 md:w-20 md:h-20 bg-gradient-to-br from-cyan-400/20 to-teal-400/20 -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
          </div>
        </div>

        <div className="hidden sm:block absolute top-1/2 right-1/6 w-32 h-32 md:w-64 md:h-64 border-2 border-dashed border-emerald-400/10 animate-rotate-slow">
          <div className="absolute inset-2 md:inset-4 border border-teal-400/15 animate-rotate-reverse">
            <div className="absolute inset-2 md:inset-4 bg-gradient-to-r from-emerald-400/10 to-teal-400/10 animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Dynamic wave animation */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg className="relative block w-full h-32" xmlns="http://www.w3.org/2000/svg" viewBox="0 24 150 28" preserveAspectRatio="none">
          <defs>
            <linearGradient id="wave1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(20, 184, 166, 0.3)" />
              <stop offset="50%" stopColor="rgba(6, 182, 212, 0.5)" />
              <stop offset="100%" stopColor="rgba(16, 185, 129, 0.3)" />
            </linearGradient>
          </defs>
          <path className="animate-wave" d="M0,40 C30,20 70,60 150,40 L150,60 L0,60 Z" fill="url(#wave1)" />
          <path className="animate-wave-reverse" d="M0,45 C40,25 80,65 150,45 L150,60 L0,60 Z" fill="rgba(20, 184, 166, 0.2)" />
        </svg>
      </div>

      {/* Holographic grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 animate-grid-move" style={{
          backgroundImage: `
            linear-gradient(rgba(34, 211, 238, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 211, 238, 0.3) 1px, transparent 1px),
            linear-gradient(rgba(20, 184, 166, 0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(20, 184, 166, 0.2) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px, 60px 60px, 20px 20px, 20px 20px',
          backgroundPosition: '0 0, 0 0, 0 0, 0 0'
        }}></div>
      </div>

      {/* Main content with advanced animations */}
      <div className="relative z-20 px-6 max-w-6xl mx-auto">
        <div className="animate-title-entrance">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 md:mb-6 lg:mb-8 leading-tight">
            <span className="inline-block bg-gradient-to-r from-white via-teal-100 to-emerald-100 bg-clip-text text-transparent animate-gradient-x">
              Construim un viitor
            </span>
            <br />
            <span className="inline-block bg-gradient-to-r from-teal-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent animate-gradient-x animate-glow">
              urban, verde și sustenabil
            </span>
            <span className="inline-block text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl animate-bounce-slow">.</span>
          </h1>
        </div>
        
        <div className="animate-subtitle-entrance">
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl max-w-3xl lg:max-w-5xl mx-auto mb-8 md:mb-10 lg:mb-12 text-teal-50/90 leading-relaxed font-light px-4 sm:px-0">
            Alătură-te asociației{' '}
            <span className="font-semibold bg-gradient-to-r from-teal-200 to-emerald-200 bg-clip-text text-transparent animate-pulse-slow">
              Aripi-Urbane
            </span>{' '}
            și contribuie la transformarea orașului Popesti-Leordeni într-un loc mai bun pentru toți.
          </p>
        </div>
        
        <div className="animate-button-entrance">
          <a 
            onClick={() => navigateTo('contact')} 
            className="group relative inline-block bg-gradient-to-r from-teal-500 via-emerald-500 to-cyan-500 text-white px-6 py-3 sm:px-8 sm:py-4 md:px-10 md:py-5 lg:px-12 lg:py-6 text-sm sm:text-base md:text-lg lg:text-xl font-bold rounded-xl md:rounded-2xl overflow-hidden transition-all duration-500 ease-out transform hover:scale-105 md:hover:scale-110 hover:-translate-y-1 md:hover:-translate-y-2 cursor-pointer shadow-2xl hover:shadow-teal-500/30 animate-pulse-glow"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            <div className="absolute -inset-1 bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 rounded-xl md:rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300 animate-pulse"></div>
            <span className="relative z-10 flex items-center justify-center gap-2 md:gap-3">
              <span className="hidden sm:inline">Fii parte din schimbare</span>
              <span className="sm:hidden">Alătură-te</span>
              <svg className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 transform group-hover:translate-x-1 md:group-hover:translate-x-2 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </span>
          </a>
        </div>

        {/* Floating decorative elements - responsive */}
        <div className="hidden md:block absolute -top-10 lg:-top-20 -left-5 lg:-left-20 w-16 h-16 lg:w-32 lg:h-32 border border-teal-400/20 rounded-full animate-orbit">
          <div className="absolute top-1/2 left-1/2 w-2 h-2 lg:w-4 lg:h-4 bg-teal-400 rounded-full -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
        </div>
        <div className="hidden md:block absolute -bottom-10 lg:-bottom-20 -right-5 lg:-right-20 w-20 h-20 lg:w-40 lg:h-40 border border-emerald-400/20 rounded-full animate-orbit-reverse">
          <div className="absolute top-1/2 left-1/2 w-3 h-3 lg:w-6 lg:h-6 bg-emerald-400 rounded-full -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
        </div>
      </div>

      {/* Fix: removed non-standard "jsx" prop from style tag */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-10px) translateX(-5px); }
          75% { transform: translateY(-30px) translateX(15px); }
        }
        
        @keyframes rotate-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes rotate-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        
        @keyframes wave {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(-25px); }
        }
        
        @keyframes wave-reverse {
          0%, 100% { transform: translateX(-25px); }
          50% { transform: translateX(0); }
        }
        
        @keyframes grid-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(60px, 60px); }
        }
        
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes glow {
          0%, 100% { filter: drop-shadow(0 0 20px rgba(20, 184, 166, 0.3)); }
          50% { filter: drop-shadow(0 0 40px rgba(20, 184, 166, 0.6)); }
        }
        
        @keyframes orbit {
          from { transform: rotate(0deg) translateX(50px) rotate(0deg); }
          to { transform: rotate(360deg) translateX(50px) rotate(-360deg); }
        }
        
        @keyframes orbit-reverse {
          from { transform: rotate(360deg) translateX(60px) rotate(-360deg); }
          to { transform: rotate(0deg) translateX(60px) rotate(0deg); }
        }
        
        @keyframes title-entrance {
          from { opacity: 0; transform: translateY(50px) scale(0.9); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        
        @keyframes subtitle-entrance {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes button-entrance {
          from { opacity: 0; transform: translateY(40px) scale(0.8); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 40px rgba(20, 184, 166, 0.3); }
          50% { box-shadow: 0 0 60px rgba(20, 184, 166, 0.5); }
        }
        
        .animate-float { animation: float 8s infinite ease-in-out; }
        .animate-rotate-slow { animation: rotate-slow 20s linear infinite; }
        .animate-rotate-reverse { animation: rotate-reverse 15s linear infinite; }
        .animate-wave { animation: wave 6s ease-in-out infinite; }
        .animate-wave-reverse { animation: wave-reverse 8s ease-in-out infinite; }
        .animate-grid-move { animation: grid-move 20s linear infinite; }
        .animate-gradient-x { 
          background-size: 200% 200%;
          animation: gradient-x 3s ease infinite;
        }
        .animate-glow { animation: glow 2s ease-in-out infinite; }
        .animate-orbit { animation: orbit 30s linear infinite; }
        .animate-orbit-reverse { animation: orbit-reverse 25s linear infinite; }
        .animate-bounce-slow { animation: bounce 3s infinite; }
        .animate-pulse-slow { animation: pulse 4s infinite; }
        .animate-pulse-glow { animation: pulse-glow 3s ease-in-out infinite; }
        
        .animate-title-entrance { 
          animation: title-entrance 1.2s ease-out forwards;
          opacity: 0;
        }
        .animate-subtitle-entrance { 
          animation: subtitle-entrance 1s ease-out 0.5s forwards;
          opacity: 0;
        }
        .animate-button-entrance { 
          animation: button-entrance 1s ease-out 1s forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
};

export default Hero;