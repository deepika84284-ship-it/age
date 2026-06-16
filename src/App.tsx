import React from 'react';
import Header from './components/Header';
import AgeCalculator from './components/AgeCalculator';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 transition-colors duration-200">
      {/* Universal header component */}
      <Header />
      
      {/* Main app content stage */}
      <main className="flex-grow flex items-center justify-center py-6 sm:py-12 bg-linear-to-b from-slate-50 via-slate-50 to-slate-100">
        <AgeCalculator />
      </main>

      {/* Structured footer containing developer details and Digital Heroes button */}
      <Footer />
    </div>
  );
}
