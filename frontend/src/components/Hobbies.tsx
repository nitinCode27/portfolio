'use client';

import { motion } from 'framer-motion';
import { Video, Image, Camera, Award, Compass, Heart, HelpCircle } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

const defaultHobbies = [
  { name: 'Video Editing', icon: 'Video', color: 'text-rose-400 bg-rose-500/5 border-rose-500/10' },
  { name: 'Photo Editing', icon: 'Image', color: 'text-amber-400 bg-amber-500/5 border-amber-500/10' },
  { name: 'Vlogging', icon: 'Camera', color: 'text-purple-400 bg-purple-500/5 border-purple-500/10' },
  { name: 'Chess', icon: 'Award', color: 'text-blue-400 bg-blue-500/5 border-blue-500/10' },
  { name: 'Traveling', icon: 'Compass', color: 'text-emerald-400 bg-emerald-500/5 border-emerald-500/10' }
];

interface HobbiesProps {
  hobbies?: any[];
}

export default function Hobbies({ hobbies }: HobbiesProps) {
  const activeHobbies = hobbies && hobbies.length > 0 ? hobbies : defaultHobbies;

  const getIcon = (name: string) => {
    const IconComponent = (LucideIcons as any)[name];
    return IconComponent || HelpCircle;
  };

  return (
    <section id="hobbies" className="py-24 px-6 bg-black/20 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <h2 className="font-display font-extrabold text-4xl md:text-5xl text-gradient">
            Hobbies &amp; Interests
          </h2>
          <div className="w-16 h-1 bg-violet-600 rounded-full" />
          <p className="max-w-xl text-slate-400 text-sm md:text-base">
            What I enjoy working on, exploring, and playing outside my code editors.
          </p>
        </div>

        {/* Hobbies Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {activeHobbies.map((hobby, idx) => {
            const Icon = getIcon(hobby.icon);
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ scale: 1.05, y: -4 }}
                key={idx}
                className={`glass p-6 rounded-2xl border ${hobby.color || 'text-rose-400 bg-rose-500/5 border-rose-500/10'} text-center flex flex-col items-center justify-center space-y-4 shadow-sm hover:shadow-lg transition-all duration-300`}
              >
                <div className="p-3.5 rounded-full bg-white/5 w-fit">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-slate-200 text-sm md:text-base">
                  {hobby.name}
                </h3>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
