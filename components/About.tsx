
import React from 'react';
import { RESTAURANT_NAME } from '../constants';

const About: React.FC = () => {
  return (
    <div className="py-16 md:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">About Our Products</h2>
        <div className="w-24 h-1 bg-green-600 mx-auto mb-8 rounded-full" />
        <p className="text-lg md:text-xl text-slate-700 leading-relaxed max-w-2xl mx-auto">
          Welcome to <span className="text-green-600 font-semibold">{RESTAURANT_NAME}</span>.
          Eco Plus provides eco-friendly packing materials designed to reduce plastic waste and support a sustainable future. Our biodegradable products offer safe, reliable, and environmentally responsible packaging solutions for businesses and everyday use.
             <p className="text-slate-600 mt-3">
  Founded by <strong className="text-green-600 text-lg">Enturi Chandra Mouli (Chandu Chowdhary)</strong>.
</p>
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-12">
          <div className="p-4">
            <div className="bg-green-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2C8 2 4 6 4 10c0 5 8 12 8 12s8-7 8-12c0-4-4-8-8-8z"/>
</svg>
            </div>
            <h3 className="font-bold text-lg mb-2">Eco Friendly Materials</h3>
            <p className="text-slate-600 text-sm">Made from biodegradable and sustainable materials that help reduce plastic waste.</p>
          </div>
          <div className="p-4">
            <div className="bg-greeen-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h4l2-3 2 3h4M6 10l-2 4 2 4M18 10l2 4-2 4"/>
</svg>
            </div>
            <h3 className="font-bold text-lg mb-2">Sustainable Solutions</h3>
            <p className="text-slate-600 text-sm">Packaging designed to support greener businesses and a cleaner future.</p>
          </div>
          <div className="p-4">
            <div className="bg-green-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7l9-4 9 4-9 4-9-4z"/>
  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10l9 4 9-4V7"/>
</svg>
            </div>
            <h3 className="font-bold text-lg mb-2">Reliable Quality</h3>
            <p className="text-slate-600 text-sm">Durable eco-friendly materials that ensure safety and environmental responsibility.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
