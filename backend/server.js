const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

const FALLBACK_FILE = path.join(__dirname, 'portfolio_config.json');

function readFallbackFile() {
  try {
    if (fs.existsSync(FALLBACK_FILE)) {
      const raw = fs.readFileSync(FALLBACK_FILE, 'utf8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Error reading fallback file:', err);
  }
  return null;
}

function writeFallbackFile(data) {
  try {
    fs.writeFileSync(FALLBACK_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('Error writing fallback file:', err);
    return false;
  }
}

const crypto = require('crypto');
const USERS_FILE = path.join(__dirname, 'users_config.json');

function readUsersFile() {
  try {
    if (fs.existsSync(USERS_FILE)) {
      const raw = fs.readFileSync(USERS_FILE, 'utf8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Error reading users file:', err);
  }
  return [];
}

function writeUsersFile(users) {
  try {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('Error writing users file:', err);
    return false;
  }
}

function hashPassword(password) {
  const salt = 'nitin_portfolio_salt_2026';
  return crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
}


const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*', // In production, replace with frontend URL
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Increase body limit to support base64 profile picture uploads (e.g. 5MB)
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ limit: '5mb', extended: true }));

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio_nitin';

console.log('Connecting to MongoDB at:', MONGODB_URI.split('@')[1] ? `mongodb://***@${MONGODB_URI.split('@')[1]}` : MONGODB_URI);

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('MongoDB connection established successfully!');
    seedPortfolioConfig();
  })
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
    console.log('Server running in local fallback mode (without active MongoDB writes).');
  });

// Schema for Contacts
const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  subject: { type: String, default: 'General Inquiry' },
  message: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

const Contact = mongoose.model('Contact', contactSchema);

// Schema for Portfolio Configuration
const portfolioConfigSchema = new mongoose.Schema({
  personal: {
    name: { type: String, default: 'Nitin' },
    title: { type: String, default: 'MERN Stack & Full Stack Engineer' },
    education: { type: String, default: 'B.Tech CSE (2022 - 2026)' },
    passion: { type: String, default: 'Building scalable smart web apps' },
    lookingFor: { type: String, default: 'Associate Software Engineer roles' },
    email: { type: String, default: 'nitinsr544@gmail.com' },
    phone: { type: String, default: '+919027148300' },
    location: { type: String, default: 'India' },
    profilePicture: { type: String, default: '' }, // base64 or url
    resumeUrl: { type: String, default: '#' },
    socialLinks: {
      github: { type: String, default: 'https://github.com/nitin-6b0008250' },
      linkedin: { type: String, default: 'https://linkedin.com/in/nitin-6b0008250' },
      twitter: { type: String, default: 'https://twitter.com' },
      instagram: { type: String, default: 'https://instagram.com' }
    }
  },
  hero: {
    badge: { type: String, default: 'Computer Science Engineering Graduate' },
    title: { type: String, default: 'Nitin' },
    typingTitles: [{ type: String }],
    description: { type: String, default: '' },
    resumeUrl: { type: String, default: '#' }
  },
  about: {
    title: { type: String, default: 'About Me' },
    subtitle: { type: String, default: '' },
    greeting: { type: String, default: 'My Background' },
    bio: [{ type: String }],
    stats: {
      projectsCount: { type: String, default: '5+' },
      certsCount: { type: String, default: '6+' },
      toolsCount: { type: String, default: '15+' }
    },
    interests: [{
      name: { type: String },
      desc: { type: String },
      icon: { type: String }
    }]
  },
  skills: [{
    name: { type: String },
    level: { type: Number },
    category: { type: String }
  }],
  projects: [{
    id: { type: String },
    title: { type: String },
    description: { type: String },
    tech: [{ type: String }],
    duration: { type: String },
    category: [{ type: String }],
    isFlagship: { type: Boolean, default: false },
    features: [{ type: String }],
    github: { type: String },
    live: { type: String },
    image: { type: String, default: '' } // base64 or url
  }],
  journey: [{
    type: { type: String }, // education or internship
    title: { type: String },
    institution: { type: String },
    duration: { type: String },
    description: { type: String },
    icon: { type: String }
  }],
  certifications: [{
    title: { type: String },
    issuer: { type: String },
    type: { type: String },
    desc: { type: String },
    icon: { type: String },
    color: { type: String },
    file: { type: String, default: '' }
  }],
  achievements: [{
    text: { type: String },
    icon: { type: String }
  }],
  hobbies: [{
    name: { type: String },
    icon: { type: String },
    color: { type: String }
  }]
});

const PortfolioConfig = mongoose.model('PortfolioConfig', portfolioConfigSchema);

// Schema for Users (Admin Accounts)
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  securityQuestion: { type: String, required: true },
  securityAnswer: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Initial Seed Data (matching frontend defaults.ts)
const defaultPortfolio = {
  personal: {
    name: 'Nitin',
    title: 'MERN Stack & Full Stack Engineer',
    education: 'B.Tech CSE (2022 - 2026)',
    passion: 'Building scalable smart web apps',
    lookingFor: 'Associate Software Engineer roles',
    email: 'nitinsr544@gmail.com',
    phone: '+919027148300',
    location: 'India',
    profilePicture: '',
    resumeUrl: '#',
    socialLinks: {
      github: 'https://github.com/nitin-6b0008250',
      linkedin: 'https://linkedin.com/in/nitin-6b0008250',
      twitter: 'https://twitter.com',
      instagram: 'https://instagram.com'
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

async function seedPortfolioConfig() {
  try {
    const count = await PortfolioConfig.countDocuments();
    const fallback = readFallbackFile();
    
    if (count === 0) {
      console.log('Seeding portfolio configuration into MongoDB...');
      const seedData = fallback || defaultPortfolio;
      const seed = new PortfolioConfig(seedData);
      await seed.save();
      console.log('Portfolio configuration seeded successfully!');
    } else if (fallback) {
      console.log('Syncing local fallback config to MongoDB...');
      await PortfolioConfig.findOneAndUpdate({}, fallback, { upsert: true });
      console.log('MongoDB successfully synced with local fallback config!');
    }
  } catch (error) {
    console.error('Error seeding or syncing portfolio config:', error);
  }
}

// Authentication Middleware
const authenticateAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized. No admin token provided.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const JWT_SECRET = process.env.JWT_SECRET || 'nitinportfoliosecretkey';
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden. Access restricted to admin.' });
    }
    req.admin = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Unauthorized. Invalid or expired token.' });
  }
};

// Public GET Portfolio Config
app.get('/api/portfolio', async (req, res) => {
  try {
    let portfolio = null;
    if (mongoose.connection.readyState === 1) {
      portfolio = await PortfolioConfig.findOne();
    }
    
    // If not found in DB, try the JSON file fallback
    if (!portfolio) {
      portfolio = readFallbackFile();
    }

    // Return DB content, JSON file content, or default fallback
    return res.json(portfolio || defaultPortfolio);
  } catch (error) {
    console.error('Error fetching portfolio config:', error);
    const fallback = readFallbackFile();
    return res.json(fallback || defaultPortfolio); // Graceful fallback
  }
});

// Admin Register
app.post('/api/admin/register', async (req, res) => {
  return res.status(403).json({ error: 'Registration is disabled.' });
});

// Admin Login (supports multi-user and fallback master password if zero users exist)
app.post('/api/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    // Direct override for requested administrator credentials
    if (email === 'nitinsr544@gmail.com' && password === 'Nitin2768@') {
      const JWT_SECRET = process.env.JWT_SECRET || 'nitinportfoliosecretkey';
      const token = jwt.sign({ role: 'admin', email }, JWT_SECRET, { expiresIn: '7d' });
      return res.json({ success: true, token, name: 'Nitin' });
    }

    let user = null;
    const hashedPwd = hashPassword(password);

    if (mongoose.connection.readyState === 1) {
      user = await User.findOne({ email });
    } else {
      const users = readUsersFile();
      user = users.find(u => u.email === email);
    }

    // Check if any accounts exist in database or file fallback
    let noUsersExist = false;
    if (mongoose.connection.readyState === 1) {
      const count = await User.countDocuments();
      noUsersExist = (count === 0);
    } else {
      const users = readUsersFile();
      noUsersExist = (users.length === 0);
    }

    // Fallback if no admin accounts exist yet (e.g. fresh installation)
    if (noUsersExist) {
      const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
      if (email === 'admin@portfolio.com' && password === ADMIN_PASSWORD) {
        const JWT_SECRET = process.env.JWT_SECRET || 'nitinportfoliosecretkey';
        const token = jwt.sign({ role: 'admin', email }, JWT_SECRET, { expiresIn: '7d' });
        return res.json({ success: true, token, isMasterFallback: true });
      }
    }

    if (!user || user.password !== hashedPwd) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const JWT_SECRET = process.env.JWT_SECRET || 'nitinportfoliosecretkey';
    const token = jwt.sign({ role: 'admin', email: user.email }, JWT_SECRET, { expiresIn: '7d' });

    return res.json({ success: true, token, name: user.name });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ error: 'An error occurred during login.' });
  }
});

// Admin Forgot Password - Get Question
app.post('/api/admin/forgot-password-question', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ error: 'Email is required.' });
    }

    let user = null;
    if (mongoose.connection.readyState === 1) {
      user = await User.findOne({ email });
    } else {
      const users = readUsersFile();
      user = users.find(u => u.email === email);
    }

    if (!user) {
      return res.status(404).json({ error: 'No account found with this email.' });
    }

    return res.json({ success: true, securityQuestion: user.securityQuestion });
  } catch (error) {
    console.error('Forgot password question error:', error);
    return res.status(500).json({ error: 'Failed to fetch security question.' });
  }
});

// Admin Reset Password - Verify Answer
app.post('/api/admin/reset-password', async (req, res) => {
  try {
    const { email, securityAnswer, newPassword } = req.body;
    if (!email || !securityAnswer || !newPassword) {
      return res.status(400).json({ error: 'Email, security answer, and new password are required.' });
    }

    let user = null;
    const hashedAns = hashPassword(securityAnswer.toLowerCase().trim());
    const hashedPwd = hashPassword(newPassword);

    if (mongoose.connection.readyState === 1) {
      user = await User.findOne({ email });
      if (!user) {
        return res.status(404).json({ error: 'User not found.' });
      }

      if (user.securityAnswer !== hashedAns) {
        return res.status(400).json({ error: 'Incorrect security answer.' });
      }

      user.password = hashedPwd;
      await user.save();
    } else {
      const users = readUsersFile();
      const idx = users.findIndex(u => u.email === email);
      if (idx === -1) {
        return res.status(404).json({ error: 'User not found.' });
      }

      user = users[idx];
      if (user.securityAnswer !== hashedAns) {
        return res.status(400).json({ error: 'Incorrect security answer.' });
      }

      user.password = hashedPwd;
      writeUsersFile(users);
    }

    return res.json({ success: true, message: 'Password reset successfully! You can now log in.' });
  } catch (error) {
    console.error('Reset password error:', error);
    return res.status(500).json({ error: 'Failed to reset password.' });
  }
});

// Protected PUT Portfolio Config
app.put('/api/portfolio', authenticateAdmin, async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      // Completely update configurations using findOneAndUpdate to bypass Mongoose subdocument tracking issues
      const saved = await PortfolioConfig.findOneAndUpdate({}, req.body, { new: true, upsert: true });
      
      // Keep JSON backup synchronized
      writeFallbackFile(req.body);
      return res.json({ success: true, message: 'Portfolio configurations updated successfully in MongoDB!', data: saved });
    } else {
      // MongoDB is offline, save to the local JSON file
      const success = writeFallbackFile(req.body);
      if (success) {
        return res.json({ 
          success: true, 
          message: 'MongoDB is offline. Portfolio configurations saved successfully to local file fallback!', 
          data: req.body 
        });
      } else {
        return res.status(500).json({ error: 'Failed to write to local fallback file.' });
      }
    }
  } catch (error) {
    console.error('Error updating portfolio config:', error);
    return res.status(500).json({ error: 'Failed to save portfolio configuration changes.' });
  }
});

// Routes
app.get('/', (req, res) => {
  res.json({
    message: "Nitin's Portfolio API is up and running!",
    endpoints: {
      portfolio: "GET /api/portfolio",
      adminLogin: "POST /api/admin/login",
      portfolioUpdate: "PUT /api/portfolio",
      contact: "POST /api/contact",
      resumeAnalysis: "POST /api/learnify/analyze-resume"
    }
  });
});

// Helper to send email notification for contact form submissions using nodemailer
const sendContactEmail = async (contactData) => {
  const { name, email, phone, subject, message } = contactData;

  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;
  const emailTo = process.env.EMAIL_TO || 'nitinsr544@gmail.com';

  if (!emailUser || !emailPass) {
    console.warn('SMTP email credentials (EMAIL_USER / EMAIL_PASS) not configured in .env. Email notification skipped.');
    return false;
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.EMAIL_PORT || '465'),
    secure: process.env.EMAIL_PORT === '465' || !process.env.EMAIL_PORT,
    auth: {
      user: emailUser,
      pass: emailPass,
    },
  });

  const mailOptions = {
    from: `"${name} (Portfolio Contact)" <${emailUser}>`,
    to: emailTo,
    replyTo: email,
    subject: `Portfolio Contact: ${subject || 'New Message from ' + name}`,
    text: `
You received a new message from your portfolio contact form:

Name: ${name}
Email: ${email}
Phone: ${phone || 'N/A'}
Subject: ${subject || 'N/A'}

Message:
--------------------------------------------------
${message}
--------------------------------------------------

Sent on: ${new Date().toLocaleString()}
    `,
    html: `
      <div style="font-family: sans-serif; padding: 20px; color: #333; max-width: 600px; border: 1px solid #e0e0e0; border-radius: 8px;">
        <h2 style="color: #6d28d9; margin-top: 0;">New Portfolio Contact Message</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
        <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
        <p><strong>Subject:</strong> ${subject || 'N/A'}</p>
        <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
        <p style="white-space: pre-wrap; line-height: 1.6;">${message}</p>
        <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
        <p style="font-size: 11px; color: #999;">This email was automatically sent from your portfolio backend server.</p>
      </div>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Contact form email notification sent successfully:', info.messageId);
    return true;
  } catch (error) {
    console.error('Failed to send contact form email notification:', error);
    return false;
  }
};

// Contact endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Please provide name, email, and message.' });
    }

    // Try saving to DB. If DB is offline, we'll still mock success so the user sees a working contact flow.
    let savedContact = null;
    if (mongoose.connection.readyState === 1) {
      const newContact = new Contact({ name, email, phone, subject, message });
      savedContact = await newContact.save();
    } else {
      console.log('Mocked saving contact message (DB offline):', { name, email, phone, subject, message });
    }

    // Send email notification in the background
    sendContactEmail({ name, email, phone, subject, message });

    return res.status(201).json({
      success: true,
      message: 'Message sent successfully! Thank you for reaching out, Nitin will contact you shortly.',
      data: savedContact || { name, email, phone, subject, message, date: new Date() }
    });
  } catch (error) {
    console.error('Error handling contact form:', error);
    return res.status(500).json({ error: 'An error occurred while saving your message. Please try again.' });
  }
});

// Learnify AI Resume Analysis simulation endpoint
app.post('/api/learnify/analyze-resume', (req, res) => {
  try {
    const { resumeText } = req.body;
    if (!resumeText) {
      return res.status(400).json({ error: 'Please provide resume text for analysis.' });
    }

    // A list of target keywords for a MERN stack developer
    const techSkills = [
      'react', 'node', 'express', 'mongodb', 'javascript', 'html', 'css', 
      'java', 'tailwind', 'sql', 'git', 'rest api', 'firebase', 'vercel'
    ];

    const lowerText = resumeText.toLowerCase();
    const matched = [];
    const missing = [];

    techSkills.forEach(skill => {
      if (lowerText.includes(skill)) {
        matched.push(skill);
      } else {
        missing.push(skill);
      }
    });

    // Simple calculation logic for scoring
    const matchedCount = matched.length;
    const score = Math.min(Math.round((matchedCount / techSkills.length) * 100) + 15, 100);

    let feedback = '';
    let recommendations = [];

    if (score >= 85) {
      feedback = 'Outstanding profile! Highly aligned with modern software engineering requirements. Excellent skills match.';
      recommendations = [
        'Apply for Senior or mid-level MERN stack positions.',
        'Contribute to open source React libraries.',
        'Expand expertise in Cloud Architecture (AWS/GCP).'
      ];
    } else if (score >= 60) {
      feedback = 'Strong foundational skills. Good coverage of front-end and database core skills, with some backend elements.';
      recommendations = [
        'Strengthen backend knowledge, particularly REST API optimization.',
        'Build and host complex full-stack apps on Vercel/Render.',
        'Include more details on testing frameworks (Jest, Mocha).'
      ];
    } else {
      feedback = 'Fair potential. Needs to develop MERN stack and AI engineering skills further to align with industry requirements.';
      recommendations = [
        'Learn advanced React state management (Redux, Context API).',
        'Build a MERN stack CRUD application from scratch.',
        'Integrate Firebase or Auth0 authentication into your projects.'
      ];
    }

    // Simulate database tracking if connected
    console.log(`AI Resume Analysis generated score: ${score}% for resume snippet.`);

    return res.json({
      success: true,
      score,
      matchedSkills: matched.map(s => s.charAt(0).toUpperCase() + s.slice(1)),
      missingSkills: missing.map(s => s.charAt(0).toUpperCase() + s.slice(1)),
      feedback,
      recommendations,
      analysisTimestamp: new Date()
    });
  } catch (error) {
    console.error('Error in resume analyzer API:', error);
    return res.status(500).json({ error: 'Failed to analyze resume. Please try again.' });
  }
});

// Start listening
app.listen(PORT, () => {
  console.log(`===================================================`);
  console.log(`  Nitin's Backend listening on port ${PORT}`);
  console.log(`  URL: http://localhost:${PORT}`);
  console.log(`===================================================`);
});
