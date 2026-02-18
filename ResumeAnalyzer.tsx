
import React, { useState } from 'react';
import { analyzeResume } from '../services/geminiService';
import { ResumeAnalysis } from '../types';

const ResumeAnalyzer: React.FC = () => {
  const [resumeText, setResumeText] = useState('');
  const [targetRole, setTargetRole] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<ResumeAnalysis | null>(null);

  const startAnalysis = async () => {
    if (!resumeText || !targetRole) return;
    setIsAnalyzing(true);
    try {
      const analysis = await analyzeResume(resumeText, targetRole);
      setResults(analysis);
    } catch (error) {
      console.error(error);
      alert('Analysis failed. Check your API key or connection.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {!results ? (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-center max-w-2xl mx-auto glass-card">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-file-invoice text-2xl"></i>
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">Resume Mentorship</h3>
          <p className="text-slate-500 mb-8">Tell us your target role and paste your resume content for an AI-powered evaluation.</p>
          
          <div className="space-y-4 text-left">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Target Role</label>
              <input 
                type="text" 
                placeholder="e.g. Senior Frontend Developer" 
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Resume Text</label>
              <textarea 
                rows={8} 
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none resize-none transition-all"
                placeholder="Paste your professional summary, experience, and skills here..."
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
              ></textarea>
            </div>

            <button 
              onClick={startAnalysis}
              disabled={isAnalyzing || !resumeText || !targetRole}
              className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold py-3 rounded-lg transition-all shadow-md shadow-emerald-200 flex items-center justify-center gap-2"
            >
              {isAnalyzing ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i> Analyzing...
                </>
              ) : (
                <>
                  <i className="fas fa-microchip"></i> Evaluate with AI
                </>
              )}
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Score Column */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col items-center glass-card">
              <h4 className="text-lg font-bold text-slate-800 mb-6">Overall Score</h4>
              <div className="relative w-40 h-40 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-slate-100" />
                  <circle 
                    cx="80" cy="80" r="70" 
                    stroke="currentColor" 
                    strokeWidth="10" 
                    fill="transparent" 
                    strokeDasharray={440}
                    strokeDashoffset={440 - (440 * results.score) / 100}
                    className="text-emerald-500 transition-all duration-1000 ease-out"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                   <span className="text-4xl font-black text-slate-800">{results.score}</span>
                   <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Points</span>
                </div>
              </div>
              <p className="text-sm text-center text-slate-500 mt-6 italic">
                Your resume is better than {results.score}% of applicants for "{targetRole}".
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 glass-card">
              <h4 className="text-lg font-bold text-slate-800 mb-4">Breakdown</h4>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600 font-medium">Content Impact</span>
                    <span className="text-slate-900 font-bold">{results.contentScore}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500" style={{ width: `${results.contentScore}%` }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600 font-medium">Layout & ATS</span>
                    <span className="text-slate-900 font-bold">{results.formattingScore}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: `${results.formattingScore}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feedback Column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden glass-card">
              <div className="border-b border-slate-100 px-6 py-4 bg-slate-50 flex items-center justify-between">
                <h4 className="font-bold text-slate-800">Critical Feedback</h4>
                <button onClick={() => setResults(null)} className="text-emerald-600 hover:text-emerald-700 text-sm font-bold transition-colors">
                  <i className="fas fa-undo mr-1"></i> New Analysis
                </button>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h5 className="flex items-center gap-2 text-emerald-600 font-bold mb-3">
                    <i className="fas fa-check-circle"></i> Strengths
                  </h5>
                  <ul className="space-y-2">
                    {results.pros.map((pro, idx) => (
                      <li key={idx} className="flex gap-2 text-sm text-slate-600 leading-relaxed">
                        <span className="text-emerald-400 flex-shrink-0">•</span> {pro}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h5 className="flex items-center gap-2 text-red-500 font-bold mb-3">
                    <i className="fas fa-exclamation-triangle"></i> Areas to Improve
                  </h5>
                  <ul className="space-y-2">
                    {results.cons.map((con, idx) => (
                      <li key={idx} className="flex gap-2 text-sm text-slate-600 leading-relaxed">
                        <span className="text-red-400 flex-shrink-0">•</span> {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 glass-card">
              <h4 className="font-bold text-slate-800 mb-4">Recommended Keywords for ATS</h4>
              <div className="flex flex-wrap gap-2">
                {results.missingKeywords.map((kw, idx) => (
                  <span key={idx} className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-200 uppercase tracking-wide">
                    {kw}
                  </span>
                ))}
                {results.missingKeywords.length === 0 && <span className="text-slate-400 text-sm italic">Excellent! No major keywords missing.</span>}
              </div>
            </div>

            <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl shadow-slate-200">
              <h4 className="font-bold text-emerald-400 mb-4 flex items-center gap-2">
                <i className="fas fa-list-check"></i> Action Items
              </h4>
              <div className="space-y-4">
                {results.suggestedActionItems.map((action, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {idx + 1}
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed">{action}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeAnalyzer;
