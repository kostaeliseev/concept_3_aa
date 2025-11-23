import React from 'react';
import { ShieldCheck, Banknote, Heart } from 'lucide-react';

export const BridgeBenefits: React.FC = () => {
  return (
    <section className="py-20 bg-white border-b border-gray-100">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        
        <div className="text-center mb-16">
          <span className="text-gold font-bold uppercase tracking-widest text-xs md:text-sm">The Product Engine</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy mt-3 mb-6">What is Bridge?</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Bridge by EquiTrust is the market's only <strong>Guaranteed-Issue</strong> hybrid annuity combined with Long-Term Care indemnity coverage. It removes the friction of traditional underwriting while protecting your clients' assets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            
            {/* Benefit 1 */}
            <div className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-slate transition-colors duration-300">
                <div className="w-16 h-16 bg-navy/5 rounded-full flex items-center justify-center mb-6">
                    <ShieldCheck className="text-navy w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">Guaranteed Issue</h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                    No medical exams. No health questions. Approval is virtually instant for ages 55-80. Stop losing cases to underwriting declines.
                </p>
            </div>

            {/* Benefit 2 */}
            <div className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-slate transition-colors duration-300">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mb-6">
                    <Banknote className="text-gold w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">Indemnity Benefits</h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                    Your clients get cash, not reimbursement hassles. They can use the funds for home care, modifications, or family caregivers.
                </p>
            </div>

            {/* Benefit 3 */}
            <div className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-slate transition-colors duration-300">
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-6">
                    <Heart className="text-wellnessGreen w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">Wellness Rewards</h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                    Includes the 'NeverStop' wellness program. It engages your clients physically and mentally, reducing claims and increasing your touchpoints.
                </p>
            </div>

        </div>
      </div>
    </section>
  );
};
