'use client';

import { Terminal, ArrowUp, Mail } from 'lucide-react';

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface FooterProps {
  personal?: any;
}

export default function Footer({ personal }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const brandName = personal?.name ? personal.name.toLowerCase().replace(/\s+/g, '') : 'nitin';
  const name = personal?.name || 'Nitin';
  const github = personal?.socialLinks?.github || 'https://github.com/nitin-6b0008250';
  const linkedin = personal?.socialLinks?.linkedin || 'https://linkedin.com/in/nitin-6b0008250';
  const email = personal?.email || 'nitinsr544@gmail.com';

  return (
    <footer className="border-t border-white/5 py-12 px-6 bg-[#070709]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        
        {/* Brand */}
        <div className="flex items-center space-x-2 font-display font-bold text-lg text-slate-300">
          <Terminal className="w-5 h-5 text-violet-500" />
          <span>{brandName}<span className="text-violet-500">.dev</span></span>
        </div>

        {/* Info */}
        <p className="text-xs text-slate-500 font-medium">
          &copy; {new Date().getFullYear()} {name}. All Rights Reserved. Built with Next.js, Node, Express &amp; MongoDB.
        </p>

        {/* Links */}
        <div className="flex items-center space-x-4">
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer"
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${email}`}
            className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Send Email"
          >
            <Mail className="w-4 h-4" />
          </a>
          
          <button
            onClick={scrollToTop}
            className="p-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white transition-colors ml-4 cursor-pointer"
            aria-label="Scroll to Top"
            title="Scroll to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
