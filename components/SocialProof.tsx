import React from 'react';
import { motion } from 'framer-motion';

const SocialProof: React.FC = () => {
  return (
    <section id="results" className="py-20 bg-black border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-gray-500 uppercase tracking-widest text-sm font-semibold mb-10">
          Trusted by Innovative Companies & Agencies
        </p>
        
        {/* Logo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.1, opacity: 1 }}
              className="flex justify-center"
            >
              <span className="text-2xl font-bold text-white/40 hover:text-white transition-colors">AGENCY {i}</span>
            </motion.div>
          ))}
        </div>

        {/* Testimonial Slider Mockup */}
        <div className="mt-24 max-w-4xl mx-auto bg-dark-800 p-8 md:p-12 border border-white/5 relative">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-gold-500 flex items-center justify-center text-black font-serif text-4xl">
            "
          </div>
          <p className="text-xl md:text-2xl text-gray-200 leading-relaxed italic font-light">
            "Vakeesan completely transformed our lead generation process. We went from chasing clients to having a calendar fully booked with qualified leads. The website redesign was just the cherry on top."
          </p>
          <div className="mt-8 flex items-center justify-center space-x-4">
            <img src="https://picsum.photos/seed/ceo1/50/50" alt="Client" className="w-12 h-12 rounded-full border border-white/20" />
            <div className="text-left">
              <h5 className="text-white font-bold text-sm">David Miller</h5>
              <p className="text-gray-500 text-xs uppercase tracking-wider">CEO, Miller Realty Group</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;