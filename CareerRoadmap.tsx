
import React, { useState } from 'react';
import { getCareerPath } from '../services/geminiService';
import { CareerPath } from '../types';

const CareerRoadmap: React.FC = () => {
  const [currentSkills, setCurrentSkills] = useState('');
  const [interest, setInterest] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [roadmap, setRoadmap] = useState<CareerPath | null>(null);

  const generatePlan = async () => {
    if (!currentSkills || !interest) return;
    setIsGenerating(true);
    try {
      const path = await getCareerPath(currentSkills, interest);
      setRoadmap(path);
    } catch (error) {
      console.error(error);
      alert('Error mapping your future. Check your connection.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {!roadmap ? (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 glass-card">
          <div className="mb-8">
            <h3 className="text-2xl font-black text-slate-800">Visual Career Planning</h3>
            <p className="text-slate-500">We'll bridge the gap between where you are and where you want to be.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 text-left">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Your Current Toolkit</label>
              <textarea 
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none resize-none transition-all"
                rows={4}
                placeholder="e.g. Basic Python, Figma, HTML, Team Leadership"
                value={currentSkills}
                onChange={(e) => setCurrentSkills(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Your North Star (Dream Goal)</label>
              <textarea 
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none resize-none transition-all"
                rows={4}
                placeholder="e.g. Senior Product Manager at Google, AI Researcher"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
              />
            </div>
          </div>

          <button 
            onClick={generatePlan}
            disabled={isGenerating || !currentSkills || !interest}
            className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 disabled:opacity-50 flex items-center justify-center gap-3 group"
          >
            {isGenerating ? (
              <>
                <i className="fas fa-compass fa-spin text-emerald-400"></i> Mapping Journey...
              </>
            ) : (
              <>
                <i className="fas fa-map-location-dot group-hover:scale-110 transition-transform"></i> Plan My Career Path
              </>
            )}
          </button>
        </div>
      ) : (
        <div className="space-y-8 pb-12">
           <div className="bg-emerald-600 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
                <i className="fas fa-rocket text-[12rem]"></i>
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-white/20 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">Career Pathway</span>
                  <button onClick={() => setRoadmap(null)} className="text-white/60 hover:text-white text-xs font-bold transition-colors underline decoration-white/20 underline-offset-4">
                    Reset Goal
                  </button>
                </div>
                <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight">{roadmap.role}</h2>
                <p className="text-emerald-50 max-w-2xl text-lg mb-8 leading-relaxed opacity-90">
                  {roadmap.overview}
                </p>
                <div className="flex flex-wrap gap-8 items-center pt-6 border-t border-white/20">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-200 mb-1">Market Outlook</span>
                    <span className="font-bold text-xl flex items-center gap-2">
                      <i className="fas fa-chart-line text-sm"></i> High Growth
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-200 mb-1">Avg. Compensation</span>
                    <span className="font-bold text-xl flex items-center gap-2">
                      <i className="fas fa-dollar-sign text-sm"></i> {roadmap.salaryExpectation}
                    </span>
                  </div>
                </div>
              </div>
           </div>

           <div className="relative pl-10 space-y-12 before:absolute before:left-[11px] before:top-4 before:bottom-4 before:w-1 before:bg-slate-200 before:rounded-full">
             {roadmap.roadmap.map((step, idx) => (
               <div key={idx} className="relative">
                 <div className="absolute -left-[37px] top-1.5 w-6 h-6 rounded-full bg-white border-4 border-emerald-500 z-10 shadow-sm shadow-emerald-200"></div>
                 <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 ml-4 hover:border-emerald-300 hover:shadow-md transition-all glass-card">
                   <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                     <h3 className="text-2xl font-black text-slate-800">{step.title}</h3>
                     <span className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest whitespace-nowrap shadow-sm border border-emerald-100">
                       <i className="far fa-calendar-alt mr-2"></i> {step.timeframe}
                     </span>
                   </div>
                   <p className="text-slate-600 mb-8 text-lg leading-relaxed">
                     {step.description}
                   </p>
                   <div className="space-y-4">
                     <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Learning Resources</h4>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                       {step.resources.map((res, rIdx) => (
                         <div key={rIdx} className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm text-slate-700 flex items-center gap-3 hover:bg-white hover:border-emerald-200 hover:shadow-sm transition-all cursor-pointer">
                           <i className="fas fa-graduation-cap text-emerald-500"></i>
                           <span className="font-medium line-clamp-1">{res}</span>
                         </div>
                       ))}
                     </div>
                   </div>
                 </div>
               </div>
             ))}
           </div>

           <div className="bg-slate-900 rounded-3xl p-10 text-white text-center shadow-2xl relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-black mb-4">You're on the right track!</h3>
                <p className="text-slate-400 mb-8 max-w-md mx-auto">Ready to connect with an industry expert to validate this plan?</p>
                <button className="bg-emerald-500 hover:bg-emerald-400 text-white px-10 py-4 rounded-2xl font-black transition-all shadow-lg shadow-emerald-950/40 uppercase tracking-widest text-sm">
                  Schedule Mentor Sync
                </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default CareerRoadmap;
