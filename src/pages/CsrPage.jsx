import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, CheckCircle2, ChevronDown, Heart, HeartPulse, Leaf, Trophy, Users } from 'lucide-react';
import { CSR_DATA } from '../data/lbplData';

const ICONS = [BookOpen, Trophy, Users, Leaf, HeartPulse];

export default function CsrPage() {
  const [openStoryId, setOpenStoryId] = useState(CSR_DATA.stories[0].id);

  return (
    <div className="pt-16 sm:pt-20">
      {/* Hero */}
      <section className="relative bg-[#0B0B0D] text-white py-16 sm:py-24 px-4 sm:px-8 lg:px-12 overflow-hidden">
        <div className="max-w-[92rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-black uppercase tracking-[0.2em] text-gray-300">
              <Heart size={13} className="text-[#F40009]" /> Corporate Social Responsibility
            </span>
            <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight leading-[1.02]">
              Purpose Beyond <br />
              <span className="text-[#F40009]">Business</span>
            </h1>
            <p className="text-gray-300 text-sm sm:text-lg leading-relaxed">
              At <strong className="text-white">Ludhiana Beverages Private Limited (LBPL)</strong>, we view success not only in market share, but in the positive change we create for communities and the planet.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
              {CSR_DATA.stats.map((s) => (
                <div key={s.label}>
                  <p className="text-3xl sm:text-4xl font-black text-white">{s.value}</p>
                  <p className="text-xs text-gray-400 font-semibold mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src="/assets/images/csr-hero.jpg"
              alt="LBPL CSR Impact and Initiatives"
              className="w-full h-[300px] sm:h-[440px] object-cover rounded-3xl border border-white/10 shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-[92rem] mx-auto space-y-12">
          <div className="space-y-2">
            <span className="text-xs font-black uppercase tracking-[0.3em] text-[#F40009]">
              Our Focus Areas
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 uppercase tracking-tight">
              Creating Sustainable <span className="text-[#F40009]">Impact</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CSR_DATA.focusAreas.map((area, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <motion.div
                  key={area.title}
                  whileHover={{ y: -6 }}
                  className="p-7 rounded-3xl bg-slate-50 border border-slate-200 hover:border-[#F40009]/40 hover:shadow-xl transition-all flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#F40009]/10 text-[#F40009] flex items-center justify-center">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-black text-slate-950">{area.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{area.desc}</p>
                  </div>
                  <div className="pt-4 border-t border-slate-200">
                    <span className="text-[11px] font-black uppercase tracking-widest text-[#F40009]">
                      {area.impact}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Strategy */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-slate-50 border-y border-slate-200">
        <div className="max-w-[92rem] mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-[#F40009]">
                Our CSR Strategy
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-slate-950 uppercase tracking-tight mt-2">
                Purpose-Led <span className="text-[#F40009]">Impact</span>
              </h2>
            </div>
            <p className="text-xs font-bold text-slate-500 bg-white px-4 py-3 rounded-2xl border border-slate-200">
              Guided by the LBPL CSR Committee and aligned with our mission & values.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CSR_DATA.strategy.map((item) => (
              <div key={item.title} className="bg-white rounded-3xl p-7 border border-slate-200 space-y-4 shadow-sm">
                <span className="inline-block px-3 py-1 rounded-full bg-[#F40009]/10 text-[#F40009] text-[10px] font-black uppercase tracking-widest">
                  {item.tag}
                </span>
                <div>
                  <h3 className="text-2xl font-black text-slate-950">{item.value}</h3>
                  <p className="text-xs font-black uppercase tracking-wider text-slate-400 mt-1">{item.title}</p>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive CSR Stories Accordion */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-black uppercase tracking-[0.3em] text-[#F40009]">
              Community Impact Stories
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 uppercase tracking-tight">
              Initiatives in Action
            </h2>
          </div>

          <div className="space-y-4">
            {CSR_DATA.stories.map((story) => {
              const isOpen = openStoryId === story.id;
              return (
                <div
                  key={story.id}
                  className="rounded-3xl border border-slate-200 bg-slate-50 overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenStoryId(isOpen ? '' : story.id)}
                    className="w-full p-6 sm:p-7 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-white transition-colors"
                  >
                    <div>
                      <h3 className="text-lg sm:text-xl font-black text-slate-950">{story.title}</h3>
                      <p className="text-sm text-slate-500 mt-1">{story.summary}</p>
                    </div>
                    <ChevronDown
                      size={22}
                      className={`shrink-0 text-slate-400 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#F40009]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden border-t border-slate-200 bg-white"
                      >
                        <div className="p-6 sm:p-8 space-y-5">
                          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                            {story.story}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {story.impacts.map((imp) => (
                              <div
                                key={imp}
                                className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs font-bold text-slate-800"
                              >
                                <CheckCircle2 size={15} className="text-emerald-500 shrink-0 mt-0.5" />
                                <span>{imp}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
