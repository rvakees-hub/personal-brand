import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  const achievements = [
    "Award-winning Sri Lankan Entrepreneur",
    "Founder of UPBOLD (120+ Clients)",
    "Generated 5-10 High-Ticket Leads Daily",
    "Mentored 500+ Freelancers"
  ];

  return (
    <section id="about" className="py-24 bg-dark-900 relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Left: Image */}
        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -50 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="aspect-[4/5] relative rounded-sm overflow-hidden border border-white/10">
            <img 
              src="https://picsum.photos/seed/speaker/800/1000" 
              alt="Vakeesan Speaking" 
              className="w-full h-full object-cover grayscale opacity-90"
            />
            {/* Texture overlay */}
            <div className="absolute inset-0 bg-black/20" />
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold-500 z-10 hidden md:flex items-center justify-center">
             <span className="text-black font-extrabold text-xl">8+ <br/> Years</span>
          </div>
        </motion.div>

        {/* Right: Content */}
        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: 50 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div>
            <span className="text-gold-500 uppercase tracking-widest font-bold text-sm">Who is Vakeesan?</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
              From Freelancer to <br/> Agency Founder.
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              I started my journey with a simple goal: to master the digital landscape. Today, I run UPBOLD, a performance marketing agency that serves clients across 8 different countries.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mt-4">
              My mission isn't just about building websites; it's about building <span className="text-white font-semibold">systems that print money</span> for business owners. Whether it's through high-converting funnels or automated lead generation, I provide the infrastructure for scale.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {achievements.map((item, index) => (
              <div key={index} className="flex items-center space-x-3">
                <CheckCircle2 className="text-gold-500 w-6 h-6 flex-shrink-0" />
                <span className="text-gray-200 text-lg font-medium">{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-4">
             <div className="h-px w-full bg-white/10 mb-8" />
             <div className="flex justify-between items-center text-center">
                <div>
                   <h4 className="text-4xl font-bold text-white">120+</h4>
                   <p className="text-gray-500 text-sm uppercase mt-1">Clients Served</p>
                </div>
                <div>
                   <h4 className="text-4xl font-bold text-white">8</h4>
                   <p className="text-gray-500 text-sm uppercase mt-1">Countries</p>
                </div>
                <div>
                   <h4 className="text-4xl font-bold text-white">$5M+</h4>
                   <p className="text-gray-500 text-sm uppercase mt-1">Client Revenue</p>
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;