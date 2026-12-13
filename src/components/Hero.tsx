import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  ArrowRight, 
  MessageSquare, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  Calculator, 
  Code2, 
  Zap, 
  Globe, 
  Award,
  Download,
  Camera
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { usePortrait } from '../context/PortraitContext';
import { AnimatedCounter, Reveal, SMOOTH_EASE } from './MotionPrimitives';

interface HeroProps {
  onOpenEstimator?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenEstimator }) => {
  const { portraitUrl, uploadFromFile, isCustom } = usePortrait();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Smooth scroll-linked parallax as user scrolls past the Hero section
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const orbParallaxY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const floatingCardParallaxY = useTransform(scrollYProgress, [0, 1], [0, -34]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      uploadFromFile(file);
      e.target.value = '';
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      uploadFromFile(file);
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative pt-28 sm:pt-36 pb-20 md:pb-28 overflow-hidden bg-gradient-to-b from-[#090D16] via-[#0D1322] to-[#090D16]"
    >
      {/* Background Decorative Grid & Ambient Glows (Continuous Drift + Scroll Parallax) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      
      <motion.div
        style={{ y: orbParallaxY }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-500/12 blur-[130px] rounded-full pointer-events-none animate-pulse-glow"
      />
      <motion.div
        style={{ y: orbParallaxY }}
        className="absolute top-1/3 left-1/4 w-[320px] h-[320px] bg-blue-600/12 blur-[120px] rounded-full pointer-events-none animate-orb-drift"
      />
      <motion.div
        style={{ y: orbParallaxY }}
        className="absolute bottom-1/4 right-1/6 w-[280px] h-[280px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none animate-orb-drift-alt"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Bio & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Pill Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: SMOOTH_EASE }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-medium shadow-sm"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Full Stack Web Developer &bull; 06+ Years Experience</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: SMOOTH_EASE }}
              className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-white tracking-tight leading-[1.1]"
            >
              We Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500 animate-gradient-text">High-Impact</span> Digital Experiences.
            </motion.h1>

            {/* Agency Positioning Statement */}
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: SMOOTH_EASE }}
              className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              <strong className="text-white font-semibold">Sayrul Islam</strong> is a modern digital agency crafting minimal, fast, and conversion-focused websites for brands, startups, and creators. We design with purpose and build with precision.
            </motion.p>

            {/* Core Competencies Quick Pills */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: SMOOTH_EASE }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1"
            >
              {[
                'Full-Stack PHP / WP',
                'Modern React & Next.js',
                'High-Conversion UI/UX',
                'E-Commerce & WooCommerce',
                'Core Web Vitals 95+'
              ].map((skill, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.26 + idx * 0.05, ease: SMOOTH_EASE }}
                  whileHover={{ y: -2, borderColor: 'rgba(245, 158, 11, 0.45)' }}
                  className="px-3 py-1 text-xs font-mono rounded-md bg-slate-900/90 text-slate-300 border border-slate-800 flex items-center gap-1.5 transition-colors"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  {skill}
                </motion.span>
              ))}
            </motion.div>

            {/* Primary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34, ease: SMOOTH_EASE }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-4"
            >
              {/* WhatsApp Direct */}
              <motion.a
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                id="hero-whatsapp-cta"
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-xl shadow-emerald-500/20 transition-colors duration-200"
              >
                <MessageSquare className="w-4 h-4 fill-slate-950" />
                <span>WhatsApp: {PERSONAL_INFO.whatsappDisplay}</span>
              </motion.a>

              {/* View Projects */}
              <motion.a
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                id="hero-projects-cta"
                href="#projects"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 font-semibold text-sm transition-colors duration-200"
              >
                <span>View Portfolio Projects</span>
                <ArrowRight className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition-transform duration-200" />
              </motion.a>

              {/* Cost Estimator */}
              <motion.a
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                id="hero-estimator-cta"
                href="#estimator"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-amber-300 border border-amber-500/30 text-xs sm:text-sm font-semibold transition-colors duration-200"
              >
                <Calculator className="w-4 h-4" />
                <span>Estimate Project Cost</span>
              </motion.a>
            </motion.div>

            {/* Trust Badges / Guarantees */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.44, ease: SMOOTH_EASE }}
              className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400 border-t border-slate-800/80"
            >
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Direct 1-on-1 Developer Access</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>100% Mobile & Speed Optimized</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-sky-400" />
                <span>sayrulislam.com &bull; Global Clients</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Sayrul Islam Portrait & Floating Stat Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: SMOOTH_EASE }}
            style={{ y: portraitParallaxY }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[420px]">
              
              {/* Continuous Ambient Soft Halo Behind Portrait */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-amber-500/15 via-transparent to-emerald-500/15 blur-2xl animate-pulse-glow pointer-events-none"
              />

              {/* Outer Decorative Frame with Subtle Gold Border & Interactive Drop/Click */}
              <div 
                className={`relative rounded-2xl overflow-hidden p-1.5 transition-all duration-300 shadow-2xl shadow-black/60 animate-border-glow ${
                  isDragging 
                    ? 'ring-4 ring-amber-400 scale-[1.02] bg-gradient-to-b from-amber-400 via-amber-600 to-amber-900' 
                    : 'bg-gradient-to-b from-amber-500/40 via-slate-800 to-slate-900 hover:ring-2 hover:ring-amber-500/50'
                }`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
              >
                {/* 100% Native Click Overlay using HTML Label (Never blocked by iframe sandboxes) */}
                <label 
                  htmlFor="hero-portrait-native-input"
                  className="absolute inset-0 z-30 cursor-pointer"
                  title="Click or drop your photo to update"
                >
                  <input
                    id="hero-portrait-native-input"
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={handleFileChange}
                  />
                </label>

                <div className="relative rounded-xl overflow-hidden bg-slate-950 aspect-[2/3] group">
                  
                  {/* Portrait of Sayrul Islam */}
                  <img
                    id="sayrul-hero-portrait"
                    src={portraitUrl}
                    alt="Sayrul Islam - Full Stack Web Developer & Digital Agency Founder"
                    width={720}
                    height={1080}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    loading="eager"
                    fetchPriority="high"
                    decoding="sync"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget as HTMLImageElement;
                      if (!target.dataset.fallbackApplied) {
                        target.dataset.fallbackApplied = '1';
                        target.src = '/Sayrul%20Islam.png';
                      }
                    }}
                  />

                  {/* Drag Active Overlay */}
                  {isDragging && (
                    <div className="absolute inset-0 bg-amber-500/30 backdrop-blur-sm flex flex-col items-center justify-center text-white font-medium p-4 text-center z-20">
                      <Camera className="w-10 h-10 mb-2 animate-bounce text-amber-300" />
                      <p className="text-sm font-bold">Drop photo to update!</p>
                    </div>
                  )}

                  {/* Quick Change Hint */}
                  <div className="absolute top-3 left-3 z-30 pointer-events-none">
                    {!isCustom ? (
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500 text-slate-950 text-xs font-bold font-mono shadow-lg shadow-amber-500/30">
                        <Camera className="w-3.5 h-3.5" />
                        <span>Select Sayrul Islam.png</span>
                      </div>
                    ) : (
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-700/80 text-amber-300 text-[11px] font-mono shadow-lg">
                        <Camera className="w-3.5 h-3.5" />
                        Click to change photo
                      </span>
                    )}
                  </div>

                  {/* Gradient Overlay for bottom caption */}
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-transparent flex flex-col justify-end p-4 z-10">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-base sm:text-lg font-heading font-bold text-white tracking-tight">
                          Sayrul Islam
                        </h2>
                        <p className="text-xs text-amber-400 font-mono">
                          Full Stack Web Developer
                        </p>
                      </div>
                      <div className="px-2.5 py-1 rounded-md bg-amber-500/20 backdrop-blur-sm border border-amber-500/40 text-amber-300 text-xs font-bold font-mono">
                        06+ Yrs Exp
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Floating Stat Card 1: Completed Projects (Top Right - Continuous Levitation + Scroll Parallax) */}
              <motion.div
                initial={{ opacity: 0, x: 24, y: -10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.65, delay: 0.35, ease: SMOOTH_EASE }}
                style={{ y: floatingCardParallaxY }}
                className="absolute -top-4 -right-4 sm:-right-6 z-20"
              >
                <div className="animate-float-slow bg-[#0F172A]/95 backdrop-blur-md p-3.5 rounded-xl border border-slate-700/80 shadow-xl flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-lg font-heading font-bold text-white leading-none">
                      {PERSONAL_INFO.completedProjects}
                    </div>
                    <div className="text-[11px] text-slate-400 font-medium mt-0.5">
                      Projects Delivered
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Stat Card 2: Client Satisfaction (Bottom Left - Opposite Phase Levitation + Scroll Parallax) */}
              <motion.div
                initial={{ opacity: 0, x: -24, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.65, delay: 0.48, ease: SMOOTH_EASE }}
                style={{ y: floatingCardParallaxY }}
                className="absolute -bottom-5 -left-4 sm:-left-6 z-20"
              >
                <div className="animate-float-reverse bg-[#0F172A]/95 backdrop-blur-md p-3.5 rounded-xl border border-emerald-500/30 shadow-xl flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <Sparkles className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <div className="text-lg font-heading font-bold text-white leading-none flex items-center gap-1">
                      {PERSONAL_INFO.satisfiedClients}
                      <span className="text-xs text-emerald-400 font-normal">Rating</span>
                    </div>
                    <div className="text-[11px] text-slate-400 font-medium mt-0.5">
                      Across 16+ Countries
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>

        {/* Global Numbers Bar with Scroll-Triggered Reveal & Live Count-Up */}
        <Reveal direction="up" delay={0.12} className="mt-16 sm:mt-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 bg-slate-900/60 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-xl">
            <div className="text-center sm:text-left border-r border-slate-800/60 last:border-r-0 pr-4">
              <div className="text-3xl sm:text-4xl font-heading font-bold text-amber-400">
                <AnimatedCounter value={6} padZero suffix="+" duration={1.1} />
              </div>
              <div className="text-xs sm:text-sm text-slate-300 font-semibold mt-1">
                Years Active Experience
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                PHP, CMS, React & Full-Stack
              </div>
            </div>

            <div className="text-center sm:text-left border-r border-slate-800/60 last:border-r-0 pr-4">
              <div className="text-3xl sm:text-4xl font-heading font-bold text-white">
                <AnimatedCounter value={180} suffix="+" duration={1.5} />
              </div>
              <div className="text-xs sm:text-sm text-slate-300 font-semibold mt-1">
                Completed Web Projects
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Stores, Web Apps & Portals
              </div>
            </div>

            <div className="text-center sm:text-left border-r border-slate-800/60 last:border-r-0 pr-4">
              <div className="text-3xl sm:text-4xl font-heading font-bold text-emerald-400">
                <AnimatedCounter value={99.4} decimals={1} suffix="%" duration={1.6} />
              </div>
              <div className="text-xs sm:text-sm text-slate-300 font-semibold mt-1">
                Client Satisfaction
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Verified 5-Star Reviews
              </div>
            </div>

            <div className="text-center sm:text-left">
              <div className="text-3xl sm:text-4xl font-heading font-bold text-amber-300">
                &lt; <AnimatedCounter value={1.0} decimals={1} suffix="s" duration={1.2} />
              </div>
              <div className="text-xs sm:text-sm text-slate-300 font-semibold mt-1">
                Average Load Speed
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Google PageSpeed 95+ Score
              </div>
            </div>
          </div>
        </Reveal>

        {/* Subtle Continuous Scroll Cue (Visible Even Before Scrolling) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-10 hidden sm:flex justify-center"
        >
          <a
            href="#services"
            aria-label="Scroll to explore services"
            className="inline-flex flex-col items-center gap-2 text-[11px] font-mono text-slate-500 hover:text-amber-400 transition-colors"
          >
            <span>Scroll to explore</span>
            <span className="w-5 h-8 rounded-full border border-slate-700 flex justify-center pt-1.5">
              <span className="w-1 h-2 rounded-full bg-amber-400 animate-scroll-wheel" />
            </span>
          </a>
        </motion.div>

      </div>
    </section>
  );
};

