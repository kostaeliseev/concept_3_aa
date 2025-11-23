import React from 'react';
import { Play } from 'lucide-react';

export const VideoSection: React.FC = () => {
  // Placeholder for a high-end office environment
  const thumbnail = "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80";

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-navy">See The System In Action</h2>
          <p className="text-gray-500 mt-2">Real agents. Real checks. Real results.</p>
        </div>

        <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl group cursor-pointer">
          <img 
            src={thumbnail} 
            alt="Agent Success Story" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100" 
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-navy/30 group-hover:bg-navy/20 transition-colors flex items-center justify-center">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50 transition-transform transform group-hover:scale-110">
              <div className="w-14 h-14 bg-gold rounded-full flex items-center justify-center shadow-lg pl-1">
                <Play className="w-6 h-6 text-white fill-white" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};