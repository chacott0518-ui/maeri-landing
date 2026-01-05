import React from 'react';
import { Section } from './components/ui/Section';
import { KPIDashboard } from './components/KPIDashboard';
import { StrategyGrid } from './components/StrategyGrid';
import { SiteImprovements } from './components/SiteImprovements';
import { ConversionOffers } from './components/ConversionOffers';
import { Roadmap } from './components/Roadmap';
import { Footer } from './components/Footer';
import { ArrowRight, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#f3f4f6]">
      {/* Hero Section */}
      <header className="bg-emerald-950 text-white pt-32 pb-24 relative overflow-hidden rounded-b-[60px] shadow-2xl">
         {/* Abstract background shapes */}
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-800 rounded-full blur-[100px] opacity-30 translate-x-1/2 -translate-y-1/2"></div>
         <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-900 rounded-full blur-[80px] opacity-20 -translate-x-1/2 translate-y-1/2"></div>
         
         <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="md:w-3/5">
                    <div className="inline-flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md border border-white/10 mb-8">
                        <Sparkles size={16} className="text-[#d4af37]" />
                        <span className="text-sm font-medium text-emerald-100">미용인을 위한 프리미엄 B2B 플랫폼</span>
                    </div>
                    <h1 className="text-6xl md:text-7xl font-black leading-tight mb-6">
                        머리몰 <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-amber-200">
                           Growth Strategy
                        </span>
                    </h1>
                    <p className="text-xl text-emerald-100/80 mb-10 max-w-lg leading-relaxed">
                        브랜드 인지도 확산, 진성 사업자 회원 확보, 그리고 매출 기반 확보를 위한 3개월 통합 마케팅 & 운영 고도화 전략 보고서
                    </p>
                    <div className="flex space-x-4">
                        <button className="bg-[#d4af37] text-emerald-950 px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform flex items-center">
                            전략 확인하기 <ArrowRight className="ml-2" size={20} />
                        </button>
                         <button className="bg-emerald-900/50 border border-emerald-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-emerald-900 transition-colors">
                            KPI 대시보드
                        </button>
                    </div>
                </div>
                
                <div className="md:w-2/5 mt-16 md:mt-0 relative">
                     {/* Floating Cards Effect */}
                     <div className="relative w-full aspect-square">
                        <img 
                            src="https://picsum.photos/600/800?random=20" 
                            alt="Visual" 
                            className="absolute right-0 top-0 w-64 h-80 object-cover rounded-[32px] rotate-6 border-4 border-white/10 shadow-2xl z-10"
                        />
                         <img 
                            src="https://picsum.photos/600/800?random=21" 
                            alt="Visual" 
                            className="absolute left-10 bottom-10 w-56 h-72 object-cover rounded-[32px] -rotate-6 border-4 border-emerald-500/30 shadow-2xl z-0 grayscale"
                        />
                         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-emerald-950 px-6 py-3 rounded-full font-black shadow-xl z-20 whitespace-nowrap">
                            Target: 100 Members
                         </div>
                     </div>
                </div>
            </div>
         </div>
      </header>

      {/* KPI Section */}
      <Section className="-mt-20 relative z-20">
        <KPIDashboard />
      </Section>

      {/* 18 Core Strategies */}
      <Section>
        <div className="mb-12">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Integrated Marketing Strategy</h2>
            <p className="text-xl text-slate-500">18가지 핵심 항목을 통한 전방위적 침투 전략</p>
        </div>
        <StrategyGrid />
      </Section>

      {/* Conversion Offers */}
      <Section className="bg-white rounded-[50px] my-12 py-20">
        <div className="text-center mb-16">
             <h2 className="text-4xl font-black text-slate-900 mb-4">Core Conversion Tactics</h2>
             <p className="text-slate-500">가입자당 활발한 첫 구매 및 재구매를 유도하는 핵심 액션</p>
        </div>
        <ConversionOffers />
      </Section>

      {/* Site Improvements */}
      <Section>
        <SiteImprovements />
      </Section>

      {/* Roadmap */}
      <Section>
        <Roadmap />
      </Section>
      
      <Footer />
    </div>
  );
};

export default App;