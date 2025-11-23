import React from 'react';
import { Star } from 'lucide-react';

export const Testimonial: React.FC = () => {
  // Professional placeholder for Tom Hegna
  const tomImage = "https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80";

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        
        <div className="flex flex-col items-center text-center">
          <div className="w-24 h-24 md:w-40 md:h-40 rounded-full overflow-hidden mb-8 border-4 border-slate shadow-xl">
             {/* Replace with actual Tom Hegna photo */}
             <img src={tomImage} alt="Tom Hegna" className="w-full h-full object-cover" />
          </div>

          <div className="flex gap-1 mb-6">
              {[1,2,3,4,5].map(i => (
                  <Star key={i} className="fill-gold text-gold w-5 h-5" />
              ))}
          </div>

          <h3 className="text-2xl md:text-3xl font-heading font-bold text-navy leading-relaxed mb-8 max-w-3xl">
              “The guaranteed issue component to the product really puts it over the top. It’s the product serious agents buy for themselves.”
          </h3>

          <div>
              <p className="text-navy font-bold text-lg">Tom Hegna</p>
              <p className="text-sm text-gray-500 font-medium uppercase tracking-wider mt-1">CLU, CHFC, CASL</p>
          </div>
        </div>

      </div>
    </section>
  );
};