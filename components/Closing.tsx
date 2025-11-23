import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ClosingProps {
  onCtaClick: () => void;
}

export const Closing: React.FC<ClosingProps> = ({ onCtaClick }) => {
  return (
    <section className="py-24 bg-navy text-white relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>

      <div className="container mx-auto px-6 max-w-5xl text-center relative z-10">
        
        <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6 leading-tight">
            We are looking for <span className="text-gold">600 Qualified Partners</span> for 2026.
        </h2>
        
        <p className="text-lg text-gray-300 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Do you have the Life/Health license and the drive to upgrade your business model?
        </p>

        <div className="bg-white/5 rounded-3xl p-8 md:p-16 border border-white/10 backdrop-blur-sm">
            <button 
                onClick={onCtaClick}
                className="w-full md:w-auto bg-gold hover:bg-goldHover text-navy text-lg font-extrabold py-4 px-10 rounded-lg shadow-glow transition-all transform hover:-translate-y-1 inline-flex items-center justify-center gap-2"
            >
                Book Strategy Call <ArrowRight size={20} />
            </button>
            <p className="mt-6 text-xs text-gray-500 uppercase tracking-widest font-semibold">
                Application Required
            </p>
        </div>
      </div>
    </section>
  );
};