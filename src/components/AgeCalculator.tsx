import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  RotateCcw,
  Sparkles, 
  AlertCircle,
  Clock,
  Compass,
  Gift,
  BookOpen
} from 'lucide-react';
import { calculateAge, AgeResult } from '../utils/calculator';

// Preset historic entities for fast, fun testing
interface PresetDOB {
  label: string;
  dob: string;
  category: string;
}

const BIRTH_PRESETS: PresetDOB[] = [
  { label: "Albert Einstein", dob: "1879-03-14", category: "Science" },
  { label: "Isaac Newton", dob: "1643-01-04", category: "Science" },
  { label: "Moon Landing", dob: "1969-07-20", category: "History" },
  { label: "Internet Dawn", dob: "1969-10-29", category: "History" },
  { label: "Ada Lovelace", dob: "1815-12-10", category: "Science" },
  { label: "William Shakespeare", dob: "1564-04-26", category: "Legacy" },
];

export default function AgeCalculator() {
  const [dob, setDob] = useState<string>('');
  const [targetDate, setTargetDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [result, setResult] = useState<AgeResult | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  
  // Clean all and reset
  const handleReset = () => {
    setDob('');
    setTargetDate(new Date().toISOString().split('T')[0]);
    setResult(null);
    setHasSubmitted(false);
    setErrorMsg('');
  };

  // Perform calculation of age
  const handleCalculate = () => {
    setHasSubmitted(true);
    
    if (!dob) {
      setErrorMsg('Please select a valid Date of Birth.');
      setResult(null);
      return;
    }

    const tDate = targetDate ? new Date(targetDate) : new Date();
    const bDate = new Date(dob);

    if (bDate > tDate) {
      setErrorMsg('Date of Birth cannot be greater than the target date.');
      setResult(null);
      return;
    }

    setErrorMsg('');
    const calculated = calculateAge(bDate, tDate);
    if (calculated) {
      setResult(calculated);
    } else {
      setErrorMsg('Failed to calculate. Verify your input dates.');
      setResult(null);
    }
  };

  // Run calculation dynamically when input changes to make it highly responsive
  useEffect(() => {
    if (dob) {
      const tDate = targetDate ? new Date(targetDate) : new Date();
      const bDate = new Date(dob);
      if (bDate <= tDate) {
        setErrorMsg('');
        const calculated = calculateAge(bDate, tDate);
        setResult(calculated);
      } else {
        setErrorMsg('Date of Birth cannot be greater than the target date.');
        setResult(null);
      }
    } else if (hasSubmitted) {
      setErrorMsg('Please select a valid Date of Birth.');
      setResult(null);
    }
  }, [dob, targetDate]);

  const selectPreset = (presetDob: string) => {
    setDob(presetDob);
    setHasSubmitted(true);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6 sm:py-10">
      
      {/* Intro Header Section with big, tight, bold display layout */}
      <div className="mb-10 text-left">
        <span className="text-xs font-black uppercase tracking-[0.2em] text-blue-600 mb-2 block">
          Chronological Intelligence Engine
        </span>
        <h2 className="text-3xl sm:text-5xl font-black tracking-tighter uppercase text-slate-900 leading-none">
          Calculate Your Life Metrics
        </h2>
        <div className="h-1.5 w-20 bg-slate-900 mt-4"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Date entry fields & presets (Span 5) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200 flex flex-col gap-5">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
              <Clock className="w-4.5 h-4.5 text-slate-900" />
              Configuration Parameters
            </h3>
            
            <div className="flex flex-col gap-5">
              
              {/* DOB Date Picker */}
              <div className="flex flex-col">
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
                  Date of Birth <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  id="dob-input"
                  value={dob}
                  onChange={(e) => {
                    setDob(e.target.value);
                    if (!hasSubmitted) setHasSubmitted(true);
                  }}
                  max={targetDate}
                  className="w-full p-4 bg-slate-100 border-2 border-transparent focus:border-blue-600 focus:bg-white rounded-xl text-lg font-bold transition-all outline-none cursor-pointer text-slate-900"
                />
              </div>

              {/* Target Calculation Date */}
              <div className="flex flex-col">
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
                  Calculate At Date (Optional)
                </label>
                <input
                  type="date"
                  id="target-date-input"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className="w-full p-4 bg-slate-100 border-2 border-transparent focus:border-blue-600 focus:bg-white rounded-xl text-lg font-bold transition-all outline-none cursor-pointer text-slate-900"
                />
              </div>

            </div>

            {/* Error messaging state */}
            <AnimatePresence>
              {errorMsg && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-red-50 border-1 border-red-200 rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-red-600 font-medium"
                >
                  <AlertCircle className="w-4.5 h-4.5 shrink-0 text-red-500 mt-0.5" />
                  <div>
                    <span className="font-extrabold uppercase tracking-wider block">ALERT</span>
                    <p className="mt-0.5 text-red-700">{errorMsg}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submissions controls */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                id="calculate-btn"
                onClick={handleCalculate}
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-xl font-bold transition-all active:scale-95 shadow-md shadow-slate-900/10 cursor-pointer uppercase text-xs tracking-wider font-extrabold"
              >
                Calculate Age
              </button>
              
              <button
                type="button"
                id="reset-btn"
                onClick={handleReset}
                title="Reset values"
                className="bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl py-4 px-4 transition-colors duration-150 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>

            <p className="text-center text-[10px] text-slate-400 italic">
              Precision metrics computed based on UTC timeline standards.
            </p>

          </div>

          {/* Quick loading benchmarks */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50">
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-1.5 mb-4">
              <BookOpen className="w-4 h-4 text-slate-900" />
              Historical Benchmarks
            </h4>
            <div className="grid grid-cols-2 gap-2.5">
              {BIRTH_PRESETS.map((p) => {
                const isActive = dob === p.dob;
                return (
                  <button
                    key={p.label}
                    onClick={() => selectPreset(p.dob)}
                    className={`text-left p-3 rounded-xl border-2 transition-all cursor-pointer ${
                      isActive 
                        ? 'border-blue-600 bg-blue-50/20 text-slate-900 font-extrabold'
                        : 'border-slate-100 bg-slate-50/50 text-slate-600 hover:border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <span className="block truncate text-xs font-bold uppercase tracking-tight">{p.label}</span>
                    <span className="block text-[10.5px] text-slate-400 font-mono mt-0.5">{p.dob}</span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Results display using the iconic Bold Typography centerpieces */}
        <div className="lg:col-span-7">
          
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key="empty-result-state"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="bg-slate-50/50 border-4 border-dashed border-slate-200 rounded-3xl px-6 py-16 text-center text-slate-500 h-full flex flex-col items-center justify-center min-h-[420px]"
              >
                <Calendar className="w-12 h-12 text-slate-300 stroke-[1.5] mb-4" />
                <h4 className="text-lg font-black uppercase tracking-tight text-slate-800">
                  Awaiting Input Date
                </h4>
                <p className="text-slate-500 text-sm max-w-sm mt-2 leading-relaxed">
                  Provide your birth timeline date or choose one of our historic presets to see the bold chronological centerpiece readout.
                </p>
                
                <button 
                  onClick={() => {
                    const sampleDob = "1998-05-18";
                    setDob(sampleDob);
                    setHasSubmitted(true);
                  }}
                  className="mt-6 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-black uppercase tracking-wider rounded-xl shadow-lg transition-transform active:scale-95 cursor-pointer"
                >
                  Load Demo Data
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="bold-result-state"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="flex flex-col gap-6"
              >
                
                {/* Visual masterpiece bold typography age card */}
                <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xl shadow-slate-200/50 flex flex-col gap-8">
                  
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <span className="px-3 py-1 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-md">
                      METRIC CALCULATION DONE
                    </span>
                    <span className="text-[11px] font-mono text-slate-400 font-extrabold uppercase">
                      BORN ON {result.dayOfWeekOfBirth}
                    </span>
                  </div>

                  {/* Dynamic Bold Centerpiece for Years */}
                  <div className="flex items-baseline gap-4 sm:gap-6 flex-wrap leading-none">
                    <span className="text-7xl sm:text-[132px] font-black leading-none tracking-tighter text-blue-600">
                      {result.years}
                    </span>
                    <span className="text-3xl sm:text-4xl font-black uppercase text-slate-900 tracking-tight">
                      Years Old
                    </span>
                  </div>

                  {/* Bold Centerpiece for Months & Days divided by heavy border */}
                  <div className="flex flex-wrap items-center gap-10 sm:gap-16 border-t-4 border-slate-900 pt-8 mt-2">
                    <div className="flex items-baseline gap-3">
                      <span className="text-5xl sm:text-7xl font-black text-slate-950 tracking-tighter">
                        {String(result.months).padStart(2, '0')}
                      </span>
                      <span className="text-lg sm:text-xl font-bold uppercase text-slate-400 tracking-wide">
                        Months
                      </span>
                    </div>
                    
                    <div className="flex items-baseline gap-3">
                      <span className="text-5xl sm:text-7xl font-black text-slate-950 tracking-tighter">
                        {String(result.days).padStart(2, '0')}
                      </span>
                      <span className="text-lg sm:text-xl font-bold uppercase text-slate-400 tracking-wide">
                        Days
                      </span>
                    </div>
                  </div>

                </div>

                {/* Auxiliary widgets: Astro Element and Next Birthday */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Next Birthday Details */}
                  <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-md shadow-slate-100/50 flex flex-col gap-4">
                    <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2 border-b border-slate-100 pb-3">
                      <Gift className="w-4 h-4 text-slate-900" />
                      Next Birthday Counter
                    </h4>
                    
                    <div className="flex items-center gap-4 py-1">
                      <div className="w-14 h-14 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-center text-blue-600 font-black text-base shrink-0">
                        {result.nextBirthday.daysRemaining === 0 ? "🎉" : `${result.nextBirthday.daysRemaining}D`}
                      </div>
                      <div>
                        {result.nextBirthday.daysRemaining === 0 ? (
                          <>
                            <h5 className="font-black text-slate-900 text-sm uppercase">Happy Birthday! 🎂</h5>
                            <p className="text-xs text-slate-500 mt-1">Celebrating a brand new life milestone today.</p>
                          </>
                        ) : (
                          <>
                            <h5 className="font-black text-slate-900 text-sm uppercase">
                              {result.nextBirthday.months > 0 
                                ? `${result.nextBirthday.months} mo, ${result.nextBirthday.days} days left`
                                : `${result.nextBirthday.days} days remaining`}
                            </h5>
                            <p className="text-xs text-slate-500 mt-1">
                              Will fall on a <strong className="font-bold text-slate-700 uppercase">{result.nextBirthday.dayOfWeek}</strong>.
                            </p>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Astro Element */}
                  <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-md shadow-slate-100/50 flex flex-col gap-4">
                    <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2 border-b border-slate-100 pb-3">
                      <Sparkles className="w-4 h-4 text-slate-900" />
                      Astrological Element
                    </h4>
                    
                    <div className="flex items-center gap-4 py-1">
                      <div className="w-14 h-14 bg-slate-100 border border-slate-200 rounded-2xl flex items-center justify-center text-slate-800 font-black text-2xl shrink-0">
                        {result.zodiacSign.symbol}
                      </div>
                      <div>
                        <h5 className="font-black text-slate-900 text-sm uppercase flex items-center gap-2">
                          {result.zodiacSign.name}
                          <span className="text-[9px] font-black px-1.5 py-0.5 bg-slate-900 text-white rounded uppercase">
                            {result.zodiacSign.element}
                          </span>
                        </h5>
                        <p className="text-xs text-slate-500 mt-1 italic">
                          "{result.zodiacSign.traits}"
                        </p>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Exact Absolute Conversions */}
                <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-md shadow-slate-100/50 flex flex-col gap-4">
                  <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2 border-b border-slate-100 pb-3">
                    <Compass className="w-4 h-4 text-slate-900" />
                    Accumulated Lifespan Logs
                  </h4>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-1">
                    
                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 text-center">
                      <span className="block text-slate-400 text-[10px] uppercase font-black tracking-wider">
                        Months Total
                      </span>
                      <strong className="block text-slate-900 text-base sm:text-lg mt-0.5 font-extrabold tracking-tight">
                        {result.totalMonths.toLocaleString()}
                      </strong>
                    </div>

                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 text-center">
                      <span className="block text-slate-400 text-[10px] uppercase font-black tracking-wider">
                        Weeks Total
                      </span>
                      <strong className="block text-slate-900 text-base sm:text-lg mt-0.5 font-extrabold tracking-tight">
                        {result.totalWeeks.toLocaleString()}
                      </strong>
                    </div>

                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 text-center">
                      <span className="block text-slate-400 text-[10px] uppercase font-black tracking-wider">
                        Days Total
                      </span>
                      <strong className="block text-slate-900 text-base sm:text-lg mt-0.5 font-extrabold tracking-tight">
                        {result.totalDays.toLocaleString()}
                      </strong>
                    </div>

                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 text-center">
                      <span className="block text-slate-400 text-[10px] uppercase font-black tracking-wider">
                        Hours Total
                      </span>
                      <strong className="block text-slate-900 text-base sm:text-lg mt-0.5 font-extrabold tracking-tight">
                        {result.totalHours.toLocaleString()}
                      </strong>
                    </div>

                  </div>
                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

    </div>
  );
}
