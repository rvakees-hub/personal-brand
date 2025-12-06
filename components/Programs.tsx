import React from 'react';
import { motion } from 'framer-motion';
import Button from './ui/Button';

const Programs: React.FC = () => {
  const programs = [
    {
      title: "Freedom Freelancer",
      category: "Mentorship",
      image: "https://picsum.photos/seed/freelance/600/400",
      description: "The complete blueprint to starting and scaling your freelance business from $0 to $5k/month."
    },
    {
      title: "Website Design Mastery",
      category: "Course",
      image: "https://picsum.photos/seed/webdesign/600/400",
      description: "Master the art of high-ticket website design using WordPress & Elementor. No coding required."
    },
    {
      title: "Advanced Meta Ads",
      category: "Masterclass",
      image: "https://picsum.photos/seed/metaads/600/400",
      description: "Learn the exact strategies I use to generate 5-10 leads daily for my clients with profitable ROAS."
    }
  ];

  return (
    <section id="programs" className="py-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <span className="text-gold-500 uppercase tracking-widest font-bold text-sm">Education</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Learn My Systems
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            I don't just do the work; I teach it. Access the same frameworks and strategies I use to run my agency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-black border border-white/10 overflow-hidden group hover:border-gold-500/50 transition-colors"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={program.image} 
                  alt={program.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute top-4 left-4 bg-gold-500 text-black text-xs font-bold px-3 py-1 uppercase tracking-wide">
                  {program.category}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-white mb-3">{program.title}</h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  {program.description}
                </p>
                <button className="text-white text-sm font-bold uppercase tracking-widest border-b border-white/30 pb-1 hover:text-gold-500 hover:border-gold-500 transition-colors">
                  Learn More
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;