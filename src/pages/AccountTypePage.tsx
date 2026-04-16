import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FlaskConicalIcon, RocketIcon, ZapIcon, ArrowRightIcon, CheckIcon } from 'lucide-react';

type AccountType = 'sandbox' | 'production';

export function AccountTypePage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<AccountType>('sandbox');

  const handleContinue = () => {
    navigate(selected === 'production' ? '/kyc' : '/dashboard');
  };

  return (
    <div className="min-h-screen dark:bg-navy-900 bg-gray-50 flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl">

        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center">
              <ZapIcon size={15} className="text-white" />
            </div>
            <span className="text-sm font-bold dark:text-white text-gray-900">Tapsys</span>
          </Link>
          <h1 className="text-2xl md:text-3xl font-extrabold dark:text-white text-gray-900">
            How would you like to start?
          </h1>
          <p className="text-sm dark:text-gray-400 text-gray-500 mt-2">
            You can switch between environments anytime from your dashboard
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <button
            onClick={() => setSelected('sandbox')}
            className={`relative dark:bg-navy-800 bg-white border-2 rounded-2xl p-6 text-left transition-all group ${
              selected === 'sandbox'
                ? 'border-sky-400 dark:bg-sky-400/5 bg-sky-50/50 shadow-glow'
                : 'dark:border-navy-700 border-gray-200 hover:border-sky-400/50'
            }`}>
            {selected === 'sandbox' && (
              <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-sky-400 flex items-center justify-center">
                <CheckIcon size={14} className="text-white" />
              </div>
            )}
            <div className="w-12 h-12 rounded-xl bg-sky-400/15 flex items-center justify-center mb-4">
              <FlaskConicalIcon size={22} className="text-sky-400" />
            </div>
            <h3 className="text-lg font-bold dark:text-white text-gray-900 mb-1">Sandbox</h3>
            <p className="text-sm dark:text-gray-400 text-gray-500 leading-relaxed mb-4">
              Test payments, simulate transactions, explore features — no real money involved.
            </p>
            <span className="inline-block text-xs font-semibold bg-sky-400/15 text-sky-500 dark:text-sky-400 px-3 py-1 rounded-full">
              Recommended
            </span>
          </button>

          <button
            onClick={() => setSelected('production')}
            className={`relative dark:bg-navy-800 bg-white border-2 rounded-2xl p-6 text-left transition-all group ${
              selected === 'production'
                ? 'border-amber-400 dark:bg-amber-400/5 bg-amber-50/50'
                : 'dark:border-navy-700 border-gray-200 hover:border-amber-400/50'
            }`}>
            {selected === 'production' && (
              <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-amber-400 flex items-center justify-center">
                <CheckIcon size={14} className="text-white" />
              </div>
            )}
            <div className="w-12 h-12 rounded-xl bg-amber-400/15 flex items-center justify-center mb-4">
              <RocketIcon size={22} className="text-amber-400" />
            </div>
            <h3 className="text-lg font-bold dark:text-white text-gray-900 mb-1">Production</h3>
            <p className="text-sm dark:text-gray-400 text-gray-500 leading-relaxed mb-4">
              Accept real payments from customers. Requires KYC verification.
            </p>
            <span className="inline-block text-xs font-semibold bg-amber-400/15 text-amber-500 dark:text-amber-400 px-3 py-1 rounded-full">
              KYC Required
            </span>
          </button>
        </div>

        <div className="mt-8 text-center">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleContinue}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-400 to-blue-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold px-10 py-3 rounded-xl transition-all shadow-glow hover:shadow-glow-lg text-sm">
            Continue with {selected === 'sandbox' ? 'Sandbox' : 'Production'}
            <ArrowRightIcon size={16} />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
