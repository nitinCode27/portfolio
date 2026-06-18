'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Briefcase, Code2, Award, BookOpen, Compass, Settings, 
  Lock, LogOut, Save, Plus, Trash2, Eye, Upload, RefreshCw, 
  MapPin, Mail, Phone, ExternalLink, ShieldCheck, Cpu, Database, 
  CheckCircle2, Flame, Loader
} from 'lucide-react';
import { defaultPortfolioData } from '@/utils/defaults';

// Category mapping helper
const categories = [
  { id: 'profile', label: 'Profile & Socials', icon: User },
  { id: 'hero', label: 'Hero & About', icon: ShieldCheck },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'projects', label: 'Projects', icon: Briefcase },
  { id: 'journey', label: 'Journey', icon: BookOpen },
  { id: 'credentials', label: 'Credentials & Hobbies', icon: Award }
];

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [token, setToken] = useState('');
  const [activeTab, setActiveTab] = useState('profile');
  const [portfolioData, setPortfolioData] = useState<any>(null);

  // Status messages
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  // Authentication UI States
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'forgot' | 'reset'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [securityQuestion, setSecurityQuestion] = useState('What was your first school name?');
  const [securityAnswer, setSecurityAnswer] = useState('');
  const [retrievedQuestion, setRetrievedQuestion] = useState('');
  
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');
  const [isPerformingAuth, setIsPerformingAuth] = useState(false);

  // Local state helper inputs
  const [newSkill, setNewSkill] = useState({ name: '', level: 80, category: 'languages' });
  const [newProject, setNewProject] = useState({
    id: '', title: '', description: '', techInput: '', duration: '',
    categoryInput: 'fullstack', isFlagship: false, featuresInput: '',
    github: '', live: '', image: ''
  });
  const [newJourney, setNewJourney] = useState({
    type: 'education', title: '', institution: '', duration: '', description: '', icon: 'GraduationCap'
  });
  const [newCert, setNewCert] = useState({
    title: '', issuer: '', type: 'technical', desc: '', icon: 'ShieldCheck', color: 'text-violet-400 border-violet-500/30 bg-violet-500/5', file: ''
  });
  const [newHobby, setNewHobby] = useState({ name: '', icon: 'Heart', color: 'text-rose-400 bg-rose-500/5 border-rose-500/10' });
  const [newAchievement, setNewAchievement] = useState({ text: '', icon: 'CheckCircle2' });

  const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5050';
  const API_URL = rawApiUrl.endsWith('/') ? rawApiUrl.slice(0, -1) : rawApiUrl;

  useEffect(() => {
    // Check if user is already logged in (retrieve token from localStorage)
    const storedToken = localStorage.getItem('adminToken');
    if (storedToken) {
      setToken(storedToken);
      setIsLoggedIn(true);
      fetchPortfolioData();
    }
  }, []);

  // Fetch current portfolio config
  const fetchPortfolioData = async () => {
    try {
      const res = await fetch(`${API_URL}/api/portfolio`);
      const data = await res.json();
      setPortfolioData(data);
    } catch (error) {
      console.error('Error fetching data, using defaults:', error);
      setPortfolioData(defaultPortfolioData);
    }
  };

  // Login handler
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');
    setIsPerformingAuth(true);

    try {
      const res = await fetch(`${API_URL}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      localStorage.setItem('adminToken', data.token);
      setToken(data.token);
      setIsLoggedIn(true);
      fetchPortfolioData();
    } catch (err: any) {
      setAuthError(err.message || 'Incorrect credentials. Try again.');
    } finally {
      setIsPerformingAuth(false);
    }
  };

  // Register handler
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }

    setIsPerformingAuth(true);

    try {
      const res = await fetch(`${API_URL}/api/admin/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, securityQuestion, securityAnswer })
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      setAuthSuccess('Account registered successfully! Logging you in...');
      localStorage.setItem('adminToken', data.token);
      setToken(data.token);
      
      setTimeout(() => {
        setIsLoggedIn(true);
        fetchPortfolioData();
      }, 1500);
    } catch (err: any) {
      setAuthError(err.message || 'Failed to register. Try again.');
    } finally {
      setIsPerformingAuth(false);
    }
  };

  // Fetch security question for forgot password recovery
  const handleForgotQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');
    setIsPerformingAuth(true);

    try {
      const res = await fetch(`${API_URL}/api/admin/forgot-password-question`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to fetch question');
      }

      setRetrievedQuestion(data.securityQuestion);
      setAuthMode('reset');
    } catch (err: any) {
      setAuthError(err.message || 'Failed to fetch security question.');
    } finally {
      setIsPerformingAuth(false);
    }
  };

  // Reset password handler
  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }

    setIsPerformingAuth(true);

    try {
      const res = await fetch(`${API_URL}/api/admin/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, securityAnswer, newPassword: password })
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Reset failed');
      }

      setAuthSuccess('Password reset successfully! Returning to login view...');
      setTimeout(() => {
        setAuthMode('login');
        setPassword('');
        setConfirmPassword('');
        setSecurityAnswer('');
      }, 2000);
    } catch (err: any) {
      setAuthError(err.message || 'Failed to reset password. Check your security answer.');
    } finally {
      setIsPerformingAuth(false);
    }
  };

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setToken('');
    setIsLoggedIn(false);
  };

  // File Upload base64 helper for pictures
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, target: 'profile' | { type: 'project', index: number }) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("File is too large! Please select an image under 2MB.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      if (target === 'profile') {
        setPortfolioData((prev: any) => ({
          ...prev,
          personal: { ...prev.personal, profilePicture: base64 }
        }));
      } else {
        const updatedProjects = [...portfolioData.projects];
        updatedProjects[target.index] = {
          ...updatedProjects[target.index],
          image: base64
        };
        setPortfolioData((prev: any) => ({
          ...prev,
          projects: updatedProjects
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  // Universal State Update handler
  const handleNestedFieldChange = (section: string, field: string, value: any) => {
    setPortfolioData((prev: any) => ({
      ...prev,
      [section]: { ...prev[section], [field]: value }
    }));
  };

  const handleSocialLinkChange = (field: string, value: string) => {
    setPortfolioData((prev: any) => ({
      ...prev,
      personal: {
        ...prev.personal,
        socialLinks: { ...prev.personal.socialLinks, [field]: value }
      }
    }));
  };

  // Save changes to backend
  const handleSaveChanges = async () => {
    setSaveStatus('saving');
    setStatusMessage('');

    try {
      const res = await fetch(`${API_URL}/api/portfolio`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(portfolioData)
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to save changes');
      }

      setSaveStatus('success');
      setStatusMessage('All changes successfully saved and published!');
      setPortfolioData(data.data);
      setTimeout(() => setSaveStatus('idle'), 4000);
    } catch (err: any) {
      setSaveStatus('error');
      setStatusMessage(err.message || 'Error occurred while saving settings.');
    }
  };

  // Reset to static default settings
  const handleResetToDefaults = () => {
    if (confirm("Are you sure you want to reset ALL inputs to defaults? (This will overwrite your saved data, click Save afterwards to publish)")) {
      setPortfolioData(defaultPortfolioData);
    }
  };

  // Add/Remove array values
  const addSkill = () => {
    if (!newSkill.name) return;
    setPortfolioData((prev: any) => ({
      ...prev,
      skills: [...prev.skills, newSkill]
    }));
    setNewSkill({ name: '', level: 80, category: 'languages' });
  };

  const removeSkill = (index: number) => {
    const updated = portfolioData.skills.filter((_: any, i: number) => i !== index);
    setPortfolioData((prev: any) => ({ ...prev, skills: updated }));
  };

  const addProject = () => {
    if (!newProject.title || !newProject.description) return;
    const projectToAdd = {
      id: newProject.id || newProject.title.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      title: newProject.title,
      description: newProject.description,
      tech: newProject.techInput.split(',').map(s => s.trim()).filter(Boolean),
      duration: newProject.duration || '2026',
      category: newProject.categoryInput.split(',').map(s => s.trim()).filter(Boolean),
      isFlagship: newProject.isFlagship,
      features: newProject.featuresInput.split('\n').map(s => s.trim()).filter(Boolean),
      github: newProject.github || '#',
      live: newProject.live || '#',
      image: newProject.image || ''
    };
    setPortfolioData((prev: any) => ({
      ...prev,
      projects: [...prev.projects, projectToAdd]
    }));
    setNewProject({
      id: '', title: '', description: '', techInput: '', duration: '',
      categoryInput: 'fullstack', isFlagship: false, featuresInput: '',
      github: '', live: '', image: ''
    });
  };

  const removeProject = (index: number) => {
    const updated = portfolioData.projects.filter((_: any, i: number) => i !== index);
    setPortfolioData((prev: any) => ({ ...prev, projects: updated }));
  };

  const addJourney = () => {
    if (!newJourney.title || !newJourney.institution) return;
    setPortfolioData((prev: any) => ({
      ...prev,
      journey: [...prev.journey, newJourney]
    }));
    setNewJourney({
      type: 'education', title: '', institution: '', duration: '', description: '', icon: 'GraduationCap'
    });
  };

  const removeJourney = (index: number) => {
    const updated = portfolioData.journey.filter((_: any, i: number) => i !== index);
    setPortfolioData((prev: any) => ({ ...prev, journey: updated }));
  };

  const addCert = () => {
    if (!newCert.title || !newCert.issuer) return;
    setPortfolioData((prev: any) => ({
      ...prev,
      certifications: [...prev.certifications, newCert]
    }));
    setNewCert({
      title: '', issuer: '', type: 'technical', desc: '', icon: 'ShieldCheck', color: 'text-violet-400 border-violet-500/30 bg-violet-500/5', file: ''
    });
  };

  const removeCert = (index: number) => {
    const updated = portfolioData.certifications.filter((_: any, i: number) => i !== index);
    setPortfolioData((prev: any) => ({ ...prev, certifications: updated }));
  };

  const addHobby = () => {
    if (!newHobby.name) return;
    setPortfolioData((prev: any) => ({
      ...prev,
      hobbies: [...prev.hobbies, newHobby]
    }));
    setNewHobby({ name: '', icon: 'Heart', color: 'text-rose-400 bg-rose-500/5 border-rose-500/10' });
  };

  const removeHobby = (index: number) => {
    const updated = portfolioData.hobbies.filter((_: any, i: number) => i !== index);
    setPortfolioData((prev: any) => ({ ...prev, hobbies: updated }));
  };

  const addAchievement = () => {
    if (!newAchievement.text) return;
    setPortfolioData((prev: any) => ({
      ...prev,
      achievements: [...prev.achievements, newAchievement]
    }));
    setNewAchievement({ text: '', icon: 'CheckCircle2' });
  };

  const removeAchievement = (index: number) => {
    const updated = portfolioData.achievements.filter((_: any, i: number) => i !== index);
    setPortfolioData((prev: any) => ({ ...prev, achievements: updated }));
  };

  // Loading indicator for dynamic portfolio fetching
  if (isLoggedIn && !portfolioData) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader className="w-12 h-12 text-violet-500 animate-spin mx-auto" />
          <p className="text-slate-400 font-mono text-sm">Loading portfolio database settings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070709] text-slate-100 font-sans antialiased relative">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-violet-900/5 blur-[120px] -z-10 animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] rounded-full bg-indigo-900/5 blur-[120px] -z-10 animate-pulse-slow" />

      {/* LOGIN / SIGNUP / FORGOT PASSWORD PORTAL */}
      <AnimatePresence>
        {!isLoggedIn && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center p-6 bg-black/80 z-50 overflow-y-auto"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-md glass p-8 rounded-3xl border border-white/10 shadow-2xl relative glow-primary my-8"
            >
              {/* Header Icon */}
              <div className="text-center space-y-3 mb-6">
                <div className="mx-auto w-12 h-12 rounded-2xl bg-violet-600/10 flex items-center justify-center text-violet-400 border border-violet-500/20">
                  <Lock className="w-6 h-6" />
                </div>
                <h1 className="font-display font-extrabold text-2xl text-gradient">
                  {authMode === 'login' && 'Admin Login'}
                  {authMode === 'register' && 'Create Admin Account'}
                  {authMode === 'forgot' && 'Reset Password'}
                  {authMode === 'reset' && 'Reset Password'}
                </h1>
                <p className="text-slate-400 text-xs font-medium">
                  {authMode === 'login' && 'Verify credentials to manage your portfolio'}
                  {authMode === 'register' && 'Register new administrator credentials'}
                  {authMode === 'forgot' && 'Recover access using security questions'}
                  {authMode === 'reset' && 'Provide security question verification'}
                </p>
              </div>

              {/* Error and Success Alerts */}
              {authError && (
                <div className="p-3.5 mb-5 rounded-xl border border-rose-500/20 bg-rose-500/5 text-rose-400 text-xs font-medium">
                  {authError}
                </div>
              )}
              {authSuccess && (
                <div className="p-3.5 mb-5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs font-medium">
                  {authSuccess}
                </div>
              )}

              {/* Login Mode */}
              {authMode === 'login' && (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="admin@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Password</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      placeholder="••••••••"
                      className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isPerformingAuth}
                    className="w-full py-3.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold flex items-center justify-center space-x-2 shadow-lg shadow-violet-600/20 disabled:opacity-50 transition-colors cursor-pointer text-sm"
                  >
                    {isPerformingAuth ? (
                      <>
                        <Loader className="w-4 h-4 animate-spin" />
                        <span>Authenticating...</span>
                      </>
                    ) : (
                      <span>Log In</span>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DASHBOARD VIEW */}
      {isLoggedIn && portfolioData && (
        <div className="max-w-7xl mx-auto px-6 py-10 space-y-8">
          
          {/* Header Action Bar */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-white/5">
            <div>
              <h1 className="font-display font-extrabold text-3xl md:text-4xl text-gradient">Portfolio Console</h1>
              <p className="text-xs text-slate-400 font-mono mt-1">Status: Logged in as Administrator</p>
            </div>
            
            <div className="flex flex-wrap gap-3 w-full md:w-auto">
              <a 
                href="/" 
                target="_blank"
                className="px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 font-medium flex items-center space-x-2 transition-all text-xs"
              >
                <Eye className="w-4 h-4" />
                <span>View Portfolio</span>
              </a>
              <button 
                onClick={handleResetToDefaults}
                className="px-4 py-2.5 rounded-xl border border-yellow-500/20 bg-yellow-500/5 hover:bg-yellow-500/10 text-yellow-400 font-medium flex items-center space-x-2 transition-all text-xs cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Reset to Defaults</span>
              </button>
              <button 
                onClick={handleSaveChanges}
                disabled={saveStatus === 'saving'}
                className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-semibold flex items-center space-x-2 transition-all text-xs cursor-pointer shadow-lg shadow-violet-600/20"
              >
                {saveStatus === 'saving' ? (
                  <Loader className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                <span>Save Changes</span>
              </button>
              <button 
                onClick={handleLogout}
                className="p-2.5 rounded-xl border border-rose-500/20 bg-rose-500/5 hover:bg-rose-500/10 text-rose-400 transition-all cursor-pointer"
                title="Log Out"
              >
                <LogOut className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>

          {/* Save Status Notification Panel */}
          <AnimatePresence>
            {saveStatus !== 'idle' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`p-4 rounded-xl border text-sm font-medium ${
                  saveStatus === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                  saveStatus === 'error' ? 'bg-rose-500/10 border-rose-500/20 text-rose-400' :
                  'bg-violet-500/10 border-violet-500/20 text-violet-400 animate-pulse'
                }`}
              >
                {saveStatus === 'saving' ? 'Saving all settings configurations to database...' : statusMessage}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Content Workspace Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Sidebar Category Selector */}
            <div className="lg:col-span-3 space-y-2">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isActive = activeTab === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveTab(cat.id)}
                    className={`w-full flex items-center space-x-3.5 px-4 py-3 rounded-xl border transition-all text-sm font-medium cursor-pointer ${
                      isActive 
                        ? 'bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-600/15'
                        : 'bg-white/5 border-white/5 text-slate-400 hover:text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    <Icon className="w-4.5 h-4.5" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Tab Viewports */}
            <div className="lg:col-span-9 glass p-6 md:p-8 rounded-3xl border border-white/5 min-h-[500px]">
              
              {/* TAB 1: Profile & Socials */}
              {activeTab === 'profile' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold font-display text-white border-b border-white/5 pb-3">Personal &amp; Contact Details</h2>
                  
                  {/* Photo Uploader */}
                  <div className="flex flex-col sm:flex-row items-center gap-6 p-4 rounded-2xl bg-white/5 border border-white/5">
                    <div className="relative w-24 h-24 rounded-2xl bg-slate-900 border border-white/10 overflow-hidden flex items-center justify-center flex-shrink-0">
                      {portfolioData.personal.profilePicture ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img 
                          src={portfolioData.personal.profilePicture} 
                          alt="Profile Preview" 
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="w-10 h-10 text-slate-600" />
                      )}
                    </div>
                    
                    <div className="space-y-2 text-center sm:text-left">
                      <h3 className="font-semibold text-sm text-slate-200">Upload Professional Profile Picture</h3>
                      <p className="text-xs text-slate-500">Supports PNG, JPG (Max 2MB). Stored directly in MongoDB database.</p>
                      
                      <div className="flex justify-center sm:justify-start gap-2 pt-1">
                        <label className="px-4 py-2 rounded-xl bg-violet-600/10 border border-violet-500/20 text-violet-400 font-semibold text-xs hover:bg-violet-600/20 cursor-pointer flex items-center space-x-1.5 transition-colors">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Select Photo File</span>
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={(e) => handleFileChange(e, 'profile')}
                          />
                        </label>
                        {portfolioData.personal.profilePicture && (
                          <button
                            onClick={() => handleNestedFieldChange('personal', 'profilePicture', '')}
                            className="px-3 py-2 rounded-xl border border-rose-500/20 bg-rose-500/5 text-rose-400 font-semibold text-xs hover:bg-rose-500/10 cursor-pointer"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Resume / CV Uploader */}
                  <div className="flex flex-col sm:flex-row items-center gap-6 p-4 rounded-2xl bg-white/5 border border-white/5">
                    <div className="relative w-24 h-24 rounded-2xl bg-slate-900 border border-white/10 overflow-hidden flex flex-col items-center justify-center flex-shrink-0 text-slate-500">
                      {portfolioData.personal.resumeUrl && portfolioData.personal.resumeUrl !== '#' ? (
                        <div className="text-center">
                          <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                          <span className="text-[10px] text-slate-400 mt-1 block">CV Attached</span>
                        </div>
                      ) : (
                        <div className="text-center">
                          <Award className="w-8 h-8 text-slate-600 mx-auto" />
                          <span className="text-[10px] text-slate-500 mt-1 block">No CV File</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="space-y-2 text-center sm:text-left flex-grow">
                      <h3 className="font-semibold text-sm text-slate-200">Upload Professional Resume / CV</h3>
                      <p className="text-xs text-slate-500">Supports PDF, PNG, JPG (Max 5MB). Will be downloadable by visitors on the home page.</p>
                      
                      <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-1">
                        <label className="px-4 py-2 rounded-xl bg-violet-600/10 border border-violet-500/20 text-violet-400 font-semibold text-xs hover:bg-violet-600/20 cursor-pointer flex items-center space-x-1.5 transition-colors">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Select CV File</span>
                          <input 
                            type="file" 
                            accept="image/*,application/pdf" 
                            className="hidden" 
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              if (file.size > 5 * 1024 * 1024) {
                                alert("File is too large! Please select a file under 5MB.");
                                return;
                              }
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                handleNestedFieldChange('personal', 'resumeUrl', reader.result as string);
                              };
                              reader.readAsDataURL(file);
                            }}
                          />
                        </label>
                        {portfolioData.personal.resumeUrl && portfolioData.personal.resumeUrl !== '#' && (
                          <button
                            onClick={() => handleNestedFieldChange('personal', 'resumeUrl', '#')}
                            className="px-3 py-2 rounded-xl border border-rose-500/20 bg-rose-500/5 text-rose-400 font-semibold text-xs hover:bg-rose-500/10 cursor-pointer"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Full Name</label>
                      <input
                        type="text"
                        value={portfolioData.personal.name}
                        onChange={(e) => handleNestedFieldChange('personal', 'name', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Professional Title</label>
                      <input
                        type="text"
                        value={portfolioData.personal.title}
                        onChange={(e) => handleNestedFieldChange('personal', 'title', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Education Level</label>
                      <input
                        type="text"
                        value={portfolioData.personal.education}
                        onChange={(e) => handleNestedFieldChange('personal', 'education', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Passion Statement</label>
                      <input
                        type="text"
                        value={portfolioData.personal.passion}
                        onChange={(e) => handleNestedFieldChange('personal', 'passion', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Looking For Position</label>
                      <input
                        type="text"
                        value={portfolioData.personal.lookingFor}
                        onChange={(e) => handleNestedFieldChange('personal', 'lookingFor', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Email Address</label>
                      <input
                        type="email"
                        value={portfolioData.personal.email}
                        onChange={(e) => handleNestedFieldChange('personal', 'email', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Phone Call Number</label>
                      <input
                        type="text"
                        value={portfolioData.personal.phone}
                        onChange={(e) => handleNestedFieldChange('personal', 'phone', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Location</label>
                      <input
                        type="text"
                        value={portfolioData.personal.location}
                        onChange={(e) => handleNestedFieldChange('personal', 'location', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <h2 className="text-xl font-bold font-display text-white border-b border-white/5 pb-3 pt-6">Social Media Handles</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center space-x-1.5">
                        <Code2 className="w-3.5 h-3.5" />
                        <span>GitHub Profile URL</span>
                      </label>
                      <input
                        type="url"
                        value={portfolioData.personal.socialLinks.github}
                        onChange={(e) => handleSocialLinkChange('github', e.target.value)}
                        placeholder="https://github.com/..."
                        className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center space-x-1.5">
                        <Briefcase className="w-3.5 h-3.5" />
                        <span>LinkedIn Profile URL</span>
                      </label>
                      <input
                        type="url"
                        value={portfolioData.personal.socialLinks.linkedin}
                        onChange={(e) => handleSocialLinkChange('linkedin', e.target.value)}
                        placeholder="https://linkedin.com/in/..."
                        className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center space-x-1.5">
                        <Compass className="w-3.5 h-3.5" />
                        <span>Twitter / X URL</span>
                      </label>
                      <input
                        type="url"
                        value={portfolioData.personal.socialLinks.twitter}
                        onChange={(e) => handleSocialLinkChange('twitter', e.target.value)}
                        placeholder="https://twitter.com/..."
                        className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center space-x-1.5">
                        <User className="w-3.5 h-3.5" />
                        <span>Instagram URL</span>
                      </label>
                      <input
                        type="url"
                        value={portfolioData.personal.socialLinks.instagram}
                        onChange={(e) => handleSocialLinkChange('instagram', e.target.value)}
                        placeholder="https://instagram.com/..."
                        className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: Hero & About */}
              {activeTab === 'hero' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold font-display text-white border-b border-white/5 pb-3">Hero Landing Settings</h2>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Floating Badge Subtitle</label>
                      <input
                        type="text"
                        value={portfolioData.hero.badge}
                        onChange={(e) => handleNestedFieldChange('hero', 'badge', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Main Banner Headline</label>
                      <input
                        type="text"
                        value={portfolioData.hero.title}
                        onChange={(e) => handleNestedFieldChange('hero', 'title', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Typing Effect Headlines (Comma separated)</label>
                      <input
                        type="text"
                        value={portfolioData.hero.typingTitles.join(', ')}
                        onChange={(e) => handleNestedFieldChange('hero', 'typingTitles', e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
                        className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Hero Section Summary Text</label>
                      <textarea
                        value={portfolioData.hero.description}
                        onChange={(e) => handleNestedFieldChange('hero', 'description', e.target.value)}
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm resize-none"
                      />
                    </div>
                  </div>

                  <h2 className="text-xl font-bold font-display text-white border-b border-white/5 pb-3 pt-6">About Me Biography</h2>
                  
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Main Header</label>
                        <input
                          type="text"
                          value={portfolioData.about.title}
                          onChange={(e) => handleNestedFieldChange('about', 'title', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Sub-header</label>
                        <input
                          type="text"
                          value={portfolioData.about.subtitle}
                          onChange={(e) => handleNestedFieldChange('about', 'subtitle', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Bio Greeting Line</label>
                      <input
                        type="text"
                        value={portfolioData.about.greeting}
                        onChange={(e) => handleNestedFieldChange('about', 'greeting', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Biography Paragraphs (Enter each paragraph on a new line)</label>
                      <textarea
                        value={portfolioData.about.bio.join('\n\n')}
                        onChange={(e) => handleNestedFieldChange('about', 'bio', e.target.value.split('\n\n').map(s => s.trim()).filter(Boolean))}
                        rows={6}
                        className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm resize-y"
                      />
                    </div>

                    <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider pt-4">Visual Counters &amp; Metrics</h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Projects Counter</label>
                        <input
                          type="text"
                          value={portfolioData.about.stats.projectsCount}
                          onChange={(e) => setPortfolioData((prev: any) => ({
                            ...prev,
                            about: {
                              ...prev.about,
                              stats: { ...prev.about.stats, projectsCount: e.target.value }
                            }
                          }))}
                          className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Certificates Counter</label>
                        <input
                          type="text"
                          value={portfolioData.about.stats.certsCount}
                          onChange={(e) => setPortfolioData((prev: any) => ({
                            ...prev,
                            about: {
                              ...prev.about,
                              stats: { ...prev.about.stats, certsCount: e.target.value }
                            }
                          }))}
                          className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Tech Tools Counter</label>
                        <input
                          type="text"
                          value={portfolioData.about.stats.toolsCount}
                          onChange={(e) => setPortfolioData((prev: any) => ({
                            ...prev,
                            about: {
                              ...prev.about,
                              stats: { ...prev.about.stats, toolsCount: e.target.value }
                            }
                          }))}
                          className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/5 text-slate-100 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: Skills */}
              {activeTab === 'skills' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold font-display text-white border-b border-white/5 pb-3">Technical Skills Setup</h2>
                  
                  {/* Skill Add Form */}
                  <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-4">
                    <h3 className="font-semibold text-sm text-slate-200">Register New Technical Skill</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                      <div className="space-y-2">
                        <label className="text-xs text-slate-400 uppercase font-semibold">Skill Name</label>
                        <input
                          type="text"
                          value={newSkill.name}
                          onChange={(e) => setNewSkill(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="Node.js"
                          className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs text-slate-400 uppercase font-semibold">Proficiency Percentage</label>
                        <input
                          type="number"
                          value={newSkill.level}
                          onChange={(e) => setNewSkill(prev => ({ ...prev, level: parseInt(e.target.value) || 0 }))}
                          min={0}
                          max={100}
                          className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs text-slate-400 uppercase font-semibold">Category Tab</label>
                        <select
                          value={newSkill.category}
                          onChange={(e) => setNewSkill(prev => ({ ...prev, category: e.target.value }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                        >
                          <option value="languages">Languages</option>
                          <option value="frontend">Frontend</option>
                          <option value="backend">Backend/DB</option>
                          <option value="tools">Tools</option>
                          <option value="core">Core CS</option>
                          <option value="soft">Soft Skills</option>
                        </select>
                      </div>
                    </div>
                    <button
                      onClick={addSkill}
                      className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs flex items-center space-x-1.5 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Skill to Board</span>
                    </button>
                  </div>

                  {/* Skills List Table */}
                  <div className="space-y-3">
                    <h3 className="font-semibold text-sm text-slate-300 uppercase tracking-wider">Active Skills Directory ({portfolioData.skills.length})</h3>
                    <div className="overflow-x-auto rounded-xl border border-white/5 bg-black/20">
                      <table className="w-full border-collapse text-left text-sm text-slate-400">
                        <thead className="bg-white/5 text-xs text-slate-300 font-semibold uppercase tracking-wider">
                          <tr>
                            <th className="px-6 py-4">Skill Name</th>
                            <th className="px-6 py-4">Proficiency</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {portfolioData.skills.map((skill: any, idx: number) => (
                            <tr key={idx} className="hover:bg-white/2">
                              <td className="px-6 py-4 font-medium text-slate-200">{skill.name}</td>
                              <td className="px-6 py-4 font-mono text-violet-400">{skill.level}%</td>
                              <td className="px-6 py-4 capitalize">{skill.category}</td>
                              <td className="px-6 py-4 text-right">
                                <button
                                  onClick={() => removeSkill(idx)}
                                  className="p-1.5 rounded-lg border border-rose-500/20 bg-rose-500/5 text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                                  title="Delete Skill"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: Projects */}
              {activeTab === 'projects' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold font-display text-white border-b border-white/5 pb-3">Portfolio Projects Showcase</h2>
                  
                  {/* Project Add Form */}
                  <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-4">
                    <h3 className="font-semibold text-sm text-slate-200">Register New Project Profile</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs text-slate-400 font-semibold">Project Title</label>
                        <input
                          type="text"
                          value={newProject.title}
                          onChange={(e) => setNewProject(prev => ({ ...prev, title: e.target.value }))}
                          placeholder="My Awesome App"
                          className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs text-slate-400 font-semibold">Development Duration</label>
                        <input
                          type="text"
                          value={newProject.duration}
                          onChange={(e) => setNewProject(prev => ({ ...prev, duration: e.target.value }))}
                          placeholder="Sept 2025 - Dec 2025"
                          className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs text-slate-400 font-semibold">Description Summary</label>
                      <textarea
                        value={newProject.description}
                        onChange={(e) => setNewProject(prev => ({ ...prev, description: e.target.value }))}
                        rows={2}
                        placeholder="Provide a brief summary of what the application does..."
                        className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500 resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs text-slate-400 font-semibold">Tech Badges (Comma-separated)</label>
                        <input
                          type="text"
                          value={newProject.techInput}
                          onChange={(e) => setNewProject(prev => ({ ...prev, techInput: e.target.value }))}
                          placeholder="React.js, Node.js, Express.js"
                          className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs text-slate-400 font-semibold">Filter Categories (Comma-separated)</label>
                        <input
                          type="text"
                          value={newProject.categoryInput}
                          onChange={(e) => setNewProject(prev => ({ ...prev, categoryInput: e.target.value }))}
                          placeholder="fullstack, ai, java"
                          className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                        />
                      </div>
                      <div className="flex items-center space-x-3 pt-6">
                        <input
                          type="checkbox"
                          id="isFlagship"
                          checked={newProject.isFlagship}
                          onChange={(e) => setNewProject(prev => ({ ...prev, isFlagship: e.target.checked }))}
                          className="w-4 h-4 rounded border-white/5 text-violet-600 bg-slate-900 focus:ring-violet-500 focus:ring-opacity-25"
                        />
                        <label htmlFor="isFlagship" className="text-xs text-slate-300 font-semibold uppercase cursor-pointer">Flagship Project</label>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs text-slate-400 font-semibold">Features/Highlights List (Enter each feature on a new line)</label>
                      <textarea
                        value={newProject.featuresInput}
                        onChange={(e) => setNewProject(prev => ({ ...prev, featuresInput: e.target.value }))}
                        rows={3}
                        placeholder="Feature 1: Secure JWT-based Authentication&#10;Feature 2: Real-time dynamic updates"
                        className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs text-slate-400 font-semibold">GitHub Repository link</label>
                        <input
                          type="url"
                          value={newProject.github}
                          onChange={(e) => setNewProject(prev => ({ ...prev, github: e.target.value }))}
                          placeholder="https://github.com/..."
                          className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs text-slate-400 font-semibold">Live Demo Link</label>
                        <input
                          type="text"
                          value={newProject.live}
                          onChange={(e) => setNewProject(prev => ({ ...prev, live: e.target.value }))}
                          placeholder="https://..."
                          className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                        />
                      </div>
                    </div>

                    <button
                      onClick={addProject}
                      className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs flex items-center space-x-1.5 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Project to Catalog</span>
                    </button>
                  </div>

                  {/* Projects List Directory */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-sm text-slate-300 uppercase tracking-wider">Published Projects ({portfolioData.projects.length})</h3>
                    <div className="grid grid-cols-1 gap-4">
                      {portfolioData.projects.map((project: any, idx: number) => (
                        <div key={idx} className="p-5 rounded-2xl bg-white/2 border border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-violet-500/20 transition-all">
                          <div className="space-y-2 flex-grow w-full">
                            <div className="flex items-center space-x-2">
                              <h4 className="font-bold text-slate-100">{project.title}</h4>
                              {project.isFlagship && (
                                <span className="text-[9px] font-bold font-mono px-2 py-0.5 rounded-full bg-violet-600/20 border border-violet-500/20 text-violet-400 uppercase">Flagship</span>
                              )}
                            </div>
                            <p className="text-xs text-slate-400 line-clamp-2">{project.description}</p>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {project.tech.map((t: string) => (
                                <span key={t} className="text-[9px] font-mono text-slate-400 bg-white/5 px-1.5 py-0.5 rounded border border-white/5">{t}</span>
                              ))}
                            </div>

                            {/* Deployed link / GitHub link inputs */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 uppercase font-semibold">Live Deployed Link</label>
                                <input 
                                  type="text"
                                  value={project.live || ''}
                                  onChange={(e) => {
                                    const updated = [...portfolioData.projects];
                                    updated[idx] = { ...updated[idx], live: e.target.value };
                                    setPortfolioData((prev: any) => ({ ...prev, projects: updated }));
                                  }}
                                  placeholder="https://live-app.com"
                                  className="w-full px-3 py-1.5 rounded-lg border border-white/5 bg-slate-900 text-slate-200 text-xs focus:outline-none focus:border-violet-500"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 uppercase font-semibold">GitHub Repo Link</label>
                                <input 
                                  type="text"
                                  value={project.github || ''}
                                  onChange={(e) => {
                                    const updated = [...portfolioData.projects];
                                    updated[idx] = { ...updated[idx], github: e.target.value };
                                    setPortfolioData((prev: any) => ({ ...prev, projects: updated }));
                                  }}
                                  placeholder="https://github.com/..."
                                  className="w-full px-3 py-1.5 rounded-lg border border-white/5 bg-slate-900 text-slate-200 text-xs focus:outline-none focus:border-violet-500"
                                />
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-3 w-full md:w-auto justify-end border-t border-white/5 md:border-none pt-3 md:pt-0 self-end md:self-auto">
                            {/* Project Photo Upload */}
                            <label className="p-2 rounded-lg border border-white/10 bg-white/5 text-slate-400 hover:text-white cursor-pointer transition-colors" title="Upload Project Preview Screenshot">
                              <Upload className="w-4 h-4" />
                              <input 
                                type="file" 
                                accept="image/*" 
                                className="hidden" 
                                onChange={(e) => handleFileChange(e, { type: 'project', index: idx })}
                              />
                            </label>
                            
                            <button
                              onClick={() => removeProject(idx)}
                              className="p-2 rounded-lg border border-rose-500/20 bg-rose-500/5 text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                              title="Delete Project"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: Journey */}
              {activeTab === 'journey' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold font-display text-white border-b border-white/5 pb-3">Educational &amp; Internship Timeline</h2>
                  
                  {/* Journey Add Form */}
                  <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-4">
                    <h3 className="font-semibold text-sm text-slate-200">Register New Timeline Node</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs text-slate-400 font-semibold">Node Type</label>
                        <select
                          value={newJourney.type}
                          onChange={(e) => setNewJourney(prev => ({ ...prev, type: e.target.value }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                        >
                          <option value="education">Education Path</option>
                          <option value="internship">Work Experience / Internship</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs text-slate-400 font-semibold">Institution/Company</label>
                        <input
                          type="text"
                          value={newJourney.institution}
                          onChange={(e) => setNewJourney(prev => ({ ...prev, institution: e.target.value }))}
                          placeholder="AKTU Lucknow"
                          className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs text-slate-400 font-semibold">Duration/Year</label>
                        <input
                          type="text"
                          value={newJourney.duration}
                          onChange={(e) => setNewJourney(prev => ({ ...prev, duration: e.target.value }))}
                          placeholder="2022 - 2026"
                          className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs text-slate-400 font-semibold">Role/Title Degree</label>
                        <input
                          type="text"
                          value={newJourney.title}
                          onChange={(e) => setNewJourney(prev => ({ ...prev, title: e.target.value }))}
                          placeholder="B.Tech Computer Science"
                          className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs text-slate-400 font-semibold">Lucide Icon (Reference Class)</label>
                        <select
                          value={newJourney.icon}
                          onChange={(e) => setNewJourney(prev => ({ ...prev, icon: e.target.value }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                        >
                          <option value="GraduationCap">Graduation Cap</option>
                          <option value="Briefcase">Briefcase</option>
                          <option value="Award">Award</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs text-slate-400 font-semibold">Short Description</label>
                      <textarea
                        value={newJourney.description}
                        onChange={(e) => setNewJourney(prev => ({ ...prev, description: e.target.value }))}
                        rows={2}
                        placeholder="Details about accomplishments, skills learned, or grades..."
                        className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500 resize-none"
                      />
                    </div>

                    <button
                      onClick={addJourney}
                      className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs flex items-center space-x-1.5 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Timeline Node</span>
                    </button>
                  </div>

                  {/* Timeline node directory */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-sm text-slate-300 uppercase tracking-wider">Configured Timeline Nodes ({portfolioData.journey.length})</h3>
                    <div className="space-y-3">
                      {portfolioData.journey.map((item: any, idx: number) => (
                        <div key={idx} className="p-4 rounded-xl bg-white/2 border border-white/5 flex items-center justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2.5">
                              <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${
                                item.type === 'education' ? 'bg-violet-950 border-violet-500/30 text-violet-400' : 'bg-emerald-950 border-emerald-500/30 text-emerald-400'
                              }`}>
                                {item.type}
                              </span>
                              <h4 className="font-bold text-slate-200 text-sm">{item.title}</h4>
                            </div>
                            <p className="text-xs text-slate-400 font-medium">{item.institution} &bull; <span className="font-mono text-slate-500">{item.duration}</span></p>
                          </div>
                          
                          <button
                            onClick={() => removeJourney(idx)}
                            className="p-1.5 rounded-lg border border-rose-500/20 bg-rose-500/5 text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                            title="Delete Timeline Node"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 6: Credentials & Hobbies */}
              {activeTab === 'credentials' && (
                <div className="space-y-8">
                  
                  {/* Certifications Subsection */}
                  <div className="space-y-6">
                    <h2 className="text-xl font-bold font-display text-white border-b border-white/5 pb-3">Certifications &amp; Accreditations</h2>
                    
                    {/* Add Certification */}
                    <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-4">
                      <h3 className="font-semibold text-sm text-slate-200">Register New Certification Card</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-xs text-slate-400 font-semibold">Certificate Title</label>
                          <input
                            type="text"
                            value={newCert.title}
                            onChange={(e) => setNewCert(prev => ({ ...prev, title: e.target.value }))}
                            placeholder="Programming in Java"
                            className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs text-slate-400 font-semibold">Issuing Organization</label>
                          <input
                            type="text"
                            value={newCert.issuer}
                            onChange={(e) => setNewCert(prev => ({ ...prev, issuer: e.target.value }))}
                            placeholder="Google Cloud"
                            className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <label className="text-xs text-slate-400 font-semibold">Certificate Category</label>
                          <select
                            value={newCert.type}
                            onChange={(e) => setNewCert(prev => ({ ...prev, type: e.target.value }))}
                            className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                          >
                            <option value="technical">Technical Programming</option>
                            <option value="database">Databases &amp; Storage</option>
                            <option value="ai">Artificial Intelligence</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs text-slate-400 font-semibold">Visual Color Theme</label>
                          <select
                            value={newCert.color}
                            onChange={(e) => setNewCert(prev => ({ ...prev, color: e.target.value }))}
                            className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                          >
                            <option value="text-violet-400 border-violet-500/30 bg-violet-500/5">Violet Theme</option>
                            <option value="text-blue-400 border-blue-500/30 bg-blue-500/5">Blue Theme</option>
                            <option value="text-emerald-400 border-emerald-500/30 bg-emerald-500/5">Emerald Theme</option>
                            <option value="text-indigo-400 border-indigo-500/30 bg-indigo-500/5">Indigo Theme</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs text-slate-400 font-semibold">Icon</label>
                          <select
                            value={newCert.icon}
                            onChange={(e) => setNewCert(prev => ({ ...prev, icon: e.target.value }))}
                            className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                          >
                            <option value="ShieldCheck">Shield Check</option>
                            <option value="Database">Database</option>
                            <option value="Cpu">CPU Microchip</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs text-slate-400 font-semibold">Short Certificate Summary</label>
                        <input
                          type="text"
                          value={newCert.desc}
                          onChange={(e) => setNewCert(prev => ({ ...prev, desc: e.target.value }))}
                          placeholder="Topics covered, credential achievements..."
                          className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                        />
                      </div>

                      <div className="space-y-3">
                        <div className="space-y-2">
                          <label className="text-xs text-slate-400 font-semibold flex items-center gap-1.5">
                            <Upload className="w-3.5 h-3.5" />
                            <span>Option A: Upload Certificate Document (PDF/Image)</span>
                          </label>
                          <input
                            type="file"
                            accept="image/*,application/pdf"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              if (file.size > 5 * 1024 * 1024) {
                                alert("File is too large! Please select a file under 5MB.");
                                return;
                              }
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                setNewCert(prev => ({ ...prev, file: reader.result as string }));
                              };
                              reader.readAsDataURL(file);
                            }}
                            className="w-full px-4 py-2 rounded-xl border border-white/5 bg-slate-900 text-slate-400 text-xs focus:outline-none"
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs text-slate-400 font-semibold">
                            Option B: Paste Certificate Document URL / Link
                          </label>
                          <input
                            type="text"
                            value={newCert.file && !newCert.file.startsWith('data:') ? newCert.file : ''}
                            onChange={(e) => setNewCert(prev => ({ ...prev, file: e.target.value }))}
                            placeholder="https://example.com/my-certificate.pdf"
                            className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                          />
                        </div>

                        {newCert.file && (
                          <div className="p-2 rounded-lg bg-emerald-500/5 border border-emerald-500/10 text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>
                              {newCert.file.startsWith('data:') 
                                ? 'Document file attached (Base64 file upload)' 
                                : `Document URL attached: ${newCert.file.substring(0, 45)}...`}
                            </span>
                            <button
                              type="button"
                              onClick={() => setNewCert(prev => ({ ...prev, file: '' }))}
                              className="ml-auto text-slate-400 hover:text-rose-400 font-semibold"
                            >
                              Clear
                            </button>
                          </div>
                        )}
                      </div>

                      <button
                        onClick={addCert}
                        className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs flex items-center space-x-1.5 transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Certification</span>
                      </button>
                    </div>

                    {/* Cert Directory */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {portfolioData.certifications.map((cert: any, idx: number) => (
                        <div key={idx} className="p-4 rounded-xl bg-white/2 border border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                          <div className="space-y-2 flex-grow w-full">
                            <div>
                              <h4 className="font-bold text-slate-200 text-sm">{cert.title}</h4>
                              <p className="text-xs text-slate-500 font-semibold">{cert.issuer} &bull; <span className="capitalize text-violet-400">{cert.type}</span> {cert.file && <span className="text-[10px] text-violet-400 bg-violet-500/10 px-1.5 py-0.5 rounded font-mono ml-1">📎 Attachment</span>}</p>
                            </div>
                            
                            {/* Upload or link for existing certifications */}
                            <div className="space-y-2 pt-2 border-t border-white/5">
                              <div className="flex flex-wrap items-center gap-2">
                                <label className="px-2.5 py-1.5 rounded-lg bg-violet-600/10 border border-violet-500/20 text-violet-400 font-semibold text-[10px] hover:bg-violet-600/20 cursor-pointer flex items-center space-x-1 transition-colors">
                                  <Upload className="w-3.5 h-3.5" />
                                  <span>{cert.file && cert.file.startsWith('data:') ? 'Replace Uploaded File' : 'Upload File'}</span>
                                  <input 
                                    type="file" 
                                    accept="image/*,application/pdf" 
                                    className="hidden" 
                                    onChange={(e) => {
                                      const file = e.target.files?.[0];
                                      if (!file) return;
                                      if (file.size > 5 * 1024 * 1024) {
                                        alert("File is too large! Please select a file under 5MB.");
                                        return;
                                      }
                                      const reader = new FileReader();
                                      reader.onloadend = () => {
                                        const updatedCerts = [...portfolioData.certifications];
                                        updatedCerts[idx] = { ...updatedCerts[idx], file: reader.result as string };
                                        setPortfolioData((prev: any) => ({
                                          ...prev,
                                          certifications: updatedCerts
                                        }));
                                      };
                                      reader.readAsDataURL(file);
                                    }}
                                  />
                                </label>

                                {cert.file && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const updatedCerts = [...portfolioData.certifications];
                                      updatedCerts[idx] = { ...updatedCerts[idx], file: '' };
                                      setPortfolioData((prev: any) => ({
                                        ...prev,
                                        certifications: updatedCerts
                                      }));
                                    }}
                                    className="px-2.5 py-1.5 rounded-lg border border-rose-500/20 bg-rose-500/5 text-rose-400 font-semibold text-[10px] hover:bg-rose-500/10 cursor-pointer"
                                  >
                                    Remove Document
                                  </button>
                                )}
                              </div>

                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 uppercase font-semibold">Or Paste Document URL/Link</label>
                                <input 
                                  type="text"
                                  value={cert.file && !cert.file.startsWith('data:') ? cert.file : ''}
                                  onChange={(e) => {
                                    const updatedCerts = [...portfolioData.certifications];
                                    updatedCerts[idx] = { ...updatedCerts[idx], file: e.target.value };
                                    setPortfolioData((prev: any) => ({
                                      ...prev,
                                      certifications: updatedCerts
                                    }));
                                  }}
                                  placeholder="https://example.com/certificate.pdf"
                                  className="w-full px-2.5 py-1.5 rounded-lg border border-white/5 bg-slate-900 text-slate-200 text-xs focus:outline-none focus:border-violet-500"
                                />
                              </div>
                            </div>
                          </div>
                          
                          <button
                            onClick={() => removeCert(idx)}
                            className="p-1.5 rounded-lg border border-rose-500/20 bg-rose-500/5 text-rose-400 hover:bg-rose-500/10 cursor-pointer self-end md:self-auto"
                            title="Delete Certification"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Achievements Milestone Subsection */}
                  <div className="space-y-6 border-t border-white/5 pt-8">
                    <h2 className="text-xl font-bold font-display text-white border-b border-white/5 pb-3">Key Achievements &amp; Milestones</h2>
                    
                    {/* Add Milestone */}
                    <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-4">
                      <h3 className="font-semibold text-sm text-slate-200">Register New Milestone Bulletin</h3>
                      <div className="space-y-2">
                        <label className="text-xs text-slate-400 font-semibold">Milestone/Achievement Text Description</label>
                        <input
                          type="text"
                          value={newAchievement.text}
                          onChange={(e) => setNewAchievement(prev => ({ ...prev, text: e.target.value }))}
                          placeholder="Successfully built and deployed multiple Full Stack apps."
                          className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                        />
                      </div>
                      <button
                        onClick={addAchievement}
                        className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs flex items-center space-x-1.5 transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Milestone</span>
                      </button>
                    </div>

                    {/* Milestone Directory */}
                    <div className="space-y-2">
                      {portfolioData.achievements?.map((item: any, idx: number) => (
                        <div key={idx} className="p-3.5 rounded-xl bg-white/2 border border-white/5 flex items-center justify-between gap-4 text-sm">
                          <span className="text-slate-300">{item.text}</span>
                          <button
                            onClick={() => removeAchievement(idx)}
                            className="p-1.5 rounded-lg border border-rose-500/20 bg-rose-500/5 text-rose-400 hover:bg-rose-500/10 cursor-pointer flex-shrink-0"
                            title="Delete Milestone"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Hobbies Subsection */}
                  <div className="space-y-6 border-t border-white/5 pt-8">
                    <h2 className="text-xl font-bold font-display text-white border-b border-white/5 pb-3">Hobbies &amp; Personal Interests</h2>
                    
                    {/* Add Hobby */}
                    <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-4">
                      <h3 className="font-semibold text-sm text-slate-200">Register New Hobby</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-xs text-slate-400 font-semibold">Hobby Title</label>
                          <input
                            type="text"
                            value={newHobby.name}
                            onChange={(e) => setNewHobby(prev => ({ ...prev, name: e.target.value }))}
                            placeholder="Chess"
                            className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs text-slate-400 font-semibold">Icon Type</label>
                          <select
                            value={newHobby.icon}
                            onChange={(e) => setNewHobby(prev => ({ ...prev, icon: e.target.value }))}
                            className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900 text-slate-100 text-sm focus:outline-none focus:border-violet-500"
                          >
                            <option value="Video">Video Editing (Video)</option>
                            <option value="Image">Photo Editing (Image)</option>
                            <option value="Camera">Vlogging (Camera)</option>
                            <option value="Award">Chess (Award)</option>
                            <option value="Compass">Traveling (Compass)</option>
                            <option value="Heart">Default Love (Heart)</option>
                          </select>
                        </div>
                      </div>

                      <button
                        onClick={addHobby}
                        className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs flex items-center space-x-1.5 transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Hobby</span>
                      </button>
                    </div>

                    {/* Hobbies Directory */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                      {portfolioData.hobbies.map((hobby: any, idx: number) => (
                        <div key={idx} className="p-4 rounded-xl bg-white/2 border border-white/5 flex items-center justify-between gap-3">
                          <span className="font-semibold text-slate-200 text-xs sm:text-sm">{hobby.name}</span>
                          <button
                            onClick={() => removeHobby(idx)}
                            className="p-1.5 rounded-lg border border-rose-500/20 bg-rose-500/5 text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                            title="Delete Hobby"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
