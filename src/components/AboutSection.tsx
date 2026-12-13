import React from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  CheckCircle2, 
  Compass, 
  Clock, 
  HeartHandshake, 
  Target, 
  Award,
  Globe2,
  Calendar,
  MessageSquare
} from 'lucide-react';
import { PERSONAL_INFO, TIMELINE } from '../data/portfolioData';
import { usePortrait } from '../context/PortraitContext';
import { Reveal, StaggerContainer, StaggerItem } from './MotionPrimitives';

export const AboutSection: React.FC = () => {
  const { portraitUrl } = usePortrait();
  return (
    <section
      id="about"
      className="py-24 bg-[#0D1322] relative border-t border-slate-800/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <Reveal direction="up" className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono uppercase tracking-wider">
            <span>About Sayrul Islam</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white tracking-tight">
            We Design with Purpose &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500 animate-gradient-text">Build with Precision</span>
          </h2>
          
          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            Crafting minimal, ultra-fast, and conversion-engineered digital solutions for forward-thinking brands worldwide.
          </p>
        </Reveal>

        {/* 2-Column Story & Agency Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Left Column: Portrait & Agency Pillars */}
          <Reveal direction="left" className="lg:col-span-5 space-y-6">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="relative rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-900 shadow-2xl group"
            >
              <img
                src={portraitUrl || PERSONAL_INFO.aboutImage}
                alt="Sayrul Islam - Full Stack Web Developer"
                width={720}
                height={1080}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/5] sm:aspect-[2/3] object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement;
                  if (!target.dataset.fallbackApplied) {
                    target.dataset.fallbackApplied = '1';
                    target.src = '/Sayrul%20Islam.png';
                  }
                }}
              />
              <div className="p-6 bg-slate-950/90 border-t border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-heading font-bold text-white text-lg">Sayrul Islam</span>
                  <span className="text-xs font-mono text-amber-400">Founder & Lead Engineer</span>
                </div>
                <p className="text-xs text-slate-400">
                  Dhaka, Bangladesh &bull; Serving Clients in USA, UK, Canada, Australia, UAE & Globally
                </p>
                <div className="pt-2 flex items-center justify-between text-xs border-t border-slate-800/80">
                  <span className="text-slate-400 font-mono">WhatsApp: {PERSONAL_INFO.whatsappDisplay}</span>
                  <span className="text-emerald-400 font-medium inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Available for Hire
                  </span>
                </div>
              </div>
            </motion.div>
          </Reveal>

          {/* Right Column: Mission & Core Values */}
          <Reveal direction="right" className="lg:col-span-7 space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white leading-snug">
                More Than 06+ Years of Crafting High-Performance Web Architectures
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Hello! I am <strong className="text-white">Sayrul Islam</strong>. Over the last 6+ years, I have helped startups, eCommerce businesses, and independent brands build digital experiences that look stunning and convert visitors into long-term customers.
              </p>

              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                My engineering capabilities are not limited to HTML/CMS, WP, and PHP web applications. I architect complete full-stack web solutions using modern React, TypeScript, Next.js, and hardened backend APIs, ensuring sub-second load times and rigorous Core Web Vitals optimization.
              </p>
            </div>

            {/* 4 Pillars Bento */}
            <StaggerContainer staggerDelay={0.08} className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <StaggerItem direction="up">
                <motion.div
                  whileHover={{ y: -4, borderColor: 'rgba(245, 158, 11, 0.4)' }}
                  className="h-full p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-1.5 transition-colors"
                >
                  <div className="flex items-center gap-2 text-amber-400">
                    <Target className="w-4 h-4" />
                    <span className="text-sm font-bold font-heading text-white">Conversion-Obsessed</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Every button, color contrast, and layout flow is calibrated to maximize user engagement and business ROI.
                  </p>
                </motion.div>
              </StaggerItem>

              <StaggerItem direction="up">
                <motion.div
                  whileHover={{ y: -4, borderColor: 'rgba(16, 185, 129, 0.4)' }}
                  className="h-full p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-1.5 transition-colors"
                >
                  <div className="flex items-center gap-2 text-emerald-400">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm font-bold font-heading text-white">Sub-Second Speed</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Zero code bloat, clean semantic structure, and optimized asset delivery for 95+ PageSpeed scores.
                  </p>
                </motion.div>
              </StaggerItem>

              <StaggerItem direction="up">
                <motion.div
                  whileHover={{ y: -4, borderColor: 'rgba(56, 189, 248, 0.4)' }}
                  className="h-full p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-1.5 transition-colors"
                >
                  <div className="flex items-center gap-2 text-sky-400">
                    <HeartHandshake className="w-4 h-4" />
                    <span className="text-sm font-bold font-heading text-white">Direct Founder Access</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    No middle-managers or lost translations. You communicate directly with the lead developer via WhatsApp & Email.
                  </p>
                </motion.div>
              </StaggerItem>

              <StaggerItem direction="up">
                <motion.div
                  whileHover={{ y: -4, borderColor: 'rgba(250, 204, 21, 0.4)' }}
                  className="h-full p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-1.5 transition-colors"
                >
                  <div className="flex items-center gap-2 text-yellow-400">
                    <Globe2 className="w-4 h-4" />
                    <span className="text-sm font-bold font-heading text-white">Global Reliability</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Proven track record supporting brands across North America, Europe, Australia, and the Middle East.
                  </p>
                </motion.div>
              </StaggerItem>
            </StaggerContainer>

            {/* Direct CTA */}
            <div className="pt-2 flex items-center gap-4">
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm shadow-md transition-all hover:-translate-y-0.5"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat with Sayrul on WhatsApp</span>
              </a>
              <a
                href="/contact"
                className="text-xs sm:text-sm font-semibold text-slate-300 hover:text-white underline underline-offset-4 transition-colors"
              >
                Send Email Inquiry &rarr;
              </a>
            </div>
          </Reveal>

        </div>

        {/* Experience Milestones Timeline */}
        <div className="pt-8 border-t border-slate-800/80">
          <Reveal direction="up" className="mb-8">
            <h3 className="text-xl font-heading font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-400" />
              Career Journey &amp; Milestones
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              A continuous 6+ year trajectory of engineering high-impact web products.
            </p>
          </Reveal>

          <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TIMELINE.map((item, idx) => (
              <StaggerItem key={idx} direction="up" className="h-full">
                <motion.div
                  whileHover={{ y: -5, borderColor: 'rgba(245, 158, 11, 0.4)' }}
                  className="h-full p-6 rounded-2xl bg-slate-900/70 border border-slate-800/90 relative space-y-3 transition-colors"
                >
                  <div className="inline-block px-3 py-1 rounded-md text-xs font-mono font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30">
                    {item.year}
                  </div>
                  <h4 className="text-base font-heading font-bold text-white">
                    {item.title}
                  </h4>
                  <div className="text-xs font-medium text-slate-400">
                    {item.company}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-1 pt-2">
                    {item.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

      </div>
    </section>
  );
};

