import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Calendar, CheckCircle2, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { AWARDS_BY_YEAR, MILESTONES, PUNJAB_DISTRICTS } from '../data/lbplData';

export default function AboutPage() {
  const [selectedDistrict, setSelectedDistrict] = useState(PUNJAB_DISTRICTS[0]);
  const [selectedYearIdx, setSelectedYearIdx] = useState(0);
  const [milestoneIdx, setMilestoneIdx] = useState(MILESTONES.length - 1);

  const activeMilestone = MILESTONES[milestoneIdx];
  const activeAwardGroup = AWARDS_BY_YEAR[selectedYearIdx];

  return (
    <div className="pt-16 sm:pt-20">
      {/* Hero */}
      <section className="relative bg-[#0E0E10] text-white py-16 sm:py-24 px-4 sm:px-8 lg:px-12 overflow-hidden">
        <div className="max-w-[92rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#F40009]/10 border border-[#F40009]/30 text-xs font-black uppercase tracking-[0.25em]">
              <span className="text-[#F40009]">Est. 1994</span>
              <span className="w-1 h-1 rounded-full bg-gray-500" />
              <span className="text-gray-300">Punjab, India</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight leading-[1.02]">
              Refreshing Lives, <br />
              <span className="text-[#F40009]">One Bottle at a Time</span>
            </h1>
            <p className="text-gray-300 text-sm sm:text-lg leading-relaxed max-w-xl">
              At LBPL (Ludhiana Beverages Pvt. Ltd.), our purpose is simple yet powerful — to refresh lives and create joyful moments. As a proud Franchise Bottling Partner of The Coca-Cola Company and Coca-Cola India, we bring iconic beverages to millions across the region, driven by quality, innovation, and excellence.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src="/assets/images/about-hero.png"
                alt="LBPL Visual"
                className="w-full h-[300px] sm:h-[420px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-[92rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-black uppercase tracking-[0.3em] text-[#F40009]">What We Do</span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-slate-950">
              From Vision to Shelf <br />
              <span className="text-slate-400 italic font-light">Powered by LBPL</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We manage the manufacturing, selling, and distribution of beverages through a tech-enabled, agile, and scalable supply chain, built on the highest standards of quality and operational excellence.
            </p>
            <p className="text-slate-500 text-sm leading-relaxed">
              Every bottle we deliver reflects our commitment to consistency, safety, and customer satisfaction.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: 'Production Excellence', desc: 'Cutting-edge facilities with stringent quality control systems.' },
              { title: 'Market Execution', desc: 'Dynamic trade marketing strategies designed for maximum impact.' },
              { title: 'Route-to-Market', desc: 'Efficient distribution ensuring timely product availability.' },
              { title: 'Distribution Network', desc: 'Strong partnerships with retailers and distributors across regions.' },
            ].map((item, i) => (
              <div
                key={item.title}
                className="p-7 rounded-3xl bg-slate-50 border border-slate-200/70 hover:border-[#F40009]/40 hover:shadow-lg transition-all space-y-3"
              >
                <span className="text-xs font-black text-[#F40009] tracking-widest">0{i + 1}</span>
                <h3 className="text-xl font-black text-slate-950 uppercase">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 9-District Punjab Territory Map */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-slate-50 border-y border-slate-200">
        <div className="max-w-[92rem] mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-[#F40009]">
                Regional Territory • 8 Districts + Phagwara Tehsil
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-slate-950 uppercase tracking-tight mt-2">
                Serving Punjab&apos;s Heartland
              </h2>
            </div>
            <p className="text-sm text-slate-500 max-w-md">
              Select any district below to inspect LBPL&apos;s regional coverage map and distribution footprint.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* District Pills */}
            <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3">
              {PUNJAB_DISTRICTS.map((d) => {
                const active = selectedDistrict.name === d.name;
                return (
                  <button
                    key={d.name}
                    type="button"
                    onClick={() => setSelectedDistrict(d)}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                      active
                        ? 'bg-slate-950 border-slate-950 text-white shadow-xl scale-[1.02]'
                        : 'bg-white border-slate-200 text-slate-800 hover:border-[#F40009]/40'
                    }`}
                  >
                    <img
                      src={d.thumb}
                      alt={d.name}
                      className="w-10 h-10 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-black uppercase truncate">{d.name}</p>
                      <p className={`text-[10px] truncate ${active ? 'text-red-400' : 'text-slate-400'}`}>
                        Territory Active
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* District Map Preview */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <MapPin className="text-[#F40009]" size={20} />
                  <h3 className="text-2xl font-black text-slate-950 uppercase">{selectedDistrict.name}</h3>
                </div>
                <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                  {selectedDistrict.role}
                </span>
              </div>

              <div className="h-[260px] sm:h-[360px] flex items-center justify-center bg-slate-50 rounded-2xl p-4">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedDistrict.map}
                    src={selectedDistrict.map}
                    alt={`${selectedDistrict.name} Map`}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.03 }}
                    transition={{ duration: 0.3 }}
                    className="max-h-full max-w-full object-contain"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Milestones Timeline (1967 -> 2026) */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#0B0B0D] text-white">
        <div className="max-w-[92rem] mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-[#F40009]">
                1967 — 2026
              </span>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mt-2">
                Our <span className="text-[#F40009]">Milestones</span>
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMilestoneIdx((i) => Math.max(0, i - 1))}
                disabled={milestoneIdx === 0}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F40009] disabled:opacity-30 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Previous Milestone"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => setMilestoneIdx((i) => Math.min(MILESTONES.length - 1, i + 1))}
                disabled={milestoneIdx === MILESTONES.length - 1}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F40009] disabled:opacity-30 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Next Milestone"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Year Scrubber */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {MILESTONES.map((m, idx) => (
              <button
                key={`${m.year}-${m.title}`}
                type="button"
                onClick={() => setMilestoneIdx(idx)}
                className={`px-4 py-2 rounded-full text-xs font-black whitespace-nowrap transition-all cursor-pointer ${
                  idx === milestoneIdx
                    ? 'bg-[#F40009] text-white shadow-lg'
                    : 'bg-white/5 text-gray-400 hover:bg-white/15 hover:text-white'
                }`}
              >
                {m.year}
              </button>
            ))}
          </div>

          {/* Active Milestone Display */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeMilestone.year}-${activeMilestone.title}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="rounded-3xl bg-white/5 border border-white/10 p-8 sm:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
            >
              <div className="md:col-span-4 space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#F40009]">
                  <Calendar size={14} /> {activeMilestone.location}
                </div>
                <p className="text-6xl sm:text-7xl font-black text-white tracking-tighter">
                  {activeMilestone.year}
                </p>
              </div>
              <div className="md:col-span-8 space-y-3 border-l-0 md:border-l border-white/10 md:pl-8">
                <h3 className="text-2xl sm:text-3xl font-black uppercase">{activeMilestone.title}</h3>
                <p className="text-gray-300 text-sm sm:text-lg leading-relaxed">
                  {activeMilestone.desc}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Awards & Achievements */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-[92rem] mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-[#F40009]">
                Excellence Recognized
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-slate-950 uppercase tracking-tight mt-2">
                Our Awards & <span className="text-[#F40009]">Achievements</span>
              </h2>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {AWARDS_BY_YEAR.map((group, idx) => (
                <button
                  key={group.year}
                  type="button"
                  onClick={() => setSelectedYearIdx(idx)}
                  className={`px-4 py-2 rounded-full text-xs font-black whitespace-nowrap transition-all cursor-pointer ${
                    idx === selectedYearIdx
                      ? 'bg-slate-950 text-white shadow-md'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {group.year}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeAwardGroup.year}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {activeAwardGroup.awards.map((award) => (
                <div
                  key={award}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3.5 hover:border-[#F40009]/40 transition-colors"
                >
                  <Award className="text-[#F40009] shrink-0 mt-0.5" size={20} />
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      {activeAwardGroup.year}
                    </span>
                    <p className="text-sm font-bold text-slate-900 mt-1 leading-snug">{award}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* GPTW Showcase */}
          <div className="pt-8 border-t border-slate-100 flex flex-wrap items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-emerald-600">
                <CheckCircle2 size={14} /> Great Place to Work® Certified
              </span>
              <p className="text-sm text-slate-500">
                Recognized among India&apos;s Top 30 Best Workplaces in Manufacturing 2026 & Top 100 Mid-Size Workplaces.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <img src="/assets/logos/gptw-2026-badge.jpeg" alt="GPTW 2026" className="h-16 rounded-xl border border-slate-200" />
              <img src="/assets/logos/gptw-2025-badge.jpg" alt="GPTW 2025" className="h-16 rounded-xl border border-slate-200" />
              <img src="/assets/logos/gptw-fmcg-2025.png" alt="GPTW FMCG" className="h-16 rounded-xl border border-slate-200" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
