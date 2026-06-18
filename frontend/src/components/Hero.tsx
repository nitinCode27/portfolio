'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Download, Sparkles, Code2, Award, Briefcase } from 'lucide-react';
import confetti from 'canvas-confetti';

const defaultTitles = [
  'Full Stack Developer',
  'MERN Stack Developer',
  'Software Engineer',
  'AI Enthusiast'
];

interface HeroProps {
  personal?: any;
  hero?: any;
}

export default function Hero({ personal, hero }: HeroProps) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const titles = hero?.typingTitles && hero.typingTitles.length > 0 ? hero.typingTitles : defaultTitles;

  // Typing Effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = titles[titleIndex] || '';
    const typingSpeed = isDeleting ? 30 : 80;

    const handleType = () => {
      if (!isDeleting && currentText === fullText) {
        // Wait at the end of the text
        timer = setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % titles.length);
      } else {
        setCurrentText(
          isDeleting
            ? fullText.substring(0, currentText.length - 1)
            : fullText.substring(0, currentText.length + 1)
        );
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex, titles]);

  // Handle Resume Download Click (confetti effect)
  const handleResumeDownload = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.8 }
    });

    const resumeLink = personal?.resumeUrl || hero?.resumeUrl || '#';
    if (resumeLink && resumeLink !== '#') {
      if (resumeLink.startsWith('data:')) {
        const link = document.createElement('a');
        link.href = resumeLink;
        
        let filename = `${personal?.name || 'Nitin'}_Resume.pdf`;
        if (resumeLink.includes('image/png')) {
          filename = `${personal?.name || 'Nitin'}_Resume.png`;
        } else if (resumeLink.includes('image/jpeg') || resumeLink.includes('image/jpg')) {
          filename = `${personal?.name || 'Nitin'}_Resume.jpg`;
        }
        
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        window.open(resumeLink, '_blank');
      }
    } else {
      alert(`Downloading ${personal?.name || 'Nitin'}'s Resume (PDF).`);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const displayName = personal?.name || hero?.title || 'Nitin';
  const displayBadge = hero?.badge || personal?.education || 'Computer Science Engineering Graduate';
  const displayDesc = hero?.description || 'Passionate software engineer specializing in high-performance full-stack web platforms.';

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-6 overflow-hidden"
    >
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-violet-600/10 blur-[100px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] h-[350px] rounded-full bg-indigo-600/10 blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
        {/* Hero Text details */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/5 text-violet-400 text-xs font-semibold tracking-wide uppercase"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{displayBadge}</span>
          </motion.div>

          <div className="space-y-3">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display font-extrabold text-5xl md:text-7xl tracking-tight leading-[1.1]"
            >
              {displayName}
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-2xl md:text-3xl font-bold font-display text-slate-300 flex items-center h-10"
            >
              <span>I&apos;m a&nbsp;</span>
              <span className="text-gradient font-extrabold border-r-2 border-violet-500 pr-1 animate-pulse">
                {currentText}
              </span>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="max-w-xl text-base md:text-lg text-slate-400 leading-relaxed font-sans"
          >
            {displayDesc}
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4 pt-2 w-full"
          >
            <button
              onClick={() => scrollToSection('projects')}
              className="px-6 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-medium flex items-center space-x-2 transition-all duration-300 shadow-lg shadow-violet-600/20 hover:shadow-violet-600/35 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 py-3.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-200 font-medium flex items-center space-x-2 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Me</span>
            </button>

            <button
              onClick={handleResumeDownload}
              className="px-6 py-3.5 rounded-xl border border-emerald-500/30 bg-emerald-500/5 hover:bg-emerald-500/10 text-emerald-400 font-medium flex items-center space-x-2 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download CV</span>
            </button>
          </motion.div>

          {/* Core Metrics Counter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-3 gap-6 pt-10 border-t border-white/5 w-full max-w-lg"
          >
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-3xl text-gradient">5+</span>
              <span className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-1">Projects Built</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-3xl text-gradient">6+</span>
              <span className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-1">Certificates</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-3xl text-gradient">15+</span>
              <span className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-1">Tech Tools</span>
            </div>
          </motion.div>
        </div>

        {/* Visual Mock Terminal / Glowing Code Block */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="lg:col-span-5 relative w-full flex justify-center"
        >
          {/* Glass background panel */}
          <div className="relative w-full max-w-md rounded-2xl glass p-6 overflow-hidden shadow-2xl border border-white/10 glow-primary">
            {/* Terminal Top Buttons */}
            <div className="flex items-center justify-between pb-4 border-b border-white/5">
              <div className="flex space-x-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-xs text-slate-500 font-mono">nitin.json</span>
            </div>
            
            {/* Code Content */}
            <div className="pt-4 font-mono text-xs md:text-sm text-slate-300 space-y-2.5 overflow-x-auto leading-relaxed">
              <div>
                <span className="text-violet-400">const</span> <span className="text-blue-300">developer</span> = &#123;
              </div>
              <div className="pl-4">
                <span className="text-amber-300">name</span>: <span className="text-emerald-400">&apos;{displayName}&apos;</span>,
              </div>
              <div className="pl-4">
                <span className="text-amber-300">title</span>: <span className="text-emerald-400">&apos;{personal?.title || 'MERN & Full Stack Engineer'}&apos;</span>,
              </div>
              <div className="pl-4">
                <span className="text-amber-300">education</span>: <span className="text-emerald-400">&apos;{personal?.education || 'B.Tech CSE'}&apos;</span>,
              </div>
              <div className="pl-4">
                <span className="text-amber-300">skills</span>: [
              </div>
              <div className="pl-8 text-blue-200">
                <span className="text-emerald-400">&apos;React.js&apos;</span>, <span className="text-emerald-400">&apos;Node.js&apos;</span>, <span className="text-emerald-400">&apos;Express.js&apos;</span>,
              </div>
              <div className="pl-8 text-blue-200">
                <span className="text-emerald-400">&apos;MongoDB&apos;</span>, <span className="text-emerald-400">&apos;Java&apos;</span>, <span className="text-emerald-400">&apos;AI Integration&apos;</span>
              </div>
              <div className="pl-4">
                ],
              </div>
              <div className="pl-4">
                <span className="text-amber-300">passion</span>: <span className="text-emerald-400">&apos;{personal?.passion || 'Building smart apps'}&apos;</span>,
              </div>
              <div className="pl-4">
                <span className="text-amber-300">lookingFor</span>: <span className="text-emerald-400">&apos;{personal?.lookingFor || 'Software Engineer roles'}&apos;</span>
              </div>
              <div>
                &#125;;
              </div>
            </div>

            {/* Glowing Tech Logos Floating behind */}
            <div className="absolute -bottom-6 -right-6 text-slate-800 opacity-20 transform rotate-12">
              <Code2 className="w-32 h-32" />
            </div>
          </div>

          {/* Mini Floating Badges */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-4 -left-4 px-4 py-2.5 rounded-xl glass border border-white/10 flex items-center space-x-2 shadow-lg"
          >
            <div className="p-1.5 rounded-lg bg-violet-500/10 text-violet-400">
              <Code2 className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-slate-200">MERN Stack</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-4 -right-4 px-4 py-2.5 rounded-xl glass border border-white/10 flex items-center space-x-2 shadow-lg"
          >
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Award className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-slate-200">AI Integration</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
