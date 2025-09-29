import React, { useState, useEffect } from 'react';
import { LogoIcon } from '../constants';

interface HeaderProps {
  navigateTo: (page: string) => void;
  currentPage: string;
}

interface NavLinkProps {
  isActive: boolean;
  onClick: (e: React.MouseEvent) => void;
  children: React.ReactNode;
  isMobile?: boolean;
  isTransparent: boolean;
}

const NavLink: React.FC<NavLinkProps> = ({ isActive, onClick, children, isMobile, isTransparent }) => {
    const baseClasses = "transition-colors cursor-pointer";
    const activeClasses = isTransparent ? "text-white font-semibold" : "text-teal-600 font-semibold";
    const inactiveClasses = isTransparent ? "text-gray-200 hover:text-white" : "text-gray-600 hover:text-teal-600";
    const mobileClasses = isMobile ? "block py-2 text-lg" : "px-4 py-2";
    const shadowClass = isTransparent && !isMobile ? 'text-shadow-strong' : '';

    return (
        <a onClick={onClick} className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses} ${mobileClasses} ${shadowClass}`}>
            {children}
        </a>
    );
};

interface NavItem {
    label: string;
    page: string;
    section?: string;
}

const navItems: NavItem[] = [
    { label: 'Acasă', page: 'home', section: 'hero' },
    { label: 'Despre', page: 'home', section: 'mission-values' },
    { label: 'Proiecte', page: 'home', section: 'projects' },
    { label: 'Echipa', page: 'home', section: 'team' },
    { label: 'Noutăți', page: 'blog' },
    { label: 'Donează', page: 'donate' },
    { label: 'Contact', page: 'contact' },
];


const Header: React.FC<HeaderProps> = ({ navigateTo, currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  
  const isTransparent = !isScrolled && !isMenuOpen && currentPage === 'home';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (currentPage !== 'home') {
      setActiveSection('');
      return;
    }

    const sections = ['hero', 'mission-values', 'projects', 'why-us', 'team', 'testimonials', 'join-us'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -60% 0px' }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, [currentPage]);

  const handleLinkClick = (e: React.MouseEvent, item: { page: string, section?: string }) => {
    e.preventDefault();

    // Case 1: Target has a section and we are already on the home page.
    if (item.section && currentPage === 'home') {
        document.getElementById(item.section)?.scrollIntoView({ behavior: 'smooth' });
    } 
    // Case 2: Target has a section but we are NOT on the home page.
    else if (item.section && currentPage !== 'home') {
        navigateTo('home');
        // Use a short delay to allow the home page components to mount.
        setTimeout(() => {
            document.getElementById(item.section!)?.scrollIntoView({ behavior: 'smooth' });
        }, 100); 
    } 
    // Case 3: Target is a simple page navigation (no section).
    else {
        navigateTo(item.page);
    }
    setIsMenuOpen(false);
  };
  
  const ctaButtonClasses = isTransparent
    ? "ml-4 bg-transparent border-2 border-white text-white px-4 py-2 rounded-full hover:bg-white hover:text-teal-600 transition-all duration-300 ease-in-out transform hover:scale-105"
    : "ml-4 bg-teal-500 text-white px-4 py-2 rounded-full hover:bg-teal-600 transition-transform duration-300 ease-in-out transform hover:scale-105 shadow cursor-pointer";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isMenuOpen ? 'bg-white/90 shadow-md backdrop-blur-sm' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a onClick={(e) => handleLinkClick(e, { page: 'home', section: 'hero' })} className={`flex items-center gap-2 text-xl sm:text-2xl font-bold cursor-pointer transition-colors ${isTransparent ? 'text-white text-shadow-strong' : 'text-teal-600'}`}>
          <LogoIcon className="h-7 w-7 flex-shrink-0" />
          <span>
            Aripi<span className={isTransparent ? 'text-gray-200' : 'text-gray-700'}>Urbane</span>
          </span>
        </a>
        <nav className="hidden md:flex items-center space-x-1">
          {navItems.map(item => (
            <NavLink 
              key={item.label}
              isActive={item.section ? (currentPage === 'home' && activeSection === item.section) : (currentPage === item.page)}
              onClick={(e) => handleLinkClick(e, item)}
              isTransparent={isTransparent}
            >
              {item.label}
            </NavLink>
          ))}
          <a onClick={(e) => handleLinkClick(e, { page: 'get-involved' })} className={ctaButtonClasses}>
            Implică-te
          </a>
        </nav>
        <button className={`md:hidden z-50 transition-colors ${isTransparent ? 'text-white' : 'text-gray-700'}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? (
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
            )}
        </button>
      </div>
      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 right-0 bg-white shadow-lg transition-transform duration-300 ease-in-out ${isMenuOpen ? 'transform translate-y-0' : 'transform -translate-y-[150%]'}`} style={{ visibility: isMenuOpen ? 'visible' : 'hidden' }}>
        <nav className="flex flex-col items-center space-y-6 py-8">
            {navItems.map(item => (
                <NavLink 
                  key={item.label}
                  isActive={item.section ? (currentPage === 'home' && activeSection === item.section) : (currentPage === item.page)}
                  onClick={(e) => handleLinkClick(e, item)}
                  isMobile
                  isTransparent={false} // Mobile menu is never transparent
                >
                  {item.label}
                </NavLink>
             ))}
            <a onClick={(e) => handleLinkClick(e, { page: 'get-involved' })} className="mt-4 bg-teal-500 text-white px-6 py-3 rounded-full hover:bg-teal-600 transition-transform duration-300 ease-in-out transform hover:scale-105 shadow cursor-pointer">
                Implică-te
            </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;