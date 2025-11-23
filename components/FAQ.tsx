import React from 'react';
import { HelpCircle } from 'lucide-react';

export const FAQ: React.FC = () => {
  const faqs = [
    {
      q: "Do I need a securities license?",
      a: "No. This system is designed for Life & Health licensed producers. You do not need a Series 65 to offer comprehensive longevity planning."
    },
    {
      q: "Is the commission split fair?",
      a: "Yes. We believe in high compensation for high producers. You start at 9% street commission with room to grow based on volume."
    },
    {
      q: "Who handles the paperwork?",
      a: "We support you, but the digital app is so easy, you barely need it. Our goal is to keep you in front of clients, not buried in forms."
    }
  ];

  return (
    <section className="py-20 bg-slate border-t border-gray-200">
      <div className="container mx-auto px-6 md:px-6 max-w-4xl">
        
        <div className="flex items-center justify-center gap-2 mb-12">
            <HelpCircle className="text-gold w-6 h-6" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-navy">Common Questions</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {faqs.map((item, idx) => (
                <div key={idx} className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <h3 className="font-bold text-navy mb-3">{item.q}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.a}</p>
                </div>
            ))}
        </div>

      </div>
    </section>
  );
};