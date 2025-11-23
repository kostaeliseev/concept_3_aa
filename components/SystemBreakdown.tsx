import React from 'react';
import { Users, Calculator, ShieldCheck, RefreshCw } from 'lucide-react';

export const SystemBreakdown: React.FC = () => {
  const steps = [
    {
      icon: Users,
      title: "The Acquisition Engine",
      desc: "Access our turnkey \"LTC Workshop\" decks and proven seminar systems to fill the room with qualified prospects."
    },
    {
      icon: Calculator,
      title: "The Conversion Tool",
      desc: "Use our proprietary LTC Calculator to show clients exactly what their risk looks like in dollars and cents."
    },
    {
      icon: ShieldCheck,
      title: "The Product Engine",
      desc: "Bridge by EquiTrust. The only solution with $10k avg commission and ~0% Medical Declines."
    },
    {
      icon: RefreshCw,
      title: "The Retention Lock",
      desc: "The NeverStop Wellness program keeps you top-of-mind with clients every single month."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-navy mb-4">The System Breakdown</h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            It’s not just a product. <span className="text-navy font-bold">It’s a business model.</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-row md:flex-col items-start gap-4 md:gap-0 group border-b border-gray-100 pb-8 md:border-none md:pb-0 last:border-0">
              {/* Icon */}
              <div className="shrink-0 w-12 h-12 md:w-16 md:h-16 bg-slate rounded-xl md:rounded-2xl flex items-center justify-center md:mb-6 border border-gray-100 group-hover:border-gold/30 group-hover:bg-gold/10 transition-colors">
                <step.icon className="w-6 h-6 md:w-8 md:h-8 text-navy group-hover:text-gold transition-colors" />
              </div>
              
              {/* Content */}
              <div>
                <h3 className="text-lg md:text-xl font-bold text-navy mb-2 md:mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                    {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};