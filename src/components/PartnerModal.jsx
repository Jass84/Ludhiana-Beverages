import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Building2, CheckCircle2, Mail, MessageSquare, User, X } from 'lucide-react';

const INITIAL = {
  fullName: '',
  companyName: '',
  email: '',
  inquiryType: '',
  message: '',
};

export default function PartnerModal({ open, onClose }) {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required';
    if (!form.companyName.trim()) e.companyName = 'Company name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)) {
      e.email = 'Invalid email address';
    }
    if (!form.inquiryType) e.inquiryType = 'Please select inquiry type';
    if (!form.message.trim()) e.message = 'Message is required';
    else if (form.message.trim().length < 10) e.message = 'Message must be at least 10 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm(INITIAL);
      setErrors({});
      onClose();
    }, 2200);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: 'spring', damping: 24, stiffness: 260 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl w-full max-w-xl p-6 sm:p-8 shadow-2xl border border-slate-100 relative overflow-hidden"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-[#F40009] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            <span className="text-[11px] font-black uppercase tracking-[0.25em] text-[#F40009]">
              Partner Network
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-950 uppercase tracking-tight mt-1">
              Partner With LBPL
            </h3>
            <p className="text-sm text-slate-500 mt-1 mb-6">
              Join our network of distributors, suppliers, and logistics partners serving Punjab.
            </p>

            {submitted ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 size={48} className="mx-auto text-emerald-500" />
                <h4 className="text-xl font-black text-slate-900">Inquiry Submitted</h4>
                <p className="text-sm text-slate-500 max-w-sm mx-auto">
                  Thank you, <span className="font-semibold text-slate-800">{form.fullName}</span>. Our commercial partnerships team will review your request and respond shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="relative">
                      <User size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Full Name*"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm({ ...form, fullName: e.target.value });
                          setErrors({ ...errors, fullName: '' });
                        }}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#F40009] focus:bg-white transition-colors"
                      />
                    </div>
                    {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
                  </div>
                  <div>
                    <div className="relative">
                      <Building2 size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Company Name*"
                        value={form.companyName}
                        onChange={(e) => {
                          setForm({ ...form, companyName: e.target.value });
                          setErrors({ ...errors, companyName: '' });
                        }}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#F40009] focus:bg-white transition-colors"
                      />
                    </div>
                    {errors.companyName && <p className="text-xs text-red-500 mt-1">{errors.companyName}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                      <input
                        type="email"
                        placeholder="Business Email*"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          setErrors({ ...errors, email: '' });
                        }}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#F40009] focus:bg-white transition-colors"
                      />
                    </div>
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <select
                      value={form.inquiryType}
                      onChange={(e) => {
                        setForm({ ...form, inquiryType: e.target.value });
                        setErrors({ ...errors, inquiryType: '' });
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#F40009] focus:bg-white transition-colors"
                    >
                      <option value="">Select Inquiry Type*</option>
                      <option value="Vendor Partnership">Vendor Partnership</option>
                      <option value="Distribution Network">Distribution Network</option>
                      <option value="Logistics">Logistics & Fleet</option>
                      <option value="Business">General Business</option>
                    </select>
                    {errors.inquiryType && <p className="text-xs text-red-500 mt-1">{errors.inquiryType}</p>}
                  </div>
                </div>

                <div>
                  <div className="relative">
                    <MessageSquare size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                    <textarea
                      rows={3}
                      placeholder="Tell us about your business or partnership proposal*"
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        setErrors({ ...errors, message: '' });
                      }}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#F40009] focus:bg-white transition-colors"
                    />
                  </div>
                  {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#0E0E0E] hover:bg-[#F40009] text-white font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  Submit Request <ArrowRight size={16} />
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
