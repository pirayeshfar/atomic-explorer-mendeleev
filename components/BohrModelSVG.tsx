import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { AtomicAnalysis, ElementData } from '../types.ts';
import { SHELL_NAMES, formatIonSymbol } from '../utils/chemistry.ts';

interface BohrModelSVGProps {
  element: ElementData;
  analysis: AtomicAnalysis;
  charge: number;
}

const BohrModelSVG: React.FC<BohrModelSVGProps> = ({ element, analysis, charge }) => {
  const [isAnimating, setIsAnimating] = useState(true);
  const [activeShell, setActiveShell] = useState<number | null>(null);

  const neutrons = Math.max(0, element.mostStableMassNumber - element.atomicNumber);
  const shellCount = Math.max(1, analysis.shells.length);
  const viewSize = 420;
  const center = viewSize / 2;
  const maxRadius = 178;
  const minRadius = 46;
  const step = shellCount > 1 ? (maxRadius - minRadius) / (shellCount - 1) : 0;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-center">
      {/* Interactive SVG Canvas */}
      <div className="xl:col-span-7 flex flex-col items-center">
        <div className="relative w-full max-w-[420px] aspect-square bg-[#07090E] border border-slate-800/90 rounded-xl p-3 flex items-center justify-center">
          <div className="absolute top-3 right-3 flex items-center gap-2 z-10">
            <button
              type="button"
              onClick={() => setIsAnimating((prev) => !prev)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700/80 text-xs font-medium text-slate-200 hover:border-cyan-500/60 hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0"
            >
              {isAnimating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isAnimating ? 'توقف حرکت' : 'پخش حرکت'}</span>
            </button>
          </div>

          <div className="absolute top-3 left-3 text-left font-mono-tech text-xs text-slate-400 tabular-nums dir-ltr">
            <span className="text-cyan-400 font-semibold">{formatIonSymbol(element.symbol, charge)}</span>
            <span className="mx-1.5">·</span>
            <span>{analysis.totalElectrons} e⁻</span>
          </div>

          <svg
            viewBox={`0 0 ${viewSize} ${viewSize}`}
            className="w-full h-full"
            role="img"
            aria-label={`مدل اتمی بور برای ${element.persianName}`}
          >
            <defs>
              <radialGradient id="nucleusGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#07090E" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Subtle calibration crosshairs */}
            <line x1={center} y1={18} x2={center} y2={viewSize - 18} stroke="#1E293B" strokeWidth="1" strokeDasharray="3 5" />
            <line x1={18} y1={center} x2={viewSize - 18} y2={center} stroke="#1E293B" strokeWidth="1" strokeDasharray="3 5" />

            {/* Nucleus glow */}
            <circle cx={center} cy={center} r={42} fill="url(#nucleusGlow)" />

            {/* Concentric Shells & Electrons */}
            {analysis.shells.map((electronCount, idx) => {
              const shellNumber = idx + 1;
              const radius = shellCount === 1 ? 105 : minRadius + idx * step;
              const isValence = shellNumber === analysis.shells.length;
              const isFocused = activeShell === shellNumber;
              const duration = 12 + idx * 6;

              return (
                <g key={`shell-${shellNumber}`}>
                  <circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    stroke={isFocused ? '#22D3EE' : isValence ? '#0284C7' : '#334155'}
                    strokeWidth={isFocused ? 2 : isValence ? 1.5 : 1}
                    strokeDasharray={isValence ? undefined : '4 3'}
                    className="transition-colors"
                  />

                  {/* Shell letter label on top axis */}
                  <text
                    x={center}
                    y={center - radius - 4}
                    textAnchor="middle"
                    className="font-mono-tech text-[9px] fill-slate-400 select-none"
                  >
                    {SHELL_NAMES[idx]}
                  </text>

                  {/* Rotating electron group */}
                  <g
                    className={isAnimating ? 'bohr-orbit-anim' : undefined}
                    style={{
                      animationDuration: `${duration}s`,
                      animationDirection: idx % 2 === 0 ? 'normal' : 'reverse',
                    }}
                  >
                    {Array.from({ length: electronCount }).map((_, eIdx) => {
                      const angle = (2 * Math.PI * eIdx) / electronCount - Math.PI / 2;
                      const ex = center + radius * Math.cos(angle);
                      const ey = center + radius * Math.sin(angle);
                      return (
                        <circle
                          key={`e-${shellNumber}-${eIdx}`}
                          cx={ex}
                          cy={ey}
                          r={isValence ? 4.8 : 3.8}
                          fill={isValence ? '#22D3EE' : '#93C5FD'}
                          stroke="#07090E"
                          strokeWidth="1.2"
                        />
                      );
                    })}
                  </g>
                </g>
              );
            })}

            {/* Nucleus */}
            <circle
              cx={center}
              cy={center}
              r={26}
              fill="#0F172A"
              stroke="#38BDF8"
              strokeWidth="1.5"
            />
            <text
              x={center}
              y={center - 3}
              textAnchor="middle"
              className="font-mono-tech text-[11px] font-bold fill-cyan-300"
            >
              {element.atomicNumber} p⁺
            </text>
            <text
              x={center}
              y={center + 11}
              textAnchor="middle"
              className="font-mono-tech text-[10px] fill-slate-300"
            >
              {neutrons} n⁰
            </text>
          </svg>
        </div>
      </div>

      {/* Shell Breakdown & Nuclear Composition */}
      <div className="xl:col-span-5 space-y-5">
        <div>
          <h4 className="text-sm font-bold text-slate-100 mb-1">
            توزیع الکترون‌ها در لایه‌های اصلی (مدل بور)
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            گنجایش بیشینه هر لایه اصلی از رابطه <span className="font-mono-tech text-cyan-300 dir-ltr inline-block">2n²</span> به دست می‌آید و لایه بیرونی، لایه ظرفیت اتم را تعیین می‌کند.
          </p>
        </div>

        <div className="border border-slate-800 rounded-xl overflow-hidden bg-[#07090E]">
          <table className="w-full text-xs">
            <thead className="bg-slate-900/80 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="py-2.5 px-3 text-right font-medium">لایه</th>
                <th className="py-2.5 px-3 text-center font-medium">تعداد الکترون</th>
                <th className="py-2.5 px-3 text-center font-medium">ظرفیت 2n²</th>
                <th className="py-2.5 px-3 text-left font-medium">وضعیت</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {analysis.shells.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-4 text-center text-slate-500">
                    هیچ الکترونی باقی نمانده است (هسته برهنه)
                  </td>
                </tr>
              ) : (
                analysis.shells.map((count, idx) => {
                  const n = idx + 1;
                  const maxCap = 2 * n * n;
                  const isValence = n === analysis.shells.length;
                  return (
                    <tr
                      key={n}
                      onMouseEnter={() => setActiveShell(n)}
                      onMouseLeave={() => setActiveShell(null)}
                      className={`transition-colors ${activeShell === n ? 'bg-cyan-950/35' : 'hover:bg-slate-900/40'}`}
                    >
                      <td className="py-2 px-3 font-mono-tech font-semibold text-slate-200">
                        n={n} ({SHELL_NAMES[idx]})
                      </td>
                      <td className="py-2 px-3 text-center font-mono-tech font-bold text-cyan-300 tabular-nums">
                        {count}
                      </td>
                      <td className="py-2 px-3 text-center font-mono-tech text-slate-400 tabular-nums">
                        {maxCap}
                      </td>
                      <td className="py-2 px-3 text-left text-[11px]">
                        {isValence ? (
                          <span className="text-cyan-400 font-semibold">لایه ظرفیت</span>
                        ) : count === maxCap ? (
                          <span className="text-emerald-400">تکمیل</span>
                        ) : (
                          <span className="text-amber-400">در حال پرشدن</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="p-3 rounded-xl border border-slate-800 bg-[#07090E]">
            <div className="text-[11px] text-slate-400 mb-1">پروتون (Z)</div>
            <div className="text-lg font-mono-tech font-bold text-cyan-300 tabular-nums">{element.atomicNumber}</div>
          </div>
          <div className="p-3 rounded-xl border border-slate-800 bg-[#07090E]">
            <div className="text-[11px] text-slate-400 mb-1">نوترون (پایدار)</div>
            <div className="text-lg font-mono-tech font-bold text-slate-200 tabular-nums">{neutrons}</div>
          </div>
          <div className="p-3 rounded-xl border border-slate-800 bg-[#07090E]">
            <div className="text-[11px] text-slate-400 mb-1">الکترون ظرفیت</div>
            <div className="text-lg font-mono-tech font-bold text-emerald-300 tabular-nums">{analysis.valenceElectrons}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BohrModelSVG;
