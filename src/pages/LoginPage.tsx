import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { EyeIcon, EyeOffIcon, ZapIcon, ArrowRightIcon } from 'lucide-react';

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen dark:bg-navy-900 bg-gray-50 flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-[45%] bg-gradient-to-br from-sky-400 via-blue-500 to-cyan-500 p-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(255,255,255,0.12),transparent)] pointer-events-none" />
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
            Pakistan's Premier<br />Payment Platform
          </h2>
          <p className="text-white/75 text-sm leading-relaxed mb-8">
            Join thousands of businesses collecting payments smarter, faster, and more securely.
          </p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Businesses', value: '8,500+' },
              { label: 'Transactions', value: '12M+' },
              { label: 'Uptime', value: '99.99%' },
              { label: 'Support', value: '24/7' },
            ].map((s) => (
              <div key={s.label} className="bg-white/10 rounded-xl p-3.5">
                <p className="text-xl font-extrabold text-white">{s.value}</p>
                <p className="text-xs text-white/60">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-white/50 text-xs relative z-10">© {new Date().getFullYear()} Tapsys. SBP Licensed.</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-[400px]">

          {/* Mobile logo */}
          <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center">
              <ZapIcon size={15} className="text-white" />
            </div>
            <span className="text-sm font-bold dark:text-white text-gray-900">Tapsys Payment Gateway</span>
          </Link>

          <div className="mb-8">
            <h1 className="text-2xl font-extrabold dark:text-white text-gray-900 mb-1.5">Welcome back</h1>
            <p className="text-sm dark:text-gray-400 text-gray-500">Sign in to your Tapsys account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold dark:text-gray-300 text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                className="w-full dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-300 border rounded-xl px-4 py-3 text-sm dark:text-white text-gray-900 dark:placeholder-gray-500 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-all"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold dark:text-gray-300 text-gray-700">Password</label>
                <button type="button" className="text-xs text-sky-500 hover:text-sky-400 font-medium">
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="w-full dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-300 border rounded-xl px-4 py-3 pr-11 text-sm dark:text-white text-gray-900 dark:placeholder-gray-500 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-all"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 dark:text-gray-500 text-gray-400 hover:text-sky-500 transition-colors">
                  {showPassword ? <EyeOffIcon size={17} /> : <EyeIcon size={17} />}
                </button>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gradient-to-r from-sky-400 to-blue-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold py-3 px-5 rounded-xl transition-all shadow-glow hover:shadow-glow-lg flex items-center justify-center gap-2 text-sm mt-2">
              Sign In
              <ArrowRightIcon size={16} />
            </motion.button>
          </form>

          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px dark:bg-navy-700 bg-gray-200" />
            <span className="text-xs dark:text-gray-500 text-gray-400">or</span>
            <div className="flex-1 h-px dark:bg-navy-700 bg-gray-200" />
          </div>

          <p className="text-center text-sm dark:text-gray-400 text-gray-500">
            New to Tapsys?{' '}
            <Link to="/signup" className="text-sky-500 hover:text-sky-400 font-semibold">
              Create an account
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

