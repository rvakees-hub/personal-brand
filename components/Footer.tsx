import React from 'react';
import { Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-900 border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-extrabold text-white">VAKEESAN<span className="text-gold-500">.</span></h3>
          <p className="text-gray-500 text-sm mt-2">© {new Date().getFullYear()} UPBOLD. All rights reserved.</p>
        </div>

        <div className="flex space-x-6">
          <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter size={20} /></a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors"><Youtube size={20} /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;