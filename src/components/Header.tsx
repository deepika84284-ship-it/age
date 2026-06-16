import React from 'react';
import { Calendar } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex-none py-8 px-6 sm:py-10 sm:px-10 border-b border-slate-200 bg-white">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Calendar className="w-8 h-8 text-slate-900 stroke-[2.5]" />
          <h1 className="text-3xl sm:text-4xl font-black tracking-tighter uppercase text-slate-900">
            Age Calculator
          </h1>
        </div>
        <span className="px-3 py-1 bg-blue-600 text-white text-xs font-extrabold rounded uppercase tracking-widest">
          Professional Edition
        </span>
      </div>
    </header>
  );
}
