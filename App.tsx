import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Donate from './components/Donate';
import Blog from './components/Blog';
import Contact from './components/Contact';
import GetInvolved from './components/GetInvolved';
import FloatingContactButton from './components/FloatingContactButton';
import PaymentStatus from './components/PaymentStatus';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [paymentStatus, setPaymentStatus] = useState<'success' | 'error' | null>(null);

  useEffect(() => {
    // Check for payment status in URL on initial load
    const params = new URLSearchParams(window.location.search);
    const paymentResult = params.get('payment');
    if (paymentResult === 'success') {
      setPaymentStatus('success');
      // Clean up URL
      window.history.replaceState(null, '', window.location.pathname);
    } else if (paymentResult === 'error') {
      setPaymentStatus('error');
      // Clean up URL
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);


  const navigateTo = (page: string) => {
    // Reset payment status when navigating away
    if (paymentStatus) {
      setPaymentStatus(null);
    }
    setCurrentPage(page);
    // Don't scroll to top for section links on the same page
    if (!page.startsWith('#')) {
      window.scrollTo(0, 0); 
    }
  };

  const renderPage = () => {
    if (paymentStatus) {
      return <PaymentStatus status={paymentStatus} navigateTo={navigateTo} />;
    }

    switch (currentPage) {
      case 'home':
        return <Home navigateTo={navigateTo} />;
      case 'donate':
        return <Donate />;
      case 'blog':
        return <Blog />;
      case 'contact':
        return <Contact />;
      case 'get-involved':
        return <GetInvolved navigateTo={navigateTo} />;
      default:
        return <Home navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="bg-white text-gray-800 antialiased text-base">
      <Header navigateTo={navigateTo} currentPage={currentPage} />
      <main>
        {renderPage()}
      </main>
      <Footer navigateTo={navigateTo} />
      {!paymentStatus && <FloatingContactButton navigateTo={navigateTo} />}
    </div>
  );
};

export default App;