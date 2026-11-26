import {
  AtomicAnalysis,
  ElementBlock,
  ElementData,
  MatterState,
  QuantumNumbers,
  SubshellEntry,
} from '../types.ts';

const NOBLE_CORES: Record<string, string> = {
  '[He]': '1s²',
  '[Ne]': '1s² 2s² 2p⁶',
  '[Ar]': '1s² 2s² 2p⁶ 3s² 3p⁶',
  '[Kr]': '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶',
  '[Xe]': '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶',
  '[Rn]': '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶',
};

const AUFBAU_ORDER: Array<{ label: string; shell: number; subshell: ElementBlock; max: number }> = [
  { label: '1s', shell: 1, subshell: 's', max: 2 },
  { label: '2s', shell: 2, subshell: 's', max: 2 },
  { label: '2p', shell: 2, subshell: 'p', max: 6 },
  { label: '3s', shell: 3, subshell: 's', max: 2 },
  { label: '3p', shell: 3, subshell: 'p', max: 6 },
  { label: '4s', shell: 4, subshell: 's', max: 2 },
  { label: '3d', shell: 3, subshell: 'd', max: 10 },
  { label: '4p', shell: 4, subshell: 'p', max: 6 },
  { label: '5s', shell: 5, subshell: 's', max: 2 },
  { label: '4d', shell: 4, subshell: 'd', max: 10 },
  { label: '5p', shell: 5, subshell: 'p', max: 6 },
  { label: '6s', shell: 6, subshell: 's', max: 2 },
  { label: '4f', shell: 4, subshell: 'f', max: 14 },
  { label: '5d', shell: 5, subshell: 'd', max: 10 },
  { label: '6p', shell: 6, subshell: 'p', max: 6 },
  { label: '7s', shell: 7, subshell: 's', max: 2 },
  { label: '5f', shell: 5, subshell: 'f', max: 14 },
  { label: '6d', shell: 6, subshell: 'd', max: 10 },
  { label: '7p', shell: 7, subshell: 'p', max: 6 },
];

const SUPERSCRIPT_MAP: Record<string, string> = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
  '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
};

const TO_SUPERSCRIPT: Record<string, string> = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
  '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
};

export function toSuperscript(num: number): string {
  return String(num)
    .split('')
    .map((ch) => TO_SUPERSCRIPT[ch] ?? ch)
    .join('');
}

function normalizeSuperscripts(str: string): string {
  return str.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (m) => SUPERSCRIPT_MAP[m] ?? m);
}

const SUBSHELL_L: Record<ElementBlock, number> = {
  s: 0,
  p: 1,
  d: 2,
  f: 3,
};

const ORBITAL_COUNT: Record<ElementBlock, number> = {
  s: 1,
  p: 3,
  d: 5,
  f: 7,
};

function buildOrbitals(subshell: ElementBlock, electrons: number): Array<{ up: boolean; down: boolean }> {
  const count = ORBITAL_COUNT[subshell];
  const orbitals = Array.from({ length: count }, () => ({ up: false, down: false }));
  // Hund's rule: fill spin-up first across all degenerate orbitals, then pair spin-down
  for (let i = 0; i < Math.min(electrons, count); i++) {
    orbitals[i].up = true;
  }
  for (let i = count; i < Math.min(electrons, count * 2); i++) {
    orbitals[i - count].down = true;
  }
  return orbitals;
}

export function parseBaseSubshells(electronConfig: string): Map<string, number> {
  let expanded = electronConfig.trim();
  for (const [core, expansion] of Object.entries(NOBLE_CORES)) {
    if (expanded.startsWith(core)) {
      expanded = expanded.replace(core, expansion).trim();
      break;
    }
  }
  const normalized = normalizeSuperscripts(expanded);
  const map = new Map<string, number>();
  const tokens = normalized.split(/\s+/).filter(Boolean);

  for (const token of tokens) {
    const match = token.match(/^([1-7][spdf])([0-9]+)$/);
    if (match) {
      map.set(match[1], parseInt(match[2], 10));
    }
  }
  return map;
}

export function analyzeAtom(element: ElementData, charge = 0): AtomicAnalysis {
  const counts = parseBaseSubshells(element.electronConfig);

  // Apply ion charge accurately:
  // Cations (+): remove from highest principal quantum number n first, and highest l within same n (e.g. 4s before 3d!)
  if (charge > 0) {
    let toRemove = charge;
    const removalOrder = [...AUFBAU_ORDER].sort((a, b) => {
      if (b.shell !== a.shell) return b.shell - a.shell;
      return SUBSHELL_L[b.subshell] - SUBSHELL_L[a.subshell];
    });
    for (const slot of removalOrder) {
      if (toRemove <= 0) break;
      const curr = counts.get(slot.label) ?? 0;
      if (curr > 0) {
        const take = Math.min(curr, toRemove);
        const rem = curr - take;
        if (rem === 0) counts.delete(slot.label);
        else counts.set(slot.label, rem);
        toRemove -= take;
      }
    }
  } else if (charge < 0) {
    // Anions (-): add electrons following Aufbau order
    let toAdd = Math.abs(charge);
    for (const slot of AUFBAU_ORDER) {
      if (toAdd <= 0) break;
      const curr = counts.get(slot.label) ?? 0;
      if (curr < slot.max) {
        const add = Math.min(slot.max - curr, toAdd);
        counts.set(slot.label, curr + add);
        toAdd -= add;
      }
    }
  }

  const subshellsAufbau: SubshellEntry[] = [];
  for (const slot of AUFBAU_ORDER) {
    const electrons = counts.get(slot.label) ?? 0;
    if (electrons > 0) {
      subshellsAufbau.push({
        shell: slot.shell,
        subshell: slot.subshell,
        label: slot.label,
        electrons,
        maxElectrons: slot.max,
        orbitalCount: ORBITAL_COUNT[slot.subshell],
        orbitals: buildOrbitals(slot.subshell, electrons),
      });
    }
  }

  const subshellsByShell = [...subshellsAufbau].sort((a, b) => {
    if (a.shell !== b.shell) return a.shell - b.shell;
    return SUBSHELL_L[a.subshell] - SUBSHELL_L[b.subshell];
  });

  const maxShell = subshellsByShell.reduce((acc, s) => Math.max(acc, s.shell), 0);
  const shells = Array.from({ length: maxShell }, (_, idx) => {
    const n = idx + 1;
    return subshellsByShell
      .filter((s) => s.shell === n)
      .reduce((sum, s) => sum + s.electrons, 0);
  });

  const totalElectrons = shells.reduce((sum, v) => sum + v, 0);

  let unpairedElectrons = 0;
  for (const s of subshellsAufbau) {
    for (const orb of s.orbitals) {
      if (orb.up && !orb.down) unpairedElectrons++;
    }
  }

  // Valence electrons: outermost principal shell electrons (s + p of maxShell, or outer shell count)
  const valenceElectrons = maxShell > 0 ? shells[maxShell - 1] : 0;

  // Differentiating / last-added electron in Aufbau order
  let lastElectron: QuantumNumbers | null = null;
  if (subshellsAufbau.length > 0) {
    const lastSub = subshellsAufbau[subshellsAufbau.length - 1];
    const l = SUBSHELL_L[lastSub.subshell];
    const count = lastSub.orbitalCount;
    const eIdx = lastSub.electrons - 1; // 0-indexed
    const orbIdx = eIdx < count ? eIdx : eIdx - count;
    const ml = -l + orbIdx;
    const ms: '+1/2' | '-1/2' = eIdx < count ? '+1/2' : '-1/2';
    lastElectron = {
      n: lastSub.shell,
      l,
      lSymbol: lastSub.subshell,
      ml,
      ms,
      subshellLabel: `${lastSub.label}${toSuperscript(lastSub.electrons)}`,
    };
  }

  const fullConfig =
    subshellsByShell.length > 0
      ? subshellsByShell.map((s) => `${s.label}${toSuperscript(s.electrons)}`).join(' ')
      : '—';

  const condensedConfig = buildCondensedConfig(subshellsByShell, totalElectrons);

  return {
    totalElectrons,
    charge,
    subshellsAufbau,
    subshellsByShell,
    shells,
    valenceElectrons,
    unpairedElectrons,
    isParamagnetic: unpairedElectrons > 0,
    condensedConfig,
    fullConfig,
    lastElectron,
  };
}

function buildCondensedConfig(subshellsByShell: SubshellEntry[], totalElectrons: number): string {
  if (totalElectrons === 0) return 'بدون الکترون';
  const cores: Array<{ symbol: string; z: number; maxShell: number }> = [
    { symbol: '[Rn]', z: 86, maxShell: 6 },
    { symbol: '[Xe]', z: 54, maxShell: 5 },
    { symbol: '[Kr]', z: 36, maxShell: 4 },
    { symbol: '[Ar]', z: 18, maxShell: 3 },
    { symbol: '[Ne]', z: 10, maxShell: 2 },
    { symbol: '[He]', z: 2, maxShell: 1 },
  ];

  // Pick the largest noble-gas core strictly smaller than totalElectrons (or equal if noble gas ion)
  for (const core of cores) {
    if (totalElectrons > core.z) {
      const coreEntries = parseBaseSubshells(core.symbol);
      const matchesCore = Array.from(coreEntries.entries()).every(([label, count]) => {
        const found = subshellsByShell.find((s) => s.label === label);
        return found && found.electrons === count;
      });
      if (matchesCore) {
        const rest = subshellsByShell
          .filter((s) => {
            const c = coreEntries.get(s.label);
            return c === undefined || c !== s.electrons;
          })
          .map((s) => `${s.label}${toSuperscript(s.electrons)}`);
        return rest.length > 0 ? `${core.symbol} ${rest.join(' ')}` : core.symbol;
      }
    }
  }

  return subshellsByShell.map((s) => `${s.label}${toSuperscript(s.electrons)}`).join(' ');
}

export function getStateAtTemperature(el: ElementData, tempKelvin: number): MatterState {
  if (el.meltingPoint === null && el.boilingPoint === null) return el.standardState;
  const mp = el.meltingPoint;
  const bp = el.boilingPoint;
  if (bp !== null && tempKelvin >= bp) return 'gas';
  if (mp !== null && tempKelvin >= mp) return 'liquid';
  if (mp !== null && tempKelvin < mp) return 'solid';
  return el.standardState;
}

export function formatKelvinAndCelsius(k: number | null): string {
  if (k === null) return 'نامشخص';
  const c = k - 273.15;
  return `${k.toFixed(1).replace(/\.0$/, '')} K (${c.toFixed(1).replace(/\.0$/, '')} °C)`;
}

export function formatIonSymbol(symbol: string, charge: number): string {
  if (charge === 0) return symbol;
  if (charge === 1) return `${symbol}⁺`;
  if (charge === -1) return `${symbol}⁻`;
  if (charge > 1) return `${symbol}${toSuperscript(charge)}⁺`;
  return `${symbol}${toSuperscript(Math.abs(charge))}⁻`;
}

export function formatConfigToken(token: string): { base: string; exp: string } {
  const normalized = normalizeSuperscripts(token);
  const match = normalized.match(/^(.+?)([0-9]+)$/);
  if (!match) return { base: token, exp: '' };
  return { base: match[1], exp: match[2] };
}

export const SHELL_NAMES = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];
