import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Factory,
  Filter,
  Leaf,
  MapPin,
  Pause,
  Play,
  Recycle,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import {
  BRAND_PORTFOLIO,
  GALLERY_ITEMS,
  HERO_SLIDES,
  MANAGEMENT_TEAM,
  MANUFACTURING_UNITS,
  MUSEUM_EXHIBITS,
  SUSTAINABILITY_PILLARS,
  TICKER_ITEMS,
} from '../data/lbplData';
import InteractiveCounter from '../components/InteractiveCounter';
import LightboxModal from '../components/LightboxModal';

const BUBBLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${(i * 7.3 + 5) % 95}%`,
  size: 6 + (i % 4) * 4,
  duration: `${8 + (i % 5) * 3}s`,
  delay: `${(i % 6) * 1.1}s`,
}));

export default function HomePage({ onNavigate }) {
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  const [museumIdx, setMuseumIdx] = useState(0);
  const [museumPaused, setMuseumPaused] = useState(false);

  const [brandCategory, setBrandCategory] = useState('All');
  const [brandSearch, setBrandSearch] = useState('');
  const [selectedBrand, setSelectedBrand] = useState(null);

  const [activeUnitIdx, setActiveUnitIdx] = useState(0);

  const [lightboxState, setLightboxState] = useState({ images: [], index: null });

  // Hero auto-advance
  useEffect(() => {
    if (heroPaused) return;
    const id = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(id);
  }, [heroPaused]);

  // Museum auto-advance
  useEffect(() => {
    if (museumPaused) return;
    const id = setInterval(() => {
      setMuseumIdx((prev) => (prev + 1) % MUSEUM_EXHIBITS.length);
    }, 6000);
    return () => clearInterval(id);
  }, [museumPaused]);

  const categories = ['All', 'Sparkling', 'Zero Sugar', 'Juices & Tea', 'Hydration', 'Energy & Mixers'];

  const filteredBrands = useMemo(() => {
    return BRAND_PORTFOLIO.filter((b) => {
      const catOk = brandCategory === 'All' || b.category === brandCategory;
      const q = brandSearch.trim().toLowerCase();
      const searchOk =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.tagline.toLowerCase().includes(q) ||
        b.unit.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [brandCategory, brandSearch]);

  const currentHero = HERO_SLIDES[heroIdx];
  const currentExhibit = MUSEUM_EXHIBITS[museumIdx];
  const activeUnit = MANUFACTURING_UNITS[activeUnitIdx];

  return (
    <div className="pt-16 sm:pt-20 overflow-x-hidden">
      {/* 1. HERO CAROUSEL */}
      <section
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        className="relative min-h-[88svh] flex items-center justify-center bg-[#09090B] overflow-hidden px-4 sm:px-8"
      >
        {/* Background Slides */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentHero.id}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 0.55, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <img
              src={currentHero.src}
              alt={currentHero.line1}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Gradient & Bubbles Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-[#09090B]" />
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {BUBBLES.map((b) => (
            <span
              key={b.id}
              style={{
                left: b.left,
                bottom: '-24px',
                width: `${b.size}px`,
                height: `${b.size}px`,
                animationDuration: b.duration,
                animationDelay: b.delay,
              }}
              className="bubble-particle absolute rounded-full border border-white/25 bg-white/10 backdrop-blur-[1px]"
            />
          ))}
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6 py-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentHero.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.55 }}
              className="space-y-5"
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-xs font-black uppercase tracking-[0.25em]">
                <span className="w-2 h-2 rounded-full bg-[#F40009] animate-pulse" />
                {currentHero.badge}
              </div>

              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tighter leading-[0.95]">
                <span className="block">{currentHero.line1}</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#F40009]">
                  {currentHero.line2}
                </span>
              </h1>

              <p className="text-sm sm:text-lg md:text-xl text-gray-200 max-w-2xl mx-auto font-medium leading-relaxed">
                {currentHero.desc}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-3">
            <button
              type="button"
              onClick={() => onNavigate('operations')}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#F40009] hover:bg-white text-white hover:text-black text-xs font-black uppercase tracking-[0.2em] transition-all shadow-xl shadow-red-600/25 cursor-pointer flex items-center justify-center gap-2"
            >
              Explore Operations <ArrowRight size={16} />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('qse')}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white text-xs font-black uppercase tracking-[0.2em] transition-all cursor-pointer"
            >
              Sustainability & QSE
            </button>
          </div>

          {/* Slide Controls */}
          <div className="pt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setHeroIdx((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Previous Slide"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setHeroIdx(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                    idx === heroIdx ? 'w-10 bg-[#F40009]' : 'w-3 bg-white/30 hover:bg-white/55'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setHeroIdx((i) => (i + 1) % HERO_SLIDES.length)}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Next Slide"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Live Telemetry Corner Pill */}
        <div className="hidden lg:flex items-center gap-4 absolute bottom-8 right-8 z-20 bg-black/60 backdrop-blur-xl border border-white/15 rounded-2xl px-5 py-3 text-white">
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-[#F40009]">
              {currentHero.metricLabel}
            </p>
            <p className="text-xl font-black tracking-tight">{currentHero.metric}</p>
          </div>
          <button
            type="button"
            onClick={() => setHeroPaused((p) => !p)}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
            aria-label={heroPaused ? 'Play slideshow' : 'Pause slideshow'}
          >
            {heroPaused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        </div>
      </section>

      {/* 2. EFFERVESCENT MARQUEE TICKER */}
      <section className="relative bg-[#F40009] text-white py-3.5 overflow-hidden border-y border-red-700">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <div key={idx} className="inline-flex items-center mx-6 sm:mx-10">
              <span className="w-2 h-2 rounded-full bg-white/80 mr-4" />
              <span className="text-xs sm:text-sm font-black uppercase tracking-[0.2em]">
                {item}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. MANAGEMENT MESSAGE & LEADERSHIP */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-[92rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100">
              <img
                src="/assets/images/hero-4.jpg"
                alt="LBPL Corporate Headquarters"
                className="w-full h-[360px] sm:h-[460px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-[0.25em] text-red-400">
                    Corporate HQ • Ludhiana
                  </span>
                  <p className="text-lg font-bold">185, G.T. Road, Punjab</p>
                </div>
                <div className="bg-[#F40009] rounded-2xl px-4 py-3 text-center shadow-lg">
                  <p className="text-2xl sm:text-3xl font-black leading-none">30+</p>
                  <p className="text-[9px] font-bold uppercase tracking-wider mt-1">
                    Years Excellence
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-[#F40009] font-black tracking-[0.35em] uppercase text-xs">
                Management Message
              </span>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-950 uppercase tracking-tight leading-[1.02] mt-2">
                Refreshing{' '}
                <span className="italic font-light text-slate-400 underline decoration-[#F40009] decoration-4 underline-offset-8">
                  Punjab
                </span>{' '}
                Since 1994
              </h2>
            </div>

            <div className="space-y-5 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p className="border-l-4 border-[#F40009] pl-5">
                At <strong className="text-slate-900">Ludhiana Beverages Pvt. Ltd.</strong>, our vision is to craft beverages that{' '}
                <strong className="text-slate-900">inspire joy, refresh lives</strong>, and set new benchmarks in{' '}
                <strong className="text-slate-900">quality</strong> and <strong className="text-slate-900">innovation</strong>. Every product reflects our passion, integrity, and unwavering commitment to excellence.
              </p>
              <p className="border-l-4 border-[#F40009] pl-5">
                Our <strong className="text-slate-900">people</strong> are the heart of our company, bringing creativity, dedication, and energy to everything we do. To our employees, partners, and stakeholders, we extend our gratitude and pledge collaboration, trust, and shared success.
              </p>
              <p className="border-l-4 border-[#F40009] pl-5">
                Together, we push boundaries, embrace innovation, and pursue <strong className="text-slate-900">sustainable growth</strong> that benefits communities and the environment. Every effort counts, every achievement matters, and every step is guided by creating lasting impact.
              </p>
            </div>

            {/* Leadership Cards */}
            <div className="pt-6">
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 mb-4">
                Management Team
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {MANAGEMENT_TEAM.map((member) => (
                  <div
                    key={member.name}
                    className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-5 hover:bg-slate-950 hover:border-slate-950 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#F40009]/10 group-hover:bg-[#F40009] text-[#F40009] group-hover:text-white font-black text-xs flex items-center justify-center transition-colors shrink-0">
                        {member.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-black uppercase tracking-widest text-[#F40009] group-hover:text-red-400">
                          {member.role}
                        </p>
                        <h4 className="text-sm font-black text-slate-900 group-hover:text-white truncate mt-0.5">
                          {member.name}
                        </h4>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE BRAND PORTFOLIO EXPLORER */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-slate-50 border-y border-slate-200/70">
        <div className="max-w-[92rem] mx-auto space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="text-[#F40009] font-black uppercase tracking-[0.3em] text-xs">
                18 Iconic Beverages • 110+ SKUs
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-slate-950 uppercase tracking-tight mt-2">
                Our Beverage Portfolio
              </h2>
              <p className="text-sm text-slate-500 mt-2 max-w-xl">
                Click any brand card to inspect packaging formats, manufacturing lines, and facility details.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={brandSearch}
                onChange={(e) => setBrandSearch(e.target.value)}
                placeholder="Search brand, format, or unit..."
                className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#F40009] shadow-sm"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Filter size={15} className="text-slate-400 shrink-0 mr-1" />
            {categories.map((cat) => {
              const active = brandCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setBrandCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-[#F40009] text-white shadow-md shadow-red-500/20'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Brand Grid */}
          <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <AnimatePresence>
              {filteredBrands.map((brand) => (
                <motion.button
                  layout
                  key={brand.name}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -6 }}
                  type="button"
                  onClick={() => setSelectedBrand(brand)}
                  className="group bg-white rounded-2xl p-5 border border-slate-200/80 hover:border-[#F40009]/40 shadow-sm hover:shadow-xl transition-all flex flex-col items-center justify-between text-center cursor-pointer min-h-[180px]"
                >
                  <span className="self-end text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 group-hover:bg-[#F40009]/10 group-hover:text-[#F40009] transition-colors">
                    {brand.category}
                  </span>
                  <div className="h-20 flex items-center justify-center my-2">
                    <img
                      src={brand.img}
                      alt={brand.name}
                      className="w-[115px] h-16 object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-900">{brand.name}</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{brand.unit}</p>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredBrands.length === 0 && (
            <div className="text-center py-12 bg-white rounded-3xl border border-slate-200">
              <p className="text-slate-500 font-semibold">No brands matched "{brandSearch}".</p>
              <button
                type="button"
                onClick={() => {
                  setBrandCategory('All');
                  setBrandSearch('');
                }}
                className="mt-3 text-xs font-black uppercase tracking-widest text-[#F40009] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 5. INTERACTIVE COKE MUSEUM VIRTUAL WALKTHROUGH */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#0E0E10] text-white relative overflow-hidden">
        <div className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 right-0 text-[8rem] sm:text-[15rem] font-black italic uppercase text-white/[0.03] leading-none">
          {currentExhibit.mainTitle.split(' ')[0]}
        </div>

        <div className="max-w-[92rem] mx-auto relative z-10 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[#F40009] font-black uppercase tracking-[0.3em] text-xs">
                Unveiled 2024 • Interactive Heritage Tour
              </span>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mt-2">
                World-Class Coca-Cola Museum
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMuseumPaused((p) => !p)}
                className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
              >
                {museumPaused ? <Play size={14} /> : <Pause size={14} />}
                {museumPaused ? 'Autoplay' : 'Pause Tour'}
              </button>
            </div>
          </div>

          <div
            onMouseEnter={() => setMuseumPaused(true)}
            onMouseLeave={() => setMuseumPaused(false)}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Visual Card */}
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentExhibit.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.03 }}
                  transition={{ duration: 0.45 }}
                  onClick={() =>
                    setLightboxState({ images: MUSEUM_EXHIBITS, index: museumIdx })
                  }
                  className="group relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl cursor-zoom-in h-[290px] sm:h-[420px]"
                >
                  <img
                    src={currentExhibit.src}
                    alt={currentExhibit.mainTitle}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-bold text-white/90 border border-white/15">
                    Click to Zoom Exhibit
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Exhibit Details */}
            <div className="lg:col-span-6 space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentExhibit.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-4"
                >
                  <span className="text-[#F40009] font-black tracking-[0.3em] uppercase text-xs block">
                    Exhibit {String(museumIdx + 1).padStart(2, '0')} • {currentExhibit.mainTitle}
                  </span>
                  <h3 className="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-tight">
                    {currentExhibit.title}
                  </h3>
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                    {currentExhibit.desc}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Controls */}
              <div className="flex items-center gap-6 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setMuseumIdx((i) => (i - 1 + MUSEUM_EXHIBITS.length) % MUSEUM_EXHIBITS.length)
                  }
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#F40009] text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Previous Exhibit"
                >
                  <ChevronLeft size={20} />
                </button>
                <div className="flex items-baseline gap-1 font-black">
                  <span className="text-2xl italic text-white">
                    {String(museumIdx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-xs text-gray-500">/ 10</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMuseumIdx((i) => (i + 1) % MUSEUM_EXHIBITS.length)}
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#F40009] text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Next Exhibit"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Exhibit Scrubber */}
          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2 pt-2">
            {MUSEUM_EXHIBITS.map((ex, idx) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => setMuseumIdx(idx)}
                className={`px-3 py-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                  idx === museumIdx
                    ? 'bg-[#F40009] border-[#F40009] text-white shadow-lg'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="block text-[9px] font-black opacity-75">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="block text-[11px] font-bold truncate">{ex.mainTitle}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ESG & ENVIRONMENT HIGHLIGHTS */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#070B0E] text-white relative overflow-hidden">
        <div className="max-w-[92rem] mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-black uppercase tracking-[0.35em] text-emerald-400">
              Forward Together
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight">
              ESG &{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-sky-400">
                Environment
              </span>
            </h2>
            <p className="text-sm sm:text-base text-gray-400">
              Ludhiana Beverages • World Without Waste & Clean Energy Initiatives
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SUSTAINABILITY_PILLARS.map((item, idx) => {
              const Icon = idx === 0 ? Droplets : idx === 1 ? Recycle : Sun;
              return (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -8 }}
                  className={`rounded-3xl p-8 bg-gradient-to-br ${item.accent} border border-white/10 backdrop-blur-xl space-y-5`}
                >
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                      <Icon className={item.textAccent} size={24} />
                    </div>
                    <span className={`text-3xl font-black ${item.textAccent}`}>{item.metric}</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white">{item.title}</h3>
                    <p className="text-sm text-gray-300 mt-2 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE MANUFACTURING FOOTPRINT */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-[92rem] mx-auto space-y-12">
          <div className="text-center space-y-6">
            <span className="text-[#F40009] font-black uppercase text-xs tracking-[0.35em] block">
              Industrial Prowess
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-slate-950">
              Our Manufacturing <span className="italic text-slate-300">Footprint</span>
            </h2>

            {/* Telemetry Counters */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto pt-4">
              {[
                { val: 30, suffix: '+', label: 'Years Heritage' },
                { val: 14, suffix: '+', label: 'Production Lines' },
                { val: 1500, suffix: '+', label: 'Workforce' },
                { val: 100, suffix: '%', label: 'Palletised Supply' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-slate-50 border border-slate-100 rounded-2xl p-5 text-center"
                >
                  <p className="text-3xl sm:text-5xl font-black text-slate-950">
                    <InteractiveCounter value={stat.val} suffix={stat.suffix} />
                  </p>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Unit Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {MANUFACTURING_UNITS.map((unit, idx) => {
              const active = idx === activeUnitIdx;
              return (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => setActiveUnitIdx(idx)}
                  className={`px-5 py-3 rounded-full text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                    active
                      ? 'bg-slate-950 text-white shadow-lg scale-105'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Factory size={14} className={active ? 'text-[#F40009]' : ''} />
                  {unit.shortName}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeUnit.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3 }}
              className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200 grid grid-cols-1 lg:grid-cols-12 bg-slate-950 text-white"
            >
              <div className="lg:col-span-6 relative h-[280px] sm:h-[420px]">
                <img
                  src={activeUnit.img}
                  alt={activeUnit.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md text-xs font-black uppercase tracking-widest border border-white/15">
                  {activeUnit.stat}
                </div>
              </div>

              <div className="lg:col-span-6 p-7 sm:p-12 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="text-[11px] font-black uppercase tracking-[0.3em] text-[#F40009]">
                    Operational Excellence • Phase 0{activeUnit.id}
                  </span>
                  <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight">
                    {activeUnit.title}
                  </h3>
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                    {activeUnit.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {activeUnit.highlights.map((h) => (
                      <span
                        key={h}
                        className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-white"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-2 text-xs text-gray-400">
                    <MapPin size={15} className="text-[#F40009] shrink-0 mt-0.5" />
                    <span>{activeUnit.address}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('operations')}
                    className="px-5 py-2.5 rounded-full bg-[#F40009] hover:bg-white text-white hover:text-black text-xs font-black uppercase tracking-widest transition-colors cursor-pointer shrink-0"
                  >
                    Full Operations
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 8. CAREERS SPOTLIGHT + INSIDE LBPL GALLERY STRIP */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#0B0B0D] text-white">
        <div className="max-w-[92rem] mx-auto space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 relative rounded-3xl overflow-hidden shadow-2xl border border-white/10">
              <img
                src="/assets/images/careers.jpg"
                alt="Careers at LBPL"
                className="w-full h-[300px] sm:h-[400px] object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-[#F40009] px-5 py-3 rounded-2xl">
                <p className="text-xl font-black leading-none">Top 30</p>
                <p className="text-[10px] font-bold uppercase tracking-wider mt-1">
                  Manufacturing Workplace 2026
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="text-[#F40009] font-black uppercase tracking-[0.3em] text-xs">
                Careers at LBPL
              </span>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-tight">
                Growth &{' '}
                <span className="text-[#F40009]">Opportunities</span>
              </h2>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                At <strong className="text-white">LBPL</strong>, we are committed to creating a high-performance workspace built on strong values, discipline, and purpose. Our culture is defined by principles that guide everything we do today and in the future.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('work')}
                  className="px-7 py-3.5 rounded-full bg-[#F40009] hover:bg-white text-white hover:text-black text-xs font-black uppercase tracking-widest transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  Work With Us <ArrowRight size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-black uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Explore Full Gallery
                </button>
              </div>
            </div>
          </div>

          {/* Photo Strip */}
          <div className="space-y-6">
            <div className="flex items-end justify-between">
              <div>
                <span className="text-[11px] font-black uppercase tracking-[0.3em] text-gray-400">
                  Inside LBPL
                </span>
                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight mt-1">
                  Moments & Culture
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="text-xs font-black uppercase tracking-widest text-[#F40009] hover:text-white transition-colors cursor-pointer"
              >
                View All →
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {GALLERY_ITEMS.slice(0, 4).map((item, idx) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setLightboxState({ images: GALLERY_ITEMS, index: idx })}
                  className="group relative rounded-2xl overflow-hidden h-48 sm:h-60 border border-white/10 cursor-zoom-in text-left"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-[9px] font-black uppercase tracking-widest text-[#F40009]">
                      {item.category}
                    </span>
                    <p className="text-xs sm:text-sm font-bold text-white truncate">{item.title}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Brand Spec Modal */}
      <AnimatePresence>
        {selectedBrand && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedBrand(null)}
            className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-md w-full p-7 shadow-2xl border border-slate-100 relative"
            >
              <button
                type="button"
                onClick={() => setSelectedBrand(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-[#F40009] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close brand details"
              >
                <X size={18} />
              </button>

              <div className="h-28 bg-slate-50 rounded-2xl flex items-center justify-center p-4 mb-5 border border-slate-100">
                <img
                  src={selectedBrand.img}
                  alt={selectedBrand.name}
                  className="max-h-20 max-w-[180px] object-contain"
                />
              </div>

              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.25em] text-[#F40009]">
                <Sparkles size={12} /> {selectedBrand.category}
              </span>
              <h3 className="text-2xl font-black text-slate-950 mt-1">{selectedBrand.name}</h3>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                {selectedBrand.tagline}
              </p>

              <p className="text-sm text-slate-600 mt-4 leading-relaxed">{selectedBrand.desc}</p>

              <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Building2 size={14} className="text-[#F40009]" /> Bottling Plant
                  </span>
                  <span className="font-black text-slate-900">{selectedBrand.unit}</span>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                    Available Formats
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedBrand.formats.map((fmt) => (
                      <span
                        key={fmt}
                        className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold"
                      >
                        {fmt}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reusable Lightbox */}
      <LightboxModal
        images={lightboxState.images}
        index={lightboxState.index}
        onClose={() => setLightboxState({ images: [], index: null })}
        onNavigate={(idx) => setLightboxState((s) => ({ ...s, index: idx }))}
      />
    </div>
  );
}
