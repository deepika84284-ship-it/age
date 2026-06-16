import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="flex-none p-6 sm:p-10 bg-white border-t border-slate-200">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        
        {/* Developer Info */}
        <div className="flex flex-col">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">Developer</span>
          <span className="text-xl font-black text-slate-900 tracking-tight">Ammu Deepika</span>
          <a 
            href="mailto:deepika84284@gmail.com" 
            className="text-sm text-blue-600 hover:text-blue-700 font-semibold tracking-tight mt-0.5 transition-colors"
          >
            deepika84284@gmail.com
          </a>
        </div>

        {/* Dynamic button themed to match the bold typography showcase */}
        <div className="flex flex-col gap-2 w-full md:w-auto">
          <a
            href="https://digitalheroes.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-extrabold text-sm sm:text-base uppercase tracking-wider transition-all duration-150 shadow-xl shadow-blue-500/20"
          >
            Built for Digital Heroes
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
          </a>
        </div>

        {/* Professional tag output & design controls */}
        <div className="text-left md:text-right w-full md:w-auto">
          <div className="flex gap-1 mb-2.5 justify-start md:justify-end">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-900"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-slate-200"></span>
          </div>
          <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 font-mono">
            © {new Date().getFullYear()} VITE-REACT AGE-ENGINE v2.5
          </p>
        </div>

      </div>
    </footer>
  );
}
