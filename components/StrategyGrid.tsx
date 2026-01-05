import React from 'react';
import { STRATEGIES } from '../constants';
import { Search, Share2, Award, TrendingUp } from 'lucide-react';

const icons = {
  Search: Search,
  Share2: Share2,
  Award: Award,
  TrendingUp: TrendingUp,
};

export const StrategyGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {STRATEGIES.map((category) => {
        const Icon = icons[category.iconName];
        return (
          <div 
            key={category.id} 
            className={`rounded-3xl p-6 flex flex-col h-full transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${category.colorClass}`}
          >
            <div className="mb-6 flex items-center justify-between">
              <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
                <Icon size={24} className="opacity-90" />
              </div>
              <span className="text-6xl font-black opacity-10 italic">
                {category.id}
              </span>
            </div>
            
            <h3 className="text-2xl font-bold mb-1">{category.title}</h3>
            <p className="text-sm opacity-70 mb-6 uppercase tracking-wider font-semibold">{category.subtitle}</p>
            
            <ul className="space-y-4 mt-auto">
              {category.items.map((item, idx) => (
                <li key={idx} className="bg-white/10 p-3 rounded-xl backdrop-blur-sm border border-white/5">
                  <h4 className="font-bold text-sm mb-1">{item.title}</h4>
                  <p className="text-xs opacity-80 leading-relaxed">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
};