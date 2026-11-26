import React, { useState } from 'react';
import { AtomicAnalysis } from '../types.ts';
import { formatConfigToken, toSuperscript } from '../utils/chemistry.ts';

interface OrbitalDiagramProps {
  analysis: AtomicAnalysis;
}

const OrbitalDiagram: React.FC<OrbitalDiagramProps> = ({ analysis }) => {
  const [orderMode, setOrderMode] = useState<'aufbau' | 'shell'>('aufbau');

  const subshells = orderMode === 'aufbau' ? analysis.subshellsAufbau : analysis.subshellsByShell;

  return (
    <div className="space-y-6">
      {/* Condensed and Full Configuration Readout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl border border-slate-800 bg-[#07090E] print-subpanel">
          <div className="text-xs text-slate-400 mb-2">آرایش الکترونی فشرده (بر پایه گاز نجیب)</div>
          <div className="font-mono-tech text-lg md:text-xl text-slate-100 dir-ltr text-left flex flex-wrap gap-x-2 gap-y-1">
            {analysis.condensedConfig.split(/\s+/).map((token, idx) => {
              if (token.startsWith('[')) {
                return (
                  <span key={idx} className="text-cyan-400 font-semibold">
                    {token}
                  </span>
                );
              }
              const { base, exp } = formatConfigToken(token);
              return (
                <span key={idx}>
                  {base}
                  {exp && <sup className="text-cyan-300 font-semibold">{exp}</sup>}
                </span>
              );
            })}
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-800 bg-[#07090E] print-subpanel">
          <div className="text-xs text-slate-400 mb-2">آرایش الکترونی کامل (گسترده)</div>
          <div className="font-mono-tech text-sm md:text-base text-slate-200 dir-ltr text-left flex flex-wrap gap-x-2 gap-y-1 leading-relaxed">
            {analysis.fullConfig.split(/\s+/).map((token, idx) => {
              const { base, exp } = formatConfigToken(token);
              return (
                <span key={idx}>
                  {base}
                  {exp && <sup className="text-sky-400 font-semibold">{exp}</sup>}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quantum Numbers & Magnetism Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
        <div className="p-3.5 rounded-xl border border-slate-800 bg-[#07090E] print-subpanel">
          <div className="text-[11px] text-slate-400 mb-1">الکترون جفت‌نشده</div>
          <div className="text-xl font-mono-tech font-bold text-slate-100 tabular-nums">
            {analysis.unpairedElectrons}
          </div>
        </div>

        <div className="p-3.5 rounded-xl border border-slate-800 bg-[#07090E] print-subpanel">
          <div className="text-[11px] text-slate-400 mb-1">خاصیت مغناطیسی</div>
          <div className={`text-sm font-bold mt-1 ${analysis.isParamagnetic ? 'text-cyan-300' : 'text-emerald-300'}`}>
            {analysis.isParamagnetic ? 'پارامغناطیس' : 'دیامغناطیس'}
          </div>
        </div>

        <div className="p-3.5 rounded-xl border border-slate-800 bg-[#07090E] print-subpanel">
          <div className="text-[11px] text-slate-400 mb-1">عدد کوانتومی اصلی (n)</div>
          <div className="text-xl font-mono-tech font-bold text-cyan-300 tabular-nums">
            {analysis.lastElectron ? analysis.lastElectron.n : '—'}
          </div>
        </div>

        <div className="p-3.5 rounded-xl border border-slate-800 bg-[#07090E] print-subpanel">
          <div className="text-[11px] text-slate-400 mb-1">فرعی (l)</div>
          <div className="text-xl font-mono-tech font-bold text-sky-300 tabular-nums dir-ltr">
            {analysis.lastElectron ? `${analysis.lastElectron.l} (${analysis.lastElectron.lSymbol})` : '—'}
          </div>
        </div>

        <div className="p-3.5 rounded-xl border border-slate-800 bg-[#07090E] print-subpanel">
          <div className="text-[11px] text-slate-400 mb-1">مغناطیسی (mₗ)</div>
          <div className="text-xl font-mono-tech font-bold text-indigo-300 tabular-nums dir-ltr">
            {analysis.lastElectron
              ? analysis.lastElectron.ml > 0
                ? `+${analysis.lastElectron.ml}`
                : `${analysis.lastElectron.ml}`
              : '—'}
          </div>
        </div>

        <div className="p-3.5 rounded-xl border border-slate-800 bg-[#07090E] print-subpanel">
          <div className="text-[11px] text-slate-400 mb-1">اسپین (mₛ)</div>
          <div className="text-xl font-mono-tech font-bold text-amber-300 tabular-nums dir-ltr">
            {analysis.lastElectron ? analysis.lastElectron.ms : '—'}
          </div>
        </div>
      </div>

      {/* Orbital Boxes Grid */}
      <div className="border border-slate-800 rounded-xl p-5 bg-[#07090E] space-y-4 print-subpanel">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-sm font-bold text-slate-100">
              نمودار اوربیتالی (قاعده هوند و اصل طرد پائولی)
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">
              نمایش آرایش اسپینی الکترون‌ها در زیرلایه‌های اشغال‌شده؛ زیرلایه‌های نیمه‌پر و پر پایداری ویژه دارند.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg no-print">
            <button
              type="button"
              onClick={() => setOrderMode('aufbau')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                orderMode === 'aufbau'
                  ? 'bg-cyan-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              ترتیب انرژی (آفبا)
            </button>
            <button
              type="button"
              onClick={() => setOrderMode('shell')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                orderMode === 'shell'
                  ? 'bg-cyan-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              ترتیب لایه‌های اصلی
            </button>
          </div>
        </div>

        {subshells.length === 0 ? (
          <div className="py-8 text-center text-sm text-slate-500">
            برای این یون تمام زیرلایه‌ها خالی است.
          </div>
        ) : (
          <div className="flex flex-wrap gap-3 dir-ltr">
            {subshells.map((sub) => {
              const isLast =
                analysis.subshellsAufbau[analysis.subshellsAufbau.length - 1]?.label === sub.label;
              const isHalfOrFull =
                sub.electrons === sub.maxElectrons || sub.electrons === sub.maxElectrons / 2;

              return (
                <div
                  key={sub.label}
                  className={`p-2.5 rounded-lg border bg-slate-950/80 flex flex-col items-center gap-1.5 ${
                    isLast ? 'border-cyan-500/60' : 'border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-xs font-mono-tech">
                    <span className={isLast ? 'text-cyan-300 font-bold' : 'text-slate-200 font-semibold'}>
                      {sub.label}
                      <sup>{toSuperscript(sub.electrons)}</sup>
                    </span>
                    {isHalfOrFull && sub.subshell !== 's' && (
                      <span className="text-[10px] text-emerald-400">
                        {sub.electrons === sub.maxElectrons ? 'پُر' : 'نیمه‌پر'}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    {sub.orbitals.map((orb, oIdx) => {
                      const isUnpaired = orb.up && !orb.down;
                      return (
                        <div
                          key={oIdx}
                          className={`w-7 h-7 rounded border flex items-center justify-center font-mono-tech text-xs font-bold ${
                            isUnpaired
                              ? 'border-cyan-500/60 bg-cyan-950/30 text-cyan-200'
                              : 'border-slate-700 bg-slate-900/70 text-slate-200'
                          }`}
                          title={`mₗ = ${oIdx - (sub.orbitalCount - 1) / 2}`}
                        >
                          <span className={orb.up ? 'opacity-100' : 'opacity-15'}>↑</span>
                          <span className={orb.down ? 'opacity-100 text-amber-300' : 'opacity-15'}>↓</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrbitalDiagram;
