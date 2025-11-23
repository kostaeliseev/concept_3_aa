import React from 'react';

export const ExpertInsight: React.FC = () => {
  return (
    <section className="py-24 bg-slate">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        
        <div className="relative bg-white rounded-3xl p-8 md:p-16 shadow-lg border border-gray-200">
          {/* Decorative Quote Mark */}
          <div className="absolute -top-6 left-8 md:-top-8 md:-left-4 text-8xl text-gold font-serif opacity-50">“</div>
          
          <div className="relative z-10 text-center md:text-left">
            <p className="text-2xl md:text-3xl font-heading font-bold text-navy leading-relaxed mb-8">
              Most IMOs promise leads but deliver frustration. <span className="text-gold">We deliver a Process.</span>
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              We help you move from transactional sales to a consultative 'Longevity Planning' practice. This justifies higher premiums and builds deeper trust.
            </p>
            
            <div className="flex items-center justify-center md:justify-start gap-4 mt-8 border-t border-gray-100 pt-8">
              <div>
                <p className="text-navy font-bold text-base uppercase tracking-wide">Expert Insight</p>
                <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mt-1">Longevity Planners Philosophy</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};