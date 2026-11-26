import React from 'react';
import { ElementData, TableColorMode } from '../types.ts';
import {
  BLOCK_COLORS,
  CATEGORY_COLORS,
  STATE_COLORS,
  STATE_NAMES_FA,
} from '../constants.ts';
import { getStateAtTemperature } from '../utils/chemistry.ts';

interface ElementCellProps {
  element: ElementData | null;
  isHighlighted: boolean;
  isDimmed: boolean;
  colorMode: TableColorMode;
  temperatureK: number;
  onClick: (element: ElementData) => void;
}

function getHeatmapStyle(value: number | null, min: number, max: number, hue: 'cyan' | 'amber' | 'emerald'): string {
  if (value === null) {
    return 'bg-slate-900/60 border-slate-800/80 text-slate-500';
  }
  const ratio = Math.max(0, Math.min(1, (value - min) / (max - min)));
  if (hue === 'cyan') {
    if (ratio > 0.78) return 'bg-cyan-700/85 border-cyan-400/70 text-white';
    if (ratio > 0.56) return 'bg-cyan-800/75 border-cyan-500/50 text-cyan-50';
    if (ratio > 0.34) return 'bg-cyan-900/65 border-cyan-600/40 text-cyan-100';
    if (ratio > 0.16) return 'bg-cyan-950/80 border-cyan-800/50 text-cyan-200';
    return 'bg-slate-900/90 border-slate-700/60 text-slate-300';
  }
  if (hue === 'amber') {
    if (ratio > 0.78) return 'bg-amber-700/85 border-amber-400/70 text-white';
    if (ratio > 0.56) return 'bg-amber-800/75 border-amber-500/50 text-amber-50';
    if (ratio > 0.34) return 'bg-amber-900/65 border-amber-600/40 text-amber-100';
    if (ratio > 0.16) return 'bg-amber-950/80 border-amber-800/50 text-amber-200';
    return 'bg-slate-900/90 border-slate-700/60 text-slate-300';
  }
  if (ratio > 0.78) return 'bg-emerald-700/85 border-emerald-400/70 text-white';
  if (ratio > 0.56) return 'bg-emerald-800/75 border-emerald-500/50 text-emerald-50';
  if (ratio > 0.34) return 'bg-emerald-900/65 border-emerald-600/40 text-emerald-100';
  if (ratio > 0.16) return 'bg-emerald-950/80 border-emerald-800/50 text-emerald-200';
  return 'bg-slate-900/90 border-slate-700/60 text-slate-300';
}

const ElementCell: React.FC<ElementCellProps> = ({
  element,
  isHighlighted,
  isDimmed,
  colorMode,
  temperatureK,
  onClick,
}) => {
  if (!element) {
    return <div className="element-cell" aria-hidden="true" />;
  }

  let colorClasses = CATEGORY_COLORS[element.category];
  let bottomMetric: string = element.atomicMass.toFixed(element.atomicMass >= 100 ? 1 : 2).replace(/\.0+$/, '');

  if (colorMode === 'block') {
    colorClasses = BLOCK_COLORS[element.block];
    bottomMetric = `${element.block}-block`;
  } else if (colorMode === 'state') {
    const stateAtT = getStateAtTemperature(element, temperatureK);
    colorClasses = STATE_COLORS[stateAtT];
    bottomMetric = STATE_NAMES_FA[stateAtT];
  } else if (colorMode === 'electronegativity') {
    colorClasses = getHeatmapStyle(element.electronegativity, 0.7, 4.0, 'cyan');
    bottomMetric = element.electronegativity !== null ? element.electronegativity.toFixed(2) : '—';
  } else if (colorMode === 'ionization') {
    colorClasses = getHeatmapStyle(element.ionizationEnergy, 375, 2400, 'amber');
    bottomMetric = element.ionizationEnergy !== null ? `${element.ionizationEnergy}` : '—';
  } else if (colorMode === 'radius') {
    colorClasses = getHeatmapStyle(element.atomicRadius, 30, 310, 'emerald');
    bottomMetric = element.atomicRadius !== null ? `${element.atomicRadius} pm` : '—';
  }

  return (
    <button
      type="button"
      onClick={() => onClick(element)}
      title={`${element.persianName} (${element.name}) · عدد اتمی ${element.atomicNumber}`}
      className={`
        element-cell relative cursor-pointer flex flex-col justify-between
        rounded-md p-1 border text-right select-none
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400
        ${colorClasses}
        ${isHighlighted ? 'ring-2 ring-cyan-300 border-white shadow-[0_0_20px_rgba(34,211,238,0.35)] z-20 scale-105' : ''}
        ${isDimmed ? 'opacity-20 saturate-50' : 'opacity-100'}
      `}
    >
      <div className="flex items-start justify-between w-full leading-none">
        <span className="text-[9px] md:text-[10px] font-mono-tech font-semibold opacity-85 tabular-nums">
          {element.atomicNumber}
        </span>
        <span className="text-[8px] font-mono-tech opacity-60 hidden lg:inline">
          {element.block}
        </span>
      </div>

      <div className="flex flex-col items-center justify-center my-auto leading-tight">
        <span className="text-xs sm:text-sm md:text-base font-bold tracking-tight font-mono-tech">
          {element.symbol}
        </span>
        <span className="text-[8px] md:text-[9px] hidden sm:block font-medium truncate max-w-full opacity-90">
          {element.persianName}
        </span>
      </div>

      <div className="w-full text-center leading-none">
        <span className="text-[7px] md:text-[8px] font-mono-tech opacity-75 truncate block tabular-nums">
          {bottomMetric}
        </span>
      </div>
    </button>
  );
};

export default ElementCell;
