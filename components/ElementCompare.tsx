import React, { useMemo, useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { CATEGORY_NAMES_FA, ELEMENTS, STATE_NAMES_FA } from '../constants.ts';
import { analyzeAtom, formatKelvinAndCelsius } from '../utils/chemistry.ts';

const ElementCompare: React.FC = () => {
  const [leftZ, setLeftZ] = useState<number>(11); // Na
  const [rightZ, setRightZ] = useState<number>(17); // Cl

  const leftEl = useMemo(() => ELEMENTS.find((e) => e.atomicNumber === leftZ) ?? ELEMENTS[10], [leftZ]);
  const rightEl = useMemo(() => ELEMENTS.find((e) => e.atomicNumber === rightZ) ?? ELEMENTS[16], [rightZ]);

  const leftAnalysis = useMemo(() => analyzeAtom(leftEl, 0), [leftEl]);
  const rightAnalysis = useMemo(() => analyzeAtom(rightEl, 0), [rightEl]);

  const deltaEN =
    leftEl.electronegativity !== null && rightEl.electronegativity !== null
      ? Math.abs(leftEl.electronegativity - rightEl.electronegativity)
      : null;

  const bondPrediction = useMemo(() => {
    if (deltaEN === null) return 'الکترونگاتیوی یکی از عناصر نامشخص است.';
    if (leftEl.atomicNumber === rightEl.atomicNumber) {
      return 'اتم‌های یکسان: پیوند کووالانسی کاملاً ناقطبی (یا پیوند فلزی در شبکه فلزی).';
    }
    if (deltaEN >= 1.7) return 'اختلاف الکترونگاتیوی بالا (ΔEN ≥ 1.7): تمایل قوی به تشکیل پیوند یونی.';
    if (deltaEN >= 0.4) return 'اختلاف الکترونگاتیوی متوسط (0.4 ≤ ΔEN < 1.7): پیوند کووالانسی قطبی.';
    return 'اختلاف الکترونگاتیوی کم (ΔEN < 0.4): پیوند کووالانسی ناقطبی (یا آلیاژ فلزی).';
  }, [deltaEN, leftEl.atomicNumber, rightEl.atomicNumber]);

  const maxRadius = Math.max(leftEl.atomicRadius ?? 120, rightEl.atomicRadius ?? 120, 1);

  const comparisonRows: Array<{ label: string; left: string; right: string; mono?: boolean }> = [
    { label: 'دسته شیمیایی', left: CATEGORY_NAMES_FA[leftEl.category], right: CATEGORY_NAMES_FA[rightEl.category] },
    { label: 'دوره / گروه / بلوک', left: `دوره ${leftEl.period} · گروه ${leftEl.group} · بلوک ${leftEl.block}`, right: `دوره ${rightEl.period} · گروه ${rightEl.group} · بلوک ${rightEl.block}` },
    { label: 'جرم اتمی (u)', left: `${leftEl.atomicMass}`, right: `${rightEl.atomicMass}`, mono: true },
    { label: 'آرایش الکترونی فشرده', left: leftAnalysis.condensedConfig, right: rightAnalysis.condensedConfig, mono: true },
    { label: 'تعداد لایه‌های الکترونی', left: `${leftAnalysis.shells.length} (${leftAnalysis.shells.join(', ')})`, right: `${rightAnalysis.shells.length} (${rightAnalysis.shells.join(', ')})`, mono: true },
    { label: 'الکترون‌های جفت‌نشده', left: `${leftAnalysis.unpairedElectrons} (${leftAnalysis.isParamagnetic ? 'پارامغناطیس' : 'دیامغناطیس'})`, right: `${rightAnalysis.unpairedElectrons} (${rightAnalysis.isParamagnetic ? 'پارامغناطیس' : 'دیامغناطیس'})` },
    { label: 'الکترونگاتیوی پاولینگ', left: leftEl.electronegativity?.toFixed(2) ?? '—', right: rightEl.electronegativity?.toFixed(2) ?? '—', mono: true },
    { label: 'انرژی نخستین یونش (kJ/mol)', left: leftEl.ionizationEnergy ? `${leftEl.ionizationEnergy}` : '—', right: rightEl.ionizationEnergy ? `${rightEl.ionizationEnergy}` : '—', mono: true },
    { label: 'شعاع اتمی (pm)', left: leftEl.atomicRadius ? `${leftEl.atomicRadius} pm` : '—', right: rightEl.atomicRadius ? `${rightEl.atomicRadius} pm` : '—', mono: true },
    { label: 'حالت در ۲۵°C', left: STATE_NAMES_FA[leftEl.standardState], right: STATE_NAMES_FA[rightEl.standardState] },
    { label: 'نقطه ذوب', left: formatKelvinAndCelsius(leftEl.meltingPoint), right: formatKelvinAndCelsius(rightEl.meltingPoint), mono: true },
    { label: 'نقطه جوش', left: formatKelvinAndCelsius(leftEl.boilingPoint), right: formatKelvinAndCelsius(rightEl.boilingPoint), mono: true },
    { label: 'چگالی (g/cm³)', left: leftEl.density !== null ? `${leftEl.density}` : '—', right: rightEl.density !== null ? `${rightEl.density}` : '—', mono: true },
    { label: 'اعداد اکسایش رایج', left: leftEl.oxidationStates.map((s) => (s > 0 ? `+${s}` : `${s}`)).join(', '), right: rightEl.oxidationStates.map((s) => (s > 0 ? `+${s}` : `${s}`)).join(', '), mono: true },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-[#0D1321] border border-slate-800 rounded-2xl p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-100">آزمایشگاه مقایسه دو عنصر و پیش‌بینی نوع پیوند</h2>
            <p className="text-xs text-slate-400 mt-1">
              دو عنصر را انتخاب کنید تا شعاع اتمی، ساختار لایه‌ای و اختلاف الکترونگاتیوی آن‌ها مقایسه شود.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setLeftZ(rightZ);
              setRightZ(leftZ);
            }}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-medium text-slate-200 hover:border-cyan-500/60 hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>جابه‌جایی عناصر</span>
          </button>
        </div>

        {/* Selectors & Visual Atomic Radius Scale */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="p-4 rounded-xl border border-slate-800 bg-[#07090E] space-y-3">
            <label htmlFor="compare-left" className="block text-xs text-slate-400">
              عنصر نخست
            </label>
            <select
              id="compare-left"
              value={leftZ}
              onChange={(e) => setLeftZ(Number(e.target.value))}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
            >
              {ELEMENTS.map((el) => (
                <option key={el.atomicNumber} value={el.atomicNumber}>
                  {el.atomicNumber} — {el.persianName} ({el.symbol})
                </option>
              ))}
            </select>
            <div className="flex items-center justify-center py-4">
              <div
                className="rounded-full bg-cyan-500/20 border-2 border-cyan-400 flex flex-col items-center justify-center transition-all"
                style={{
                  width: `${Math.max(58, ((leftEl.atomicRadius ?? 120) / maxRadius) * 130)}px`,
                  height: `${Math.max(58, ((leftEl.atomicRadius ?? 120) / maxRadius) * 130)}px`,
                }}
              >
                <span className="font-mono-tech text-lg font-bold text-cyan-200">{leftEl.symbol}</span>
                <span className="font-mono-tech text-[10px] text-cyan-300 tabular-nums">
                  {leftEl.atomicRadius ? `${leftEl.atomicRadius} pm` : 'نامشخص'}
                </span>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-xl border border-slate-800 bg-[#07090E] text-center space-y-3">
            <div className="text-xs text-slate-400">اختلاف الکترونگاتیوی (ΔEN)</div>
            <div className="text-3xl font-mono-tech font-bold text-cyan-300 tabular-nums dir-ltr">
              {deltaEN !== null ? deltaEN.toFixed(2) : '—'}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{bondPrediction}</p>
          </div>

          <div className="p-4 rounded-xl border border-slate-800 bg-[#07090E] space-y-3">
            <label htmlFor="compare-right" className="block text-xs text-slate-400">
              عنصر دوم
            </label>
            <select
              id="compare-right"
              value={rightZ}
              onChange={(e) => setRightZ(Number(e.target.value))}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
            >
              {ELEMENTS.map((el) => (
                <option key={el.atomicNumber} value={el.atomicNumber}>
                  {el.atomicNumber} — {el.persianName} ({el.symbol})
                </option>
              ))}
            </select>
            <div className="flex items-center justify-center py-4">
              <div
                className="rounded-full bg-amber-500/20 border-2 border-amber-400 flex flex-col items-center justify-center transition-all"
                style={{
                  width: `${Math.max(58, ((rightEl.atomicRadius ?? 120) / maxRadius) * 130)}px`,
                  height: `${Math.max(58, ((rightEl.atomicRadius ?? 120) / maxRadius) * 130)}px`,
                }}
              >
                <span className="font-mono-tech text-lg font-bold text-amber-200">{rightEl.symbol}</span>
                <span className="font-mono-tech text-[10px] text-amber-300 tabular-nums">
                  {rightEl.atomicRadius ? `${rightEl.atomicRadius} pm` : 'نامشخص'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Data Table */}
        <div className="border border-slate-800 rounded-xl overflow-x-auto bg-[#07090E]">
          <table className="w-full text-xs md:text-sm min-w-[540px]">
            <thead className="bg-slate-900/80 border-b border-slate-800 text-slate-300">
              <tr>
                <th className="py-3 px-4 text-right font-semibold w-1/3">ویژگی علمی</th>
                <th className="py-3 px-4 text-center font-semibold text-cyan-300 w-1/3">
                  {leftEl.persianName} ({leftEl.symbol})
                </th>
                <th className="py-3 px-4 text-center font-semibold text-amber-300 w-1/3">
                  {rightEl.persianName} ({rightEl.symbol})
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {comparisonRows.map((row) => (
                <tr key={row.label} className="hover:bg-slate-900/40">
                  <td className="py-2.5 px-4 text-slate-400 font-medium">{row.label}</td>
                  <td
                    className={`py-2.5 px-4 text-center text-slate-100 ${
                      row.mono ? 'font-mono-tech tabular-nums dir-ltr' : ''
                    }`}
                  >
                    {row.left}
                  </td>
                  <td
                    className={`py-2.5 px-4 text-center text-slate-100 ${
                      row.mono ? 'font-mono-tech tabular-nums dir-ltr' : ''
                    }`}
                  >
                    {row.right}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ElementCompare;
