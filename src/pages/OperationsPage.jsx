import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Cpu, Factory, Layers, ShieldCheck, Store, Truck } from 'lucide-react';
import {
  LOGISTICS_PILLARS,
  MANUFACTURING_UNITS,
  SALES_CHANNELS,
  TECH_PLATFORMS,
} from '../data/lbplData';

export default function OperationsPage() {
  const [unitIdx, setUnitIdx] = useState(0);
  const [activeTech, setActiveTech] = useState(TECH_PLATFORMS[0]);

  const unit = MANUFACTURING_UNITS[unitIdx];

  return (
    <div className="pt-16 sm:pt-20">
      {/* Hero */}
      <section className="relative bg-[#0B0B0D] text-white py-16 sm:py-24 px-4 sm:px-8 lg:px-12 overflow-hidden">
        <div className="max-w-[92rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block text-[#F40009] text-xs font-black uppercase tracking-[0.3em]">
              30+ Years Manufacturing Excellence
            </span>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[0.98]">
              Operational <span className="text-[#F40009]">Excellence</span>
            </h1>
            <p className="text-gray-300 text-sm sm:text-lg leading-relaxed max-w-2xl">
              At Ludhiana Beverages Pvt. Ltd. (LBPL), operations are the foundation of our commitment to delivering quality, consistency, and reliability. Guided by Coca-Cola global standards and strengthened by local expertise, we integrate manufacturing, quality, logistics, technology, and people.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {[
                { val: '14+', label: 'Manufacturing Lines' },
                { val: '4', label: 'Strategic Units' },
                { val: '6,262', label: 'Bottles / Minute' },
                { val: '100%', label: 'Owned Fleet' },
              ].map((s) => (
                <div key={s.label} className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <p className="text-2xl font-black text-white">{s.val}</p>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src="/assets/images/ops-hero.jpeg"
                alt="LBPL Operations"
                className="w-full h-[300px] sm:h-[420px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Units Footprint */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-[92rem] mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-black uppercase tracking-[0.3em] text-[#F40009]">
              Strategically Positioned to Serve Punjab
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 uppercase tracking-tight">
              Our Manufacturing Footprint
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-2.5">
            {MANUFACTURING_UNITS.map((u, idx) => (
              <button
                key={u.id}
                type="button"
                onClick={() => setUnitIdx(idx)}
                className={`px-5 py-3 rounded-full text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                  idx === unitIdx
                    ? 'bg-slate-950 text-white shadow-lg scale-105'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Factory size={14} className={idx === unitIdx ? 'text-[#F40009]' : ''} />
                {u.shortName}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={unit.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-200"
            >
              <div className="lg:col-span-6">
                <img
                  src={unit.img}
                  alt={unit.title}
                  className="w-full h-[260px] sm:h-[360px] object-cover rounded-2xl shadow-lg"
                />
              </div>
              <div className="lg:col-span-6 space-y-4">
                <span className="text-xs font-black uppercase tracking-[0.25em] text-[#F40009]">
                  {unit.code} • {unit.stat}
                </span>
                <h3 className="text-2xl sm:text-4xl font-black text-slate-950 uppercase">{unit.title}</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{unit.desc}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                  {unit.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2 text-xs font-bold text-slate-800 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200">
                      <CheckCircle2 size={14} className="text-[#F40009] shrink-0" />
                      {h}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Kaizen & Production Maintenance */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#0E0E10] text-white">
        <div className="max-w-[92rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-black uppercase tracking-[0.3em] text-[#F40009]">
              Core Philosophy
            </span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight">
              Kaizen — Built for Consistency.{' '}
              <span className="text-[#F40009]">Designed for Growth.</span>
            </h2>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              Manufacturing excellence at LBPL is built on disciplined processes, robust quality systems, and a culture of Kaizen (Continuous Improvement). Operational reliability is sustained through preventive and predictive maintenance, equipment performance optimization, and employee-led improvement initiatives.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'Standardized manufacturing processes',
                'Robust quality assurance & food safety',
                'Preventive & predictive maintenance',
                'Real-time operational visibility',
                'Equipment performance optimization',
                'Employee-led Kaizen initiatives',
              ].map((cap) => (
                <div key={cap} className="flex items-center gap-2.5 text-sm text-gray-200 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
                  <Layers size={15} className="text-[#F40009] shrink-0" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src="/assets/images/production.jpg"
              alt="Production Operations"
              className="w-full h-[320px] sm:h-[440px] object-cover rounded-3xl border border-white/10 shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Supply Chain & Logistics */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-[92rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <img
              src="/assets/images/logistics.jpg"
              alt="LBPL Logistics Fleet"
              className="w-full h-[320px] sm:h-[460px] object-cover rounded-3xl shadow-2xl"
            />
          </div>
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-[#F40009]">
                Connecting Manufacturing to Markets
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-slate-950 uppercase tracking-tight mt-2">
                Supply Chain & Distribution
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {LOGISTICS_PILLARS.map((item) => (
                <div key={item.title} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                  <div className="flex items-center gap-2 font-black text-sm text-slate-900">
                    <Truck size={15} className="text-[#F40009] shrink-0" />
                    {item.title}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sales & Market Execution */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-slate-50 border-y border-slate-200">
        <div className="max-w-[92rem] mx-auto space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-[#F40009]">
                Sales & Market Execution
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-slate-950 uppercase tracking-tight mt-2">
                Delivering Excellence at Every Touchpoint
              </h2>
            </div>
            <div className="px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-sm">
              🏆 India Execution Cup Winner & Global Candler Cup Nominee
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SALES_CHANNELS.map((ch) => (
              <div
                key={ch.name}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#F40009]/40 hover:shadow-md transition-all space-y-2"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F40009]/10 text-[#F40009] flex items-center justify-center">
                  <Store size={18} />
                </div>
                <h3 className="text-lg font-black text-slate-950">{ch.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{ch.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise IT & Digital Ecosystem */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#0B0B0D] text-white">
        <div className="max-w-[92rem] mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-[#F40009]">
                Information Technology • Digital Capabilities
              </span>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mt-2">
                Enabling a Smarter, Connected Enterprise
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-400">
              <Cpu size={15} className="text-[#F40009]" /> 9 Enterprise Platforms Unified
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {TECH_PLATFORMS.map((tech) => {
                const active = activeTech.name === tech.name;
                return (
                  <button
                    key={tech.name}
                    type="button"
                    onClick={() => setActiveTech(tech)}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between min-h-[130px] ${
                      active
                        ? 'bg-[#F40009] border-[#F40009] text-white shadow-xl'
                        : 'bg-white/5 border-white/10 text-gray-200 hover:bg-white/10'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-white p-1.5 flex items-center justify-center">
                      <img src={tech.img} alt={tech.name} className="max-h-7 max-w-7 object-contain" />
                    </div>
                    <div className="mt-3">
                      <p className={`text-[9px] font-black uppercase tracking-wider ${active ? 'text-white/80' : 'text-gray-400'}`}>
                        {tech.category}
                      </p>
                      <h4 className="text-xs sm:text-sm font-black mt-0.5 leading-tight">{tech.name}</h4>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-3xl p-8 space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white p-2 flex items-center justify-center shrink-0">
                  <img src={activeTech.img} alt={activeTech.name} className="max-h-10 max-w-10 object-contain" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#F40009]">
                    {activeTech.category}
                  </span>
                  <h3 className="text-2xl font-black text-white">{activeTech.name}</h3>
                </div>
              </div>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{activeTech.desc}</p>
              <div className="pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-gray-400">
                <ShieldCheck size={16} className="text-emerald-400" />
                <span>Integrated across manufacturing, fleet telematics, finance, and HR operations.</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
