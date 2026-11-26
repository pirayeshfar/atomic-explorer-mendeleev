export enum ElementCategory {
  ALKALI_METAL = 'alkali-metal',
  ALKALINE_EARTH = 'alkaline-earth',
  TRANSITION_METAL = 'transition-metal',
  POST_TRANSITION_METAL = 'post-transition-metal',
  METALLOID = 'metalloid',
  NONMETAL = 'nonmetal',
  HALOGEN = 'halogen',
  NOBLE_GAS = 'noble-gas',
  LANTHANIDE = 'lanthanide',
  ACTINIDE = 'actinide',
}

export type ElementBlock = 's' | 'p' | 'd' | 'f';
export type MatterState = 'solid' | 'liquid' | 'gas';
export type TableColorMode =
  | 'category'
  | 'block'
  | 'state'
  | 'electronegativity'
  | 'ionization'
  | 'radius';

export type WorkspaceTab = 'explorer' | 'compare' | 'quiz';
export type InspectorTab = 'bohr' | 'orbitals' | 'properties';

export interface ElementData {
  atomicNumber: number;
  symbol: string;
  name: string;
  persianName: string;
  category: ElementCategory;
  electronConfig: string;
  group: number;
  period: number;
  atomicMass: number;
  block: ElementBlock;
  standardState: MatterState;
  mostStableMassNumber: number;
  electronegativity: number | null;
  ionizationEnergy: number | null; // kJ/mol (1st ionization energy)
  atomicRadius: number | null; // pm (empirical / covalent / calculated)
  meltingPoint: number | null; // Kelvin
  boilingPoint: number | null; // Kelvin
  density: number | null; // g/cm^3
  oxidationStates: number[];
  discoveryYear: number | 'باستان';
  summaryFa?: string;
}

export interface SubshellEntry {
  shell: number; // principal quantum number n (1..7)
  subshell: ElementBlock; // s, p, d, f
  label: string; // e.g. "3d"
  electrons: number;
  maxElectrons: number;
  orbitalCount: number; // 1, 3, 5, 7
  orbitals: Array<{ up: boolean; down: boolean }>;
}

export interface QuantumNumbers {
  n: number;
  l: number;
  lSymbol: string;
  ml: number;
  ms: '+1/2' | '-1/2';
  subshellLabel: string;
}

export interface AtomicAnalysis {
  totalElectrons: number;
  charge: number;
  subshellsAufbau: SubshellEntry[];
  subshellsByShell: SubshellEntry[];
  shells: number[]; // electrons in K(n=1), L(n=2), ...
  valenceElectrons: number;
  unpairedElectrons: number;
  isParamagnetic: boolean;
  condensedConfig: string;
  fullConfig: string;
  lastElectron: QuantumNumbers | null;
}
