import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Layout, Zap, ArrowUpRight } from 'lucide-react';
import { Service } from '../types';

const Services: React.FC = () => {
  const services: Service[] = [
    {
      id: '1',
      title: "Performance Marketing",
      description: "Data-driven Meta & Google Ads strategies that generate consistent, high-quality leads for your business. We stop the scroll and get the click.",
      icon: 'marketing'
    },
    {
      id: '2',
      title: "Website Design",
      description: "Premium WordPress & Shopify developments. I design digital storefronts that build authority and convert visitors into paying loyal customers.",
      icon: 'web'
    },
    {
      id: '3',
      title: "Funnels & Automation",
      description: "Automated systems that nurture leads while you sleep. From email sequences to CRM integrations, we build the engine for your growth.",
      icon: 'funnel'
    }
  ];

  const getIcon = (type: string) => {
    switch(type) {
      case 'marketing': return <BarChart3 className="w-8 h-8" />;
      case 'web': return <Layout className="w-8 h-8" />;
      case 'funnel': return <Zap className="w-8 h-8" />;
      default: return <Zap className="w-8 h-8" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-dark-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <span className="text-gold-500 uppercase tracking-widest font-bold text-sm">What I Do</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
              Comprehensive Solutions <br/> for Digital Growth.
            </h2>
          </div>
          <div className="hidden md:block">
            <button className="text-white border-b border-white pb-1 hover:text-gold-500 hover:border-gold-500 transition-colors">
              View All Services
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 30 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative bg-white/5 border border-white/5 hover:border-gold-500/50 p-8 md:p-12 transition-all duration-500 hover:bg-white/10"
            >
              <div className="mb-8 p-4 bg-black w-fit border border-white/10 rounded-sm text-gold-500 group-hover:scale-110 transition-transform duration-500">
                {getIcon(service.icon)}
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-gold-500 transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-400 leading-relaxed mb-8">
                {service.description}
              </p>

              <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-4 group-hover:translate-x-0">
                <ArrowUpRight className="text-gold-500 w-6 h-6" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;