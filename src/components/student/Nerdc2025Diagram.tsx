import React, { useState } from 'react';
import {
  Thermometer,
  HeartPulse,
  Landmark,
  Cpu,
  Sun,
  Smartphone,
  Scissors,
  Sparkles,
  Sprout,
  Info,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { playSound } from '../../utils/audioSynthesis';

export type Nerdc2025DiagramType =
  | 'livestock-brooder-zones'
  | 'livestock-ruminant-stomach'
  | 'chs-heritage-timeline'
  | 'digital-tech-logic-flow'
  | 'solar-pv-offgrid-wiring'
  | 'gsm-pcb-diagnostics'
  | 'fashion-pattern-seam'
  | 'beauty-salon-sterilization'
  | 'horticulture-drip-graft';

interface Nerdc2025DiagramProps {
  type: Nerdc2025DiagramType;
}

export const Nerdc2025Diagram: React.FC<Nerdc2025DiagramProps> = ({ type }) => {
  const [brooderState, setBrooderState] = useState<'cold' | 'optimal' | 'hot'>('optimal');
  const [ruminantChamber, setRuminantChamber] = useState<'rumen' | 'reticulum' | 'omasum' | 'abomasum'>('rumen');
  const [chsEra, setChsEra] = useState<'precolonial' | 'colonial' | 'republic'>('precolonial');
  const [digitalMode, setDigitalMode] = useState<'flowchart' | 'cpu' | 'network'>('flowchart');
  const [solarLoad, setSolarLoad] = useState<'day' | 'night'>('day');
  const [gsmRail, setGsmRail] = useState<'charging' | 'display' | 'esd'>('charging');
  const [seamType, setSeamType] = useState<'plain' | 'french'>('plain');
  const [salonStep, setSalonStep] = useState<'wash' | 'sterilize' | 'hair'>('sterilize');
  const [hortMode, setHortMode] = useState<'drip' | 'graft'>('drip');

  switch (type) {
    // ----------------------------------------------------
    // 1. LIVESTOCK: BROODER THERMAL ZONES & CHICK SPREAD
    // ----------------------------------------------------
    case 'livestock-brooder-zones': {
      const config = {
        cold: {
          label: 'Too Cold (< 29°C)',
          statusText: 'ALERT · Huddling & Chilling Risk',
          statusColor: '#38bdf8',
          temp: '26.5°C',
          advice: 'Chicks cluster directly under the heat source and chirp loudly. Lower brooder lamp height and seal wall draughts.',
          chicks: [
            [295, 115], [308, 120], [282, 125], [300, 132], [315, 130],
            [288, 138], [304, 142], [276, 118], [318, 118], [298, 108]
          ]
        },
        optimal: {
          label: 'Optimal (32–35°C)',
          statusText: 'NOMINAL · Even Chick Spread',
          statusColor: '#22c55e',
          temp: '33.5°C',
          advice: 'Chicks spread evenly across feeders and drinkers with soft chirping. Ideal comfort for Week 1 growth.',
          chicks: [
            [190, 90], [250, 165], [350, 95], [410, 155], [220, 145],
            [380, 140], [280, 175], [320, 85], [175, 135], [425, 110]
          ]
        },
        hot: {
          label: 'Too Hot (> 38°C)',
          statusText: 'WARNING · Panting at Outer Ring',
          statusColor: '#f97316',
          temp: '39.8°C',
          advice: 'Chicks press against the outer guard ring, spread wings, and pant. Raise heat lamp and open upper ventilation.',
          chicks: [
            [155, 105], [160, 155], [205, 192], [295, 200], [390, 192],
            [442, 155], [440, 102], [385, 65], [295, 60], [200, 68]
          ]
        }
      }[brooderState];

      return (
        <div className="my-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <Thermometer className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Poultry Brooder Guard: Chick Distribution & Temperature Check</span>
            </div>
            <span className="text-[11px] text-slate-400">
              Livestock Farming · Poultry Management
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
            {(['cold', 'optimal', 'hot'] as const).map(mode => (
              <button
                key={mode}
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  setBrooderState(mode);
                }}
                className={`flex-1 min-w-[110px] min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  brooderState === mode
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {mode === 'cold' ? 'Too Cold (<29°C)' : mode === 'optimal' ? 'Optimal (33°C)' : 'Too Hot (>38°C)'}
              </button>
            ))}
          </div>

          <div className="w-full overflow-x-auto">
            <svg viewBox="0 0 600 250" className="w-full max-w-2xl mx-auto min-w-[440px] font-sans">
              {/* Brooder Ring Floor (Deep Litter Wood Shavings) */}
              <ellipse cx="300" cy="130" rx="165" ry="90" fill="#451a03" stroke="#d97706" strokeWidth="3" />
              <ellipse cx="300" cy="130" rx="150" ry="78" fill="#292524" stroke="#78350f" strokeDasharray="5 4" strokeWidth="1.5" />

              {/* Central Infrared Heat Hover */}
              <circle cx="300" cy="128" r="28" fill={brooderState === 'hot' ? '#ef4444' : '#f59e0b'} fillOpacity="0.22" stroke="#fbbf24" strokeWidth="2" />
              <circle cx="300" cy="128" r="9" fill="#fbbf24" />
              <text x="300" y="102" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="bold">HEAT LAMP</text>

              {/* Feeders & Bell Drinkers */}
              <rect x="200" y="108" width="26" height="10" rx="3" fill="#0ea5e9" />
              <text x="213" y="103" textAnchor="middle" fill="#7dd3fc" fontSize="8">Drinker</text>
              <rect x="372" y="108" width="32" height="10" rx="3" fill="#22c55e" />
              <text x="388" y="103" textAnchor="middle" fill="#86efac" fontSize="8">Feeder</text>

              {/* Chicks */}
              {config.chicks.map(([cx, cy], idx) => (
                <g key={idx}>
                  <circle cx={cx} cy={cy} r="6.5" fill="#facc15" stroke="#854d0e" strokeWidth="1.2" />
                  <circle cx={cx + 3} cy={cy - 2} r="1.3" fill="#0f172a" />
                </g>
              ))}

              {/* Status Readout Box */}
              <rect x="18" y="14" width="175" height="46" rx="8" fill="#0f172a" stroke={config.statusColor} strokeWidth="1.5" />
              <text x="28" y="33" fill={config.statusColor} fontSize="10" fontWeight="bold">{config.statusText}</text>
              <text x="28" y="49" fill="#e2e8f0" fontSize="12" fontWeight="bold" className="tabular-nums">Pen Temp: {config.temp}</text>

              {/* Legend */}
              <text x="300" y="238" textAnchor="middle" fill="#94a3b8" fontSize="10">
                Deep Litter Layer: 8–10 cm dry wood shavings (avoid sawdust) · Guard height: 45 cm
              </text>
            </svg>
          </div>

          <div className="flex items-start gap-2 text-xs text-slate-200 bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            {brooderState === 'optimal' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            )}
            <span>
              <strong className="text-white">{config.label}:</strong> {config.advice}
            </span>
          </div>
        </div>
      );
    }

    // ----------------------------------------------------
    // 2. LIVESTOCK: 4-CHAMBER RUMINANT STOMACH EXPLORER
    // ----------------------------------------------------
    case 'livestock-ruminant-stomach': {
      const chambers = {
        rumen: {
          title: '1. Rumen (Paunch — ~80% Volume)',
          ph: 'pH 6.0 – 6.8',
          role: 'Primary microbial fermentation vat. Billions of anaerobic bacteria and protozoa digest fibrous cellulose into Volatile Fatty Acids (VFAs) and synthesize B-vitamins.',
          color: '#10b981'
        },
        reticulum: {
          title: '2. Reticulum (Honeycomb — ~5% Volume)',
          ph: 'pH 6.2 – 6.8',
          role: 'Inner wall resembles a honeycomb. Regulates cud regurgitation for chewing and traps accidental nails or wire (hardware disease prevention).',
          color: '#f59e0b'
        },
        omasum: {
          title: '3. Omasum (Manyplies / Book — ~8% Volume)',
          ph: 'pH 5.5 – 6.0',
          role: 'Contains muscular leaf-like folds that squeeze and absorb water, bicarbonate, and residual fatty acids before enzymatic digestion.',
          color: '#38bdf8'
        },
        abomasum: {
          title: '4. Abomasum (True Stomach — ~7% Volume)',
          ph: 'pH 2.0 – 3.0',
          role: 'Secretes hydrochloric acid (HCl) and pepsin enzyme to digest microbial protein and feed protein, mirroring a monogastric stomach.',
          color: '#f43f5e'
        }
      }[ruminantChamber];

      return (
        <div className="my-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <HeartPulse className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Ruminant 4-Chamber Stomach Anatomy (Cattle, Sheep & Goats)</span>
            </div>
            <span className="text-[11px] text-slate-400">
              Digestive Physiology · Polygastric System
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
            {(['rumen', 'reticulum', 'omasum', 'abomasum'] as const).map(c => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  setRuminantChamber(c);
                }}
                className={`flex-1 min-w-[95px] min-h-[40px] px-2.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  ruminantChamber === c
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="w-full overflow-x-auto">
            <svg viewBox="0 0 600 220" className="w-full max-w-2xl mx-auto min-w-[440px] font-sans">
              {/* Esophagus entry */}
              <path d="M 35 65 L 125 65" stroke="#94a3b8" strokeWidth="14" strokeLinecap="round" />
              <text x="55" y="48" fill="#cbd5e1" fontSize="10" fontWeight="bold">Oesophagus</text>

              {/* Rumen */}
              <ellipse
                cx="225" cy="105" rx="95" ry="68"
                fill={ruminantChamber === 'rumen' ? '#065f46' : '#1e293b'}
                stroke={ruminantChamber === 'rumen' ? '#34d399' : '#475569'}
                strokeWidth={ruminantChamber === 'rumen' ? '3' : '1.5'}
              />
              <text x="225" y="100" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="bold">RUMEN</text>
              <text x="225" y="118" textAnchor="middle" fill="#a7f3d0" fontSize="10">Fermentation Vat (~80%)</text>

              {/* Reticulum */}
              <circle
                cx="130" cy="135" r="36"
                fill={ruminantChamber === 'reticulum' ? '#78350f' : '#1e293b'}
                stroke={ruminantChamber === 'reticulum' ? '#fbbf24' : '#475569'}
                strokeWidth={ruminantChamber === 'reticulum' ? '3' : '1.5'}
              />
              <text x="130" y="132" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">RETICULUM</text>
              <text x="130" y="146" textAnchor="middle" fill="#fde68a" fontSize="9">Honeycomb</text>

              {/* Omasum */}
              <circle
                cx="365" cy="95" r="40"
                fill={ruminantChamber === 'omasum' ? '#0c4a6e' : '#1e293b'}
                stroke={ruminantChamber === 'omasum' ? '#38bdf8' : '#475569'}
                strokeWidth={ruminantChamber === 'omasum' ? '3' : '1.5'}
              />
              <text x="365" y="92" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">OMASUM</text>
              <text x="365" y="106" textAnchor="middle" fill="#bae6fd" fontSize="9">Water Absorption</text>

              {/* Abomasum */}
              <path
                d="M 385 130 Q 430 190 505 150 Q 520 120 455 100 Z"
                fill={ruminantChamber === 'abomasum' ? '#881337' : '#1e293b'}
                stroke={ruminantChamber === 'abomasum' ? '#fb7185' : '#475569'}
                strokeWidth={ruminantChamber === 'abomasum' ? '3' : '1.5'}
              />
              <text x="455" y="140" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">ABOMASUM</text>
              <text x="455" y="154" textAnchor="middle" fill="#fecdd3" fontSize="9">True Stomach</text>

              {/* Exit to Duodenum */}
              <path d="M 505 142 L 568 142" stroke="#94a3b8" strokeWidth="10" strokeLinecap="round" />
              <text x="538" y="128" textAnchor="middle" fill="#cbd5e1" fontSize="9">Small Intestine</text>

              {/* Flow Arrows */}
              <path d="M 162 128 L 180 120" stroke="#fbbf24" strokeWidth="2" />
              <path d="M 312 96 L 325 96" stroke="#38bdf8" strokeWidth="2" />
            </svg>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-white">{chambers.title}</span>
              <span className="font-mono font-semibold text-emerald-300 tabular-nums">{chambers.ph}</span>
            </div>
            <p className="text-slate-300 leading-relaxed">{chambers.role}</p>
          </div>
        </div>
      );
    }

    // ----------------------------------------------------
    // 3. CHS: NIGERIAN HERITAGE & CONSTITUTIONAL TIMELINE
    // ----------------------------------------------------
    case 'chs-heritage-timeline': {
      const stages = {
        precolonial: {
          title: 'Pre-Colonial Civilizations (500 BC – 1897 AD)',
          nodes: [
            { year: '500 BC', label: 'Nok Culture', detail: 'Iron smelting & terracotta' },
            { year: '9th C', label: 'Igbo-Ukwu', detail: 'Lost-wax leaded bronzes' },
            { year: '12th–15th C', label: 'Ife & Benin', detail: 'Royal guilds & Oba courts' },
            { year: '1000+ Yrs', label: 'Kanem-Borno', detail: 'Trans-Saharan scholarship' }
          ],
          note: 'Indigenous Nigerian states operated sophisticated checks and balances (e.g., Oyomesi council in Oyo, Uzama nobles in Benin) long before British colonial rule.'
        },
        colonial: {
          title: 'Constitutional Milestones (1914 – 1960)',
          nodes: [
            { year: '1914', label: 'Amalgamation', detail: 'North & South unified' },
            { year: '1922', label: 'Clifford', detail: 'Elective Principle (4 seats)' },
            { year: '1954', label: 'Lyttleton', detail: 'True Federalism adopted' },
            { year: '1960', label: 'Independence', detail: 'Sovereign Nigeria' }
          ],
          note: 'The Clifford Constitution (1922) introduced elections in Lagos and Calabar, sparking Nigeria’s first political party (NNDP) led by Herbert Macaulay.'
        },
        republic: {
          title: '1999 Constitution & Chapter III Citizenship',
          nodes: [
            { year: 'Sec. 25', label: 'By Birth', detail: 'Indigenous Nigerian lineage' },
            { year: 'Sec. 26', label: 'Registration', detail: 'Marriage / diaspora ties' },
            { year: 'Sec. 27', label: 'Naturalization', detail: '15 years continuous stay' },
            { year: 'Chap. IV', label: 'Human Rights', detail: 'Life, dignity & fair hearing' }
          ],
          note: 'Chapter III defines citizenship acquisition while Chapter IV protects fundamental rights balanced by civic duties (taxation, voting, defending national unity).'
        }
      }[chsEra];

      return (
        <div className="my-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <Landmark className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Nigerian Heritage & Constitutional Evolution Explorer</span>
            </div>
            <span className="text-[11px] text-slate-400">
              Citizenship & Heritage Studies
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
            {(['precolonial', 'colonial', 'republic'] as const).map(era => (
              <button
                key={era}
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  setChsEra(era);
                }}
                className={`flex-1 min-w-[115px] min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  chsEra === era
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {era === 'precolonial' ? 'Pre-Colonial Art' : era === 'colonial' ? '1914–1960 Charters' : '1999 Constitution'}
              </button>
            ))}
          </div>

          <div className="w-full overflow-x-auto">
            <svg viewBox="0 0 600 145" className="w-full max-w-2xl mx-auto min-w-[440px] font-sans">
              <line x1="65" y1="54" x2="535" y2="54" stroke="#10b981" strokeWidth="3" />
              {stages.nodes.map((node, i) => {
                const x = 75 + i * 150;
                return (
                  <g key={node.year}>
                    <circle cx={x} cy="54" r="10" fill="#065f46" stroke="#34d399" strokeWidth="2.5" />
                    <text x={x} y="30" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="bold" className="tabular-nums">{node.year}</text>
                    <text x={x} y="84" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">{node.label}</text>
                    <text x={x} y="102" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">{node.detail}</text>
                  </g>
                );
              })}
              <text x="300" y="132" textAnchor="middle" fill="#94a3b8" fontSize="10">{stages.title}</text>
            </svg>
          </div>

          <div className="flex items-start gap-2 text-xs text-slate-200 bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>{stages.note}</span>
          </div>
        </div>
      );
    }

    // ----------------------------------------------------
    // 4. DIGITAL TECHNOLOGIES: LOGIC, CPU & NETWORK FLOW
    // ----------------------------------------------------
    case 'digital-tech-logic-flow': {
      const modeText = {
        flowchart: 'Standard ISO flowchart shapes map sequence, input/output, calculations, and conditional Yes/No decisions before coding.',
        cpu: 'The Control Unit fetches instructions from RAM while the ALU performs arithmetic and logic operations in binary (0s and 1s).',
        network: 'DNS resolves a web domain to an IP address; HTTPS/TLS encrypts traffic while SQL servers enforce primary-key integrity.'
      }[digitalMode];

      return (
        <div className="my-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <Cpu className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>Digital Technologies Architecture & Logic Explorer</span>
            </div>
            <span className="text-[11px] text-slate-400">
              Computational Thinking · Systems
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
            {(['flowchart', 'cpu', 'network'] as const).map(m => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  setDigitalMode(m);
                }}
                className={`flex-1 min-w-[110px] min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  digitalMode === m ? 'bg-cyan-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {m === 'flowchart' ? 'Flowchart Symbols' : m === 'cpu' ? 'CPU & Binary Cycle' : 'DNS & HTTPS Flow'}
              </button>
            ))}
          </div>

          <div className="w-full overflow-x-auto">
            {digitalMode === 'flowchart' && (
              <svg viewBox="0 0 600 140" className="w-full max-w-2xl mx-auto min-w-[440px] font-sans">
                {/* Oval */}
                <rect x="25" y="42" width="100" height="44" rx="22" fill="#0f172a" stroke="#22d3ee" strokeWidth="2" />
                <text x="75" y="68" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">Start / Stop</text>
                <line x1="125" y1="64" x2="160" y2="64" stroke="#64748b" strokeWidth="2" />

                {/* Parallelogram */}
                <polygon points="175,42 275,42 260,86 160,86" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
                <text x="218" y="68" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">Input / Output</text>
                <line x1="270" y1="64" x2="305" y2="64" stroke="#64748b" strokeWidth="2" />

                {/* Rectangle */}
                <rect x="305" y="42" width="110" height="44" rx="4" fill="#0f172a" stroke="#34d399" strokeWidth="2" />
                <text x="360" y="68" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">Process (Math)</text>
                <line x1="415" y1="64" x2="450" y2="64" stroke="#64748b" strokeWidth="2" />

                {/* Diamond */}
                <polygon points="510,28 570,64 510,100 450,64" fill="#0f172a" stroke="#fbbf24" strokeWidth="2" />
                <text x="510" y="67" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="bold">Decision?</text>
                <text x="510" y="124" textAnchor="middle" fill="#94a3b8" fontSize="9.5">Yes / No Branching</text>
              </svg>
            )}

            {digitalMode === 'cpu' && (
              <svg viewBox="0 0 600 140" className="w-full max-w-2xl mx-auto min-w-[440px] font-sans">
                <rect x="25" y="38" width="115" height="60" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
                <text x="82" y="64" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">Input Data</text>
                <text x="82" y="81" textAnchor="middle" fill="#7dd3fc" fontSize="9.5">ASCII -&gt; Binary</text>

                <line x1="140" y1="68" x2="180" y2="68" stroke="#22d3ee" strokeWidth="2.5" />

                <rect x="180" y="24" width="230" height="88" rx="10" fill="#1e293b" stroke="#22d3ee" strokeWidth="2" />
                <text x="295" y="44" textAnchor="middle" fill="#67e8f9" fontSize="10.5" fontWeight="bold">CPU (Fetch - Decode - Execute)</text>
                <rect x="195" y="54" width="92" height="44" rx="6" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
                <text x="241" y="75" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">ALU</text>
                <text x="241" y="89" textAnchor="middle" fill="#a7f3d0" fontSize="8.5">+ / - / Logic</text>
                <rect x="303" y="54" width="92" height="44" rx="6" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.5" />
                <text x="349" y="75" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">Control Unit</text>
                <text x="349" y="89" textAnchor="middle" fill="#fde68a" fontSize="8.5">Instruction Flow</text>

                <line x1="410" y1="68" x2="450" y2="68" stroke="#22d3ee" strokeWidth="2.5" />

                <rect x="450" y="38" width="125" height="60" rx="8" fill="#0f172a" stroke="#34d399" strokeWidth="2" />
                <text x="512" y="64" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">RAM / Storage</text>
                <text x="512" y="81" textAnchor="middle" fill="#86efac" fontSize="9.5">1 Byte = 8 Bits</text>
              </svg>
            )}

            {digitalMode === 'network' && (
              <svg viewBox="0 0 600 140" className="w-full max-w-2xl mx-auto min-w-[440px] font-sans">
                {[
                  { x: 24, t: 'Browser', s: 'Requests HTTPS', c: '#38bdf8' },
                  { x: 170, t: 'DNS Lookup', s: 'Domain -> IP', c: '#fbbf24' },
                  { x: 316, t: 'TLS Tunnel', s: 'Encrypted Packets', c: '#34d399' },
                  { x: 462, t: 'SQL Database', s: 'Primary Key Row', c: '#a78bfa' }
                ].map((box, i) => (
                  <g key={box.t}>
                    <rect x={box.x} y="38" width="114" height="62" rx="8" fill="#0f172a" stroke={box.c} strokeWidth="2" />
                    <text x={box.x + 57} y="65" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">{box.t}</text>
                    <text x={box.x + 57} y="83" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">{box.s}</text>
                    {i < 3 && <line x1={box.x + 114} y1="69" x2={box.x + 146} y2="69" stroke="#94a3b8" strokeWidth="2" />}
                  </g>
                ))}
              </svg>
            )}
          </div>

          <div className="flex items-start gap-2 text-xs text-slate-200 bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <span>{modeText}</span>
          </div>
        </div>
      );
    }

    // ----------------------------------------------------
    // 5. TRADE: SOLAR PV OFF-GRID WIRING SCHEMATIC
    // ----------------------------------------------------
    case 'solar-pv-offgrid-wiring': {
      return (
        <div className="my-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <Sun className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Off-Grid Solar PV Schematic: DC Generation to 230V AC Load</span>
            </div>
            <span className="text-[11px] text-slate-400">
              Solar PV Installation & Maintenance
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
            {(['day', 'night'] as const).map(mode => (
              <button
                key={mode}
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  setSolarLoad(mode);
                }}
                className={`flex-1 min-w-[130px] min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  solarLoad === mode ? 'bg-amber-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {mode === 'day' ? 'Peak Sun (Charging + Load)' : 'Night Mode (Battery Discharge)'}
              </button>
            ))}
          </div>

          <div className="w-full overflow-x-auto">
            <svg viewBox="0 0 620 190" className="w-full max-w-2xl mx-auto min-w-[460px] font-sans">
              {/* PV Panel */}
              <rect x="20" y="34" width="110" height="72" rx="6" fill={solarLoad === 'day' ? '#1e3a8a' : '#0f172a'} stroke="#38bdf8" strokeWidth="2" />
              <line x1="20" y1="58" x2="130" y2="58" stroke="#60a5fa" strokeWidth="1" />
              <line x1="20" y1="82" x2="130" y2="82" stroke="#60a5fa" strokeWidth="1" />
              <line x1="57" y1="34" x2="57" y2="106" stroke="#60a5fa" strokeWidth="1" />
              <line x1="93" y1="34" x2="93" y2="106" stroke="#60a5fa" strokeWidth="1" />
              <text x="75" y="122" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="bold">PV Array (DC)</text>
              <text x="75" y="135" textAnchor="middle" fill="#fbbf24" fontSize="9.5" className="tabular-nums">
                {solarLoad === 'day' ? '450W Output' : '0W (Night)'}
              </text>

              {/* DC Breaker + MPPT */}
              <line x1="130" y1="70" x2="180" y2="70" stroke={solarLoad === 'day' ? '#fbbf24' : '#475569'} strokeWidth="3" />
              <rect x="180" y="38" width="118" height="64" rx="8" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
              <text x="239" y="64" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="bold">MPPT Controller</text>
              <text x="239" y="80" textAnchor="middle" fill="#6ee7b7" fontSize="9.5">+ DC Surge Breaker</text>

              {/* Battery Bank */}
              <line x1="239" y1="102" x2="239" y2="132" stroke="#22c55e" strokeWidth="3" />
              <rect x="180" y="132" width="118" height="44" rx="6" fill="#0f172a" stroke="#22c55e" strokeWidth="2" />
              <text x="239" y="152" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="bold">24V Battery Bank</text>
              <text x="239" y="167" textAnchor="middle" fill="#86efac" fontSize="9" className="tabular-nums">
                {solarLoad === 'day' ? 'Charging (92% SoC)' : 'Discharging (Max 50% DoD)'}
              </text>

              {/* Inverter */}
              <line x1="298" y1="70" x2="352" y2="70" stroke="#38bdf8" strokeWidth="3" />
              <rect x="352" y="38" width="118" height="64" rx="8" fill="#0f172a" stroke="#a855f7" strokeWidth="2" />
              <text x="411" y="64" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="bold">Sine Inverter</text>
              <text x="411" y="80" textAnchor="middle" fill="#d8b4fe" fontSize="9.5">24V DC -&gt; 230V AC</text>

              {/* AC Load */}
              <line x1="470" y1="70" x2="508" y2="70" stroke="#f97316" strokeWidth="3" />
              <rect x="508" y="38" width="92" height="64" rx="8" fill="#0f172a" stroke="#f97316" strokeWidth="2" />
              <text x="554" y="64" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="bold">AC Loads</text>
              <text x="554" y="80" textAnchor="middle" fill="#fdba74" fontSize="9" className="tabular-nums">LED, Fans, TV</text>
            </svg>
          </div>

          <div className="flex items-start gap-2 text-xs text-slate-200 bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              {solarLoad === 'day'
                ? 'In peak Nigerian sunlight (typically 4.5–6.0 peak sun hours/day), the MPPT controller steps down higher PV string voltage into optimal battery charging current while powering daytime AC loads.'
                : 'At night, blocking diodes prevent reverse current back to the panels, while the inverter draws regulated DC from the battery bank. Keep lead-acid tubular Depth of Discharge at or below 50%.'}
            </span>
          </div>
        </div>
      );
    }

    // ----------------------------------------------------
    // 6. TRADE: GSM & PC HARDWARE DIAGNOSTICS
    // ----------------------------------------------------
    case 'gsm-pcb-diagnostics': {
      const info = {
        charging: 'VBUS (5.0V USB) enters the Charging IC and regulates 3.8V–4.2V across VBAT terminals. Zero voltage on VBUS points to a faulty Type-C/Micro-USB port or blown fuse.',
        display: 'Always disconnect the battery FPC flex BEFORE detaching or seating the LCD/OLED display connector; live hot-plugging burns the backlight coil and diode.',
        esd: 'Ground your ESD wrist strap to a clean metal mat before touching CPU, RAM, or UFS storage chips—just 100V of static human discharge can destroy CMOS gates.'
      }[gsmRail];

      return (
        <div className="my-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <Smartphone className="w-4 h-4 text-sky-400 shrink-0" />
              <span>Smartphone Motherboard & Multimeter Test Points</span>
            </div>
            <span className="text-[11px] text-slate-400">
              Computer Hardware & GSM Repairs
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
            {(['charging', 'display', 'esd'] as const).map(tab => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  setGsmRail(tab);
                }}
                className={`flex-1 min-w-[110px] min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  gsmRail === tab ? 'bg-sky-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {tab === 'charging' ? 'Charging Rail (5V)' : tab === 'display' ? 'Display & Battery Flex' : 'ESD Bench Safety'}
              </button>
            ))}
          </div>

          <div className="w-full overflow-x-auto">
            <svg viewBox="0 0 600 165" className="w-full max-w-2xl mx-auto min-w-[440px] font-sans">
              {/* Green PCB */}
              <rect x="65" y="18" width="320" height="130" rx="10" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
              {/* SoC + RAM */}
              <rect x="130" y="42" width="75" height="54" rx="4" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.5" />
              <text x="167" y="72" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">SoC / RAM</text>

              {/* PMIC / Charging IC */}
              <rect
                x="235" y="42" width="66" height="44" rx="4"
                fill={gsmRail === 'charging' ? '#78350f' : '#0f172a'}
                stroke={gsmRail === 'charging' ? '#fbbf24' : '#94a3b8'}
                strokeWidth="2"
              />
              <text x="268" y="67" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="bold">PMIC / Chg</text>

              {/* Battery Connector */}
              <rect
                x="235" y="104" width="70" height="28" rx="4"
                fill={gsmRail === 'display' ? '#881337' : '#0f172a'}
                stroke={gsmRail === 'display' ? '#fb7185' : '#94a3b8'}
                strokeWidth="2"
              />
              <text x="270" y="122" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">VBAT (3.85V)</text>

              {/* Display FPC */}
              <rect
                x="85" y="106" width="90" height="24" rx="4"
                fill={gsmRail === 'display' ? '#0c4a6e' : '#0f172a'}
                stroke={gsmRail === 'display' ? '#38bdf8' : '#94a3b8'}
                strokeWidth="2"
              />
              <text x="130" y="122" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">LCD / OLED FPC</text>

              {/* Multimeter Readout */}
              <rect x="415" y="24" width="160" height="118" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
              <text x="495" y="46" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="bold">DIGITAL MULTIMETER</text>
              <rect x="432" y="56" width="126" height="36" rx="4" fill="#1e293b" />
              <text x="495" y="79" textAnchor="middle" fill="#22c55e" fontSize="14" fontWeight="bold" className="tabular-nums">
                {gsmRail === 'charging' ? '5.02 V DC' : gsmRail === 'display' ? '0.00 V (Safe)' : '1.0 MΩ ESD'}
              </text>
              <text x="495" y="114" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">
                {gsmRail === 'charging' ? 'Mode: DC Volts (20V)' : gsmRail === 'display' ? 'Battery Disconnected' : 'Wrist Strap Grounded'}
              </text>
            </svg>
          </div>

          <div className="flex items-start gap-2 text-xs text-slate-200 bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
            <span>{info}</span>
          </div>
        </div>
      );
    }

    // ----------------------------------------------------
    // 7. TRADE: FASHION PATTERN & SEAM ALLOWANCES
    // ----------------------------------------------------
    case 'fashion-pattern-seam': {
      return (
        <div className="my-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <Scissors className="w-4 h-4 text-pink-400 shrink-0" />
              <span>Garment Seam Construction & Pattern Allowance Guide</span>
            </div>
            <span className="text-[11px] text-slate-400">
              Fashion Design & Garment Making
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
            {(['plain', 'french'] as const).map(s => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  setSeamType(s);
                }}
                className={`flex-1 min-w-[130px] min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  seamType === s ? 'bg-pink-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {s === 'plain' ? 'Plain Seam (1.5 cm Allowance)' : 'French Seam (Enclosed Raw Edge)'}
              </button>
            ))}
          </div>

          <div className="w-full overflow-x-auto">
            <svg viewBox="0 0 600 155" className="w-full max-w-2xl mx-auto min-w-[440px] font-sans">
              {/* Outer Pattern Cutting Line */}
              <rect x="75" y="22" width="220" height="110" rx="4" fill="#1e293b" stroke="#f472b6" strokeWidth="2" strokeDasharray="6 4" />
              {/* Inner Stitching Line */}
              <rect x="95" y="38" width="180" height="78" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
              <text x="185" y="74" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">Bodice Pattern Block</text>
              <text x="185" y="92" textAnchor="middle" fill="#f9a8d4" fontSize="9.5">Grainline Parallel to Selvedge</text>

              {/* Seam Allowance Label */}
              <line x1="75" y1="76" x2="95" y2="76" stroke="#fbbf24" strokeWidth="2" />
              <text x="38" y="80" textAnchor="middle" fill="#fbbf24" fontSize="9.5" fontWeight="bold" className="tabular-nums">1.5 cm</text>

              {/* Seam Detail Box */}
              <rect x="330" y="22" width="240" height="110" rx="8" fill="#0f172a" stroke="#f472b6" strokeWidth="1.5" />
              <text x="450" y="45" textAnchor="middle" fill="#f9a8d4" fontSize="11" fontWeight="bold">
                {seamType === 'plain' ? 'PLAIN SEAM PROFILE' : 'FRENCH SEAM (2 PASSES)'}
              </text>
              {seamType === 'plain' ? (
                <>
                  <line x1="365" y1="88" x2="450" y2="88" stroke="#38bdf8" strokeWidth="4" />
                  <line x1="450" y1="88" x2="535" y2="88" stroke="#f472b6" strokeWidth="4" />
                  <line x1="450" y1="62" x2="450" y2="108" stroke="#fbbf24" strokeWidth="2" strokeDasharray="3 2" />
                  <text x="450" y="120" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Right sides together -&gt; stitch -&gt; press open</text>
                </>
              ) : (
                <>
                  <rect x="412" y="64" width="76" height="28" rx="14" fill="#1e293b" stroke="#fbbf24" strokeWidth="2" />
                  <line x1="365" y1="92" x2="535" y2="92" stroke="#f472b6" strokeWidth="3" />
                  <text x="450" y="82" textAnchor="middle" fill="#fff" fontSize="9">Raw Edge Inside</text>
                  <text x="450" y="120" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Wrong sides first (0.6cm) -&gt; flip -&gt; stitch (0.9cm)</text>
                </>
              )}
            </svg>
          </div>

          <div className="flex items-start gap-2 text-xs text-slate-200 bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <Info className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
            <span>
              {seamType === 'plain'
                ? 'Always add 1.5 cm seam allowance around bodice edges before cutting Ankara or Adire fabric, and press seams flat on the ironing board after each step.'
                : 'French seams completely trap frayed raw edges inside a neat tube—perfect for sheer chiffon, silk, and unlined children’s garments.'}
            </span>
          </div>
        </div>
      );
    }

    // ----------------------------------------------------
    // 8. TRADE: BEAUTY & COSMETOLOGY STERILIZATION
    // ----------------------------------------------------
    case 'beauty-salon-sterilization': {
      const detail = {
        wash: 'Step 1 (Pre-Cleaning): Scrub combs, clippers, and brushes in warm soapy water to remove hair oil, skin cells, and gel buildup before disinfecting.',
        sterilize: 'Step 2 (Disinfection / UV Sterilization): Submerge non-electrical metal tools in EPA-registered Barbicide solution for 10 minutes or run through a UV cabinet to destroy fungi (tinea) and bacteria.',
        hair: 'African Textured Hair Anatomy: The outer overlapping cuticle layer protects the inner cortex. Water hydrates the strand while natural shea butter or coconut oil seals moisture inside.'
      }[salonStep];

      return (
        <div className="my-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <Sparkles className="w-4 h-4 text-violet-400 shrink-0" />
              <span>Salon Infection Control & Hair Cuticle Moisture Barrier</span>
            </div>
            <span className="text-[11px] text-slate-400">
              Beauty & Cosmetology
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
            {(['wash', 'sterilize', 'hair'] as const).map(step => (
              <button
                key={step}
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  setSalonStep(step);
                }}
                className={`flex-1 min-w-[110px] min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  salonStep === step ? 'bg-violet-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {step === 'wash' ? '1. Soap Scrub' : step === 'sterilize' ? '2. Barbicide / UV' : 'Hair Cuticle Seal'}
              </button>
            ))}
          </div>

          <div className="w-full overflow-x-auto">
            <svg viewBox="0 0 600 140" className="w-full max-w-2xl mx-auto min-w-[440px] font-sans">
              {[
                { id: 'wash', x: 30, t: '1. Clean Debris', s: 'Warm Water + Soap', c: '#38bdf8' },
                { id: 'sterilize', x: 225, t: '2. Disinfect / UV', s: '10 Min Contact Time', c: '#a78bfa' },
                { id: 'hair', x: 420, t: '3. Safe Styling', s: 'Sealed Moisture', c: '#34d399' }
              ].map((b, idx) => (
                <g key={b.id}>
                  <rect
                    x={b.x} y="34" width="150" height="68" rx="10"
                    fill={salonStep === b.id ? '#1e1b4b' : '#0f172a'}
                    stroke={salonStep === b.id ? b.c : '#334155'}
                    strokeWidth={salonStep === b.id ? '2.5' : '1.5'}
                  />
                  <text x={b.x + 75} y="64" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="bold">{b.t}</text>
                  <text x={b.x + 75} y="82" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">{b.s}</text>
                  {idx < 2 && <line x1={b.x + 150} y1="68" x2={b.x + 195} y2="68" stroke="#64748b" strokeWidth="2" />}
                </g>
              ))}
            </svg>
          </div>

          <div className="flex items-start gap-2 text-xs text-slate-200 bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <Info className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
            <span>{detail}</span>
          </div>
        </div>
      );
    }

    // ----------------------------------------------------
    // 9. TRADE: HORTICULTURE DRIP IRRIGATION & CLEFT GRAFTING
    // ----------------------------------------------------
    case 'horticulture-drip-graft': {
      return (
        <div className="my-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <Sprout className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Horticultural Drip Irrigation & Budding/Grafting Alignment</span>
            </div>
            <span className="text-[11px] text-slate-400">
              Horticulture & Crop Production
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
            {(['drip', 'graft'] as const).map(m => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  playSound.tileTap();
                  setHortMode(m);
                }}
                className={`flex-1 min-w-[130px] min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  hortMode === m ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {m === 'drip' ? 'Raised Bed + Drip Emitters' : 'Cleft Graft Cambium Union'}
              </button>
            ))}
          </div>

          <div className="w-full overflow-x-auto">
            {hortMode === 'drip' ? (
              <svg viewBox="0 0 600 155" className="w-full max-w-2xl mx-auto min-w-[440px] font-sans">
                {/* Water Tank */}
                <rect x="28" y="24" width="84" height="72" rx="6" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2" />
                <text x="70" y="58" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="bold">Overhead</text>
                <text x="70" y="73" textAnchor="middle" fill="#7dd3fc" fontSize="9.5">Gravity Tank</text>

                {/* Filter & Drip Tape */}
                <rect x="140" y="68" width="54" height="22" rx="4" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.5" />
                <text x="167" y="83" textAnchor="middle" fill="#fde68a" fontSize="9">Filter</text>
                <line x1="112" y1="79" x2="140" y2="79" stroke="#38bdf8" strokeWidth="3" />
                <line x1="194" y1="79" x2="555" y2="79" stroke="#0ea5e9" strokeWidth="3.5" />

                {/* Raised Soil Bed & Mulch */}
                <rect x="215" y="102" width="350" height="36" rx="6" fill="#451a03" stroke="#92400e" strokeWidth="1.5" />
                <line x1="215" y1="102" x2="565" y2="102" stroke="#a16207" strokeWidth="4" />

                {/* Seedlings + Drip Drops */}
                {[260, 350, 440, 520].map(x => (
                  <g key={x}>
                    <circle cx={x} cy="92" r="3" fill="#38bdf8" />
                    <path d={`M ${x} 102 L ${x} 64`} stroke="#22c55e" strokeWidth="2.5" />
                    <ellipse cx={x - 9} cy="68" rx="9" ry="4" fill="#4ade80" />
                    <ellipse cx={x + 9} cy="68" rx="9" ry="4" fill="#4ade80" />
                  </g>
                ))}
                <text x="390" y="125" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="bold">
                  Raised Bed + Organic Mulch (Conserves Moisture & Cuts Weeds)
                </text>
              </svg>
            ) : (
              <svg viewBox="0 0 600 155" className="w-full max-w-2xl mx-auto min-w-[440px] font-sans">
                {/* Rootstock */}
                <rect x="170" y="85" width="76" height="58" rx="4" fill="#78350f" stroke="#d97706" strokeWidth="2" />
                <text x="208" y="122" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">Rootstock</text>
                {/* Scion Wedge */}
                <polygon points="184,22 232,22 232,68 208,104 184,68" fill="#15803d" stroke="#4ade80" strokeWidth="2" />
                <text x="208" y="50" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">Scion</text>

                {/* Cambium Alignment Callout */}
                <line x1="232" y1="78" x2="310" y2="78" stroke="#fbbf24" strokeWidth="2" />
                <rect x="310" y="34" width="260" height="90" rx="8" fill="#0f172a" stroke="#4ade80" strokeWidth="1.5" />
                <text x="440" y="58" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="bold">Cambium-to-Cambium Contact</text>
                <text x="440" y="78" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">Align green cambium rings of scion & rootstock,</text>
                <text x="440" y="95" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">then wrap tightly with grafting tape to seal air</text>
                <text x="440" y="111" textAnchor="middle" fill="#fbbf24" fontSize="9.5">Used for Mango, Citrus & Avocado varieties</text>
              </svg>
            )}
          </div>

          <div className="flex items-start gap-2 text-xs text-slate-200 bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              {hortMode === 'drip'
                ? 'Drip irrigation delivers water slowly straight to crop roots, cutting evaporation losses by up to 60% and keeping foliage dry to reduce fungal blight.'
                : 'Grafting succeeds only when the vascular cambium layer of the improved scion aligns cleanly with the hardy rootstock and stays sealed against moisture loss.'}
            </span>
          </div>
        </div>
      );
    }
  }
};
