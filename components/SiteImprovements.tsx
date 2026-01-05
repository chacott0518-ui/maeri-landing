import React from 'react';
import { IMPROVEMENTS } from '../constants';
import { UserCheck, ShieldCheck, Star, Search, Key, BookOpen, MessageCircle, Headphones } from 'lucide-react';

const icons = {
  UserCheck, ShieldCheck, Star, Search, Key, BookOpen, MessageCircle, Headphones
};

export const SiteImprovements: React.FC = () => {
  return (
    <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-sm border border-slate-200">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-black text-slate-900 mb-4">Site Optimization & Operation</h2>
        <p className="text-slate-500 max-w-2xl mx-auto">
          머리몰의 트래픽을 매출로 연결시키는 8가지 핵심 운영 고도화 전략입니다.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {IMPROVEMENTS.map((item, index) => {
          const Icon = icons[item.iconName];
          return (
            <div key={index} className="group relative bg-slate-50 rounded-2xl p-6 hover:bg-slate-900 transition-all duration-300 hover:shadow-xl cursor-default">
              <div className="absolute top-4 right-4 text-slate-200 group-hover:text-slate-700 font-black text-4xl -z-0">
                {index + 1}
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-slate-900 mb-4 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  <Icon size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500 group-hover:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};