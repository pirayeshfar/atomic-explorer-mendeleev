import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Printer,
  Search,
  Thermometer,
  X,
} from 'lucide-react';
import {
  BLOCK_COLORS,
  BLOCK_NAMES_FA,
  CATEGORY_ACCENT_SWATCH,
  CATEGORY_COLORS,
  CATEGORY_NAMES_FA,
  ELEMENTS,
  STATE_NAMES_FA,
} from './constants.ts';
import {
  ElementBlock,
  ElementCategory,
  ElementData,
  InspectorTab,
  TableColorMode,
  WorkspaceTab,
} from './types.ts';
import {
  analyzeAtom,
  formatIonSymbol,
  formatKelvinAndCelsius,
  getStateAtTemperature,
} from './utils/chemistry.ts';
import ElementCell from './components/ElementCell.tsx';
import BohrModelSVG from './components/BohrModelSVG.tsx';
import OrbitalDiagram from './components/OrbitalDiagram.tsx';
import PeriodicTrendsChart from './components/PeriodicTrendsChart.tsx';
import ElementCompare from './components/ElementCompare.tsx';
import ChemistryQuiz from './components/ChemistryQuiz.tsx';

const COLOR_MODE_OPTIONS: Array<{ id: TableColorMode; label: string }> = [
  { id: 'category', label: 'دسته‌بندی شیمیایی' },
  { id: 'block', label: 'بلوک s / p / d / f' },
  { id: 'state', label: 'حالت ماده و دما' },
  { id: 'electronegativity', label: 'الکترونگاتیوی' },
  { id: 'ionization', label: 'انرژی یونش' },
  { id: 'radius', label: 'شعاع اتمی' },
];

const App: React.FC = () => {
  const [workspaceTab, setWorkspaceTab] = useState<WorkspaceTab>('explorer');
  const [selectedElement, setSelectedElement] = useState<ElementData>(ELEMENTS[25]); // Default Fe (26) - rich d-block & oxidation states
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('bohr');
  const [ionCharge, setIonCharge] = useState<number>(0);

  const [colorMode, setColorMode] = useState<TableColorMode>('category');
  const [temperatureK, setTemperatureK] = useState<number>(298.15);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<ElementCategory | null>(null);
  const [activeBlockFilter, setActiveBlockFilter] = useState<ElementBlock | null>(null);

  const selectElement = (el: ElementData) => {
    setSelectedElement(el);
    setIonCharge(0);
  };

  const handleStepElement = (delta: number) => {
    const nextZ = selectedElement.atomicNumber + delta;
    const found = ELEMENTS.find((e) => e.atomicNumber === nextZ);
    if (found) selectElement(found);
  };

  const gridData = useMemo(() => {
    const layout: Array<Array<ElementData | null>> = Array.from({ length: 9 }, () =>
      Array<ElementData | null>(18).fill(null)
    );
    ELEMENTS.forEach((el) => {
      if (el.atomicNumber >= 57 && el.atomicNumber <= 71) {
        layout[7][el.atomicNumber - 57 + 3] = el;
      } else if (el.atomicNumber >= 89 && el.atomicNumber <= 103) {
        layout[8][el.atomicNumber - 89 + 3] = el;
      } else {
        layout[el.period - 1][el.group - 1] = el;
      }
    });
    return layout;
  }, []);

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    const num = Number(q);
    return new Set(
      ELEMENTS.filter((el) => {
        if (!Number.isNaN(num) && q !== '' && el.atomicNumber === num) return true;
        return (
          el.symbol.toLowerCase().includes(q) ||
          el.name.toLowerCase().includes(q) ||
          el.persianName.includes(q)
        );
      }).map((e) => e.atomicNumber)
    );
  }, [searchQuery]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    const trimmed = value.trim();
    if (!trimmed) return;
    const num = Number(trimmed);
    if (!Number.isNaN(num) && Number.isInteger(num)) {
      const exactNum = ELEMENTS.find((e) => e.atomicNumber === num);
      if (exactNum) {
        selectElement(exactNum);
        return;
      }
    }
    const exactSymbol = ELEMENTS.find(
      (e) => e.symbol.toLowerCase() === trimmed.toLowerCase()
    );
    if (exactSymbol) {
      selectElement(exactSymbol);
    }
  };

  const atomAnalysis = useMemo(
    () => analyzeAtom(selectedElement, ionCharge),
    [selectedElement, ionCharge]
  );

  const chargeOptions = useMemo(() => {
    const set = new Set<number>([0, ...selectedElement.oxidationStates]);
    return Array.from(set).sort((a, b) => a - b);
  }, [selectedElement]);

  const currentMatterState = getStateAtTemperature(selectedElement, temperatureK);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#07090E] text-slate-100">
      {/* Three-Zone Top Navigation Bar */}
      <header className="no-print border-b border-slate-800/90 bg-[#07090E]/95 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-[1460px] mx-auto px-4 md:px-8 py-3.5 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setWorkspaceTab('explorer');
            }}
            className="text-base md:text-lg font-bold tracking-tight text-slate-100 whitespace-nowrap shrink-0"
          >
            آزمایشگاه اتمی مندلیف
          </a>

          <nav className="flex items-center gap-5 md:gap-7 text-xs md:text-sm font-medium">
            <button
              type="button"
              onClick={() => setWorkspaceTab('explorer')}
              className={`pb-0.5 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                workspaceTab === 'explorer'
                  ? 'text-cyan-300 border-cyan-400'
                  : 'text-slate-400 border-transparent hover:text-slate-100'
              }`}
            >
              جدول و مدل اتمی
            </button>
            <button
              type="button"
              onClick={() => setWorkspaceTab('compare')}
              className={`pb-0.5 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                workspaceTab === 'compare'
                  ? 'text-cyan-300 border-cyan-400'
                  : 'text-slate-400 border-transparent hover:text-slate-100'
              }`}
            >
              مقایسه عناصر
            </button>
            <button
              type="button"
              onClick={() => setWorkspaceTab('quiz')}
              className={`pb-0.5 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                workspaceTab === 'quiz'
                  ? 'text-cyan-300 border-cyan-400'
                  : 'text-slate-400 border-transparent hover:text-slate-100'
              }`}
            >
              آزمونک شیمی
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-medium text-slate-100 hover:border-cyan-500/70 hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">چاپ شناسنامه</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1460px] w-full mx-auto px-4 md:px-8 py-6 space-y-6">
        {workspaceTab === 'compare' && <ElementCompare />}
        {workspaceTab === 'quiz' && <ChemistryQuiz />}

        {workspaceTab === 'explorer' && (
          <>
            {/* Intro + Workspace Toolbar */}
            <section className="no-print flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-1">
                <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight text-balance">
                  اطلس علمی جدول تناوبی و ساختار اتمی عناصر
                </h1>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span>ویژه دانش‌آموزان پایه دهم به بالا و دانشجویان شیمی</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tech tabular-nums">۱۱۸ عنصر استاندارد IUPAC</span>
                  <span aria-hidden="true">·</span>
                  <span>مدل بور، نمودار اوربیتالی و تحلیل اعداد کوانتومی</span>
                </div>
              </div>

              {/* Search & Quick Atomic Stepper */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 sm:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    placeholder="جستجو: نام فارسی، انگلیسی، نماد یا Z..."
                    aria-label="جستجوی عنصر"
                    className="w-full bg-[#0D1321] border border-slate-800 rounded-lg pr-9 pl-8 py-2 text-xs md:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="پاک کردن جستجو"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex items-center bg-[#0D1321] border border-slate-800 rounded-lg p-1">
                  <button
                    type="button"
                    onClick={() => handleStepElement(-1)}
                    disabled={selectedElement.atomicNumber <= 1}
                    aria-label="عنصر قبلی"
                    className="p-1.5 rounded text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-30 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <span className="px-3 font-mono-tech text-xs font-bold text-cyan-300 tabular-nums dir-ltr">
                    Z = {selectedElement.atomicNumber}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleStepElement(1)}
                    disabled={selectedElement.atomicNumber >= 118}
                    aria-label="عنصر بعدی"
                    className="p-1.5 rounded text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-30 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </section>

            {/* Color Mode Bar & Temperature Control */}
            <section className="no-print bg-[#0D1321] border border-slate-800 rounded-2xl p-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {COLOR_MODE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setColorMode(opt.id);
                        setActiveCategoryFilter(null);
                        setActiveBlockFilter(null);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        colorMode === opt.id
                          ? 'bg-cyan-600 text-white'
                          : 'bg-slate-900/90 text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {(activeCategoryFilter || activeBlockFilter || searchQuery) && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategoryFilter(null);
                      setActiveBlockFilter(null);
                      setSearchQuery('');
                    }}
                    className="text-xs text-cyan-400 hover:text-cyan-300 whitespace-nowrap shrink-0"
                  >
                    نمایش همه عناصر
                  </button>
                )}
              </div>

              {/* Interactive Temperature Slider when State mode is active */}
              {colorMode === 'state' && (
                <div className="pt-3 border-t border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-3 flex-1">
                    <Thermometer className="w-4 h-4 text-cyan-400 shrink-0" />
                    <label htmlFor="temp-slider" className="text-xs text-slate-300 whitespace-nowrap">
                      دمای شبیه‌سازی:
                    </label>
                    <input
                      id="temp-slider"
                      type="range"
                      min={0}
                      max={6000}
                      step={5}
                      value={temperatureK}
                      onChange={(e) => setTemperatureK(Number(e.target.value))}
                      className="flex-1 accent-cyan-500 cursor-pointer"
                    />
                    <span className="font-mono-tech text-xs text-cyan-300 tabular-nums dir-ltr whitespace-nowrap">
                      {formatKelvinAndCelsius(temperatureK)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs">
                    {[
                      { label: '۰ K', val: 0 },
                      { label: 'اتاق (۲۹۸ K)', val: 298.15 },
                      { label: '۱۰۰۰ K', val: 1000 },
                      { label: '۴۰۰۰ K', val: 4000 },
                    ].map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setTemperatureK(preset.val)}
                        className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300 hover:border-cyan-500/60 whitespace-nowrap shrink-0"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Interactive Legend */}
              {colorMode === 'category' && (
                <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
                  {(Object.keys(CATEGORY_NAMES_FA) as ElementCategory[]).map((cat) => {
                    const isActive = activeCategoryFilter === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() =>
                          setActiveCategoryFilter((prev) => (prev === cat ? null : cat))
                        }
                        className={`flex items-center gap-2 px-2.5 py-1 rounded-md text-[11px] border transition-colors whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'bg-slate-800 border-cyan-400 text-white'
                            : 'bg-[#07090E] border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <span className={`w-2.5 h-2.5 rounded-sm ${CATEGORY_ACCENT_SWATCH[cat]}`} />
                        <span>{CATEGORY_NAMES_FA[cat]}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {colorMode === 'block' && (
                <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
                  {(['s', 'p', 'd', 'f'] as ElementBlock[]).map((blk) => {
                    const isActive = activeBlockFilter === blk;
                    return (
                      <button
                        key={blk}
                        type="button"
                        onClick={() => setActiveBlockFilter((prev) => (prev === blk ? null : blk))}
                        className={`px-3 py-1 rounded-md text-xs border transition-colors whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'border-cyan-400 text-white bg-slate-800'
                            : `${BLOCK_COLORS[blk]}`
                        }`}
                      >
                        {BLOCK_NAMES_FA[blk]}
                      </button>
                    );
                  })}
                </div>
              )}

              {colorMode === 'state' && (
                <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-5 text-xs text-slate-300">
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded bg-slate-700 border border-slate-500" />
                    جامد (Solid)
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded bg-blue-900 border border-blue-400" />
                    مایع (Liquid)
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded bg-rose-900 border border-rose-400" />
                    گاز (Gas)
                  </span>
                </div>
              )}

              {(colorMode === 'electronegativity' || colorMode === 'ionization' || colorMode === 'radius') && (
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <span>
                    {colorMode === 'electronegativity' && 'مقیاس الکترونگاتیوی پاولینگ: از کمترین (۰.۷۰) تا بیشترین (۳.۹۸ در فلوئور)'}
                    {colorMode === 'ionization' && 'انرژی نخستین یونش (kJ/mol): از کمترین (۳۷۶ در سزیم) تا بیشترین (۲۳۷۲ در هلیم)'}
                    {colorMode === 'radius' && 'شعاع اتمی (پیکومتر pm): از کوچک‌ترین (۳۱ pm در هلیم) تا بزرگ‌ترین (۳۴۸ pm در فرانسیم)'}
                  </span>
                  <span className="font-mono-tech text-slate-500">کم ◄ ▬▬▬▬▬▬ ► زیاد</span>
                </div>
              )}

              {/* Periodic Table Grid */}
              <div className="overflow-x-auto pb-2 scrollbar-thin pt-2">
                <div className="periodic-grid min-w-[1040px]" dir="ltr">
                  {/* Group Headers 1..18 */}
                  <div className="text-[10px] font-mono-tech text-slate-500 flex items-center justify-center">
                    G/P
                  </div>
                  {Array.from({ length: 18 }, (_, i) => (
                    <div
                      key={`group-${i + 1}`}
                      className="text-center text-[10px] font-mono-tech font-semibold text-slate-400 pb-1 tabular-nums"
                    >
                      {i + 1}
                    </div>
                  ))}

                  {gridData.map((row, rIdx) => (
                    <React.Fragment key={`row-${rIdx}`}>
                      {rIdx === 7 && <div className="col-span-19 h-4" />}

                      {/* Period label / f-block row label */}
                      <div className="flex items-center justify-center text-[10px] font-mono-tech font-semibold text-slate-400 tabular-nums">
                        {rIdx < 7 ? rIdx + 1 : rIdx === 7 ? '4f' : '5f'}
                      </div>

                      {row.map((el, cIdx) => {
                        // Bridge markers for Lanthanides (row 5 col 2) and Actinides (row 6 col 2)
                        if (rIdx === 5 && cIdx === 2) {
                          return (
                            <button
                              key={`bridge-la`}
                              type="button"
                              onClick={() => selectElement(ELEMENTS[56])}
                              className="element-cell rounded-md border border-indigo-500/40 bg-indigo-950/50 text-indigo-200 flex flex-col items-center justify-center text-[10px] font-mono-tech hover:border-indigo-400 transition-colors"
                              title="سری لانتانیدها (۵۷ تا ۷۱)"
                            >
                              <span className="font-bold">57–71</span>
                              <span className="text-[8px] opacity-80">La–Lu</span>
                            </button>
                          );
                        }
                        if (rIdx === 6 && cIdx === 2) {
                          return (
                            <button
                              key={`bridge-ac`}
                              type="button"
                              onClick={() => selectElement(ELEMENTS[88])}
                              className="element-cell rounded-md border border-fuchsia-500/40 bg-fuchsia-950/50 text-fuchsia-200 flex flex-col items-center justify-center text-[10px] font-mono-tech hover:border-fuchsia-400 transition-colors"
                              title="سری اکتینیدها (۸۹ تا ۱۰۳)"
                            >
                              <span className="font-bold">89–103</span>
                              <span className="text-[8px] opacity-80">Ac–Lr</span>
                            </button>
                          );
                        }

                        const isDimmed = Boolean(
                          el &&
                            ((activeCategoryFilter && el.category !== activeCategoryFilter) ||
                              (activeBlockFilter && el.block !== activeBlockFilter) ||
                              (searchMatches && !searchMatches.has(el.atomicNumber)))
                        );

                        return (
                          <ElementCell
                            key={`cell-${rIdx}-${cIdx}`}
                            element={el}
                            isHighlighted={selectedElement.atomicNumber === el?.atomicNumber}
                            isDimmed={isDimmed}
                            colorMode={colorMode}
                            temperatureK={temperatureK}
                            onClick={selectElement}
                          />
                        );
                      })}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </section>

            {/* Primary Element Inspector & Atomic Model Studio */}
            <section className="bg-[#0D1321] border border-slate-800 rounded-2xl p-5 md:p-8 space-y-6 print-panel">
              {/* Element Header + Ion Charge Simulator */}
              <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 pb-6 border-b border-slate-800">
                <div className="flex items-center gap-5">
                  <div
                    className={`w-24 h-24 md:w-28 md:h-28 rounded-2xl border flex flex-col items-center justify-between p-2.5 shrink-0 ${CATEGORY_COLORS[selectedElement.category]}`}
                  >
                    <div className="w-full flex justify-between items-center text-xs font-mono-tech tabular-nums">
                      <span className="font-bold">{selectedElement.atomicNumber}</span>
                      <span className="opacity-75">{selectedElement.block}</span>
                    </div>
                    <div className="text-3xl md:text-4xl font-bold font-mono-tech tracking-tight dir-ltr">
                      {formatIonSymbol(selectedElement.symbol, ionCharge)}
                    </div>
                    <div className="text-[10px] font-mono-tech opacity-85 tabular-nums">
                      {selectedElement.atomicMass} u
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-baseline gap-3">
                      <h2 className="text-2xl md:text-4xl font-black text-white">
                        {selectedElement.persianName}
                      </h2>
                      <span className="text-base md:text-lg font-mono-tech text-slate-400">
                        {selectedElement.name}
                      </span>
                    </div>

                    {/* Clean unboxed metadata row */}
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs md:text-sm text-slate-300">
                      <span>{CATEGORY_NAMES_FA[selectedElement.category]}</span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="tabular-nums">دوره {selectedElement.period}</span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="tabular-nums">گروه {selectedElement.group}</span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="font-mono-tech">بلوک {selectedElement.block}</span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span>
                        حالت در {Math.round(temperatureK)} K: {STATE_NAMES_FA[currentMatterState]}
                      </span>
                    </div>

                    {selectedElement.summaryFa && (
                      <p className="text-xs md:text-sm text-slate-400 max-w-3xl leading-relaxed pt-1">
                        {selectedElement.summaryFa}
                      </p>
                    )}
                  </div>
                </div>

                {/* Ion / Oxidation State Selector */}
                <div className="no-print bg-[#07090E] border border-slate-800 rounded-xl p-3.5 space-y-2 shrink-0">
                  <div className="text-xs text-slate-400">
                    حالت اکسایش / بار یونی برای شبیه‌سازی آرایش اتمی:
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 dir-ltr">
                    {chargeOptions.map((chg) => (
                      <button
                        key={chg}
                        type="button"
                        onClick={() => setIonCharge(chg)}
                        className={`px-2.5 py-1.5 rounded-lg font-mono-tech text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          ionCharge === chg
                            ? 'bg-cyan-600 text-white'
                            : 'bg-slate-900 border border-slate-800 text-slate-300 hover:border-cyan-500/60'
                        }`}
                      >
                        {chg === 0 ? `${selectedElement.symbol} (۰)` : formatIonSymbol(selectedElement.symbol, chg)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Inspector Sub-Navigation Tabs */}
              <div className="no-print flex flex-wrap items-center gap-2 border-b border-slate-800 pb-4">
                {[
                  { id: 'bohr' as const, label: 'مدل اتمی بور و لایه‌های الکترونی' },
                  { id: 'orbitals' as const, label: 'نمودار اوربیتالی و اعداد کوانتومی' },
                  { id: 'properties' as const, label: 'خواص فیزیکی و روندهای تناوبی' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setInspectorTab(tab.id)}
                    className={`px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      inspectorTab === tab.id
                        ? 'bg-cyan-600 text-white'
                        : 'bg-[#07090E] border border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab 1: Bohr Atomic Model */}
              <div className={inspectorTab === 'bohr' ? 'block' : 'hidden print:block'}>
                <BohrModelSVG
                  element={selectedElement}
                  analysis={atomAnalysis}
                  charge={ionCharge}
                />
              </div>

              {/* Tab 2: Orbital Diagram & Quantum Numbers */}
              <div className={inspectorTab === 'orbitals' ? 'block' : 'hidden print:block print:mt-6'}>
                <OrbitalDiagram analysis={atomAnalysis} />
              </div>

              {/* Tab 3: Physical Properties & Trends */}
              <div className={inspectorTab === 'properties' ? 'block space-y-6' : 'hidden print:block print:mt-6 print:space-y-4'}>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  {[
                    { label: 'جرم اتمی استاندارد', value: `${selectedElement.atomicMass} u` },
                    { label: 'عدد جرمی پایدارترین ایزوتوپ', value: `${selectedElement.mostStableMassNumber}` },
                    { label: 'الکترونگاتیوی (پاولینگ)', value: selectedElement.electronegativity !== null ? selectedElement.electronegativity.toFixed(2) : 'نامشخص' },
                    { label: 'انرژی نخستین یونش', value: selectedElement.ionizationEnergy !== null ? `${selectedElement.ionizationEnergy} kJ/mol` : 'نامشخص' },
                    { label: 'شعاع اتمی', value: selectedElement.atomicRadius !== null ? `${selectedElement.atomicRadius} pm` : 'نامشخص' },
                    { label: 'چگالی (STP)', value: selectedElement.density !== null ? `${selectedElement.density} g/cm³` : 'نامشخص' },
                    { label: 'نقطه ذوب', value: formatKelvinAndCelsius(selectedElement.meltingPoint) },
                    { label: 'نقطه جوش', value: formatKelvinAndCelsius(selectedElement.boilingPoint) },
                    { label: 'حالت استاندارد (۲۵°C)', value: STATE_NAMES_FA[selectedElement.standardState] },
                    { label: 'اعداد اکسایش رایج', value: selectedElement.oxidationStates.map((s) => (s > 0 ? `+${s}` : `${s}`)).join(', ') },
                    { label: 'آرایش لایه‌ای (خنثی)', value: analyzeAtom(selectedElement, 0).shells.join(' · ') },
                    { label: 'زمان کشف', value: String(selectedElement.discoveryYear) },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="p-3.5 rounded-xl border border-slate-800 bg-[#07090E] print-subpanel"
                    >
                      <div className="text-[11px] text-slate-400 mb-1">{item.label}</div>
                      <div className="text-sm md:text-base font-mono-tech font-semibold text-slate-100 tabular-nums dir-ltr text-right">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="no-print">
                  <PeriodicTrendsChart
                    selectedElement={selectedElement}
                    onSelectElement={selectElement}
                  />
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Clean Footer: Preserving Designers Rosa & Rozita Pirayeshfar without Grade 9 / School / Teacher credits */}
      <footer className="no-print border-t border-slate-800/90 mt-10">
        <div className="max-w-[1460px] mx-auto px-4 md:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-right">
          <div className="space-y-1 text-center sm:text-right">
            <p className="text-xs text-slate-400">ایده‌پردازان و طراحان:</p>
            <h4 className="text-xl font-bold text-white">رزا و رزیتا پیرایش‌فر</h4>
          </div>

          <div className="text-center sm:text-left space-y-1">
            <p className="text-xs text-slate-400">
              نسخه علمی ارتقایافته ویژه دانش‌آموزان پایه دهم به بالا و دانشجویان شیمی
            </p>
            <p className="text-[11px] text-slate-500">
              تمامی حقوق برای آموزش و یادگیری بهتر علوم محفوظ است © ۱۴۰۴
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
