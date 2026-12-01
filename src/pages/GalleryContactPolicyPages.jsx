import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Shield,
} from 'lucide-react';
import { GALLERY_ITEMS, LOCATIONS } from '../data/lbplData';
import LightboxModal from '../components/LightboxModal';

export function GalleryPage() {
  const [cat, setCat] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const cats = ['All', 'Museum & Culture', 'Leadership & Events', 'People & Culture', 'Plants & QSE'];
  const items = useMemo(
    () => (cat === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === cat)),
    [cat]
  );

  return (
    <div className="pt-16 sm:pt-20">
      <section className="bg-[#0B0B0D] text-white py-16 sm:py-20 px-4 sm:px-8 lg:px-12">
        <div className="max-w-[92rem] mx-auto space-y-4">
          <span className="text-xs font-black uppercase tracking-[0.3em] text-[#F40009]">
            LBPL Visual Archive
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">Gallery</h1>
          <p className="text-gray-300 text-sm sm:text-base max-w-2xl">
            Explore the LBPL gallery showcasing our manufacturing plants, people, CSR initiatives, products, events, and milestones.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-20 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-[92rem] mx-auto space-y-8">
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider cursor-pointer transition-all ${
                  cat === c
                    ? 'bg-[#F40009] text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {items.map((item, idx) => (
              <motion.button
                key={item.src}
                whileHover={{ y: -5 }}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative rounded-2xl overflow-hidden h-64 bg-slate-100 border border-slate-200 cursor-zoom-in text-left shadow-sm hover:shadow-xl transition-all"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[9px] font-black uppercase tracking-widest text-[#F40009]">
                    {item.category}
                  </span>
                  <p className="text-sm font-black mt-0.5">{item.title}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        images={items}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(idx) => setLightboxIdx(idx)}
      />
    </div>
  );
}

export function ContactPage() {
  const [form, setForm] = useState({ fullName: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.fullName.trim()) err.fullName = 'Full name is required';
    if (!form.email.trim() || !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)) {
      err.email = 'Valid email is required';
    }
    if (!form.subject) err.subject = 'Please select an inquiry type';
    if (!form.message.trim() || form.message.trim().length < 10) {
      err.message = 'Message must be at least 10 characters';
    }
    setErrors(err);
    if (Object.keys(err).length === 0) {
      setSent(true);
    }
  };

  return (
    <div className="pt-16 sm:pt-20">
      {/* Hero */}
      <section className="bg-[#0B0B0D] text-white py-16 sm:py-24 px-4 sm:px-8 lg:px-12">
        <div className="max-w-[92rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-black uppercase tracking-[0.2em] text-gray-300">
              <Mail size={13} className="text-[#F40009]" /> Get In Touch
            </span>
            <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight leading-none">
              Connect With <span className="text-[#F40009]">LBPL</span>
            </h1>
            <p className="text-gray-300 text-sm sm:text-lg leading-relaxed">
              Whether you have a query about our <strong className="text-white">products</strong>, partnership opportunities, or careers, our team is here to assist you.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3.5">
                <Phone className="text-[#F40009]" size={20} />
                <div>
                  <p className="text-base font-black">0161-4696100</p>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400">Direct Line</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3.5">
                <Mail className="text-[#F40009]" size={20} />
                <div>
                  <p className="text-base font-black">info@lbpl.in</p>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400">Official Email</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <img
              src="/assets/images/connect-hero.png"
              alt="LBPL Headquarters"
              className="w-full h-[320px] sm:h-[440px] object-cover rounded-3xl border border-white/10 shadow-2xl"
            />
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 bg-white text-slate-900 p-4 rounded-2xl shadow-xl flex items-start gap-3 max-w-xs">
              <MapPin className="text-[#F40009] shrink-0 mt-0.5" size={18} />
              <div>
                <p className="text-xs font-black uppercase">Corporate Headquarter</p>
                <p className="text-xs text-slate-600 mt-0.5">185, G T Road, Near Avon Cycle, Ludhiana, Punjab - 141003</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Form + Visiting Hours */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-[92rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10">
            <h2 className="text-2xl sm:text-3xl font-black uppercase text-slate-950 mb-6">
              Send an Inquiry
            </h2>
            {sent ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 size={48} className="mx-auto text-emerald-500" />
                <h3 className="text-xl font-black">Inquiry Received</h3>
                <p className="text-sm text-slate-600">
                  Thank you for contacting Ludhiana Beverages Pvt. Ltd. We will respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setForm({ fullName: '', email: '', subject: '', message: '' });
                  }}
                  className="px-5 py-2.5 rounded-full bg-slate-950 text-white text-xs font-black uppercase tracking-widest cursor-pointer"
                >
                  New Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Full Name*"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#F40009]"
                    />
                    {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email Address*"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#F40009]"
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#F40009]"
                  >
                    <option value="">Select Enquiry Type*</option>
                    {['General Inquiry', 'Business Partnership', 'Quality Assurance', 'Careers', 'Grievance Redressal', 'Others'].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject}</p>}
                </div>

                <div>
                  <textarea
                    rows={4}
                    placeholder="Your Message*"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#F40009]"
                  />
                  {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#0E0E0E] hover:bg-[#F40009] text-white font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  Send Inquiry <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>

          {/* Visiting Hours */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-[#0B0B0D] text-white space-y-6">
              <div>
                <span className="text-xs font-black uppercase tracking-[0.3em] text-[#F40009]">
                  Plan Your Visit
                </span>
                <h3 className="text-3xl font-black uppercase mt-1">Visiting Hours</h3>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
                  <span className="flex items-center gap-2 font-bold">
                    <Clock size={16} className="text-[#F40009]" /> Monday – Saturday
                  </span>
                  <span className="text-emerald-400 font-black">9:00 AM – 6:00 PM</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
                  <span className="flex items-center gap-2 font-bold">
                    <Clock size={16} className="text-gray-500" /> Sunday
                  </span>
                  <span className="text-gray-400 font-black">Closed</span>
                </div>
              </div>
              <div className="pt-2 text-xs text-gray-400">
                Grievance Officer: <strong className="text-white">Mr. Ranju Kumar Raju</strong> • 0161-4696200
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All 6 Locations */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#0E0E10] text-white">
        <div className="max-w-[92rem] mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-[#F40009]">
                Our Locations
              </span>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mt-2">
                Plants & Regional Offices
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {LOCATIONS.map((loc) => (
              <div
                key={loc.title}
                className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-[#F40009]/50 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[#F40009] text-xs font-black uppercase tracking-widest">
                    <MapPin size={15} /> {loc.title}
                  </div>
                  <p className="text-sm font-bold text-white">{loc.address}</p>
                  <p className="text-xs text-gray-400">{loc.description}</p>
                </div>
                <a
                  href={loc.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#F40009] hover:text-white transition-colors"
                >
                  Open in Maps <ExternalLink size={13} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function PolicyPage({ initialTab = 'grievance', onNavigate }) {
  const active = initialTab;

  return (
    <div className="pt-20 sm:pt-28 pb-20 px-4 sm:px-8 lg:px-12 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'grievance', label: 'Grievance & Cybersecurity Policy' },
            { id: 'csr-policy', label: 'CSR Policy' },
            { id: 'privacy', label: 'Privacy Policy' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              className={`px-4 py-2.5 rounded-full text-xs font-black uppercase tracking-wider cursor-pointer transition-all ${
                active === tab.id
                  ? 'bg-[#F40009] text-white shadow-md'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8">
          {active === 'grievance' && (
            <>
              <div className="space-y-2 border-b border-slate-100 pb-6">
                <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#F40009]">
                  <Shield size={14} /> Corporate Governance
                </span>
                <h1 className="text-3xl sm:text-4xl font-black text-slate-950 uppercase">
                  Grievance Resolution Policy
                </h1>
                <p className="text-sm text-slate-600">
                  At Ludhiana Beverages Pvt. Ltd., we value transparency and strive to ensure a positive and respectful work environment for all.
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="text-lg font-black uppercase text-slate-900">Grievance Resolution Commitment</h2>
                <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600">
                  <li>Grievances reported to the Grievance Officer will be acknowledged within 1 month.</li>
                  <li>A thorough investigation will be conducted to understand the nature of the grievance.</li>
                  <li>Efforts will be made to resolve the grievance and provide a response within 1 month from the date of reporting.</li>
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <p className="text-xs font-black uppercase tracking-widest text-[#F40009]">Grievance Officer – LBPL</p>
                <p className="text-lg font-black text-slate-950">Mr. Ranju Kumar Raju</p>
                <p className="text-sm font-bold text-slate-700">Phone: 0161-4696200</p>
              </div>

              <div className="space-y-3">
                <h2 className="text-lg font-black uppercase text-slate-900">Cybersecurity Incident Reporting Policy</h2>
                <p className="text-sm text-slate-600">
                  We take cybersecurity seriously to safeguard our digital assets and ensure privacy and security of information. If you suspect any cybersecurity incident, report it immediately to the Grievance Officer with details including type of incident, date, time, and impact assessment. All reports are acknowledged within 1 month and treated with utmost confidentiality.
                </p>
              </div>
            </>
          )}

          {active === 'csr-policy' && (
            <>
              <div className="space-y-2 border-b border-slate-100 pb-6">
                <span className="text-xs font-black uppercase tracking-widest text-[#F40009]">
                  Approved June 10, 2014
                </span>
                <h1 className="text-3xl sm:text-4xl font-black text-slate-950 uppercase">CSR Policy</h1>
                <p className="text-sm text-slate-600">
                  Master CSR Policy Document of Ludhiana Beverages Private Limited (Approved by the Board at its meeting held on June 10, 2014).
                </p>
              </div>
              <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
                <p>
                  Guided by the LBPL CSR Committee, our CSR Policy aligns corporate responsibility with Schedule VII focus areas including Promoting Education, Promoting Sports, Women Empowerment & Rural Development, Environmental Sustainability, and Preventive Healthcare.
                </p>
                <p>
                  All CSR initiatives are executed with transparent governance, measurable social outcomes, and active collaboration with NGOs, educational institutions, and local civic bodies across Punjab.
                </p>
              </div>
            </>
          )}

          {active === 'privacy' && (
            <>
              <div className="space-y-2 border-b border-slate-100 pb-6">
                <span className="text-xs font-black uppercase tracking-widest text-[#F40009]">
                  Data Stewardship
                </span>
                <h1 className="text-3xl sm:text-4xl font-black text-slate-950 uppercase">Privacy Policy</h1>
                <p className="text-sm text-slate-600">
                  Ludhiana Beverages Pvt. Ltd. respects your privacy and safeguards personal information submitted through our career, inquiry, and partner channels.
                </p>
              </div>
              <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
                <p>
                  Information provided via contact or career forms (name, email, phone, company details, and resumes) is used strictly for addressing business inquiries, evaluating career applications, and fulfilling statutory obligations.
                </p>
                <p>
                  For privacy questions or data requests, contact <strong className="text-slate-900">info@lbpl.in</strong> or call <strong className="text-slate-900">0161-4696100</strong>.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
