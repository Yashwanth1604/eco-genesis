
import React, { useState } from 'react';
import { getSkillAdvisory } from '../services/geminiService';
import { SkillRecommendation } from '../types';

const SkillAdvisor: React.FC = () => {
  const [goal, setGoal] = useState('');
  const [level, setLevel] = useState('Beginner');
  const [isSearching, setIsSearching] = useState(false);
  const [skills, setSkills] = useState<SkillRecommendation[] | null>(null);

  const fetchSkills = async () => {
    if (!goal) return;
    setIsSearching(true);
    try {
      const recs = await getSkillAdvisory(goal, level);
      setSkills(recs);
    } catch (error) {
      console.error(error);
      alert('Failed to get recommendations.');
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 flex flex-col md:flex-row items-end gap-6 glass-card">
        <div className="flex-1 space-y-2 text-left">
          <label className="text-xs font-black text-slate-500 uppercase tracking-widest">I want to become a...</label>
          <input 
            type="text" 
            className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all font-medium"
            placeholder="e.g. Cloud Engineer, UX Designer"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
          />
        </div>
        <div className="w-full md:w-48 space-y-2 text-left">
          <label className="text-xs font-black text-slate-500 uppercase tracking-widest">My Current Level</label>
          <select 
            className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all font-bold text-slate-700"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
          >
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </div>
        <button 
          onClick={fetchSkills}
          disabled={isSearching || !goal}
          className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-black h-[52px] px-8 rounded-xl transition-all shadow-lg shadow-emerald-100 flex items-center gap-2"
        >
          {isSearching ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-bolt-lightning"></i>}
          <span>Analyze Gap</span>
        </button>
      </div>

      {skills && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((item, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 hover:shadow-xl hover:border-emerald-300 transition-all group glass-card">
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 bg-slate-100 group-hover:bg-emerald-100 rounded-xl flex items-center justify-center transition-colors">
                  <i className="fas fa-brain text-emerald-600"></i>
                </div>
                <span className="bg-emerald-50 text-emerald-700 text-[10px] font-black px-3 py-1.5 rounded-lg border border-emerald-100 uppercase tracking-widest shadow-sm">
                  {item.proficiencyNeeded}
                </span>
              </div>
              <h4 className="text-xl font-black text-slate-800 mb-2 leading-tight">{item.skill}</h4>
              <p className="text-sm text-slate-500 mb-8 leading-relaxed">
                {item.reason}
              </p>
              <div className="space-y-3">
                <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Recommended Courses</h5>
                {item.learningResources.map((res, rIdx) => (
                  <a 
                    key={rIdx} 
                    href={res.url} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-100 rounded-xl hover:border-emerald-500 hover:bg-white transition-all group/link"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center border border-slate-100 group-hover/link:bg-emerald-50 transition-colors shadow-sm">
                      <i className="fas fa-arrow-up-right-from-square text-[10px] text-slate-400 group-hover/link:text-emerald-500"></i>
                    </div>
                    <span className="text-sm text-slate-700 font-bold line-clamp-1">{res.title}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SkillAdvisor;
