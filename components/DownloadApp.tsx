import React from 'react';

const DownloadApp: React.FC = () => {
  const appStoreUrl = "https://apps.apple.com/ro/app/aripi-urbane";
  const playStoreUrl = "https://play.google.com/store/apps/details?id=com.aripiurbane.app";

  return (
    <section id="download-app" className="py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Rămâi Conectat cu Aplicația Noastră</h2>
        <p className="text-md sm:text-lg mb-10 max-w-2xl mx-auto text-gray-600">
          Fii la curent cu noutățile, înscrie-te la evenimente și monitorizează impactul proiectelor direct de pe telefonul tău.
        </p>
        <div className="flex flex-row justify-center items-start gap-8">
          {/* App Store Link */}
          <a 
            href={appStoreUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex flex-col items-center group transition-transform duration-300 ease-in-out hover:scale-105"
          >
            <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-100 group-hover:shadow-xl">
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=128x128&data=${encodeURIComponent(appStoreUrl)}`}
                alt="QR Code pentru Apple App Store"
                className="w-32 h-32"
              />
            </div>
            <h3 className="font-semibold text-base text-gray-700 mt-4">Descarcă pentru iOS</h3>
            <p className="text-sm text-gray-500">App Store</p>
          </a>

          {/* Google Play Link */}
          <a 
            href={playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center group transition-transform duration-300 ease-in-out hover:scale-105"
          >
            <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-100 group-hover:shadow-xl">
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=128x128&data=${encodeURIComponent(playStoreUrl)}`}
                alt="QR Code pentru Google Play Store"
                className="w-32 h-32"
              />
            </div>
            <h3 className="font-semibold text-base text-gray-700 mt-4">Descarcă pentru Android</h3>
            <p className="text-sm text-gray-500">Google Play</p>
          </a>
        </div>
      </div>
    </section>
  );
};

export default DownloadApp;
