import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import About from './components/About';
import Services from './components/Services';
import Programs from './components/Programs';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-black text-white selection:bg-gold-500 selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <About />
        <Services />
        <Programs />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;