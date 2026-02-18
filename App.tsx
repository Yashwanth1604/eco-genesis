
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import ResumeAnalyzer from './components/ResumeAnalyzer';
import CareerRoadmap from './components/CareerRoadmap';
import SkillAdvisor from './components/SkillAdvisor';
import Chatbot from './components/Chatbot';
import LoginPage from './components/LoginPage';
import { View, User } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [activeView, setActiveView] = useState<View>(View.DASHBOARD);

  // Persistence check (optional for demo)
  useEffect(() => {
    const savedUser = localStorage.getItem('vidyaguide_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('vidyaguide_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('vidyaguide_user');
    setActiveView(View.DASHBOARD);
  };

  const renderDashboard = () => (
    <div className="space-y-12 animate-in fade-in duration-700">
      {/* Hero Section */}
      <div className="bg-slate-900 rounded-3xl p-10 md:p-16 text-white shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center gap-12">
        <div className="absolute top-0 right-0 p-16 opacity-10 pointer-events-none">
          <i className="fas fa-user-graduate text-[20rem]"></i>
        </div>
        <div className="flex-1 relative z-10">
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full text-xs font-black uppercase tracking-[0.2em] mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Welcome back, {user?.name.split(' ')[0]}
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6 leading-[1.1]">
            Elevate Your <span className="text-emerald-400">Career Trajectory</span> with AI
          </h1>
          <p className="text-slate-400 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl">
            VidyaGuide uses advanced agentic intelligence to analyze your professional profile, map your future, and curate the precise skills you need to win.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => setActiveView(View.RESUME_MENTOR)}
              className="px-8 py-4 bg-emerald-600 text-white font-black rounded-2xl hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-900/40 uppercase tracking-widest text-sm"
            >
              Analyze Resume
            </button>
            <button 
              onClick={() => setActiveView(View.CAREER_PLANNER)}
              className="px-8 py-4 bg-white/10 text-white font-black rounded-2xl hover:bg-white/20 transition-all backdrop-blur-sm uppercase tracking-widest text-sm border border-white/10"
            >
              Start Planning
            </button>
          </div>
        </div>
        <div className="hidden lg:block w-1/3 aspect-square bg-white/5 rounded-[3rem] border-2 border-white/10 p-4 relative">
           <div className="h-full w-full bg-slate-800 rounded-[2.5rem] flex items-center justify-center flex-col p-8 text-center shadow-inner">
              <div className="w-20 h-20 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-star text-3xl"></i>
              </div>
              <h3 className="text-2xl font-black mb-2 text-white">ATS Ready</h3>
              <p className="text-slate-400 text-sm">Our AI ensures your resume hits all the critical keywords for top-tier companies.</p>
           </div>
           <div className="absolute -bottom-6 -left-6 bg-emerald-500 px-6 py-4 rounded-2xl shadow-xl animate-bounce [animation-duration:3s]">
              <span className="text-white font-black text-sm uppercase tracking-widest">Live Feedback</span>
           </div>
        </div>
      </div>

      {/* Feature Grid */}
      <div>
        <div className="flex items-end justify-between mb-8 px-2">
          <div>
            <h2 className="text-2xl font-black text-slate-800">Agentic Modules</h2>
            <p className="text-slate-500 font-medium">Specialized tools to accelerate every aspect of your professional growth.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:border-emerald-500 hover:shadow-2xl transition-all cursor-pointer group glass-card" onClick={() => setActiveView(View.RESUME_MENTOR)}>
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-sm">
              <i className="fas fa-file-signature text-2xl"></i>
            </div>
            <h3 className="text-2xl font-black text-slate-800 mb-4">Resume Expert</h3>
            <p className="text-slate-500 text-sm mb-8 leading-relaxed font-medium">Interactive evaluation that highlights structural gaps and provides instant ATS scores.</p>
            <div className="flex items-center gap-2 text-emerald-600 font-black text-xs uppercase tracking-[0.2em] group-hover:gap-4 transition-all">
              Launch Module <i className="fas fa-arrow-right"></i>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:border-blue-500 hover:shadow-2xl transition-all cursor-pointer group glass-card" onClick={() => setActiveView(View.CAREER_PLANNER)}>
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-sm">
              <i className="fas fa-map-pin text-2xl"></i>
            </div>
            <h3 className="text-2xl font-black text-slate-800 mb-4">Journey Mapper</h3>
            <p className="text-slate-500 text-sm mb-8 leading-relaxed font-medium">A visual roadmap from your current status to your dream role, step-by-step.</p>
            <div className="flex items-center gap-2 text-blue-600 font-black text-xs uppercase tracking-[0.2em] group-hover:gap-4 transition-all">
              Map Path <i className="fas fa-arrow-right"></i>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:border-purple-500 hover:shadow-2xl transition-all cursor-pointer group glass-card" onClick={() => setActiveView(View.SKILL_ADVISOR)}>
            <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-sm">
              <i className="fas fa-graduation-cap text-2xl"></i>
            </div>
            <h3 className="text-2xl font-black text-slate-800 mb-4">Skill Discover</h3>
            <p className="text-slate-500 text-sm mb-8 leading-relaxed font-medium">Uncover the missing links in your skillset and get direct resources to learn them.</p>
            <div className="flex items-center gap-2 text-purple-600 font-black text-xs uppercase tracking-[0.2em] group-hover:gap-4 transition-all">
              Find Resources <i className="fas fa-arrow-right"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeView) {
      case View.RESUME_MENTOR: return <ResumeAnalyzer />;
      case View.CAREER_PLANNER: return <CareerRoadmap />;
      case View.SKILL_ADVISOR: return <SkillAdvisor />;
      case View.CHAT: return <Chatbot />;
      default: return renderDashboard();
    }
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <Layout 
      activeView={activeView} 
      onViewChange={setActiveView} 
      user={user} 
      onLogout={handleLogout}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
