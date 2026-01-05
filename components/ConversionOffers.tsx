import React from 'react';
import { ArrowRight, Gift, Users } from 'lucide-react';

export const ConversionOffers: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Offer 1 */}
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-purple-900 to-indigo-900 text-white p-10 min-h-[400px] flex flex-col justify-between group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        
        <div className="relative z-10">
            <div className="inline-flex items-center space-x-2 bg-white/20 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 backdrop-blur-md">
                <Gift size={14} />
                <span>New Member Special</span>
            </div>
            <h3 className="text-4xl font-black leading-tight mb-4">
              웰컴 프리미엄<br/>체험 특가
            </h3>
            <p className="text-purple-200 text-lg max-w-sm leading-relaxed">
              가입 즉시 누리는 파격적인 혜택. <br/>
              고품질 필수 제품을 체험가로 만나보세요.
            </p>
        </div>

        <div className="relative z-10 mt-8">
            <div className="flex items-center space-x-4">
                <img 
                    src="https://picsum.photos/100/100?random=1" 
                    alt="Product" 
                    className="w-16 h-16 rounded-xl border-2 border-white/20 object-cover"
                />
                 <img 
                    src="https://picsum.photos/100/100?random=2" 
                    alt="Product" 
                    className="w-16 h-16 rounded-xl border-2 border-white/20 object-cover"
                />
                 <button className="h-16 w-16 bg-white rounded-full flex items-center justify-center text-purple-900 hover:scale-110 transition-transform">
                    <ArrowRight size={24} />
                 </button>
            </div>
        </div>
      </div>

      {/* Offer 2 */}
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#1a1a1a] to-[#333] text-[#d4af37] p-10 min-h-[400px] flex flex-col justify-between">
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/50 to-transparent"></div>
        <img 
            src="https://picsum.photos/800/600?random=10" 
            className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay"
            alt="Community"
        />

        <div className="relative z-10">
            <div className="inline-flex items-center space-x-2 bg-[#d4af37]/20 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 text-[#d4af37] border border-[#d4af37]/30">
                <Users size={14} />
                <span>Referral Program</span>
            </div>
            <h3 className="text-4xl font-black leading-tight mb-4 text-white">
              함께 성장<br/>파트너십
            </h3>
            <p className="text-gray-300 text-lg max-w-sm leading-relaxed">
              동료 디자이너 추천 시 양측 모두에게<br/>
              비즈니스 적립금을 지급합니다.
            </p>
        </div>

        <div className="relative z-10 mt-8">
             <button className="w-full py-4 bg-[#d4af37] text-black font-bold rounded-2xl hover:bg-[#b5952f] transition-colors flex items-center justify-center space-x-2">
                <span>프로그램 시작하기</span>
                <ArrowRight size={18} />
             </button>
        </div>
      </div>
    </div>
  );
};