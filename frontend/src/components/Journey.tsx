'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Calendar, Award, HelpCircle } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

const defaultTimelineEvents = [
  {
    type: 'education',
    title: 'Bachelor of Technology (Computer Science Engineering)',
    institution: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow',
    duration: '2022 – 2026',
    description: 'Specializing in Full Stack Development and AI integrations. Maintained excellent scores. Coursework: Data Structures & Algorithms, DBMS, Operating Systems, OOP, Computer Networks.',
    icon: 'GraduationCap'
  },
  {
    type: 'internship',
    title: 'IBM Virtual Internship Program',
    institution: 'IBM Academic Alliance',
    duration: '2025',
    description: 'Completed practical labs focused on full-stack application setups, cloud computing integrations, and containerized deployments using Git and IBM Cloud tools.',
    icon: 'Briefcase'
  },
  {
    type: 'internship',
    title: 'PBEL Virtual Internship',
    institution: 'PBEL Software Solutions',
    duration: '2024',
    description: 'Gained hands-on experience designing relational database schemas, mapping database entities, and writing backend business logic for web apps.',
    icon: 'Briefcase'
  },
  {
    type: 'education',
    title: 'Intermediate (CBSE)',
    institution: 'Saint Mira Academy, Moradabad',
    duration: '2021 – 2022',
    description: 'Scored 70% in Science stream. Structured focus on core physics, chemistry, and mathematics foundations.',
    icon: 'GraduationCap'
  },
  {
    type: 'education',
    title: 'High School (CBSE)',
    institution: 'Saint Mira Academy, Moradabad',
    duration: '2019 – 2020',
    description: 'Scored 76%. Gained initial exposure to programming basics, logical science subjects, and mathematics.',
    icon: 'GraduationCap'
  }
];

interface JourneyProps {
  journey?: any[];
}

export default function Journey({ journey }: JourneyProps) {
  const activeTimeline = journey && journey.length > 0 ? journey : defaultTimelineEvents;

  // Dynamic icon helper
  const getIcon = (name: string) => {
    const IconComponent = (LucideIcons as any)[name];
    return IconComponent || HelpCircle;
  };

  return (
    <section id="journey" className="py-24 px-6 bg-black/20 relative">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-20">
          <h2 className="font-display font-extrabold text-4xl md:text-5xl text-gradient">
            Journey &amp; Education
          </h2>
          <div className="w-16 h-1 bg-violet-600 rounded-full" />
          <p className="max-w-xl text-slate-400 text-sm md:text-base">
            An interactive timeline tracing my academic path, software engineering education, and industry-led virtual internships.
          </p>
        </div>

        {/* Timeline Line & Cards */}
        <div className="relative border-l border-white/10 ml-4 md:ml-32 pl-6 md:pl-8 space-y-12 pb-8">
          {activeTimeline.map((event, idx) => {
            const Icon = getIcon(event.icon);
            const isEducation = event.type === 'education';
            return (
              <motion.div
                initial={{ opacity: 0, x: -35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={idx}
                className="relative"
              >
                {/* Node Icon on Timeline line */}
                <div className={`absolute -left-[39px] md:-left-[47px] top-1.5 p-2 rounded-full border ${
                  isEducation 
                    ? 'bg-violet-950 border-violet-500 text-violet-400' 
                    : 'bg-emerald-950 border-emerald-500 text-emerald-400'
                } z-10 flex items-center justify-center`}>
                  <Icon className="w-4 h-4" />
                </div>

                {/* Left Side Floating Date Indicator (Desktop only) */}
                <div className="hidden md:block absolute -left-[180px] top-2.5 w-[120px] text-right">
                  <span className="font-mono text-xs font-semibold text-slate-500 flex items-center justify-end space-x-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{event.duration}</span>
                  </span>
                </div>

                {/* Timeline Card */}
                <div className="glass p-6 rounded-2xl border border-white/5 hover:border-violet-500/10 transition-colors">
                  <div className="flex flex-col space-y-2">
                    {/* Mobile Only Date Badge */}
                    <span className="md:hidden self-start font-mono text-[10px] text-slate-400 bg-white/5 border border-white/5 px-2 py-0.5 rounded-full mb-1 flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{event.duration}</span>
                    </span>

                    <h3 className="font-display font-bold text-lg md:text-xl text-slate-100 leading-snug">
                      {event.title}
                    </h3>
                    
                    <span className={`text-xs font-semibold uppercase tracking-wider ${
                      isEducation ? 'text-violet-400' : 'text-emerald-400'
                    }`}>
                      {event.institution}
                    </span>

                    <p className="text-sm text-slate-400 leading-relaxed pt-2">
                      {event.description}
                    </p>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
