export const defaultPortfolioData = {
  personal: {
    name: 'Nitin',
    title: 'MERN Stack & Full Stack Engineer',
    education: 'B.Tech CSE (2022 - 2026)',
    passion: 'Building scalable smart web apps',
    lookingFor: 'Associate Software Engineer roles',
    email: 'nitinsr544@gmail.com',
    phone: '+919027148300',
    location: 'India',
    profilePicture: '', // base64 or URL (empty means default fallback image/avatar)
    resumeUrl: '#',
    socialLinks: {
      github: 'https://github.com/nitin-6b0008250',
      linkedin: 'https://linkedin.com/in/nitin-6b0008250',
      twitter: 'https://twitter.com',
      instagram: 'https://instagram.com',
    }
  },
  hero: {
    badge: 'Computer Science Engineering Graduate',
    title: 'Nitin',
    typingTitles: [
      'Full Stack Developer',
      'MERN Stack Developer',
      'Software Engineer',
      'AI Enthusiast'
    ],
    description: 'Passionate software engineer specializing in high-performance full-stack web platforms using the MERN Stack. Developing intelligence-integrated educational systems and scalable cloud architectures.',
    resumeUrl: '#'
  },
  about: {
    title: 'About Me',
    subtitle: 'Discover my background, engineering interests, and the career paths I am passionate about.',
    greeting: 'My Background',
    bio: [
      'I am a Computer Science Engineering graduate (Result Awaited) from Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow. My academic journey has been centered on learning the fundamental principles of software engineering, database design, and algorithmic problem-solving.',
      'I specialize in building scalable web applications using the MERN Stack (MongoDB, Express.js, React.js, Node.js). Over the last year, my focus has shifted towards the intersection of web development and artificial intelligence, resulting in projects like Learnify, an AI-powered LMS.',
      'I am actively seeking opportunities for Software Developer, MERN Stack Developer, Full Stack Developer, and Associate Software Engineer roles where I can contribute code and grow in a professional setting.'
    ],
    stats: {
      projectsCount: '5+',
      certsCount: '6+',
      toolsCount: '15+'
    },
    interests: [
      { name: 'Full Stack Development', desc: 'MERN Stack applications', icon: 'Code' },
      { name: 'Artificial Intelligence', desc: 'AI APIs & LLM Integrations', icon: 'Cpu' },
      { name: 'Cloud Computing', desc: 'Serverless & deployments', icon: 'Globe' },
      { name: 'Software Engineering', desc: 'Clean architectures & OOP', icon: 'Laptop' }
    ]
  },
  skills: [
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
  ],
  projects: [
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
  ],
  journey: [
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
  ],
  certifications: [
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
  ],
  achievements: [
    { text: 'Successfully built and deployed multiple Full Stack MERN web applications.', icon: 'CheckCircle2' },
    { text: 'Developed and simulated an AI-powered LMS (Learnify) with automated resume scoring.', icon: 'CheckCircle2' },
    { text: 'Completed the IBM Virtual Internship Program focusing on containers & deployment setups.', icon: 'CheckCircle2' },
    { text: 'Earned professional credentials in Java, SQL, and Generative AI.', icon: 'CheckCircle2' },
    { text: 'Worked on AI-integrated educational platforms and custom REST API design.', icon: 'CheckCircle2' }
  ],
  hobbies: [
    { name: 'Video Editing', icon: 'Video', color: 'text-rose-400 bg-rose-500/5 border-rose-500/10' },
    { name: 'Photo Editing', icon: 'Image', color: 'text-amber-400 bg-amber-500/5 border-amber-500/10' },
    { name: 'Vlogging', icon: 'Camera', color: 'text-purple-400 bg-purple-500/5 border-purple-500/10' },
    { name: 'Chess', icon: 'Award', color: 'text-blue-400 bg-blue-500/5 border-blue-500/10' },
    { name: 'Traveling', icon: 'Compass', color: 'text-emerald-400 bg-emerald-500/5 border-emerald-500/10' }
  ]
};
