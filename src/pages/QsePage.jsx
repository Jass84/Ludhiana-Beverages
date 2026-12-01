import { Award, CheckCircle2, Droplets, Leaf, Recycle, ShieldCheck, Sun } from 'lucide-react';
import { QSE_DATA } from '../data/lbplData';

export default function QsePage() {
  return (
    <div className="pt-16 sm:pt-20">
      {/* Hero */}
      <section className="relative bg-[#0B0B0D] text-white py-16 sm:py-24 px-4 sm:px-8 lg:px-12 overflow-hidden">
        <div className="max-w-[92rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-black uppercase tracking-[0.25em]">
              LBPL Operations • QSE Framework
            </span>
            <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight leading-[1.02]">
              Quality, Safety & <span className="text-[#F40009]">Environment</span>
            </h1>
            <p className="text-gray-300 text-sm sm:text-lg leading-relaxed">
              Our integrated QSE framework enables us to consistently deliver high-quality beverages, maintain a safe and healthy workplace, protect the environment, and drive continuous improvement aligned with The Coca-Cola Company&apos;s Global Standards and internationally recognized ISO management systems.
            </p>
          </div>
          <div className="lg:col-span-6">
            <img
              src="/assets/images/qse-hero.jpg"
              alt="LBPL QSE Facility"
              className="w-full h-[300px] sm:h-[420px] object-cover rounded-3xl border border-white/10 shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Quality Management & Food Safety */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-[92rem] mx-auto space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-3xl sm:text-5xl font-black text-slate-950 uppercase tracking-tight">
                Quality Management & <span className="text-[#F40009]">Food Safety</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed border-l-4 border-[#F40009] pl-5">
                Quality begins long before a beverage reaches our consumers. It starts with carefully selected raw materials, disciplined manufacturing processes, rigorous quality assurance, and a culture where every employee is committed to doing the right thing, every time.
              </p>
            </div>
            <div className="lg:col-span-5 bg-slate-950 text-white rounded-3xl p-6">
              <p className="text-sm sm:text-base italic font-medium text-gray-200">
                “Every product we manufacture reflects our unwavering commitment to quality, safety, consistency, and trust.”
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {QSE_DATA.qualityPillars.map((item, idx) => (
              <div
                key={item.title}
                className="p-6 rounded-3xl bg-slate-50 border border-slate-200 hover:border-[#F40009]/40 transition-all space-y-3"
              >
                <span className="text-3xl font-black text-slate-200">0{idx + 1}</span>
                <div className="flex items-center gap-2 font-black text-slate-950">
                  <Award size={18} className="text-[#F40009] shrink-0" />
                  <h4>{item.title}</h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Occupational Health & Safety */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#0E0E10] text-white">
        <div className="max-w-[92rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-[#F40009]">
                Safety: Our People. Our Priority.
              </span>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mt-2">
                Occupational Health & <span className="text-[#F40009]">Safety</span>
              </h2>
              <p className="text-gray-300 text-sm sm:text-base mt-3 leading-relaxed">
                A safe workplace is built on thousands of everyday decisions. At LBPL, we foster a culture where every individual takes ownership of safety, ensuring every task is performed responsibly and every person returns home safely.
              </p>
            </div>

            <div className="space-y-3">
              {QSE_DATA.safetyPillars.map((s, idx) => (
                <div
                  key={s.title}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10"
                >
                  <span className="text-xs font-black text-[#F40009] mt-0.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h4 className="text-sm font-black text-white">{s.title}</h4>
                    <p className="text-xs text-gray-400 mt-0.5">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <img
              src="/assets/images/qse-safety.jpg"
              alt="LBPL Safety Culture"
              className="w-full h-[320px] sm:h-[440px] object-cover rounded-3xl border border-white/10 shadow-2xl"
            />
            <div className="p-6 rounded-2xl bg-[#F40009]/10 border border-[#F40009]/30 text-center">
              <p className="text-lg sm:text-xl font-black">
                “Our goal is simple — <span className="text-[#F40009]">ensuring everyone returns home safely</span>, every day”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Environmental Sustainability */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-[92rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <img
              src="/assets/images/qse-env.jpeg"
              alt="Environmental Sustainability"
              className="w-full h-[320px] sm:h-[450px] object-cover rounded-3xl shadow-2xl"
            />
          </div>
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-emerald-600">
                Future-Focused Innovation
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-slate-950 uppercase tracking-tight mt-2">
                Environmental <span className="text-emerald-600">Sustainability</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
                We recognize that long-term business success depends on responsible stewardship of natural resources. ISO 14001:2015 certified Environmental Management System & full compliance with Coca-Cola&apos;s environmental standards.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-sky-50 border border-sky-200 space-y-2">
                <Droplets className="text-sky-600" size={22} />
                <p className="text-3xl font-black text-slate-950">144%</p>
                <p className="text-xs font-black uppercase text-sky-700">Water Positive</p>
                <p className="text-xs text-slate-600">We return more water to nature than we consume.</p>
              </div>
              <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
                <Recycle className="text-emerald-600" size={22} />
                <p className="text-3xl font-black text-slate-950">100%</p>
                <p className="text-xs font-black uppercase text-emerald-700">Plastic Neutral</p>
                <p className="text-xs text-slate-600">Recovering & recycling 100% of plastic introduced.</p>
              </div>
              <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 space-y-2">
                <Sun className="text-amber-600" size={22} />
                <p className="text-3xl font-black text-slate-950">5 MW+</p>
                <p className="text-xs font-black uppercase text-amber-700">Solar Power</p>
                <p className="text-xs text-slate-600">Renewable solar capacity driving clean manufacturing.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Governance & QSE Culture */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-slate-50 border-t border-slate-200">
        <div className="max-w-[92rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl sm:text-4xl font-black text-slate-950 uppercase">
              Operational Excellence & Governance
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {QSE_DATA.governanceSteps.map((step, idx) => (
                <div key={step.title} className="p-5 rounded-2xl bg-white border border-slate-200 space-y-1.5">
                  <span className="text-xs font-black text-[#F40009]">0{idx + 1}</span>
                  <h4 className="font-black text-slate-900">{step.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-950 text-white rounded-3xl p-8 space-y-6">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#F40009]">
              <ShieldCheck size={16} /> Strengthening Our QSE Culture
            </div>
            <p className="text-sm text-gray-300">
              Regular awareness drives, safety weeks, and site-specific engagement activities across all units:
            </p>
            <ul className="space-y-3">
              {QSE_DATA.cultureObservances.map((obs) => (
                <li key={obs} className="flex items-center gap-2.5 text-sm font-semibold text-white">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                  {obs}
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-white/10 flex items-center gap-3 text-xs text-gray-400">
              <Leaf size={15} className="text-emerald-400 shrink-0" />
              <span>Quality • Safety • Sustainability</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
