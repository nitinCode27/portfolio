'use client';

import { motion } from 'framer-motion';
import { User, MapPin, Mail, GraduationCap, Phone, Sparkles, HelpCircle } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

interface AboutProps {
  personal?: any;
  about?: any;
}

export default function About({ personal, about }: AboutProps) {
  // Dynamic icon helper
  const getIconComponent = (iconName: string) => {
    const IconComponent = (LucideIcons as any)[iconName];
    return IconComponent || HelpCircle;
  };

  const bioParagraphs = about?.bio && about.bio.length > 0 ? about.bio : [
    'I am a Computer Science Engineering graduate from Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow.',
    'I specialize in building scalable web applications using the MERN Stack. Over the last year, my focus has shifted towards AI integrations.',
    'I am actively seeking opportunities for Software Developer, MERN Stack Developer, and Full Stack Developer roles.'
  ];

  const interests = about?.interests && about.interests.length > 0 ? about.interests : [
    { name: 'Full Stack Development', desc: 'MERN Stack applications', icon: 'Code' },
    { name: 'Artificial Intelligence', desc: 'AI APIs & LLM Integrations', icon: 'Cpu' },
    { name: 'Cloud Computing', desc: 'Serverless & deployments', icon: 'Globe' },
    { name: 'Software Engineering', desc: 'Clean architectures & OOP', icon: 'Laptop' }
  ];

  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full bg-indigo-600/5 blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <h2 className="font-display font-extrabold text-4xl md:text-5xl text-gradient">
            {about?.title || 'About Me'}
          </h2>
          <div className="w-16 h-1 bg-violet-600 rounded-full" />
          <p className="max-w-xl text-slate-400 text-sm md:text-base">
            {about?.subtitle || 'Discover my background, engineering interests, and the career paths I am passionate about.'}
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Photo Card & Contact Info Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 flex flex-col space-y-6"
          >
            {/* Picture block */}
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden glass border border-white/10 group shadow-2xl glow-primary">
              {personal?.profilePicture ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img 
                  src={personal.profilePicture} 
                  alt={personal?.name || 'Developer Profile'} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                /* Sleek Gradient & Icon Fallback when profile image is unset */
                <div className="w-full h-full bg-gradient-to-tr from-violet-950/60 to-slate-900 flex flex-col items-center justify-center p-8 text-center space-y-4">
                  <div className="w-20 h-20 rounded-full bg-violet-600/10 border border-violet-500/25 flex items-center justify-center text-violet-400">
                    <User className="w-10 h-10" />
                  </div>
                  <h4 className="font-display font-bold text-slate-200">{personal?.name || 'Nitin'}</h4>
                  <p className="text-xs text-slate-500 max-w-[200px] leading-relaxed">No picture uploaded yet. Add a professional photo in the admin dashboard panel.</p>
                </div>
              )}
              {/* Overlay Glass Badge */}
              <div className="absolute bottom-4 left-4 px-3.5 py-1.5 rounded-full border border-violet-500/30 bg-black/60 backdrop-blur-md text-violet-400 text-[10px] font-bold tracking-wide uppercase flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>MERN Developer</span>
              </div>
            </div>

            {/* Quick Contacts details inside About */}
            <div className="glass p-6 rounded-2xl border border-white/5 space-y-4 text-xs md:text-sm">
              <div className="flex items-center space-x-3 text-slate-300">
                <GraduationCap className="w-5 h-5 text-violet-400 flex-shrink-0" />
                <span>{personal?.education || 'B.Tech CSE Graduate'}</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-300">
                <MapPin className="w-5 h-5 text-violet-400 flex-shrink-0" />
                <span>{personal?.location || 'India'}</span>
              </div>
              {personal?.email && (
                <div className="flex items-center space-x-3 text-slate-300">
                  <Mail className="w-5 h-5 text-violet-400 flex-shrink-0" />
                  <a href={`mailto:${personal.email}`} className="hover:text-violet-400 transition-colors truncate">{personal.email}</a>
                </div>
              )}
              {personal?.phone && (
                <div className="flex items-center space-x-3 text-slate-300">
                  <Phone className="w-5 h-5 text-violet-400 flex-shrink-0" />
                  <a href={`tel:${personal.phone}`} className="hover:text-violet-400 transition-colors">{personal.phone}</a>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Column - Bio Paragraphs */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8 flex flex-col justify-between glass p-8 md:p-10 rounded-3xl border border-white/5 bg-black/10"
          >
            <div className="space-y-6">
              <h3 className="text-xl font-bold font-display text-white flex items-center space-x-2">
                <User className="w-5 h-5 text-violet-500" />
                <span>{about?.greeting || 'My Background'}</span>
              </h3>
              
              <div className="space-y-4 text-slate-300 leading-relaxed text-sm md:text-base">
                {bioParagraphs.map((para: string, idx: number) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            {/* Sub-counters for Dynamic Bio Profile */}
            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-white/5 w-full mt-8">
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-2xl md:text-3xl text-gradient">{about?.stats?.projectsCount || '5+'}</span>
                <span className="text-[10px] text-slate-500 font-medium uppercase tracking-wider mt-1">Projects Built</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-2xl md:text-3xl text-gradient">{about?.stats?.certsCount || '6+'}</span>
                <span className="text-[10px] text-slate-500 font-medium uppercase tracking-wider mt-1">Certificates</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-2xl md:text-3xl text-gradient">{about?.stats?.toolsCount || '15+'}</span>
                <span className="text-[10px] text-slate-500 font-medium uppercase tracking-wider mt-1">Tech Tools</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Areas of Interest full-width grid below */}
        <div className="mt-16 space-y-6">
          <h3 className="text-xl font-bold font-display text-white text-center">
            Areas of Interest
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {interests.map((interest: any, idx: number) => {
              const Icon = getIconComponent(interest.icon);
              return (
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  key={idx}
                  className="glass p-5 rounded-xl border border-white/5 hover:border-violet-500/30 hover:bg-violet-500/5 transition-all duration-300 flex items-start space-x-4"
                >
                  <div className="p-2.5 rounded-lg bg-violet-600/10 text-violet-400 flex-shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-200 text-sm md:text-base">
                      {interest.name}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      {interest.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
