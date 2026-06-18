'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Monitor, Database, Settings, BookOpen, UserCheck } from 'lucide-react';

const categories = [
  { id: 'all', label: 'All Skills', icon: Code2 },
  { id: 'languages', label: 'Languages', icon: Code2 },
  { id: 'frontend', label: 'Frontend', icon: Monitor },
  { id: 'backend', label: 'Backend/DB', icon: Database },
  { id: 'tools', label: 'Tools', icon: Settings },
  { id: 'core', label: 'Core CS', icon: BookOpen },
  { id: 'soft', label: 'Soft Skills', icon: UserCheck }
];

const defaultSkills = [
  { name: 'Java', level: 85, category: 'languages' },
  { name: 'JavaScript', level: 80, category: 'languages' },
  { name: 'C', level: 75, category: 'languages' },
  { name: 'React.js', level: 88, category: 'frontend' },
  { name: 'Tailwind CSS', level: 90, category: 'frontend' },
  { name: 'HTML5 & CSS3', level: 92, category: 'frontend' },
  { name: 'Node.js', level: 82, category: 'backend' },
  { name: 'Express.js', level: 84, category: 'backend' },
  { name: 'REST APIs', level: 86, category: 'backend' },
  { name: 'MongoDB', level: 85, category: 'backend' },
  { name: 'MySQL', level: 80, category: 'backend' },
  { name: 'Git & GitHub', level: 85, category: 'tools' },
  { name: 'Firebase', level: 78, category: 'tools' },
  { name: 'Vercel & Render', level: 80, category: 'tools' },
  { name: 'VS Code', level: 90, category: 'tools' },
  { name: 'Excel', level: 70, category: 'tools' },
  { name: 'Data Structures & Algorithms', level: 80, category: 'core' },
  { name: 'Object Oriented Programming', level: 85, category: 'core' },
  { name: 'DBMS', level: 84, category: 'core' },
  { name: 'Computer Networks', level: 75, category: 'core' },
  { name: 'Operating Systems', level: 78, category: 'core' },
  { name: 'Problem Solving', level: 88, category: 'soft' },
  { name: 'Communication', level: 85, category: 'soft' },
  { name: 'Team Collaboration', level: 90, category: 'soft' },
  { name: 'Adaptability', level: 85, category: 'soft' },
  { name: 'Creativity', level: 80, category: 'soft' }
];

interface SkillsProps {
  skills?: any[];
}

export default function Skills({ skills }: SkillsProps) {
  const [activeTab, setActiveTab] = useState('all');

  const activeSkillsList = skills && skills.length > 0 ? skills : defaultSkills;

  const filteredSkills = activeTab === 'all' 
    ? activeSkillsList 
    : activeSkillsList.filter(s => s.category === activeTab);

  return (
    <section id="skills" className="py-24 px-6 bg-black/20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <h2 className="font-display font-extrabold text-4xl md:text-5xl text-gradient">
            Technical Skills
          </h2>
          <div className="w-16 h-1 bg-violet-600 rounded-full" />
          <p className="max-w-xl text-slate-400 text-sm md:text-base">
            A comprehensive breakdown of my engineering capabilities, software technologies, CS subjects, and core soft skills.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs md:text-sm font-semibold transition-all duration-300 border cursor-pointer ${
                  isActive 
                    ? 'bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-600/20' 
                    : 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                key={skill.name}
                className="glass p-6 rounded-2xl border border-white/5 hover:border-violet-500/20 transition-colors flex flex-col justify-between h-[110px]"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="font-semibold text-slate-200 text-sm md:text-base">
                    {skill.name}
                  </span>
                  <span className="text-xs font-mono text-violet-400">
                    {skill.level}%
                  </span>
                </div>
                
                {/* Progress bar */}
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
