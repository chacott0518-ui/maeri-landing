import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { KPI_DATA } from '../constants';
import { Target, TrendingUp, Users } from 'lucide-react';

export const KPIDashboard: React.FC = () => {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Project KPI</h2>
          <p className="text-slate-500 mt-2">3개월 단기 목표 및 달성 전략</p>
        </div>
        <div className="mt-4 md:mt-0 px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-semibold">
          Target: 2024 Q4
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-slate-50 p-6 rounded-2xl flex items-center justify-between hover:bg-slate-100 transition-colors">
            <div>
              <p className="text-sm text-slate-500 font-medium">신규 사업자 회원</p>
              <h3 className="text-4xl font-black text-emerald-900 mt-1">100<span className="text-lg text-slate-400 font-normal ml-1">명</span></h3>
            </div>
            <div className="h-12 w-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
              <Users size={24} />
            </div>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl flex items-center justify-between hover:bg-slate-100 transition-colors">
            <div>
              <p className="text-sm text-slate-500 font-medium">플랫폼 확장성</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">Daily 접속 구축</h3>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              <TrendingUp size={24} />
            </div>
          </div>

           <div className="bg-slate-50 p-6 rounded-2xl flex items-center justify-between hover:bg-slate-100 transition-colors">
            <div>
              <p className="text-sm text-slate-500 font-medium">매출 기반</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">재구매 유도</h3>
            </div>
            <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
              <Target size={24} />
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="h-64 lg:h-auto bg-slate-900 rounded-2xl p-6 text-white flex flex-col justify-center">
          <h4 className="text-lg font-semibold mb-4 text-emerald-400">Growth Projection</h4>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={KPI_DATA}>
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                cursor={{fill: 'rgba(255,255,255,0.1)'}}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={40}>
                 {KPI_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : '#fbbf24'} />
                  ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};