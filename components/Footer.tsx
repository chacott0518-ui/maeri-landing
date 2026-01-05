import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
                <h3 className="text-2xl font-black text-white tracking-tighter">머리몰 <span className="text-emerald-500">.</span></h3>
                <p className="text-sm mt-1">Beauty Professional Platform</p>
            </div>
            <div className="flex space-x-6 text-sm">
                <a href="#" className="hover:text-white transition-colors">이용약관</a>
                <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
                <a href="#" className="hover:text-white transition-colors">사업자정보확인</a>
                <a href="#" className="hover:text-white transition-colors">고객센터</a>
            </div>
            <div className="mt-4 md:mt-0 text-xs">
                © 2024 MuriMall Corp. All rights reserved.
            </div>
        </div>
    </footer>
  );
};