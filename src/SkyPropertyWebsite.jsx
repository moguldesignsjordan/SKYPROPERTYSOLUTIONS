import React, { useEffect, useState } from 'react';
import { Phone, Mail, CheckCircle, Hammer, Ruler, Home, ArrowRight, Menu, X, Star, ShieldCheck, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SkyPropertyWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // SEO
  useEffect(() => {
    document.title = "Sky Property Solutions Inc | Detroit Remodeling & Renovation";
  }, []);

  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const services = [
    "Kitchens & Full Remodels",
    "Bathroom Remodels",
    "Basement Build-outs",
    "Framing & Drywall",
    "Windows & Doors",
    "Carpet & Flooring",
    "Painting (Interior/Exterior)",
    "Decks & Fences",
    "Granite Countertops",
    "Plumbing (Minor & Major)",
    "Electrical Work",
    "Commercial Renovations"
  ];

  const benefits = [
    {
      title: "All-in-One Solutions",
      desc: "From full remodels to minor repairs, we handle every aspect of your property upgrade.",
      icon: <Home className="w-8 h-8 text-blue-600" />
    },
    {
      title: "Clear Communication",
      desc: "No guessing games. We provide straight answers, simple estimates, and clear timelines.",
      icon: <CheckCircle className="w-8 h-8 text-blue-600" />
    },
    {
      title: "Quality Craftsmanship",
      desc: "We build to last, not to rush. Professional workmanship that raises your property value.",
      icon: <Hammer className="w-8 h-8 text-blue-600" />
    },
    {
      title: "Residential & Commercial",
      desc: "Trusted by homeowners, landlords, and small businesses across Metro Detroit.",
      icon: <Ruler className="w-8 h-8 text-blue-600" />
    }
  ];

  return (
    <div className="font-sans text-gray-800 antialiased bg-white overflow-x-hidden">
      
      {/* Navigation - Glassmorphism Effect */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className={`text-2xl font-bold tracking-tight transition-colors ${scrolled ? 'text-slate-900' : 'text-white md:text-white text-slate-900'}`}>
                SKY PROPERTY <span className="text-blue-500">SOLUTIONS</span>
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className={`font-medium transition hover:text-blue-500 ${scrolled ? 'text-gray-600' : 'text-white/90'}`}>Services</a>
              <a href="#about" className={`font-medium transition hover:text-blue-500 ${scrolled ? 'text-gray-600' : 'text-white/90'}`}>About</a>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-semibold transition shadow-lg flex items-center gap-2"
              >
                <Phone size={18} />
                313-350-4077
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`${scrolled ? 'text-gray-900' : 'text-white'} hover:text-blue-500`}>
                {isMenuOpen ? <X size={28} className="text-gray-900 relative z-50" /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white absolute top-0 left-0 w-full shadow-xl pt-20 pb-6 px-4"
            >
              <div className="space-y-4">
                <a href="#services" onClick={() => setIsMenuOpen(false)} className="block text-xl font-medium text-gray-800 border-b border-gray-100 pb-2">Services</a>
                <a href="#about" onClick={() => setIsMenuOpen(false)} className="block text-xl font-medium text-gray-800 border-b border-gray-100 pb-2">About Us</a>
                <a href="tel:3133504077" className="block text-xl font-bold text-blue-600">Call 313-350-4077</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop" 
            alt="Modern home interior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/40" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left w-full">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/20 border border-blue-400/30 text-blue-300 text-sm font-medium mb-6 backdrop-blur-sm">
              <Star size={14} fill="currentColor" /> Premier Detroit Renovations
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight drop-shadow-2xl">
              Residential & Commercial <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                Remodeling Done Right
              </span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-xl text-gray-200 mb-10 max-w-2xl leading-relaxed">
              Kitchens, baths, basements, and full renovations across Metro Detroit. 
              We deliver reliable property improvements with absolute quality craftsmanship.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="tel:3133504077" 
                className="bg-blue-600 hover:bg-blue-500 text-white text-lg px-8 py-4 rounded-lg font-bold transition shadow-[0_0_20px_rgba(37,99,235,0.5)] flex items-center justify-center gap-2"
              >
                <Phone size={20} />
                Get a Free Quote
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#services" 
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 text-lg px-8 py-4 rounded-lg font-bold transition flex items-center justify-center gap-2"
              >
                View Services
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </header>

      {/* Why Choose Us - Floating Cards */}
      <section className="py-24 bg-gray-50 relative">
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-slate-900/5 to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Choose Sky Property?</h2>
            <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full mb-6" />
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">We bring professionalism and respect to every job site, ensuring your project is completed on time and within budget.</p>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {benefits.map((item, index) => (
              <motion.div 
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-2xl shadow-lg shadow-gray-200/50 border border-gray-100 transition-all duration-300"
              >
                <div className="mb-6 bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center text-blue-600 rotate-3 transition-transform group-hover:rotate-0">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section - Split Layout */}
      <section id="about" className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 relative"
            >
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
              <img 
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2031&auto=format&fit=crop" 
                alt="Contractor working" 
                className="rounded-2xl shadow-2xl w-full object-cover h-[500px] relative z-10"
              />
              <div className="absolute bottom-10 -right-10 bg-white p-6 rounded-xl shadow-xl z-20 hidden md:block max-w-xs">
                 <div className="flex items-center gap-4 mb-2">
                    <ShieldCheck className="text-green-500" size={32} />
                    <span className="font-bold text-slate-900">Licensed & Insured</span>
                 </div>
                 <p className="text-sm text-gray-500">We take zero shortcuts. Your property is protected.</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Updating Detroit Properties, <br/>
                <span className="text-blue-600">One Project at a Time</span>
              </h2>
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  Sky Property Solutions Inc helps homeowners, landlords, and small businesses upgrade their properties with dependable remodeling and repair services.
                </p>
                <p>
                  Whether you need a bathroom refresh, a basement build-out, new flooring, or a full renovation, we bring craftsmanship, clear timelines, and respectful service to every job.
                </p>
                <div className="bg-slate-50 p-6 rounded-xl border-l-4 border-blue-600">
                  <p className="font-bold text-slate-800 italic">
                    "Our goal is simple: professional workmanship, clean job sites, and results that raise property value."
                  </p>
                </div>
              </div>
              <div className="mt-10">
                <motion.a 
                  whileHover={{ x: 10 }}
                  href="#contact" 
                  className="text-blue-600 font-bold hover:text-blue-800 flex items-center gap-2 text-lg"
                >
                  Contact us for a consultation <ArrowRight size={24} />
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services List - Dark Mode Grid */}
      <section id="services" className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-slate-800 to-transparent opacity-30" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Our Services</h2>
            <p className="text-gray-400 text-lg">Comprehensive remodeling for residential and commercial properties.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.03, backgroundColor: "rgb(30, 41, 59)" }}
                className="flex items-center gap-4 bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 cursor-default group"
              >
                <div className="bg-blue-600/20 p-2 rounded-lg group-hover:bg-blue-600 transition-colors">
                  <CheckCircle className="text-blue-400 group-hover:text-white transition-colors" size={20} />
                </div>
                <span className="text-lg font-medium tracking-wide">{service}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="contact" className="py-24 bg-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-8"
          >
            Ready to Improve Your Property?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-blue-100 mb-12"
          >
            Contact us today for a straightforward quote. We are ready to help with your next project.
          </motion.p>
          
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:3133504077" 
              className="bg-white text-blue-600 hover:bg-gray-50 px-8 py-5 rounded-xl font-bold text-xl flex items-center justify-center gap-3 shadow-2xl transition"
            >
              <Phone className="fill-current" />
              Call or Text: 313-350-4077
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:info@hisdomainname.com" 
              className="bg-blue-700/50 backdrop-blur-sm text-white hover:bg-blue-700 px-8 py-5 rounded-xl font-bold text-xl flex items-center justify-center gap-3 shadow-xl transition border border-blue-400/30"
            >
              <Mail />
              Email Us
            </motion.a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-gray-400 py-16 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-gray-800 pb-12">
            <div>
              <h3 className="text-white text-xl font-bold mb-6 tracking-wide">SKY PROPERTY SOLUTIONS</h3>
              <p className="leading-relaxed mb-6">Residential and Commercial Remodeling Done Right.</p>
              <div className="flex items-center gap-2 text-sm bg-slate-900 w-fit px-3 py-1 rounded-full border border-slate-800">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Serving Metro Detroit
              </div>
            </div>
            
            <div>
              <h3 className="text-white text-xl font-bold mb-6">Contact Info</h3>
              <a href="tel:3133504077" className="flex items-center gap-3 mb-4 hover:text-white transition group">
                <div className="bg-slate-900 p-2 rounded-lg group-hover:bg-blue-600 transition-colors">
                  <Phone size={18} className="text-blue-500 group-hover:text-white"/> 
                </div>
                313-350-4077
              </a>
              <a href="mailto:info@hisdomainname.com" className="flex items-center gap-3 hover:text-white transition group">
                 <div className="bg-slate-900 p-2 rounded-lg group-hover:bg-blue-600 transition-colors">
                  <Mail size={18} className="text-blue-500 group-hover:text-white"/> 
                </div>
                info@hisdomainname.com
              </a>
            </div>

            <div>
              <h3 className="text-white text-xl font-bold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                <li><a href="#services" className="hover:text-blue-400 transition flex items-center gap-2"><ArrowRight size={14}/> Services</a></li>
                <li><a href="#about" className="hover:text-blue-400 transition flex items-center gap-2"><ArrowRight size={14}/> About Us</a></li>
                <li><a href="#contact" className="hover:text-blue-400 transition flex items-center gap-2"><ArrowRight size={14}/> Get a Quote</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 text-center text-sm text-gray-600">
            <p>&copy; {new Date().getFullYear()} Sky Property Solutions Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SkyPropertyWebsite;