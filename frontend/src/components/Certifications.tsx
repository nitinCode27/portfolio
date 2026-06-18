'use client';

import { motion } from 'framer-motion';
import { Award, CheckCircle2, ShieldCheck, Cpu, Database, Flame, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import * as LucideIcons from 'lucide-react';

const defaultCertifications = [
  {
    title: 'Programming in Java',
    issuer: 'NPTEL (National Programme on Technology Enhanced Learning)',
    type: 'technical',
    desc: 'Rigorous theoretical and practical Java development, OOP, and data structures scoring certification.',
    icon: 'ShieldCheck',
    color: 'text-violet-400 border-violet-500/30 bg-violet-500/5'
  },
  {
    title: 'Learn SQL',
    issuer: 'Udemy',
    type: 'database',
    desc: 'Comprehensive database design, relational schemas, indexing, and complex queries using MySQL.',
    icon: 'Database',
    color: 'text-blue-400 border-blue-500/30 bg-blue-500/5'
  },
  {
    title: 'Introduction to Generative AI',
    issuer: 'Google Cloud / Coursera',
    type: 'ai',
    desc: 'Foundations of Large Language Models, Generative AI models, and Google Cloud Vertex AI applications.',
    icon: 'Cpu',
    color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/5'
  },
  {
    title: 'Prompt Design in Vertex AI',
    issuer: 'Google Cloud',
    type: 'ai',
    desc: 'Specialized prompt engineering guidelines, zero-shot and few-shot reasoning models deployment in Vertex AI.',
    icon: 'Cpu',
    color: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/5'
  }
];

const defaultAchievements = [
  { text: 'Successfully built and deployed multiple Full Stack MERN web applications.', icon: 'CheckCircle2' },
  { text: 'Developed and simulated an AI-powered LMS (Learnify) with automated resume scoring.', icon: 'CheckCircle2' },
  { text: 'Completed the IBM Virtual Internship Program focusing on containers & deployment setups.', icon: 'CheckCircle2' },
  { text: 'Earned professional credentials in Java, SQL, and Generative AI.', icon: 'CheckCircle2' },
  { text: 'Worked on AI-integrated educational platforms and custom REST API design.', icon: 'CheckCircle2' }
];

interface CertificationsProps {
  certifications?: any[];
  achievements?: any[];
}

export default function Certifications({ certifications, achievements }: CertificationsProps) {
  const activeCerts = certifications && certifications.length > 0 ? certifications : defaultCertifications;
  const activeAchievements = achievements && achievements.length > 0 ? achievements : defaultAchievements;

  const triggerConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 60,
      origin: { y: 0.7 }
    });
  };

  // Dynamic icon helper
  const getIcon = (name: string) => {
    const IconComponent = (LucideIcons as any)[name];
    return IconComponent || HelpCircle;
  };

  return (
    <section id="credentials" className="py-24 px-6 relative">
      <div className="absolute bottom-0 right-1/4 translate-x-1/2 w-[350px] h-[350px] rounded-full bg-violet-600/5 blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Certifications */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="font-display font-extrabold text-3.5xl md:text-4xl text-gradient">
                Certifications &amp; Badges
              </h2>
              <p className="text-slate-400 text-sm md:text-base max-w-xl">
                Verifiable certifications earned from top academic institutions and industry portals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeCerts.map((cert, idx) => {
                const Icon = getIcon(cert.icon);
                return (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    key={idx}
                    onClick={() => {
                      triggerConfetti();
                      if (cert.file) {
                        const link = document.createElement('a');
                        link.href = cert.file;
                        const isPdf = cert.file.includes('application/pdf');
                        const ext = isPdf ? 'pdf' : 'png';
                        link.download = `${cert.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}.${ext}`;
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                      }
                    }}
                    className={`glass p-5 rounded-2xl border ${cert.color || 'text-violet-400 border-violet-500/30 bg-violet-500/5'} hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-4 hover:-translate-y-1`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between w-full">
                        <div className="p-2 rounded-lg bg-white/5 w-fit">
                          <Icon className="w-5 h-5" />
                        </div>
                        {cert.file && (
                          <span className="text-[10px] font-mono bg-violet-500/10 text-violet-300 px-2 py-0.5 rounded-full border border-violet-500/25 flex items-center gap-1">
                            <span>📎 PDF/Image</span>
                          </span>
                        )}
                      </div>
                      <h3 className="font-display font-bold text-slate-100 text-sm md:text-base leading-snug">
                        {cert.title}
                      </h3>
                      <p className="text-[11px] font-semibold text-slate-400 tracking-wider">
                        {cert.issuer}
                      </p>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {cert.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Achievements */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="font-display font-extrabold text-3.5xl md:text-4xl text-gradient-emerald">
                Key Achievements
              </h2>
              <p className="text-slate-400 text-sm md:text-base">
                Engineering milestones achieved during my Computer Science academic tenure.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="glass p-6 md:p-8 rounded-3xl border border-emerald-500/10 shadow-lg shadow-emerald-500/2 bg-black/30 space-y-4 glow-emerald"
            >
              <div className="flex items-center space-x-2 border-b border-white/5 pb-3">
                <Flame className="w-5 h-5 text-emerald-400" />
                <span className="font-semibold text-slate-200 text-sm font-display uppercase tracking-wider">Milestone Board</span>
              </div>

              <div className="space-y-4">
                {activeAchievements.map((item, idx) => {
                  const Icon = getIcon(item.icon);
                  return (
                    <div key={idx} className="flex items-start space-x-3.5 text-xs md:text-sm">
                      <Icon className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-300 leading-relaxed">
                        {item.text}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
