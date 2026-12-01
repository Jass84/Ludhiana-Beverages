import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer({ onNavigate, onOpenPartner }) {
  const year = new Date().getFullYear();

  const quickLinks = [
    { name: 'About Us', id: 'about' },
    { name: 'Operations', id: 'operations' },
    { name: 'Work With Us', id: 'work' },
    { name: 'CSR', id: 'csr' },
    { name: 'QSE', id: 'qse' },
    { name: 'Gallery', id: 'gallery' },
  ];

  const infoLinks = [
    { name: 'Grievance Redressal', id: 'grievance' },
    { name: 'CSR Policy', id: 'csr-policy' },
    { name: 'Privacy Policy', id: 'privacy' },
    { name: 'Cyber Security Policy', id: 'grievance' },
    { name: 'Connect', id: 'contact' },
  ];

  return (
    <footer className="relative bg-[#0B0B0D] text-white pt-16 sm:pt-24 pb-10 overflow-hidden border-t border-white/10">
      {/* Subtle Giant Watermark */}
      <div className="pointer-events-none select-none absolute -bottom-10 right-0 text-[10rem] sm:text-[18rem] font-black tracking-tighter text-white/[0.02] leading-none">
        LBPL
      </div>

      <div className="max-w-[92rem] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-4">
              <img
                src="/assets/brands/lbpl-white.png"
                alt="LBPL"
                className="h-11 w-auto object-contain"
              />
              <div className="h-7 w-[1px] bg-white/20" />
              <img
                src="/assets/logos/coca-cola-white.png"
                alt="The Coca-Cola Company"
                className="h-7 w-auto object-contain"
              />
            </div>

            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              Ludhiana Beverages Pvt. Ltd. — Official Franchise Bottling Partner of The Coca-Cola Company in Punjab since 1994.
            </p>

            <div className="space-y-2.5 text-sm text-gray-300">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-[#F40009] shrink-0 mt-0.5" />
                <span>185, G T Road, Near Avon Cycle, Ludhiana, Punjab - 141003</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={16} className="text-[#F40009] shrink-0" />
                <a href="tel:01614696100" className="hover:text-white transition-colors">0161-4696100</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={16} className="text-[#F40009] shrink-0" />
                <a href="mailto:info@lbpl.in" className="hover:text-white transition-colors">info@lbpl.in</a>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <img
                src="/assets/logos/gptw-2026-badge.jpeg"
                alt="GPTW 2026"
                className="h-14 w-auto rounded-lg object-contain bg-white/5 p-1"
              />
              <img
                src="/assets/logos/gptw-2025-badge.jpg"
                alt="GPTW 2025"
                className="h-14 w-auto rounded-lg object-contain bg-white/5 p-1"
              />
              <img
                src="/assets/logos/gptw-fmcg-2025.png"
                alt="GPTW FMCG 2025"
                className="h-14 w-auto rounded-lg object-contain bg-white/5 p-1"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h5 className="text-xs font-black uppercase tracking-[0.25em] text-[#F40009] mb-5">
              Quick Links
            </h5>
            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-sm text-gray-300 hover:text-white hover:translate-x-1 transition-all cursor-pointer inline-flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#F40009]" />
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div className="lg:col-span-3">
            <h5 className="text-xs font-black uppercase tracking-[0.25em] text-[#F40009] mb-5">
              Information & Governance
            </h5>
            <ul className="space-y-3">
              {infoLinks.map((item) => (
                <li key={item.name}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-sm text-gray-300 hover:text-white hover:translate-x-1 transition-all cursor-pointer inline-flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-white/40" />
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Partner Card */}
          <div className="lg:col-span-3">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-4 backdrop-blur-sm">
              <span className="inline-block text-[10px] font-black uppercase tracking-[0.25em] text-[#F40009]">
                Business Network
              </span>
              <h5 className="text-xl font-black uppercase tracking-tight">Partner With Us</h5>
              <p className="text-xs text-gray-400 leading-relaxed">
                Join our network of distributors and vendors serving the Punjab region across 9 districts.
              </p>
              <button
                type="button"
                onClick={onOpenPartner}
                className="w-full py-3.5 px-5 rounded-xl bg-[#F40009] hover:bg-white text-white hover:text-black font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                Apply / Enquire <ArrowUpRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {year} Ludhiana Beverages Pvt. Ltd. All Rights Reserved.</p>
          <div className="flex items-center gap-5">
            <a
              href="https://www.linkedin.com/company/ludhiana-beverages-pvt-ltd"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors inline-flex items-center gap-1 font-semibold"
            >
              LinkedIn <ArrowUpRight size={13} />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
