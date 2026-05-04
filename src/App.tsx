/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Wrench, 
  Refrigerator, 
  Waves, 
  Zap, 
  Flame, 
  Calendar,
  Menu,
  X,
  ChevronRight,
  ArrowRight,
  Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SERVICES = [
  { icon: Refrigerator, title: 'Refrigerator Repair', desc: 'Cooling issues, leaks, and noise reduction for all major brands.' },
  { icon: Waves, title: 'Washer & Dryer', desc: 'Fixing spin cycles, drainage problems, and heating elements.' },
  { icon: Flame, title: 'Oven & Range', desc: 'Gas and electric stove repairs, igniter replacement, and calibration.' },
  { icon: Zap, title: 'Dishwasher', desc: 'Resolving cleaning quality issues, leaks, and control board failures.' },
];

const FEATURES = [
  'Certified Technicians',
  'Same-Day Service',
  '90-Day Warranty',
  'Upfront Pricing',
];

const VictronLogo = ({ className = "" }: { className?: string }) => (
  <div className={`flex flex-col items-center leading-none ${className}`}>
    <svg 
      viewBox="0 0 100 100" 
      className="w-12 h-12" 
      fill="currentColor"
    >
      <path d="M50 85 L35 45 L25 55 M50 85 L65 25" stroke="currentColor" strokeWidth="10" fill="none" strokeLinecap="round" />
      {/* Circuit circles */}
      <circle cx="25" cy="55" r="3" />
      <circle cx="18" cy="45" r="3" />
      <circle cx="31" cy="40" r="3" />
      <circle cx="24" cy="30" r="3" />
      <circle cx="37" cy="27" r="3" />
      {/* Circuit lines */}
      <path d="M25 55 L35 45 M18 45 L32 32 M31 40 L41 30 M24 30 L38 18 M37 27 L47 17" stroke="currentColor" strokeWidth="2" fill="none" />
    </svg>
    <div className="text-brand-primary font-black text-xs mt-1 uppercase tracking-tighter">Victrons</div>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    appliance: ''
  });

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, phone, appliance } = formData;
    if (!name || !phone || !appliance) {
      return;
    }
    
    // Construct WhatsApp message (27 is South Africa code for Hermanus area)
    const message = `Hello Victrons Appliances!

I would like to book a repair appointment.

*Name:* ${name}
*Phone:* ${phone}
*Appliance:* ${appliance}
*Location:* Hermanus, Western Cape

Please let me know when you are available.`;
    
    const whatsappLink = `https://wa.me/27627955901?text=${encodeURIComponent(message)}`;
    window.open(whatsappLink, '_blank');
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-brand-accent/30">
      {/* Top Banner */}
      <div className="bg-brand-primary text-white py-2 px-4 text-center text-xs font-medium tracking-wide">
        <span className="opacity-80">EMERGENCY SERVICE AVAILABLE 24/7 — </span>
        <a href="tel:0627955901" className="hover:text-brand-accent transition-colors font-bold">
          0627955901
        </a>
      </div>

      {/* Header */}
      <header 
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <VictronLogo className="text-brand-secondary group-hover:scale-110 transition-transform" />
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tight text-brand-primary leading-none uppercase">
                VICTRONS
              </span>
              <span className="text-[10px] font-bold text-slate-400 tracking-[0.2em] uppercase">
                Appliances
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('services')} className="text-sm font-bold text-slate-600 hover:text-brand-secondary transition-colors cursor-pointer">Services</button>
            <button onClick={() => scrollToSection('about')} className="text-sm font-bold text-slate-600 hover:text-brand-secondary transition-colors cursor-pointer">Pricing</button>
            <button onClick={() => scrollToSection('contact')} className="text-sm font-bold text-slate-600 hover:text-brand-secondary transition-colors cursor-pointer">FAQ</button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-6 py-2.5 bg-brand-secondary text-white text-sm font-bold rounded-full hover:bg-brand-secondary/90 transition-all shadow-lg shadow-brand-secondary/20"
            >
              Book Online
            </button>
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2 text-brand-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              <button onClick={() => scrollToSection('services')} className="text-2xl font-bold text-brand-primary">Services</button>
              <button onClick={() => scrollToSection('about')} className="text-2xl font-bold text-brand-primary">About Us</button>
              <button onClick={() => scrollToSection('contact')} className="text-2xl font-bold text-brand-primary">Contact</button>
              <div className="pt-6 border-t border-slate-100 flex flex-col gap-4">
                <a 
                  href="tel:0627955901" 
                  className="flex items-center justify-center gap-2 text-xl font-bold text-brand-accent underline underline-offset-8"
                >
                  <Phone size={20} /> 0627955901
                </a>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full py-4 bg-brand-primary text-white text-lg font-bold rounded-2xl"
                >
                  Book Appointment Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="grow">
        {/* Hero Section */}
        <section className="relative pt-10 pb-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-template-columns: 1fr 1fr; gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-light-accent text-brand-accent rounded-full text-xs font-black uppercase tracking-wider mb-6">
                  Expert Repair Services
                </div>
                <h1 className="text-6xl md:text-8xl font-black text-brand-primary leading-[1] tracking-tight mb-8">
                  Appliances Broken? <br/> <span className="text-brand-secondary">We Can Fix It.</span>
                </h1>
                <p className="text-xl text-slate-600 mb-10 max-w-xl leading-relaxed font-medium">
                  Fast, reliable, same-day repair for refrigerators, washers, ovens, and more. Certified technicians arriving in 4 hours or less.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-5 items-center">
                  <button 
                    onClick={() => scrollToSection('contact')}
                    className="group px-10 py-5 bg-brand-accent text-white font-black text-lg rounded-2xl hover:bg-brand-accent/90 transition-all flex items-center justify-center gap-2 shadow-2xl shadow-brand-accent/30"
                  >
                    Book Your Appointment
                  </button>
                </div>

                <div className="mt-12 grid grid-cols-2 gap-y-4 gap-x-8 border-t border-slate-100 pt-8">
                  {FEATURES.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="text-brand-accent shrink-0" size={18} />
                      <span className="text-sm font-semibold text-slate-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative hidden lg:block"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl skew-x-[-2deg]">
                  <img 
                    src="https://images.unsplash.com/photo-1581022295087-35e593704911?auto=format&fit=crop&q=80&w=1200" 
                    alt="Technician repairing appliance" 
                    className="w-full h-[600px] object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/40 to-transparent"></div>
                  
                  {/* Floating badge */}
                  <div className="absolute bottom-8 left-8 bg-white p-5 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-4 max-w-xs rotate-[2deg]">
                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center shrink-0">
                      <Clock size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-brand-primary">Arriving in 1 Hour</p>
                      <p className="text-xs text-slate-500">Fast local response team available today.</p>
                    </div>
                  </div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-accent/10 rounded-full blur-3xl -z-10"></div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-secondary/10 rounded-full blur-3xl -z-10"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section id="services" className="py-24 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-black text-brand-primary mb-6 tracking-tight">
              Our Repair <span className="text-brand-secondary">Specialties</span>
            </h2>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {SERVICES.map((service, index) => (
                <motion.div
                  key={index}
                  className="p-8 bg-white rounded-[32px] border border-slate-100 shadow-sm hover:shadow-2xl hover:border-transparent transition-all group pointer-events-auto"
                >
                  <div className="w-14 h-14 bg-brand-secondary/10 rounded-2xl flex items-center justify-center text-brand-secondary group-hover:bg-brand-secondary group-hover:text-white transition-all mb-6">
                    <service.icon size={28} />
                  </div>
                  <h3 className="text-2xl font-black text-brand-primary mb-3">{service.title}</h3>
                  <p className="text-slate-500 font-medium leading-relaxed mb-6">
                    {service.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature bar bar bar bar */}
        <div className="bg-slate-900 py-10 px-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex items-center gap-4">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <p className="text-white font-black text-lg">90-Day Warranty</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <p className="text-white font-black text-lg">Certified Parts</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <p className="text-white font-black text-lg">Licensed & Insured</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-3 h-3 rounded-full bg-purple-500"></div>
            <p className="text-white font-black text-lg">No Hidden Fees</p>
          </div>
        </div>

        {/* Contact info prominent section */}
        <section id="contact" className="py-24 bg-slate-50 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="grid lg:grid-cols-12 gap-16 items-start">
              <div className="lg:col-span-7">
                <span className="bg-blue-100 text-blue-600 px-4 py-1.5 rounded-full text-sm font-black uppercase tracking-wider mb-6 inline-block">
                  Support Available 24/7
                </span>
                <h2 className="text-5xl md:text-7xl font-black text-brand-primary mb-8 tracking-tight">
                  Get Immediate <br/> <span className="text-brand-secondary">Repair Help.</span>
                </h2>
                <p className="text-xl text-slate-600 mb-12 leading-relaxed font-medium pr-10">
                  Join 2,000+ local homeowners who trust our certified technicians for their most critical home repairs.
                </p>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="bg-brand-secondary text-white p-8 rounded-[32px] flex items-center gap-6 shadow-2xl shadow-brand-secondary/30">
                    <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                      <Phone size={28} strokeWidth={2.5} />
                    </div>
                    <div>
                      <p className="text-blue-100 text-xs font-black uppercase tracking-widest mb-1 italic">Call Technician</p>
                      <a href="tel:0627955901" className="text-2xl font-black whitespace-nowrap">
                        0627955901
                      </a>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 p-8 rounded-[32px] flex items-center gap-6 shadow-xl shadow-slate-100">
                    <div className="w-14 h-14 bg-slate-100 text-slate-400 rounded-2xl flex items-center justify-center">
                      <MapPin size={28} />
                    </div>
                    <div>
                      <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1 italic">Service Area</p>
                      <p className="text-xl font-black text-brand-primary whitespace-nowrap">
                        Hermanus, Western Cape
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <motion.div
                className="lg:col-span-5 bg-white p-10 md:p-12 rounded-[40px] shadow-2xl relative overflow-hidden border border-slate-100"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-secondary/5 rounded-full -mr-16 -mt-16"></div>
                <h3 className="text-3xl font-black text-brand-primary mb-8">Book Online</h3>
                <form className="space-y-6" onSubmit={handleBookingSubmit}>
                  <div className="space-y-4">
                    <input 
                      type="text" 
                      placeholder="Full Name" 
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-brand-secondary/10 focus:border-brand-secondary transition-all font-bold text-slate-800"
                    />
                    <input 
                      type="tel" 
                      placeholder="Phone Number" 
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-brand-secondary/10 focus:border-brand-secondary transition-all font-bold text-slate-800"
                    />
                    <input 
                      type="text" 
                      placeholder="What needs fixing?" 
                      value={formData.appliance}
                      onChange={(e) => setFormData({ ...formData, appliance: e.target.value })}
                      required
                      className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-brand-secondary/10 focus:border-brand-secondary transition-all font-bold text-slate-800"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-5 bg-brand-accent text-white font-black text-xl rounded-2xl hover:bg-brand-accent/90 transition-all shadow-xl shadow-brand-accent/20 active:scale-95"
                  >
                    Schedule Now
                  </button>
                  <p className="text-center text-xs text-slate-400 font-bold uppercase tracking-widest">
                    Licensed & Insured Technicians
                  </p>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 pt-16 pb-8 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <VictronLogo className="text-brand-secondary" />
                <div className="flex flex-col">
                  <span className="text-xl font-black tracking-tight text-brand-primary leading-none uppercase">
                    VICTRONS
                  </span>
                  <span className="text-[8px] font-bold text-slate-400 tracking-[0.2em] uppercase">
                    Appliances
                  </span>
                </div>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed max-w-xs mb-6">
                VICTRONS APPLIANCES Repair Inc. - Your trusted partner for appliance longevity and efficiency.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold text-brand-primary uppercase tracking-widest mb-6">Support</h4>
              <ul className="space-y-4 text-sm font-semibold text-slate-500">
                <li><button onClick={() => scrollToSection('services')} className="hover:text-brand-primary cursor-pointer">Repair Services</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-brand-primary cursor-pointer">Request Quote</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-brand-primary cursor-pointer">Service Areas</button></li>
                <li><button className="hover:text-brand-primary cursor-pointer">Help Center</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-brand-primary uppercase tracking-widest mb-6">Company</h4>
              <ul className="space-y-4 text-sm font-semibold text-slate-500">
                <li><button onClick={() => scrollToSection('about')} className="hover:text-brand-primary cursor-pointer">About VICTRONS</button></li>
                <li><button className="hover:text-brand-primary cursor-pointer">Meet the Team</button></li>
                <li><button className="hover:text-brand-primary cursor-pointer">Careers</button></li>
                <li><button className="hover:text-brand-primary cursor-pointer">Privacy Policy</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-brand-primary uppercase tracking-widest mb-6">Certifications</h4>
              <div className="flex flex-wrap gap-3">
                <div className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-400">EPA CERTIFIED</div>
                <div className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-400">FACTORY AUTHORIZED</div>
                <div className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-400">INSURED & BONDED</div>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs font-bold text-slate-400">
              © {new Date().getFullYear()} VICTRONS APPLIANCES Repair Inc. All rights reserved.
            </p>
            <div className="flex gap-6 text-slate-400 text-xs font-bold uppercase tracking-widest">
              <a href="#" className="hover:text-brand-primary">Terms</a>
              <a href="#" className="hover:text-brand-primary">License</a>
              <a href="#" className="hover:text-brand-primary">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
