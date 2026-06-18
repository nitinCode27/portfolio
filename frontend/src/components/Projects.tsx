'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Sparkles, CheckCircle2, Play, Loader } from 'lucide-react';

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const defaultProjects = [
  {
    id: 'learnify',
    title: 'Learnify – AI Powered Learning Management System',
    description: 'An intelligent educational ecosystem providing customized study pathways, role-based dashboards, and AI resume evaluation.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Firebase', 'JWT', 'AI Integration'],
    duration: 'Sept 2025 – Dec 2025',
    category: ['fullstack', 'ai'],
    isFlagship: true,
    features: [
      'AI Resume Analysis & scoring system',
      'Personalized Learning Recommendations based on skill gaps',
      'Student Dashboard with performance analytics & course tracking',
      'Admin Dashboard for course moderation and student management',
      'Secure Role-Based Access Control using JSON Web Tokens (JWT)'
    ],
    github: 'https://github.com/nitin-6b0008250',
    live: '#',
    image: ''
  },
  {
    id: 'erp',
    title: 'College ERP System',
    description: 'A comprehensive Enterprise Resource Planning portal designed for colleges to manage student, faculty, and academic administration workflows.',
    tech: ['HTML', 'CSS', 'Java', 'JDBC', 'SQL', 'MySQL'],
    duration: 'Jan 2025 - May 2025',
    category: ['java'],
    isFlagship: false,
    features: [
      'Student Management database for records tracking',
      'Attendance tracking module with percentage alerts',
      'Faculty assignment and schedule portal',
      'Role-Based authentication system for admin/faculty/students'
    ],
    github: 'https://github.com/nitin-6b0008250',
    live: '#',
    image: ''
  }
];

interface ProjectsProps {
  projects?: any[];
}

export default function Projects({ projects: projectsProp }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  
  // Resume Analyzer States
  const [resumeText, setResumeText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const projects = projectsProp && projectsProp.length > 0 ? projectsProp : defaultProjects;

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category && p.category.includes(activeFilter));

  // Handle Resume Analysis
  const handleAnalyzeResume = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeText.trim()) return;

    setIsAnalyzing(true);
    setAnalysisResult(null);

    const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5050';
    const API_URL = rawApiUrl.endsWith('/') ? rawApiUrl.slice(0, -1) : rawApiUrl;

    try {
      const res = await fetch(`${API_URL}/api/learnify/analyze-resume`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ resumeText }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to analyze resume');
      }

      setAnalysisResult(data);
    } catch (err: any) {
      console.error('Error contacting backend:', err);
      // Fallback calculation on client-side if backend isn't started yet
      const techSkills = [
        'react', 'node', 'express', 'mongodb', 'javascript', 'html', 'css', 
        'java', 'tailwind', 'sql', 'git', 'rest api', 'firebase', 'vercel'
      ];
      const lowerText = resumeText.toLowerCase();
      const matched: string[] = [];
      const missing: string[] = [];

      techSkills.forEach(skill => {
        if (lowerText.includes(skill)) {
          matched.push(skill.charAt(0).toUpperCase() + skill.slice(1));
        } else {
          missing.push(skill.charAt(0).toUpperCase() + skill.slice(1));
        }
      });

      const matchedCount = matched.length;
      const score = Math.min(Math.round((matchedCount / techSkills.length) * 100) + 15, 100);

      let feedback = 'Strong foundational skills. Good coverage of front-end and database core skills.';
      let recommendations = ['Strengthen backend API routes.', 'Add authentication modules.'];
      if (score >= 85) {
        feedback = 'Outstanding profile! Highly aligned with modern software engineering requirements.';
        recommendations = ['Apply for MERN developer roles.', 'Focus on cloud deployments.'];
      }

      setAnalysisResult({
        score,
        matchedSkills: matched,
        missingSkills: missing,
        feedback,
        recommendations,
        isFallback: true
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <h2 className="font-display font-extrabold text-4xl md:text-5xl text-gradient">
            Projects Showcase
          </h2>
          <div className="w-16 h-1 bg-violet-600 rounded-full" />
          <p className="max-w-xl text-slate-400 text-sm md:text-base">
            Exploring full-stack applications, database designs, and interactive AI widgets.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {['all', 'fullstack', 'ai', 'java'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-xl text-xs md:text-sm font-semibold capitalize transition-all duration-300 border cursor-pointer ${
                activeFilter === filter
                  ? 'bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-600/20'
                  : 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {filter === 'all' ? 'All Projects' : filter === 'java' ? 'Java / SQL' : filter === 'ai' ? 'AI / ML' : filter}
            </button>
          ))}
        </div>

        {/* Projects Layout */}
        <div className="space-y-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.5 }}
                className={`glass p-6 md:p-10 rounded-3xl border transition-all duration-300 relative ${
                  project.isFlagship
                    ? 'border-violet-500/30 shadow-xl shadow-violet-500/5 glow-primary'
                    : 'border-white/5 hover:border-white/10'
                }`}
              >
                {/* Flagship Badge */}
                {project.isFlagship && (
                  <div className="absolute -top-4 left-6 md:left-10 px-4 py-1.5 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 border border-violet-400 text-white text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 shadow-lg">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Flagship Project</span>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2">
                  
                  {/* Left Column: Details */}
                  <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <h3 className="font-display font-extrabold text-2xl md:text-3xl text-white">
                          {project.title}
                        </h3>
                        <span className="text-xs font-mono text-slate-500 bg-white/5 px-3 py-1 rounded-full border border-white/5">
                          {project.duration}
                        </span>
                      </div>
                      <p className="text-slate-400 leading-relaxed text-sm md:text-base">
                        {project.description}
                      </p>

                      {/* Features Bullet list */}
                      <ul className="space-y-2.5">
                        {project.features && project.features.map((feat: string, idx: number) => (
                          <li key={idx} className="flex items-start space-x-3 text-slate-300 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-violet-400 mt-0.5 flex-shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Badges & CTA */}
                    <div className="space-y-4 pt-4 border-t border-white/5">
                      <div className="flex flex-wrap gap-2">
                        {project.tech && project.tech.map((t: string) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-mono"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex space-x-4 pt-2">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white font-medium flex items-center space-x-2 transition-colors text-sm"
                        >
                          <Github className="w-4 h-4" />
                          <span>Repository</span>
                        </a>
                        {project.live !== '#' && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-medium flex items-center space-x-2 transition-colors text-sm"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Visual Dashboard / Interactive AI LMS Widget Simulation / Image Preview */}
                  <div className="lg:col-span-5 flex items-stretch">
                    {project.image ? (
                      /* Display Uploaded Project Image Screenshot */
                      <div className="w-full relative aspect-video lg:aspect-auto rounded-2xl overflow-hidden glass border border-white/5 shadow-xl group min-h-[220px]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img 
                          src={project.image} 
                          alt={project.title} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5">
                          <span className="text-[10px] font-mono text-violet-400 bg-violet-400/10 px-2.5 py-1 rounded-full border border-violet-500/20 w-fit">Project Snapshot</span>
                        </div>
                      </div>
                    ) : project.id === 'learnify' ? (
                      /* Learnify Sandbox Widget */
                      <div className="w-full glass border border-white/5 rounded-2xl p-5 flex flex-col justify-between bg-black/40">
                        <div>
                          <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-4">
                            <div className="flex items-center space-x-2">
                              <Sparkles className="w-4 h-4 text-violet-400" />
                              <span className="font-semibold text-sm text-slate-200">Learnify Sandbox</span>
                            </div>
                            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full">AI Evaluation Tool</span>
                          </div>

                          <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                            Simulate the LMS AI engine. Paste resume texts below (e.g. including skills like React, Java, Node, MongoDB) to check matching and roadmap generation.
                          </p>

                          <form onSubmit={handleAnalyzeResume} className="space-y-3">
                            <textarea
                              value={resumeText}
                              onChange={(e) => setResumeText(e.target.value)}
                              placeholder="Paste a resume snippet here (e.g. 'I am a developer with skills in React, Java, Git, Node...')"
                              className="w-full h-24 rounded-xl border border-white/5 bg-white/5 p-3 text-xs text-slate-300 placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-colors resize-none"
                              maxLength={500}
                              required
                            />
                            
                            <button
                              type="submit"
                              disabled={isAnalyzing || !resumeText.trim()}
                              className="w-full py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold flex items-center justify-center space-x-2 disabled:opacity-50 transition-colors cursor-pointer"
                            >
                              {isAnalyzing ? (
                                <>
                                  <Loader className="w-3.5 h-3.5 animate-spin" />
                                  <span>Running AI Models...</span>
                                </>
                              ) : (
                                <>
                                  <Play className="w-3.5 h-3.5" />
                                  <span>Execute AI Analyzer</span>
                                </>
                              )}
                            </button>
                          </form>
                        </div>

                        {/* Analysis Output Result */}
                        {analysisResult && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="mt-4 pt-4 border-t border-white/5 space-y-3"
                          >
                            <div className="flex justify-between items-center">
                              <span className="text-xs text-slate-400">Match score:</span>
                              <span className={`text-sm font-bold font-mono ${
                                analysisResult.score >= 80 ? 'text-emerald-400' : 'text-amber-400'
                              }`}>
                                {analysisResult.score}%
                              </span>
                            </div>

                            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-500 ${
                                  analysisResult.score >= 80 ? 'bg-emerald-500' : 'bg-amber-500'
                                }`}
                                style={{ width: `${analysisResult.score}%` }}
                              />
                            </div>

                            <div className="space-y-1.5">
                              <div className="flex flex-wrap gap-1">
                                <span className="text-[10px] text-slate-500">Skills Matched:</span>
                                {analysisResult.matchedSkills?.slice(0, 3).map((s: string) => (
                                  <span key={s} className="text-[10px] font-mono text-emerald-400 bg-emerald-400/5 px-1.5 py-0.5 rounded">
                                    {s}
                                  </span>
                                ))}
                                {analysisResult.matchedSkills?.length > 3 && <span className="text-[10px] text-slate-400">+{analysisResult.matchedSkills.length - 3} more</span>}
                              </div>

                              <p className="text-[10px] text-slate-400 italic leading-snug">
                                &ldquo;{analysisResult.feedback}&rdquo;
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    ) : (
                      /* College ERP Terminal Mockup or default fallback */
                      <div className="w-full glass border border-white/5 rounded-2xl p-5 flex flex-col justify-between bg-black/40 font-mono text-xs text-slate-300">
                        <div className="space-y-2">
                          <div className="flex items-center space-x-1.5 pb-2 border-b border-white/5 mb-3 text-slate-400">
                            <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                            <span>FacultyPortal.java</span>
                          </div>
                          <p className="text-violet-400">import java.sql.*;</p>
                          <p className="text-slate-400">// Establish DB connection via JDBC</p>
                          <p>
                            Connection conn = DriverManager.getConnection(<br />
                            &nbsp;&nbsp;&apos;jdbc:mysql://localhost:3306/college_erp&apos;,<br />
                            &nbsp;&nbsp;&apos;faculty_admin&apos;, &apos;***&apos;<br />
                            );
                          </p>
                          <p className="text-slate-400">// Update Student attendance records</p>
                          <p>
                            PreparedStatement stmt = conn.prepareStatement(<br />
                            &nbsp;&nbsp;&apos;UPDATE attendance SET attended_classes = attended_classes + 1 ...&apos;<br />
                            );
                          </p>
                          <p className="text-emerald-400">conn.commit();</p>
                        </div>
                        <div className="pt-3 border-t border-white/5 text-[10px] text-slate-500 flex justify-between">
                          <span>Status: Deployed (Desktop App)</span>
                          <span>JDK 17 + JDBC</span>
                        </div>
                      </div>
                    )}
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
