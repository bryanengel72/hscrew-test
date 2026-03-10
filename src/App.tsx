import { useState, useEffect, ReactNode } from 'react';
import { motion } from 'motion/react';
import { Instagram, Linkedin, Menu, X, ArrowRight } from 'lucide-react';

const FadeIn = ({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

const StaggerContainer = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-100px" }}
    variants={{
      visible: {
        transition: {
          staggerChildren: 0.2,
        },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

const StaggerItem = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 30 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] } },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Philosophy', href: '#about' },
    { name: 'Sessions', href: '#services' },
    { name: 'Pricing', href: '#investment' },
    { name: 'Book', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] font-body selection:bg-[var(--color-accent)] selection:text-white">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="#" className="font-display font-black text-2xl tracking-tighter uppercase">
            STUDIO<span className="text-[var(--color-accent)]">PRO</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-bold uppercase tracking-widest hover:text-[var(--color-accent)] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[var(--color-text)] text-white px-6 py-3 text-sm font-bold uppercase tracking-widest hover:bg-[var(--color-accent)] transition-colors inline-block"
            >
              Get Started
            </motion.a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-[var(--color-text)]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} strokeWidth={2.5} /> : <Menu size={28} strokeWidth={2.5} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 absolute top-full left-0 right-0 shadow-xl"
          >
            <div className="flex flex-col px-6 py-8 space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xl font-bold uppercase tracking-tight"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="z-10 pt-12 lg:pt-0">
            <motion.h1
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-display font-black text-6xl md:text-7xl lg:text-8xl mb-6 leading-[0.9] tracking-tighter uppercase"
            >
              Look<br />
              <span className="text-[var(--color-accent)]">Confident.</span><br />
              Be<br />
              Approachable.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg md:text-xl font-medium text-gray-600 max-w-lg mb-10"
            >
              Your headshot is your digital handshake. We coach you to look your absolute best, capturing authentic expression that gets you noticed.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center bg-[var(--color-accent)] text-white px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-blue-700 transition-colors duration-300"
              >
                Book Your Session <ArrowRight className="ml-2" size={18} />
              </motion.a>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
            className="relative h-[60vh] lg:h-[80vh] w-full bg-gray-100 overflow-hidden"
          >
            <motion.img
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2, ease: "easeOut" }}
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2574&auto=format&fit=crop"
              alt="Confident professional headshot"
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Philosophy / About */}
      <section id="about" className="py-24 md:py-32 px-6 md:px-12 bg-[var(--color-surface)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <h2 className="font-display font-black text-5xl md:text-6xl mb-6 tracking-tighter uppercase leading-none">
              Expression<br />Is Everything.
            </h2>
            <hr className="heavy-divider" />
            <div className="space-y-6 text-lg font-medium text-gray-700">
              <p>
                Most people hate having their picture taken. I get it. But my job isn't just to set up lights and press a button—it's to coach you.
              </p>
              <p>
                We work on the micro-expressions. The jawline. The eyes. We shoot, review, and refine until we capture the most confident, approachable version of you. 
              </p>
              <p className="font-bold text-[var(--color-text)] text-xl">
                No stiff poses. No fake smiles. Just authentic impact.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1000&auto=format&fit=crop" alt="Headshot example" className="w-full aspect-[4/5] object-cover" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop" alt="Headshot example" className="w-full aspect-[4/5] object-cover mt-8" referrerPolicy="no-referrer" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <FadeIn>
          <h2 className="font-display font-black text-5xl md:text-6xl mb-16 tracking-tighter uppercase">The Sessions</h2>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Service 1 */}
          <StaggerItem className="h-full">
            <motion.div 
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-[var(--color-surface)] p-10 h-full border-t-4 border-[var(--color-text)] hover:border-[var(--color-accent)] transition-colors"
            >
              <h3 className="font-display font-black text-3xl mb-2 uppercase tracking-tight">The Pro</h3>
              <p className="text-sm font-bold uppercase tracking-widest text-[var(--color-accent)] mb-6">Corporate & LinkedIn</p>
              <p className="font-medium text-gray-600 leading-relaxed">
                Designed for executives, realtors, and professionals. Clean, crisp, and authoritative. We'll nail the exact look you need to dominate your industry.
              </p>
            </motion.div>
          </StaggerItem>

          {/* Service 2 */}
          <StaggerItem className="h-full">
            <motion.div 
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-[var(--color-surface)] p-10 h-full border-t-4 border-[var(--color-text)] hover:border-[var(--color-accent)] transition-colors"
            >
              <h3 className="font-display font-black text-3xl mb-2 uppercase tracking-tight">The Talent</h3>
              <p className="text-sm font-bold uppercase tracking-widest text-[var(--color-accent)] mb-6">Actors & Creatives</p>
              <p className="font-medium text-gray-600 leading-relaxed">
                Theatrical and commercial looks that get you called in. Multiple outfit changes and lighting setups to show your full range to casting directors.
              </p>
            </motion.div>
          </StaggerItem>

          {/* Service 3 */}
          <StaggerItem className="h-full">
            <motion.div 
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-[var(--color-surface)] p-10 h-full border-t-4 border-[var(--color-text)] hover:border-[var(--color-accent)] transition-colors"
            >
              <h3 className="font-display font-black text-3xl mb-2 uppercase tracking-tight">The Team</h3>
              <p className="text-sm font-bold uppercase tracking-widest text-[var(--color-accent)] mb-6">Company Wide</p>
              <p className="font-medium text-gray-600 leading-relaxed">
                Consistent, high-end headshots for your entire company. Shot at your office or in-studio. Volume pricing available for teams of 5 or more.
              </p>
            </motion.div>
          </StaggerItem>
        </StaggerContainer>
      </section>

      {/* Pricing / Investment */}
      <section id="investment" className="py-24 md:py-32 px-6 md:px-12 bg-[var(--color-text)] text-white">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="font-display font-black text-5xl md:text-6xl mb-4 tracking-tighter uppercase">Straightforward Pricing.</h2>
            <p className="font-medium text-xl mb-16 text-gray-400">
              No hidden fees. Just world-class headshots.
            </p>

            <div className="space-y-6 mb-16">
              <div className="flex flex-col md:flex-row justify-between items-center border-b border-white/10 pb-6">
                <h3 className="font-display font-bold text-2xl uppercase tracking-tight mb-2 md:mb-0">The Pro Session</h3>
                <p className="text-2xl font-black text-[var(--color-accent)]">$450</p>
              </div>
              <div className="flex flex-col md:flex-row justify-between items-center border-b border-white/10 pb-6">
                <h3 className="font-display font-bold text-2xl uppercase tracking-tight mb-2 md:mb-0">The Talent Session</h3>
                <p className="text-2xl font-black text-[var(--color-accent)]">$650</p>
              </div>
              <div className="flex flex-col md:flex-row justify-between items-center border-b border-white/10 pb-6">
                <h3 className="font-display font-bold text-2xl uppercase tracking-tight mb-2 md:mb-0">The Team Session</h3>
                <p className="text-2xl font-black text-[var(--color-accent)]">Custom Quote</p>
              </div>
            </div>

            <div className="bg-white/5 p-8 border-l-4 border-[var(--color-accent)]">
              <p className="font-medium leading-relaxed">
                Session fee includes the shoot time, expression coaching, and unlimited outfit changes within your timeframe. High-resolution, fully retouched images are purchased separately at $150 per image, so you only pay for what you absolutely love.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <FadeIn>
          <h2 className="font-display font-black text-4xl md:text-5xl mb-16 tracking-tighter uppercase text-center">The Impact</h2>
        </FadeIn>
        
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <StaggerItem>
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-[var(--color-surface)] p-8 h-full"
            >
              <div className="flex text-[var(--color-accent)] mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                ))}
              </div>
              <p className="font-medium text-gray-700 leading-relaxed mb-6">
                "I've never liked a photo of myself until now. The coaching completely changed how I look on camera. I use this headshot everywhere."
              </p>
              <p className="font-bold uppercase tracking-tight">— David M., CEO</p>
            </motion.div>
          </StaggerItem>
          
          <StaggerItem>
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-[var(--color-surface)] p-8 h-full"
            >
              <div className="flex text-[var(--color-accent)] mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                ))}
              </div>
              <p className="font-medium text-gray-700 leading-relaxed mb-6">
                "Crisp, professional, and exactly what I needed to elevate my personal brand. The process was actually fun and completely painless."
              </p>
              <p className="font-bold uppercase tracking-tight">— Sarah K., Consultant</p>
            </motion.div>
          </StaggerItem>

          <StaggerItem>
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-[var(--color-surface)] p-8 h-full"
            >
              <div className="flex text-[var(--color-accent)] mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                ))}
              </div>
              <p className="font-medium text-gray-700 leading-relaxed mb-6">
                "Our entire executive team looks cohesive and approachable. Best corporate headshots we've ever had. Highly recommend the team session."
              </p>
              <p className="font-bold uppercase tracking-tight">— TechFlow Inc.</p>
            </motion.div>
          </StaggerItem>
        </StaggerContainer>
      </section>

      {/* Booking / Contact CTA */}
      <section id="contact" className="py-24 md:py-32 px-6 md:px-12 bg-[var(--color-surface)] border-t-8 border-[var(--color-text)]">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="mb-12">
              <h2 className="font-display font-black text-5xl md:text-6xl mb-4 tracking-tighter uppercase">Let's Shoot.</h2>
              <p className="font-medium text-xl text-gray-600">Drop your info below and we'll get you on the schedule.</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold uppercase tracking-widest mb-2">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full bg-white border-2 border-gray-200 p-4 focus:outline-none focus:border-[var(--color-accent)] transition-colors font-medium"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold uppercase tracking-widest mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full bg-white border-2 border-gray-200 p-4 focus:outline-none focus:border-[var(--color-accent)] transition-colors font-medium"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="session" className="block text-sm font-bold uppercase tracking-widest mb-2">Session Type</label>
                <select 
                  id="session" 
                  className="w-full bg-white border-2 border-gray-200 p-4 focus:outline-none focus:border-[var(--color-accent)] transition-colors font-medium appearance-none rounded-none"
                >
                  <option value="">Select...</option>
                  <option value="pro">The Pro (Corporate)</option>
                  <option value="talent">The Talent (Actor/Model)</option>
                  <option value="team">The Team (Corporate Group)</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold uppercase tracking-widest mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full bg-white border-2 border-gray-200 p-4 focus:outline-none focus:border-[var(--color-accent)] transition-colors font-medium resize-none"
                  placeholder="What are these headshots for?"
                ></textarea>
              </div>

              <div className="pt-4">
                <motion.button 
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[var(--color-text)] text-white px-10 py-5 font-bold uppercase tracking-widest text-sm hover:bg-[var(--color-accent)] transition-colors duration-300 w-full md:w-auto"
                >
                  Send Request
                </motion.button>
              </div>
            </form>
            
            <div className="mt-16 pt-16 border-t-2 border-gray-200 flex flex-col md:flex-row justify-between items-center">
              <div>
                <p className="font-bold uppercase tracking-widest text-sm text-gray-500 mb-1">Direct Line</p>
                <p className="font-display font-black text-3xl tracking-tighter">+1 (555) 123-4567</p>
              </div>
              <div className="mt-6 md:mt-0 flex space-x-4">
                <a href="#" className="bg-gray-200 p-3 hover:bg-[var(--color-accent)] hover:text-white transition-colors">
                  <Instagram size={24} />
                </a>
                <a href="#" className="bg-gray-200 p-3 hover:bg-[var(--color-accent)] hover:text-white transition-colors">
                  <Linkedin size={24} />
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--color-text)] text-white py-8 px-6 text-center">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="font-display font-black text-xl tracking-tighter uppercase mb-4 md:mb-0">
            STUDIO<span className="text-[var(--color-accent)]">PRO</span>
          </div>
          
          <div className="text-sm font-medium text-gray-400">
            &copy; {new Date().getFullYear()} Studio Pro Headshots. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

