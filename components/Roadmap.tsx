import React from 'react';
import { ROADMAP } from '../constants';
import { CheckCircle2 } from 'lucide-react';

export const Roadmap: React.FC = () => {
  return (
    <div className="bg-emerald-900 rounded-[40px] p-8 md:p-16 text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      
      <div className="relative z-10 text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">3 Months Roadmap</h2>
        <p className="text-emerald-200 text-lg">성공적인 안착을 위한 집중 실행 계획</p>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ROADMAP.map((step, idx) => (
                <div key={idx} className="relative group">
                    {/* Connector Line (Desktop) */}
                    {idx !== ROADMAP.length - 1 && (
                        <div className="hidden md:block absolute top-8 left-1/2 w-full h-1 bg-emerald-800 -z-10"></div>
                    )}
                    
                    <div className="bg-emerald-800/50 backdrop-blur-md border border-emerald-700 rounded-3xl p-6 h-full hover:bg-emerald-800 transition-colors">
                        <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center text-emerald-950 font-black text-xl mb-6 shadow-lg mx-auto md:mx-0">
                            {idx + 1}
                        </div>
                        <h3 className="text-emerald-300 font-bold text-sm uppercase tracking-widest mb-2">{step.month}</h3>
                        <h4 className="text-2xl font-bold mb-6">{step.phase}</h4>
                        
                        <ul className="space-y-3">
                            {step.tasks.map((task, taskIdx) => (
                                <li key={taskIdx} className="flex items-start space-x-3 text-sm text-emerald-100">
                                    <CheckCircle2 size={16} className="mt-0.5 text-emerald-400 shrink-0" />
                                    <span>{task}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};