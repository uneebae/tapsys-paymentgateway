import { motion } from 'framer-motion';
import { BeakerIcon } from 'lucide-react';
import { useEnvironment } from '../context/EnvironmentContext';

export function EnvironmentTabs() {
  const { environment, setEnvironment } = useEnvironment();

  return (
    <div className="flex items-center gap-3 p-4 dark:bg-navy-800/50 bg-gray-100 rounded-2xl border dark:border-navy-700 border-gray-200">
      <button
        onClick={() => setEnvironment('sandbox')}
        className="relative flex-1 group">
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`flex items-center gap-2.5 px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
            environment === 'sandbox'
              ? 'dark:bg-amber-500/20 dark:text-amber-300 bg-amber-100 text-amber-700 dark:border-amber-500/30 border border-amber-300/50'
              : 'dark:text-gray-400 text-gray-600 dark:hover:bg-navy-700/30 hover:bg-gray-200 dark:hover:text-gray-300 hover:text-gray-700 border border-transparent'
          }`}>
          <BeakerIcon size={18} />
          <div className="flex flex-col items-start">
            <span>Sandbox</span>
            <span className="text-xs dark:text-amber-400/70 text-amber-600/70 font-normal">Testing</span>
          </div>
        </motion.div>
      </button>

      <button
        onClick={() => setEnvironment('live')}
        className="relative flex-1 group">
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`flex items-center gap-2.5 px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
            environment === 'live'
              ? 'dark:bg-emerald-500/20 dark:text-emerald-300 bg-emerald-100 text-emerald-700 dark:border-emerald-500/30 border border-emerald-300/50 shadow-glow'
              : 'dark:text-gray-400 text-gray-600 dark:hover:bg-navy-700/30 hover:bg-gray-200 dark:hover:text-gray-300 hover:text-gray-700 border border-transparent'
          }`}>
          <div className={`w-2 h-2 rounded-full ${environment === 'live' ? 'bg-emerald-400 animate-pulse' : 'bg-gray-400'}`} />
          <div className="flex flex-col items-start">
            <span>Live</span>
            <span className="text-xs dark:text-emerald-400/70 text-emerald-600/70 font-normal">Production</span>
          </div>
        </motion.div>
      </button>
    </div>
  );
}
