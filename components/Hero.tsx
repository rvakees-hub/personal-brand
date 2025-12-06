import React from 'react';
import { motion } from 'framer-motion';
import Button from './ui/Button';
import { ArrowRight, ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-900 pt-20">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-gold-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Text Content */}
        <div className="flex flex-col space-y-8 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-bold tracking-widest text-gold-500 mb-6 uppercase">
              Founder of UPBOLD
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tighter text-white">
              BUILD. <br />
              <span className="text-gray-500">SCALE.</span> <br />
              <span className="bg-gradient-to-r from-gold-400 to-white bg-clip-text text-transparent">DOMINATE.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed"
          >
            Vakeesan is an award-winning entrepreneur and marketing consultant helping business owners & freelancers grow digitally with premium websites, funnels, and performance marketing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <Button variant="primary" size="lg" icon={<ArrowRight size={18} />}>
              Book a Strategy Call
            </Button>
            <Button variant="outline" size="lg" icon={<ChevronRight size={18} />}>
              Learn My Story
            </Button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="pt-6 flex items-center justify-center lg:justify-start gap-4 text-sm text-gray-500"
          >
            <div className="flex -space-x-2">
               {[1,2,3].map(i => (
                 <div key={i} className="w-8 h-8 rounded-full border border-black bg-gray-700 overflow-hidden">
                   <img src={`https://picsum.photos/50/50?random=${i+20}`} alt="Client" className="w-full h-full object-cover" />
                 </div>
               ))}
            </div>
            <p>Trusted by 120+ Founders</p>
          </motion.div>
        </div>

        {/* Right: Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden lg:block h-[800px] w-full"
        >
          {/* Main Portrait Container */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[80%] h-[90%]">
             <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 bg-dark-800">
               {/* Replace with actual image of Vakeesan */}
               <img 
                src="https://picsum.photos/seed/businessman/800/1000" 
                alt="Vakeesan Portrait" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
               />
               
               {/* Overlay Gradient */}
               <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent opacity-80" />

               {/* Floating Card */}
               <div className="absolute bottom-10 left-10 right-10 p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-lg">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Generated Revenue</p>
                      <h3 className="text-3xl font-bold text-white">$2.4M+</h3>
                    </div>
                    <div className="h-8 w-24 flex items-end gap-1">
                      {[40, 60, 45, 80, 55, 90, 70].map((h, i) => (
                        <div key={i} style={{ height: `${h}%`}} className="w-full bg-gold-500 rounded-sm" />
                      ))}
                    </div>
                  </div>
               </div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;