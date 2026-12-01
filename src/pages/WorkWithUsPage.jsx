import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  GraduationCap,
  Heart,
  Mail,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react';
import { WORK_WITH_US_DATA } from '../data/lbplData';

const INITIAL_APP = {
  fullName: '',
  email: '',
  phone: '',
  position: '',
  department: '',
  address: '',
  unit: '',
  degree: '',
  university: '',
  major: '',
  graduationDate: '',
  isFresher: true,
  skills: '',
  certifications: '',
  languages: '',
  linkedin: '',
  resumeName: '',
  agreed: false,
};

export default function WorkWithUsPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(INITIAL_APP);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const update = (k, v) => {
    setForm((prev) => ({ ...prev, [k]: v }));
    setError('');
  };

  const nextStep = () => {
    if (step === 1) {
      if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim() || !form.position.trim() || !form.department || !form.unit) {
        setError('Please fill all required personal and position fields.');
        return;
      }
    }
    if (step === 2) {
      if (!form.degree.trim() || !form.university.trim() || !form.major.trim()) {
        setError('Please complete your education details.');
        return;
      }
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.resumeName) {
      setError('Please select a resume file to attach.');
      return;
    }
    if (!form.agreed) {
      setError('Please confirm agreement to background verification.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="pt-16 sm:pt-20">
      {/* Hero */}
      <section className="relative min-h-[75vh] flex items-center bg-[#0B0B0D] text-white overflow-hidden px-4 sm:px-8 lg:px-12 py-20">
        <img
          src="/assets/images/team-1.jpg"
          alt="LBPL Team"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D] via-[#0B0B0D]/80 to-transparent" />

        <div className="max-w-[92rem] mx-auto w-full relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-xs font-black uppercase tracking-[0.2em]">
            <span className="w-2 h-2 rounded-full bg-[#F40009] animate-pulse" />
            Fuel Your Ambition. Ignite Your Future.
          </div>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[0.98]">
            The <span className="text-[#F40009]">LBPL</span> <br />
            Way to Grow
          </h1>
          <p className="text-base sm:text-xl text-gray-200 max-w-xl">
            Join a{' '}
            <span className="font-bold text-white border-b-2 border-[#F40009]">
              Certified Top 30 Best Workplaces in Manufacturing 2026
            </span>
          </p>
          <a
            href="#careers-form"
            className="inline-block px-8 py-4 rounded-full bg-[#F40009] hover:bg-white text-white hover:text-black text-xs font-black uppercase tracking-[0.2em] transition-colors"
          >
            Explore Careers
          </a>
        </div>
      </section>

      {/* Workplace Recognitions */}
      <section className="py-12 px-4 sm:px-8 lg:px-12 bg-slate-950 text-white border-y border-white/10">
        <div className="max-w-[92rem] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WORK_WITH_US_DATA.recognitions.map((r) => (
            <div key={r.title} className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#F40009]">
                {r.badge}
              </span>
              <p className="text-sm font-black text-white leading-snug">{r.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Culture by the Numbers */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-[92rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-black uppercase tracking-[0.25em] text-[#F40009]">
              The LBPL Edge: Culture by the Numbers
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 uppercase tracking-tight leading-tight">
              Built for People. <br />
              <span className="text-[#F40009]">Powered by Performance.</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We blend the agility of a mid-size leader with the rigorous standards of a global icon. Here, you aren&apos;t a cog in a machine; you are the driver of the engine.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WORK_WITH_US_DATA.edgeStats.map((stat, idx) => (
              <div
                key={stat.label}
                className="relative p-7 rounded-3xl bg-slate-50 border border-slate-200 overflow-hidden space-y-2"
              >
                <span className="absolute -right-2 -bottom-4 text-7xl font-black text-black/[0.04] italic select-none">
                  {idx + 1}
                </span>
                <p className="text-4xl font-black text-[#F40009]">{stat.value}</p>
                <h3 className="text-sm font-black uppercase tracking-wider text-slate-900">{stat.label}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#0E0E10] text-white">
        <div className="max-w-[92rem] mx-auto space-y-10">
          <div className="space-y-3">
            <span className="text-xs font-black uppercase tracking-[0.3em] text-[#F40009]">
              The DNA: Values That Drive the Surge
            </span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight">
              Lead with Heart. <span className="text-[#F40009]">Deliver with Excellence.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[Heart, Award, Sparkles, Users, Flame].map((Icon, idx) => {
              const val = WORK_WITH_US_DATA.coreValues[idx];
              return (
                <motion.div
                  key={val.title}
                  whileHover={{ y: -8 }}
                  className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-[#F40009]/50 transition-all space-y-4"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#F40009]/15 text-[#F40009] flex items-center justify-center">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-black">{val.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{val.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Udaan & Benefits */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-slate-50">
        <div className="max-w-[92rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-black uppercase tracking-[0.25em] text-[#F40009]">
              The Udaan Ecosystem: Your Evolution, Accelerated
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 uppercase tracking-tight">
              Don&apos;t Just Learn. <span className="text-[#F40009]">Dominate.</span>
            </h2>
            <p className="text-sm text-slate-500 italic border-l-4 border-[#F40009] pl-4">
              &ldquo;In the high-velocity world of FMCG, standing still is moving backward. We build industry legends.&rdquo;
            </p>
            <div className="space-y-4">
              {WORK_WITH_US_DATA.udaanInitiatives.map((item, idx) => (
                <div key={item.title} className="p-5 rounded-2xl bg-white border border-slate-200 flex gap-4">
                  <span className="text-xl font-black text-[#F40009]">0{idx + 1}</span>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#F40009]">
                      {item.platform}
                    </span>
                    <h4 className="text-lg font-black text-slate-900">{item.title}</h4>
                    <p className="text-xs text-slate-600 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[280px] sm:h-[360px]">
              <img src="/assets/images/udaan.jpg" alt="Learning & Development at LBPL" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-[10px] font-black uppercase tracking-widest text-red-400">On-the-Job Training</span>
                <h3 className="text-2xl font-black uppercase mt-1">Hands-on Impact</h3>
                <p className="text-xs text-gray-200 mt-1">Real-world OJT that puts you in the driver&apos;s seat from Day 1.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {WORK_WITH_US_DATA.benefits.map((b) => (
                <div key={b.title} className="p-4 rounded-2xl bg-white border border-slate-200 space-y-1.5">
                  <Compass size={16} className="text-[#F40009]" />
                  <h4 className="text-xs font-black uppercase text-slate-900">{b.title}</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Interactive Career Application Form */}
      <section id="careers-form" className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#0B0B0D] text-white">
        <div className="max-w-[92rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#F40009]">
              <GraduationCap size={16} /> Join Our Talent Community
            </div>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-tight">
              Are You the <br />
              <span className="text-[#F40009]">Next Catalyst?</span>
            </h2>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              We hire for <strong className="text-white">potential</strong>. We hire for <strong className="text-white">passion</strong>. We hire for <strong className="text-white">purpose</strong>. Discover a career where your contribution is the <span className="text-[#F40009] italic font-bold">&ldquo;Spark.&rdquo;</span>
            </p>

            <div className="space-y-4 pt-4 border-t border-white/10 text-sm">
              <div className="flex items-center gap-3 text-gray-300">
                <Mail className="text-[#F40009]" size={18} />
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Talent Acquisition</p>
                  <p className="font-bold">careers@lbpl.in</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin className="text-[#F40009]" size={18} />
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Corporate HQ</p>
                  <p className="font-bold">185, GT Road, Near Avon Cycle, Ludhiana</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white text-slate-900 rounded-3xl p-6 sm:p-10 shadow-2xl">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 size={56} className="mx-auto text-emerald-500" />
                <h3 className="text-2xl font-black uppercase">Application Submitted!</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <span className="font-bold text-slate-900">{form.fullName}</span>. Your application for{' '}
                  <span className="font-bold text-slate-900">{form.position}</span> ({form.department} • {form.unit}) has been received by our Talent Acquisition team.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm(INITIAL_APP);
                    setStep(1);
                  }}
                  className="px-6 py-3 rounded-full bg-slate-950 text-white text-xs font-black uppercase tracking-widest cursor-pointer"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Step Progress */}
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((s) => (
                    <div
                      key={s}
                      className={`h-1.5 rounded-full transition-colors ${
                        s <= step ? 'bg-[#F40009]' : 'bg-slate-200'
                      }`}
                    />
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="s1"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      className="space-y-4"
                    >
                      <h3 className="text-xl font-black uppercase">Step 1: Personal & Position</h3>
                      <input
                        type="text"
                        placeholder="Full Name*"
                        value={form.fullName}
                        onChange={(e) => update('fullName', e.target.value)}
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#F40009]"
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="email"
                          placeholder="Email Address*"
                          value={form.email}
                          onChange={(e) => update('email', e.target.value)}
                          className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#F40009]"
                        />
                        <input
                          type="tel"
                          placeholder="Phone Number*"
                          value={form.phone}
                          onChange={(e) => update('phone', e.target.value)}
                          className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#F40009]"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Position Applied / Interests*"
                          value={form.position}
                          onChange={(e) => update('position', e.target.value)}
                          className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#F40009]"
                        />
                        <select
                          value={form.department}
                          onChange={(e) => update('department', e.target.value)}
                          className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#F40009]"
                        >
                          <option value="">Department*</option>
                          {['Sales', 'Marketing', 'Human Resources', 'Finance', 'Production', 'Quality Assurance', 'Supply Chain', 'IT', 'Customer Support'].map((d) => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      </div>
                      <select
                        value={form.unit}
                        onChange={(e) => update('unit', e.target.value)}
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#F40009]"
                      >
                        <option value="">Preferred Unit*</option>
                        <option value="Unit 1 (GT Road)">Unit 1 (GT Road)</option>
                        <option value="Unit 2 (Jaspalon)">Unit 2 (Jaspalon)</option>
                        <option value="Unit 4 (Hoshiarpur)">Unit 4 (Hoshiarpur)</option>
                      </select>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="s2"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      className="space-y-4"
                    >
                      <h3 className="text-xl font-black uppercase">Step 2: Education</h3>
                      <input
                        type="text"
                        placeholder="Highest Degree Obtained*"
                        value={form.degree}
                        onChange={(e) => update('degree', e.target.value)}
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#F40009]"
                      />
                      <input
                        type="text"
                        placeholder="School / University Name*"
                        value={form.university}
                        onChange={(e) => update('university', e.target.value)}
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#F40009]"
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Major / Field*"
                          value={form.major}
                          onChange={(e) => update('major', e.target.value)}
                          className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#F40009]"
                        />
                        <input
                          type="date"
                          value={form.graduationDate}
                          onChange={(e) => update('graduationDate', e.target.value)}
                          className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#F40009]"
                        />
                      </div>
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                        <span className="text-xs font-black uppercase text-slate-600">Are you a fresher?</span>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => update('isFresher', true)}
                            className={`px-4 py-1.5 rounded-lg text-xs font-black cursor-pointer ${form.isFresher ? 'bg-[#F40009] text-white' : 'bg-white border border-slate-200 text-slate-500'}`}
                          >
                            YES
                          </button>
                          <button
                            type="button"
                            onClick={() => update('isFresher', false)}
                            className={`px-4 py-1.5 rounded-lg text-xs font-black cursor-pointer ${!form.isFresher ? 'bg-[#F40009] text-white' : 'bg-white border border-slate-200 text-slate-500'}`}
                          >
                            NO
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="s3"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      className="space-y-4"
                    >
                      <h3 className="text-xl font-black uppercase">
                        Step 3: {form.isFresher ? 'Skills & Profile' : 'Work Experience & Skills'}
                      </h3>
                      <textarea
                        rows={3}
                        placeholder="Relevant Skills (e.g. Sales, SAP, Quality Audit, Production)"
                        value={form.skills}
                        onChange={(e) => update('skills', e.target.value)}
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#F40009]"
                      />
                      <input
                        type="text"
                        placeholder="Certifications / Industry Licenses (e.g. Six Sigma, FSSC)"
                        value={form.certifications}
                        onChange={(e) => update('certifications', e.target.value)}
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#F40009]"
                      />
                      <input
                        type="text"
                        placeholder="Languages Known (e.g. English, Hindi, Punjabi)"
                        value={form.languages}
                        onChange={(e) => update('languages', e.target.value)}
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#F40009]"
                      />
                    </motion.div>
                  )}

                  {step === 4 && (
                    <motion.div
                      key="s4"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      className="space-y-4"
                    >
                      <h3 className="text-xl font-black uppercase">Step 4: Resume & Submit</h3>
                      <input
                        type="url"
                        placeholder="LinkedIn Profile URL (Optional)"
                        value={form.linkedin}
                        onChange={(e) => update('linkedin', e.target.value)}
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#F40009]"
                      />
                      <label className="block p-5 rounded-2xl border-2 border-dashed border-slate-300 hover:border-[#F40009] bg-slate-50 text-center cursor-pointer transition-colors">
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => update('resumeName', e.target.files?.[0]?.name || '')}
                          className="hidden"
                        />
                        <p className="text-xs font-black uppercase tracking-wider text-slate-700">
                          {form.resumeName ? `Attached: ${form.resumeName}` : 'Upload Resume (PDF / DOCX)*'}
                        </p>
                      </label>
                      <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.agreed}
                          onChange={(e) => update('agreed', e.target.checked)}
                          className="mt-0.5 accent-[#F40009]"
                        />
                        <span>I confirm all information provided is accurate and agree to undergo background checks.</span>
                      </label>
                    </motion.div>
                  )}
                </AnimatePresence>

                {error && <p className="text-xs font-bold text-red-600">{error}</p>}

                <div className="flex items-center justify-between pt-2">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => s - 1)}
                      className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-black uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                    >
                      <ChevronLeft size={15} /> Back
                    </button>
                  ) : (
                    <div />
                  )}

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="px-6 py-3 rounded-xl bg-slate-950 hover:bg-[#F40009] text-white text-xs font-black uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      Next <ChevronRight size={15} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="px-7 py-3 rounded-xl bg-[#F40009] hover:bg-slate-950 text-white text-xs font-black uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      Submit Application <CheckCircle2 size={15} />
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
