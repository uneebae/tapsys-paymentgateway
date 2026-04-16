import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheckIcon, ZapIcon } from 'lucide-react';

export function OTPVerificationPage() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    const newOtp = [...otp];
    pasted.split('').forEach((char, i) => { newOtp[i] = char; });
    setOtp(newOtp);
    inputRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/account-type');
  };

  return (
    <div className="min-h-screen dark:bg-navy-900 bg-gray-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm">

        <div className="dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-200 border rounded-2xl p-8 text-center shadow-card-lg">
          {/* Logo */}
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center">
              <ZapIcon size={15} className="text-white" />
            </div>
            <span className="text-sm font-bold dark:text-white text-gray-900">Tapsys</span>
          </Link>

          <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-sky-400/20 to-blue-500/20 flex items-center justify-center mb-5">
            <ShieldCheckIcon size={26} className="text-sky-400" />
          </div>

          <h1 className="text-xl font-extrabold dark:text-white text-gray-900 mb-1.5">Verify your email</h1>
          <p className="text-sm dark:text-gray-400 text-gray-500">
            We've sent a 6-digit code to your email address
          </p>

          <form onSubmit={handleSubmit} className="mt-8">
            <div className="flex justify-center gap-2.5" onPaste={handlePaste}>
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => { inputRefs.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  className="w-12 h-12 dark:bg-navy-900 bg-gray-50 dark:border-navy-700 border-gray-300 border rounded-xl text-center text-xl font-bold dark:text-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-all"
                  autoFocus={i === 0}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gradient-to-r from-sky-400 to-blue-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold py-3 px-5 rounded-xl transition-all shadow-glow hover:shadow-glow-lg text-sm mt-8">
              Verify Code
            </motion.button>
          </form>

          <button className="text-sm text-sky-500 hover:text-sky-400 font-medium mt-5 inline-block">
            Resend code
          </button>
        </div>
      </motion.div>
    </div>
  );
}

