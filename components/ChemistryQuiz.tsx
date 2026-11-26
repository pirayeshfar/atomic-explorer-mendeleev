import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { BLOCK_NAMES_FA, CATEGORY_NAMES_FA, ELEMENTS } from '../constants.ts';
import { analyzeAtom } from '../utils/chemistry.ts';

interface QuizQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateQuestion(): QuizQuestion {
  const type = Math.floor(Math.random() * 5);

  // Pool of curriculum-rich elements (1..54) plus key heavy elements
  const pool = ELEMENTS.filter((e) => e.atomicNumber <= 54 || [74, 78, 79, 80, 82, 92].includes(e.atomicNumber));
  const target = pickRandom(pool);
  const analysis = analyzeAtom(target, 0);

  if (type === 0) {
    // Block identification from atomic number
    const blocks = ['s', 'p', 'd', 'f'] as const;
    const options = blocks.map((b) => BLOCK_NAMES_FA[b]);
    const correctIndex = blocks.indexOf(target.block);
    return {
      prompt: `عنصر ${target.persianName} (${target.symbol}) با عدد اتمی ${target.atomicNumber} در کدام بلوک جدول تناوبی قرار دارد؟`,
      options,
      correctIndex,
      explanation: `آرایش الکترونی فشرده ${target.persianName} برابر ${analysis.condensedConfig} است؛ آخرین زیرلایه در حال پر شدن به بلوک ${target.block} تعلق دارد.`,
    };
  }

  if (type === 1) {
    // Unpaired electrons count
    const correct = analysis.unpairedElectrons;
    const distractors = Array.from(new Set([0, 1, 2, 3, 4, 5, 6].filter((n) => n !== correct))).slice(0, 3);
    const allNums = [correct, ...distractors].sort((a, b) => a - b);
    return {
      prompt: `اتم خنثی ${target.persianName} (${target.symbol}، Z=${target.atomicNumber}) در حالت پایه چند الکترون جفت‌نشده دارد؟`,
      options: allNums.map((n) => `${n} الکترون جفت‌نشده`),
      correctIndex: allNums.indexOf(correct),
      explanation: `در آرایش ${analysis.condensedConfig}، زیرلایه نهایی بر اساس قاعده هوند دارای ${correct} الکترون جفت‌نشده است (${analysis.isParamagnetic ? 'پارامغناطیس' : 'دیامغناطیس'}).`,
    };
  }

  if (type === 2) {
    // Chemical category
    const cats = Array.from(new Set(pool.map((e) => e.category)));
    const wrongCats = cats.filter((c) => c !== target.category).sort(() => Math.random() - 0.5).slice(0, 3);
    const combined = [target.category, ...wrongCats].sort(() => Math.random() - 0.5);
    return {
      prompt: `عنصر ${target.persianName} (${target.symbol}) با عدد اتمی ${target.atomicNumber} به کدام دسته شیمیایی تعلق دارد؟`,
      options: combined.map((c) => CATEGORY_NAMES_FA[c]),
      correctIndex: combined.indexOf(target.category),
      explanation: `${target.persianName} در دوره ${target.period} و گروه ${target.group} جای دارد و جزو ${CATEGORY_NAMES_FA[target.category]} محسوب می‌شود.`,
    };
  }

  if (type === 3) {
    // Periodic trend comparison: higher electronegativity or ionization energy
    const withEN = ELEMENTS.filter((e) => e.electronegativity !== null && e.atomicNumber <= 54);
    const selected4 = [...withEN].sort(() => Math.random() - 0.5).slice(0, 4);
    const highest = selected4.reduce((best, curr) =>
      (curr.electronegativity ?? 0) > (best.electronegativity ?? 0) ? curr : best
    );
    return {
      prompt: 'کدام‌یک از عناصر زیر بیشترین الکترونگاتیوی پاولینگ را دارد؟',
      options: selected4.map((e) => `${e.persianName} (${e.symbol})`),
      correctIndex: selected4.findIndex((e) => e.atomicNumber === highest.atomicNumber),
      explanation: `الکترونگاتیوی ${highest.persianName} برابر ${highest.electronegativity} است که در میان گزینه‌ها بیشترین مقدار محسوب می‌شود.`,
    };
  }

  // Type 4: Shell / Period identification
  const wrongPeriods = [1, 2, 3, 4, 5, 6, 7].filter((p) => p !== target.period).sort(() => Math.random() - 0.5).slice(0, 3);
  const periods = [target.period, ...wrongPeriods].sort((a, b) => a - b);
  return {
    prompt: `اتم ${target.persianName} (${target.symbol}، Z=${target.atomicNumber}) دارای چند لایه الکترونی اصلی (دوره جدول تناوبی) است؟`,
    options: periods.map((p) => `${p} لایه (دوره ${p})`),
    correctIndex: periods.indexOf(target.period),
    explanation: `توزیع الکترونی ${target.persianName} به صورت (${analysis.shells.join(', ')}) است؛ بنابراین ${target.period} لایه الکترونی دارد.`,
  };
}

const ChemistryQuiz: React.FC = () => {
  const [question, setQuestion] = useState<QuizQuestion>(() => generateQuestion());
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

  const handleAnswer = (idx: number) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(idx);
    setAnsweredCount((c) => c + 1);
    if (idx === question.correctIndex) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNext = () => {
    setQuestion(generateQuestion());
    setSelectedIdx(null);
  };

  const handleReset = () => {
    setQuestion(generateQuestion());
    setSelectedIdx(null);
    setAnsweredCount(0);
    setCorrectCount(0);
  };

  return (
    <div className="max-w-3xl mx-auto bg-[#0D1321] border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100">آزمونک مفهومی جدول تناوبی و ساختار اتم</h2>
          <p className="text-xs text-slate-400 mt-1">
            تمرین تسلط بر بلوک‌ها، قاعده هوند، آرایش الکترونی و روندهای تناوبی برای پایه دهم به بالا
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <div className="font-mono-tech text-slate-300 tabular-nums">
            امتیاز: <strong className="text-cyan-300">{correctCount}</strong> از {answeredCount}
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-white hover:border-slate-600 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>شروع مجدد</span>
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-base md:text-lg font-semibold text-white leading-relaxed">
          {question.prompt}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {question.options.map((option, idx) => {
            const isSelected = selectedIdx === idx;
            const isCorrect = idx === question.correctIndex;
            let stateStyle =
              'bg-[#07090E] border-slate-800 text-slate-200 hover:border-cyan-500/60 hover:bg-slate-900/60';
            if (selectedIdx !== null) {
              if (isCorrect) {
                stateStyle = 'bg-emerald-950/60 border-emerald-500 text-emerald-100';
              } else if (isSelected) {
                stateStyle = 'bg-rose-950/60 border-rose-500 text-rose-100';
              } else {
                stateStyle = 'bg-[#07090E] border-slate-800/60 text-slate-500';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleAnswer(idx)}
                disabled={selectedIdx !== null}
                className={`p-4 rounded-xl border text-right text-sm font-medium transition-colors ${stateStyle}`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {selectedIdx !== null && (
        <div className="p-4 rounded-xl border border-slate-700/80 bg-[#07090E] space-y-3">
          <div className="text-xs font-bold">
            {selectedIdx === question.correctIndex ? (
              <span className="text-emerald-400">✔ پاسخ درست است</span>
            ) : (
              <span className="text-rose-400">✖ پاسخ نادرست بود</span>
            )}
          </div>
          <p className="text-xs md:text-sm text-slate-300 leading-relaxed">{question.explanation}</p>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleNext}
              className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              پرسش بعدی
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChemistryQuiz;
