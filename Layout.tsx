
import React from 'react';
import { View, User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: View;
  onViewChange: (view: View) => void;
  user: User | null;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, onViewChange, user, onLogout }) => {
  const navItems = [
    { view: View.DASHBOARD, label: 'Dashboard', icon: 'fa-chart-pie' },
    { view: View.RESUME_MENTOR, label: 'Resume Mentor', icon: 'fa-file-alt' },
    { view: View.CAREER_PLANNER, label: 'Career Planner', icon: 'fa-road' },
    { view: View.SKILL_ADVISOR, label: 'Skill Advisor', icon: 'fa-graduation-cap' },
    { view: View.CHAT, label: 'Mentor Chat', icon: 'fa-comments' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col hidden md:flex">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-emerald-400 flex items-center gap-2">
            <i className="fas fa-brain"></i> VidyaGuide
          </h1>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest font-semibold">AI Career Mentor</p>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => onViewChange(item.view)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeView === item.view 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/40' 
                : 'hover:bg-slate-800 text-slate-300'
              }`}
            >
              <i className={`fas ${item.icon} w-5`}></i>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                <span className="text-emerald-400 font-black text-xs">
                  {user?.name.split(' ').map(n => n[0]).join('') || 'ST'}
                </span>
              </div>
              <div className="max-w-[100px]">
                <p className="text-sm font-bold truncate">{user?.name || 'Student'}</p>
                <p className="text-[10px] text-slate-500 truncate uppercase tracking-tighter">{user?.major || 'Unassigned'}</p>
              </div>
            </div>
            <button 
              onClick={onLogout}
              className="text-slate-500 hover:text-white transition-colors"
              title="Logout"
            >
              <i className="fas fa-sign-out-alt"></i>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 text-slate-600" onClick={() => {}}>
              <i className="fas fa-bars"></i>
            </button>
            <h2 className="text-lg font-semibold text-slate-800">
              {navItems.find(i => i.view === activeView)?.label || 'Overview'}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-500">
              <i className="fas fa-circle text-emerald-500 mr-2 text-[6px]"></i>
              Session Active
            </div>
            <button className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-200 transition-colors">
              <i className="fas fa-bell"></i>
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto h-full">
            {children}
          </div>
        </div>

        {/* Mobile Nav */}
        <nav className="md:hidden bg-white border-t border-slate-200 h-16 flex items-center justify-around px-2 shrink-0">
           {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => onViewChange(item.view)}
              className={`flex flex-col items-center gap-1 transition-colors ${
                activeView === item.view ? 'text-emerald-600' : 'text-slate-400'
              }`}
            >
              <i className={`fas ${item.icon} text-lg`}></i>
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </main>
    </div>
  );
};

export default Layout;
