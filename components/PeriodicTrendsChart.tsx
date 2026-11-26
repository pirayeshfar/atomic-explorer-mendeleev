import React, { useMemo, useState } from 'react';
import { ELEMENTS } from '../constants.ts';
import { ElementData } from '../types.ts';

interface PeriodicTrendsChartProps {
  selectedElement: ElementData;
  onSelectElement: (el: ElementData) => void;
}

type TrendMetric = 'ionizationEnergy' | 'electronegativity' | 'atomicRadius';
type TrendAxis = 'period' | 'group';

const METRIC_META: Record<TrendMetric, { label: string; unit: string; color: string }> = {
  ionizationEnergy: { label: 'انرژی نخستین یونش', unit: 'kJ/mol', color: '#F59E0B' },
  electronegativity: { label: 'الکترونگاتیوی پاولینگ', unit: 'Pauling', color: '#22D3EE' },
  atomicRadius: { label: 'شعاع اتمی', unit: 'pm', color: '#10B981' },
};

const PeriodicTrendsChart: React.FC<PeriodicTrendsChartProps> = ({
  selectedElement,
  onSelectElement,
}) => {
  const [metric, setMetric] = useState<TrendMetric>('ionizationEnergy');
  const [axis, setAxis] = useState<TrendAxis>('period');
  const [hoveredZ, setHoveredZ] = useState<number | null>(null);

  const seriesElements = useMemo(() => {
    if (axis === 'period') {
      return ELEMENTS.filter((e) => e.period === selectedElement.period).sort(
        (a, b) => a.atomicNumber - b.atomicNumber
      );
    }
    return ELEMENTS.filter((e) => e.group === selectedElement.group && !(e.atomicNumber >= 58 && e.atomicNumber <= 71) && !(e.atomicNumber >= 90 && e.atomicNumber <= 103)).sort(
      (a, b) => a.period - b.period
    );
  }, [axis, selectedElement.group, selectedElement.period]);

  const points = useMemo(() => {
    return seriesElements
      .map((el) => ({
        element: el,
        value: el[metric],
      }))
      .filter((p): p is { element: ElementData; value: number } => p.value !== null);
  }, [seriesElements, metric]);

  const width = 680;
  const height = 230;
  const padL = 48;
  const padR = 24;
  const padT = 24;
  const padB = 34;

  const minVal = points.length > 0 ? Math.min(...points.map((p) => p.value)) * 0.9 : 0;
  const maxVal = points.length > 0 ? Math.max(...points.map((p) => p.value)) * 1.06 : 100;
  const span = Math.max(1, maxVal - minVal);

  const coords = points.map((p, idx) => {
    const x =
      points.length === 1
        ? (padL + width - padR) / 2
        : padL + (idx / (points.length - 1)) * (width - padL - padR);
    const y = padT + (1 - (p.value - minVal) / span) * (height - padT - padB);
    return { ...p, x, y };
  });

  const pathD =
    coords.length > 1
      ? coords.map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ')
      : '';

  const activePoint =
    coords.find((c) => c.element.atomicNumber === hoveredZ) ??
    coords.find((c) => c.element.atomicNumber === selectedElement.atomicNumber) ??
    coords[0];

  return (
    <div className="border border-slate-800 rounded-xl p-5 bg-[#07090E] space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-sm font-bold text-slate-100">
            نمودار تحلیل روندهای تناوبی ({axis === 'period' ? `دوره ${selectedElement.period}` : `گروه ${selectedElement.group}`})
          </h4>
          <p className="text-xs text-slate-400 mt-0.5">
            روی هر نقطه از نمودار کلیک کنید تا به عنصر متناظر منتقل شوید و تغییرات هم‌دوره یا هم‌گروه را بررسی کنید.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg">
            <button
              type="button"
              onClick={() => setAxis('period')}
              className={`px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 ${
                axis === 'period' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              هم‌دوره
            </button>
            <button
              type="button"
              onClick={() => setAxis('group')}
              className={`px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 ${
                axis === 'group' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              هم‌گروه
            </button>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg">
            {(Object.keys(METRIC_META) as TrendMetric[]).map((mKey) => (
              <button
                key={mKey}
                type="button"
                onClick={() => setMetric(mKey)}
                className={`px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  metric === mKey ? 'bg-slate-700 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {METRIC_META[mKey].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {coords.length === 0 ? (
        <div className="py-10 text-center text-xs text-slate-500">
          داده تجربی کافی برای رسم این نمودار در ردیف انتخاب‌شده ثبت نشده است.
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs px-1">
            <span className="text-slate-400">
              شاخص فعال:{' '}
              <span className="text-slate-200 font-medium">{METRIC_META[metric].label}</span>
            </span>
            {activePoint && (
              <span className="font-mono-tech text-slate-200 tabular-nums dir-ltr">
                {activePoint.element.symbol} (Z={activePoint.element.atomicNumber}) :{' '}
                <strong style={{ color: METRIC_META[metric].color }}>
                  {activePoint.value} {METRIC_META[metric].unit}
                </strong>
              </span>
            )}
          </div>

          <div className="w-full overflow-x-auto scrollbar-thin">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full min-w-[520px] h-auto"
              role="img"
              aria-label="نمودار روند تناوبی"
            >
              {/* Horizontal grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                const y = padT + t * (height - padT - padB);
                const val = maxVal - t * span;
                return (
                  <g key={t}>
                    <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#1E293B" strokeWidth="1" />
                    <text
                      x={padL - 8}
                      y={y + 3}
                      textAnchor="end"
                      className="font-mono-tech text-[9px] fill-slate-500 tabular-nums"
                    >
                      {metric === 'electronegativity' ? val.toFixed(1) : Math.round(val)}
                    </text>
                  </g>
                );
              })}

              {/* Line curve */}
              {pathD && (
                <path
                  d={pathD}
                  fill="none"
                  stroke={METRIC_META[metric].color}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {/* Data points */}
              {coords.map((c) => {
                const isSelected = c.element.atomicNumber === selectedElement.atomicNumber;
                const isHovered = c.element.atomicNumber === hoveredZ;
                return (
                  <g
                    key={c.element.atomicNumber}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredZ(c.element.atomicNumber)}
                    onMouseLeave={() => setHoveredZ(null)}
                    onClick={() => onSelectElement(c.element)}
                  >
                    <circle
                      cx={c.x}
                      cy={c.y}
                      r={isSelected ? 6 : isHovered ? 5 : 3.5}
                      fill={isSelected ? '#FFFFFF' : METRIC_META[metric].color}
                      stroke={METRIC_META[metric].color}
                      strokeWidth={isSelected ? 2.5 : 1}
                    />
                    {(coords.length <= 18 || isSelected || isHovered) && (
                      <text
                        x={c.x}
                        y={height - 12}
                        textAnchor="middle"
                        className={`font-mono-tech text-[9px] ${
                          isSelected ? 'fill-cyan-300 font-bold' : 'fill-slate-400'
                        }`}
                      >
                        {c.element.symbol}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};

export default PeriodicTrendsChart;
