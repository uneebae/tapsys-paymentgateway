import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRightIcon, MailIcon, PhoneIcon, GlobeIcon, Building2Icon, ZapIcon } from 'lucide-react';

export function SignUpPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    businessName: '',
    website: '',
    email: '',
    phone: '',
    volume: '',
    fbrRegistered: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/verify');
  };

  const inputClass =
    'w-full dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-300 border rounded-xl px-4 py-2 text-xs dark:text-white text-gray-900 dark:placeholder-gray-500 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-all';

  return (
    <div className="min-h-screen dark:bg-navy-900 bg-gray-50 flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-[45%] bg-gradient-to-br from-sky-400 via-blue-500 to-cyan-500 p-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.12),transparent)] pointer-events-none" />
        <Link to="/" className="flex items-center gap-2.5 relative z-10">
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
            <ZapIcon size={18} className="text-white" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-bold text-white tracking-tight">Tapsys</span>
            <span className="text-[9px] text-white/70 font-semibold tracking-widest uppercase">Payment Gateway</span>
          </div>
        </Link>

        <div className="relative z-10">
          <h2 className="text-3xl font-extrabold text-white mb-4 leading-tight">
            Start Accepting<br />Payments Today
          </h2>
          <p className="text-white/75 text-sm leading-relaxed mb-8">
            Set up your business account in minutes. No paperwork, no waiting.
          </p>
          <div className="space-y-3">
            {['Self-service onboarding', 'Go live in minutes', 'Free sandbox testing', 'SBP licensed & regulated'].map((item) => (
              <div key={item} className="flex items-center gap-2.5 text-white/90">
                <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                </span>
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-white/50 text-xs relative z-10">© {new Date().getFullYear()} Tapsys. SBP Licensed.</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 py-4 sm:py-6 h-screen overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-[360px]">

          {/* Mobile logo */}
          <Link to="/" className="flex items-center gap-1.5 mb-4 lg:hidden">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center flex-shrink-0">
              <ZapIcon size={14} className="text-white" />
            </div>
            <span className="text-xs font-bold dark:text-white text-gray-900">Tapsys</span>
          </Link>

          <div className="mb-4">
            <h1 className="text-xl font-extrabold dark:text-white text-gray-900 mb-1">Create your account</h1>
            <p className="text-xs dark:text-gray-400 text-gray-500">Join thousands of businesses collecting payments</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-2.5">
            <div>
              <label className="block text-xs font-semibold dark:text-gray-300 text-gray-700 mb-1">Business Name</label>
              <div className="relative">
                <Building2Icon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 dark:text-gray-500 text-gray-400" />
                <input type="text" className={`${inputClass} pl-9`} placeholder="Acme Corp" value={form.businessName} onChange={(e) => setForm({ ...form, businessName: e.target.value })} required />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold dark:text-gray-300 text-gray-700 mb-1">Email Address</label>
              <div className="relative">
                <MailIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 dark:text-gray-500 text-gray-400" />
                <input type="email" className={`${inputClass} pl-9`} placeholder="you@company.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold dark:text-gray-300 text-gray-700 mb-1">Phone Number</label>
              <div className="relative">
                <PhoneIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 dark:text-gray-500 text-gray-400" />
                <input type="tel" className={`${inputClass} pl-9`} placeholder="+92 300 123456" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold dark:text-gray-300 text-gray-700 mb-1">Monthly Volume</label>
              <select className={inputClass} value={form.volume} onChange={(e) => setForm({ ...form, volume: e.target.value })} required>
                <option value="" disabled>Select volume</option>
                <option value="lt1m">&lt; 1M PKR</option>
                <option value="1m-10m">1M – 10M PKR</option>
                <option value="10m+">10M+ PKR</option>
              </select>
            </div>

            <div className="flex items-center justify-between p-2 dark:bg-navy-800 bg-gray-100 rounded-xl dark:border-navy-700 border-gray-200 border">
              <label className="text-xs font-semibold dark:text-gray-300 text-gray-700">FBR Registered</label>
              <button
                type="button"
                onClick={() => setForm({ ...form, fbrRegistered: !form.fbrRegistered })}
                className={`relative w-10 h-5 rounded-full transition-colors ${form.fbrRegistered ? 'bg-sky-500' : 'dark:bg-navy-600 bg-gray-300'}`}>
                <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform shadow-sm ${form.fbrRegistered ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gradient-to-r from-sky-400 to-blue-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold py-2.5 px-4 rounded-xl transition-all shadow-glow hover:shadow-glow-lg flex items-center justify-center gap-2 text-xs mt-1">
              Continue
              <ArrowRightIcon size={14} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </form>

          <p className="text-center text-xs dark:text-gray-400 text-gray-500 mt-3">
            Already have an account?{' '}
            <Link to="/login" className="text-sky-500 hover:text-sky-400 font-semibold">Sign in</Link>
          </p>
          <p className="text-center text-[10px] dark:text-gray-600 text-gray-400 mt-2 leading-tight">
            By signing up, you agree to our Terms of Service and Privacy Policy
          </p>
        </motion.div>
      </div>
    </div>
  );
}
