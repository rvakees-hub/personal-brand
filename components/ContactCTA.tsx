import React from 'react';
import Button from './ui/Button';

const ContactCTA: React.FC = () => {
  return (
    <section id="contact" className="py-32 bg-black relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-600/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          Ready to Scale?
        </h2>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
          Stop guessing with your digital marketing. Let's implement a proven system to grow your business or freelance career today.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <Button variant="primary" size="lg" className="w-full sm:w-auto">
            Book a Free Strategy Call
          </Button>
          <Button variant="outline" size="lg" className="w-full sm:w-auto">
            View Case Studies
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;