import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Sparkles, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/lbplData';

export default function Navbar({ activePage, onNavigate, onOpenPartner }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200/70 shadow-sm">
      <div className="max-w-[92rem] mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand Lockup */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 group cursor-pointer text-left shrink-0"
        >
          <img
            src="/assets/logos/lbpl-logo.svg"
            alt="LBPL Logo"
            className="h-9 sm:h-11 w-auto object-contain transition-transform group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="h-6 w-[1px] bg-slate-200 hidden sm:block" />
          <img
            src="/assets/logos/coca-cola-dark.png"
            alt="Coca-Cola Bottling Partner"
            className="h-5 sm:h-6 w-auto object-contain hidden sm:block"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-full border border-slate-200/60">
          {NAV_ITEMS.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                  active ? 'text-white' : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 bg-[#F40009] rounded-full shadow-md shadow-red-500/20"
                  />
                )}
                <span className="relative z-10">{item.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Badges & CTA */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenPartner}
            className="hidden md:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-950 hover:bg-[#F40009] text-white text-[11px] font-black uppercase tracking-widest transition-all shadow-sm cursor-pointer"
          >
            <Sparkles size={13} className="text-[#F40009] group-hover:text-white" />
            Partner With Us
          </button>

          <img
            src="/assets/logos/gptw-2026-badge.jpeg"
            alt="Great Place to Work Certified"
            className="h-9 sm:h-11 w-auto rounded-lg object-contain hidden sm:block border border-slate-100"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="xl:hidden w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-900 transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden bg-white border-t border-slate-100 overflow-hidden shadow-xl"
          >
            <div className="px-4 py-4 grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const active = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`px-4 py-3 rounded-xl text-left text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                      active
                        ? 'bg-[#F40009] text-white shadow-md'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPartner();
                }}
                className="col-span-2 mt-1 px-4 py-3 rounded-xl bg-slate-950 text-white text-xs font-black uppercase tracking-widest cursor-pointer"
              >
                Partner With Us
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
