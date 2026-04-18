/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { 
  Play, 
  ExternalLink, 
  Mail, 
  Instagram, 
  Twitter, 
  Youtube, 
  Linkedin, 
  X, 
  ChevronRight,
  ArrowUpRight,
  Cpu,
  Monitor,
  Volume2,
  Film
} from 'lucide-react';
import { config } from './config';

/**
 * Icons mapping for socials
 */
const platformIcons: Record<string, any> = {
  Instagram,
  Twitter,
  Youtube,
  LinkedIn: Linkedin,
};

/**
 * Service Icons mapping
 */
const serviceIcons = [Film, Cpu, Volume2, Monitor];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const scrollRef = useRef(null);
  const footerRef = useRef<HTMLElement>(null);
  const [pikachuX, setPikachuX] = useState(0);
  const { scrollYProgress } = useScroll();
  const headerOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0.8]);
  const headerBlur = useTransform(scrollYProgress, [0, 0.1], [0, 10]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!footerRef.current) return;
      const rect = footerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      // Keep Pikachu within bounds
      if (x >= 0 && x <= rect.width) {
        setPikachuX(x - 20); // Center the small sprite a bit
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const letterVariants = {
    initial: { y: 100, opacity: 0 },
    animate: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: { delay: i * 0.1, duration: 0.8, ease: "circOut" },
    }),
  };

  return (
    <div className="min-h-screen font-sans selection:bg-accent selection:text-white">
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loader"
            exit={{ y: "-100%", transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } }}
            className="fixed inset-0 z-[100] bg-ink flex items-center justify-center overflow-hidden"
          >
            <div className="flex gap-4 overflow-hidden">
              {"SAPS".split("").map((letter, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  initial="initial"
                  animate="animate"
                  variants={letterVariants}
                  className="font-display text-8xl md:text-9xl font-black text-white"
                >
                  {letter}
                </motion.span>
              ))}
            </div>
            <motion.div 
               initial={{ width: 0 }}
               animate={{ width: "200px" }}
               transition={{ delay: 0.5, duration: 2, ease: "easeInOut" }}
               className="absolute bottom-20 h-[1px] bg-accent"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navbar */}
      <motion.nav 
        style={{ opacity: headerOpacity, backdropFilter: `blur(${headerBlur}px)` }}
        className="fixed top-0 left-0 w-full z-50 px-12 py-6 flex justify-between items-center border-b border-white/5 bg-ink/50"
      >
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col group cursor-pointer"
        >
          <span className="font-sans text-xl font-extrabold uppercase tracking-tight leading-none group-hover:text-accent transition-colors">{config.personal.name}</span>
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent mt-1">Growth & Content Specialist</span>
        </motion.div>
        
        <div className="hidden md:flex gap-10">
          {['Work', 'Services', 'Experience', 'Contact'].map((item, i) => (
            <motion.a 
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + i * 0.1 }}
              className="font-sans text-[12px] font-medium uppercase tracking-widest text-text-dim hover:text-white transition-all relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent group-hover:w-full transition-all duration-300" />
            </motion.a>
          ))}
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center px-12 overflow-hidden border-b border-white/5">
        {/* Animated Background Elements */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.1, 0.2, 0.1] 
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full bg-accent blur-[200px] pointer-events-none" 
        />
        
        <div className="relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 1.2 }}
            className="font-sans text-[10vw] md:text-[8vw] font-bold leading-[0.9] tracking-tighter mb-8"
          >
            Crafting Digital <br/>
            <motion.span 
              animate={{ color: ["#F8F9FA", "#2D60FF", "#F8F9FA"] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="italic"
            >
              Rhythm.
            </motion.span>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="font-sans font-normal text-lg md:text-2xl max-w-2xl opacity-50 leading-relaxed overflow-hidden"
          >
            {config.hero.tagline}
          </motion.p>
        </div>
      </section>

      {/* Experience Intro Section */}
      <section id="experience" className="py-32 px-12 border-b border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
          <div className="flex-1">
             <motion.div 
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="font-mono text-[10px] uppercase tracking-[0.5em] text-accent mb-8"
             >
               The Mission
             </motion.div>
             <motion.h2 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="text-5xl md:text-7xl font-bold leading-tight mb-8 tracking-tighter"
             >
               Building for <br/>
               the New Era.
             </motion.h2>
             <p className="text-xl text-text-dim leading-relaxed max-w-2xl">
               {config.personal.bio}
             </p>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-16">
            {[
              { label: 'Total Projects', val: '140+' },
              { label: 'Experience', val: '8 YRS' },
              { label: 'Workrate', val: '4K/60' },
              { label: 'Client Satisfaction', val: '100%' }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col"
              >
                <span className="text-[11px] text-accent-alt uppercase tracking-[0.3em] font-bold mb-2">{stat.label}</span>
                <b className="font-mono text-4xl text-white">{stat.val}</b>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase Section (Alone / Full Width) */}
      <section id="work" className="py-32 px-12 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-24">
            <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="font-mono text-[10px] uppercase tracking-[0.5em] text-accent mb-6"
            >
              Industry Partnerships
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-6xl md:text-8xl font-black uppercase tracking-tighter"
            >
              FEATURED CREATORS
            </motion.h2>
            <div className="h-[2px] w-24 bg-accent mt-8" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {config.work.map((item, i) => (
              <motion.a 
                key={item.id}
                href={item.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                <div className="relative aspect-square bg-surface border border-white/5 flex items-center justify-center p-12 transition-all duration-500 overflow-hidden shadow-2xl group-hover:border-accent/40">
                  {/* Hover Background Glow */}
                  <div className="absolute inset-0 bg-accent transition-all duration-500 opacity-0 group-hover:opacity-5 blur-[100px]" />
                  
                  <img 
                    src={item.logo} 
                    alt={item.name}
                    className="w-full h-full object-contain transition-all duration-700 opacity-40 grayscale group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-110 z-10"
                    referrerPolicy="no-referrer"
                  />
                  
                  <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all">
                    <ArrowUpRight className="text-accent" size={20} />
                  </div>
                </div>
                
                <div className="mt-8 flex flex-col items-center gap-2">
                  <span className="font-sans text-2xl font-black uppercase tracking-tighter group-hover:text-accent transition-colors">
                    {item.name}
                  </span>
                  <div className="flex items-center gap-2 opacity-30 group-hover:opacity-100 transition-opacity">
                    <span className="font-mono text-[9px] uppercase tracking-widest whitespace-nowrap">Explore Channel</span>
                    <Play className="fill-white" size={10} />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 border-b border-white/5 relative overflow-hidden bg-surface">
        <div className="max-w-7xl mx-auto px-12 grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-mono text-[10px] uppercase tracking-[0.4em] text-accent mb-6"
            >
              System Capabilities
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-bold leading-[0.9] mb-8"
            >
              TECHNICAL<br/>PRECISION
            </motion.h2>
            <p className="font-sans font-light text-lg text-text-dim max-w-md leading-relaxed">
              Combining artistic vision with deep technical knowledge of industry-leading post-production pipelines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/5 border border-white/5">
            {config.services.map((service, idx) => {
              const Icon = serviceIcons[idx % serviceIcons.length];
              return (
                <div 
                  key={idx}
                  className="p-10 bg-ink hover:bg-surface transition-colors group"
                >
                  <Icon className="mb-6 text-accent group-hover:scale-110 transition-transform" size={24} strokeWidth={1.5} />
                  <h3 className="text-lg font-bold uppercase mb-4 tracking-tighter">{service.title}</h3>
                  <p className="font-sans text-[13px] text-text-dim leading-relaxed font-normal">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-12 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="mb-16"
        >
          <div className="font-mono text-[10px] uppercase tracking-[0.5em] text-accent mb-8">Next Step</div>
          <h2 className="text-5xl md:text-7xl font-bold leading-none uppercase mb-12 tracking-tighter">
            {config.contact.heading}<br/>
            <span className="text-text-dim">{config.contact.subheading}</span>
          </h2>
          <p className="font-sans text-lg text-text-dim max-w-xl mx-auto leading-relaxed">
            {config.contact.cta}
          </p>
        </motion.div>

        <div className="flex flex-col items-center gap-10">
          <motion.a 
            href="https://x.com/Sapless111"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            className="bg-accent text-white px-12 py-5 rounded-none font-bold text-xs uppercase tracking-[0.2em] transition-transform shadow-[0_20px_40px_rgba(45,96,255,0.2)]"
          >
            Initiate Contact
          </motion.a>
          
          <div className="flex gap-6">
            {config.socials.map((social) => {
              const Icon = platformIcons[social.platform] || ExternalLink;
              return (
                <motion.a
                  key={social.platform}
                  href={social.url}
                  whileHover={{ y: -3, textShadow: "0 0 10px rgba(255,255,255,0.5)" }}
                  className="text-text-dim hover:text-white transition-colors p-4 border border-border rounded-none"
                  title={social.platform}
                >
                  <Icon size={18} strokeWidth={1.5} />
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline Footer (Sleek Interface) */}
      <footer 
        ref={footerRef}
        className="h-[80px] bg-[#111112] border-t border-[#1E1E20] flex items-center px-12 justify-between relative overflow-visible"
      >
        {/* Interactive Pikachu */}
        <motion.div
          animate={{ x: pikachuX }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="absolute -top-12 pointer-events-none z-50 w-12 h-12"
        >
          <img 
            src="https://img.pokemondb.net/sprites/black-white/anim/normal/pikachu.gif" 
            alt="Pikachu" 
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="flex items-center gap-6">
          <div className="font-mono text-[10px] uppercase tracking-widest text-[#444]">
            ALL RIGHTS RESERVED TO SAPS MY EDITOR 2026
          </div>
        </div>
        
        <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-text-dim hover:text-accent transition-colors cursor-pointer">
          contact@hour13studios.com
        </div>
      </footer>

      {/* Modal removed as per request */}
    </div>
  );
}
