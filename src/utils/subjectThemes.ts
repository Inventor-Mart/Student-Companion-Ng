import {
  Atom,
  BookOpen,
  Briefcase,
  Calculator,
  Cpu,
  Dna,
  FlaskConical,
  Globe2,
  HeartPulse,
  Landmark,
  Layers,
  Palette,
  Scale,
  Scissors,
  Smartphone,
  Sparkles,
  Sprout,
  Sun,
  Utensils,
  Wheat,
  Wrench,
  type LucideIcon
} from 'lucide-react';

export interface SubjectVisualTheme {
  id: string;
  category: string;
  icon: LucideIcon;
  cardGradient: string;
  borderClass: string;
  hoverBorderClass: string;
  iconBgClass: string;
  iconTextClass: string;
  accentTextClass: string;
  progressBarClass: string;
  glowClass: string;
}

const THEME_PRESETS: Record<string, Omit<SubjectVisualTheme, 'id'>> = {
  cobalt: {
    category: 'Mathematics',
    icon: Calculator,
    cardGradient: 'from-blue-600/25 via-indigo-950/60 to-slate-900/95',
    borderClass: 'border-blue-500/40',
    hoverBorderClass: 'hover:border-blue-400/80',
    iconBgClass: 'bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-950/60',
    iconTextClass: 'text-white',
    accentTextClass: 'text-sky-300',
    progressBarClass: 'from-sky-400 to-blue-500',
    glowClass: 'bg-blue-500/15'
  },
  rose: {
    category: 'Languages',
    icon: BookOpen,
    cardGradient: 'from-rose-600/25 via-pink-950/55 to-slate-900/95',
    borderClass: 'border-rose-500/40',
    hoverBorderClass: 'hover:border-rose-400/80',
    iconBgClass: 'bg-gradient-to-br from-rose-500 to-pink-600 shadow-lg shadow-rose-950/60',
    iconTextClass: 'text-white',
    accentTextClass: 'text-rose-300',
    progressBarClass: 'from-rose-400 to-pink-500',
    glowClass: 'bg-rose-500/15'
  },
  teal: {
    category: 'Physical Science',
    icon: FlaskConical,
    cardGradient: 'from-teal-500/25 via-cyan-950/55 to-slate-900/95',
    borderClass: 'border-teal-400/40',
    hoverBorderClass: 'hover:border-teal-300/80',
    iconBgClass: 'bg-gradient-to-br from-teal-400 to-cyan-600 shadow-lg shadow-teal-950/60',
    iconTextClass: 'text-slate-950',
    accentTextClass: 'text-teal-300',
    progressBarClass: 'from-teal-300 to-cyan-500',
    glowClass: 'bg-teal-400/15'
  },
  emerald: {
    category: 'Life & Agric',
    icon: Sprout,
    cardGradient: 'from-emerald-500/25 via-green-950/55 to-slate-900/95',
    borderClass: 'border-emerald-500/40',
    hoverBorderClass: 'hover:border-emerald-400/80',
    iconBgClass: 'bg-gradient-to-br from-emerald-400 to-green-600 shadow-lg shadow-emerald-950/60',
    iconTextClass: 'text-slate-950',
    accentTextClass: 'text-emerald-300',
    progressBarClass: 'from-emerald-400 to-lime-400',
    glowClass: 'bg-emerald-500/15'
  },
  violet: {
    category: 'Computing & Tech',
    icon: Cpu,
    cardGradient: 'from-violet-600/25 via-purple-950/55 to-slate-900/95',
    borderClass: 'border-violet-500/40',
    hoverBorderClass: 'hover:border-violet-400/80',
    iconBgClass: 'bg-gradient-to-br from-violet-500 to-purple-600 shadow-lg shadow-violet-950/60',
    iconTextClass: 'text-white',
    accentTextClass: 'text-violet-300',
    progressBarClass: 'from-violet-400 to-fuchsia-500',
    glowClass: 'bg-violet-500/15'
  },
  amber: {
    category: 'Commerce & Civic',
    icon: Briefcase,
    cardGradient: 'from-amber-500/25 via-orange-950/55 to-slate-900/95',
    borderClass: 'border-amber-500/40',
    hoverBorderClass: 'hover:border-amber-400/80',
    iconBgClass: 'bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-950/60',
    iconTextClass: 'text-slate-950',
    accentTextClass: 'text-amber-300',
    progressBarClass: 'from-amber-400 to-orange-500',
    glowClass: 'bg-amber-500/15'
  },
  cyan: {
    category: 'Physics & Earth',
    icon: Atom,
    cardGradient: 'from-cyan-500/25 via-sky-950/55 to-slate-900/95',
    borderClass: 'border-cyan-500/40',
    hoverBorderClass: 'hover:border-cyan-400/80',
    iconBgClass: 'bg-gradient-to-br from-cyan-400 to-sky-600 shadow-lg shadow-cyan-950/60',
    iconTextClass: 'text-slate-950',
    accentTextClass: 'text-cyan-300',
    progressBarClass: 'from-cyan-400 to-sky-500',
    glowClass: 'bg-cyan-500/15'
  },
  fuchsia: {
    category: 'Arts & Culture',
    icon: Palette,
    cardGradient: 'from-fuchsia-600/25 via-purple-950/55 to-slate-900/95',
    borderClass: 'border-fuchsia-500/40',
    hoverBorderClass: 'hover:border-fuchsia-400/80',
    iconBgClass: 'bg-gradient-to-br from-fuchsia-500 to-rose-500 shadow-lg shadow-fuchsia-950/60',
    iconTextClass: 'text-white',
    accentTextClass: 'text-fuchsia-300',
    progressBarClass: 'from-fuchsia-400 to-rose-400',
    glowClass: 'bg-fuchsia-500/15'
  }
};

const PRESET_KEYS = Object.keys(THEME_PRESETS);

export function getSubjectVisualTheme(subjectName: string): SubjectVisualTheme {
  const key = subjectName.toLowerCase();

  if (key.includes('further math')) {
    return { id: 'cobalt', ...THEME_PRESETS.cobalt, icon: Layers };
  }
  if (key.includes('math')) {
    return { id: 'cobalt', ...THEME_PRESETS.cobalt, icon: Calculator };
  }
  if (key.includes('english') || key.includes('literature')) {
    return { id: 'rose', ...THEME_PRESETS.rose, icon: BookOpen };
  }
  if (key.includes('physics')) {
    return { id: 'cyan', ...THEME_PRESETS.cyan, icon: Atom };
  }
  if (key.includes('chemistry')) {
    return { id: 'teal', ...THEME_PRESETS.teal, icon: FlaskConical };
  }
  if (key.includes('basic science')) {
    return { id: 'teal', ...THEME_PRESETS.teal, icon: Atom };
  }
  if (key.includes('biology')) {
    return { id: 'emerald', ...THEME_PRESETS.emerald, icon: Dna };
  }
  if (key.includes('livestock')) {
    return { id: 'amber', ...THEME_PRESETS.amber, category: '2025 NERDC Trade', icon: Wheat };
  }
  if (key.includes('horticulture') || key.includes('crop production')) {
    return { id: 'emerald', ...THEME_PRESETS.emerald, category: '2025 NERDC Trade', icon: Sprout };
  }
  if (key.includes('agric')) {
    return { id: 'emerald', ...THEME_PRESETS.emerald, icon: Sprout };
  }
  if (key.includes('digital tech')) {
    return { id: 'violet', ...THEME_PRESETS.violet, category: '2025 NERDC Core', icon: Cpu };
  }
  if (key.includes('gsm') || key.includes('computer hardware')) {
    return { id: 'cyan', ...THEME_PRESETS.cyan, category: '2025 NERDC Trade', icon: Smartphone };
  }
  if (key.includes('solar')) {
    return { id: 'amber', ...THEME_PRESETS.amber, category: '2025 NERDC Trade', icon: Sun };
  }
  if (key.includes('fashion') || key.includes('garment')) {
    return { id: 'rose', ...THEME_PRESETS.rose, category: '2025 NERDC Trade', icon: Scissors };
  }
  if (key.includes('beauty') || key.includes('cosmetology')) {
    return { id: 'fuchsia', ...THEME_PRESETS.fuchsia, category: '2025 NERDC Trade', icon: Sparkles };
  }
  if (key.includes('computer') || key.includes('data processing')) {
    return { id: 'violet', ...THEME_PRESETS.violet, icon: Cpu };
  }
  if (key.includes('basic tech')) {
    return { id: 'cyan', ...THEME_PRESETS.cyan, icon: Wrench };
  }
  if (key.includes('citizenship and heritage') || key.includes('(chs)')) {
    return { id: 'amber', ...THEME_PRESETS.amber, category: '2025 NERDC Core', icon: Landmark };
  }
  if (key.includes('social and citizenship')) {
    return { id: 'teal', ...THEME_PRESETS.teal, category: '2025 NERDC Core', icon: Globe2 };
  }
  if (key.includes('civic') || key.includes('government')) {
    return { id: 'amber', ...THEME_PRESETS.amber, icon: Scale };
  }
  if (key.includes('history')) {
    return { id: 'amber', ...THEME_PRESETS.amber, icon: Landmark };
  }
  if (key.includes('social studies') || key.includes('geography')) {
    return { id: 'cyan', ...THEME_PRESETS.cyan, icon: Globe2 };
  }
  if (key.includes('physical') || key.includes('phe') || key.includes('health')) {
    return { id: 'emerald', ...THEME_PRESETS.emerald, icon: HeartPulse };
  }
  if (key.includes('home economics')) {
    return { id: 'fuchsia', ...THEME_PRESETS.fuchsia, icon: Utensils };
  }
  if (key.includes('creative') || key.includes('cca')) {
    return { id: 'fuchsia', ...THEME_PRESETS.fuchsia, icon: Palette };
  }
  if (key.includes('christian') || key.includes('islamic') || key.includes('religious')) {
    return { id: 'violet', ...THEME_PRESETS.violet, icon: Sparkles };
  }
  if (key.includes('business') || key.includes('commerce') || key.includes('economics') || key.includes('accounting')) {
    return { id: 'amber', ...THEME_PRESETS.amber, icon: Briefcase };
  }

  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  const fallbackKey = PRESET_KEYS[hash % PRESET_KEYS.length];
  return { id: fallbackKey, ...THEME_PRESETS[fallbackKey] };
}
