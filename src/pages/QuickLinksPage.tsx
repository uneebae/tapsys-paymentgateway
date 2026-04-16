import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XIcon, CopyIcon, CheckIcon, PlusIcon } from 'lucide-react';
import { DashboardLayout } from '../components/DashboardLayout';
import { StatusBadge } from '../components/StatusBadge';

const mockLinks = [
  { name: 'Product Launch Payment', amount: 'PKR 5,000', url: 'https://pay.tapsys.pk/l/abc123', created: 'Apr 10, 2025', status: 'Active' },
  { name: 'Consultation Fee', amount: 'Flexible', url: 'https://pay.tapsys.pk/l/def456', created: 'Apr 8, 2025', status: 'Active' },
  { name: 'Workshop Registration', amount: 'PKR 2,500', url: 'https://pay.tapsys.pk/l/ghi789', created: 'Mar 28, 2025', status: 'Expired' },
];

export function QuickLinksPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopied(url);
    setTimeout(() => setCopied(null), 1500);
  };

  const inputClass = 'w-full dark:bg-navy-900 bg-gray-50 dark:border-navy-700 border-gray-300 border rounded-xl px-4 py-2.5 text-sm dark:text-white text-gray-900 dark:placeholder-gray-500 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all';

  return (
    <DashboardLayout title="Quick Links">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className="flex justify-end mb-6">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-teal-500 hover:to-emerald-400 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-all shadow-glow hover:shadow-glow-lg">
            <PlusIcon size={16} /> Create Link
          </motion.button>
        </div>

        <div className="dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-200 border rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs dark:text-gray-500 text-gray-400 dark:border-navy-700 border-gray-200 border-b dark:bg-navy-900/50 bg-gray-50">
                <th className="text-left px-5 py-3.5 font-semibold">Link Name</th>
                <th className="text-left px-5 py-3.5 font-semibold">Amount</th>
                <th className="text-left px-5 py-3.5 font-semibold">URL</th>
                <th className="text-left px-5 py-3.5 font-semibold">Created</th>
                <th className="text-left px-5 py-3.5 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockLinks.map((l) => (
                <tr key={l.url} className="dark:border-navy-700/50 border-gray-100 border-b dark:hover:bg-navy-700/30 hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3.5 dark:text-white text-gray-900 font-medium">{l.name}</td>
                  <td className="px-5 py-3.5 dark:text-gray-300 text-gray-600">{l.amount}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <span className="dark:text-gray-400 text-gray-500 text-xs truncate max-w-[180px]">{l.url}</span>
                      <button onClick={() => handleCopy(l.url)} className="dark:text-gray-500 text-gray-400 hover:text-emerald-500 transition-colors">
                        {copied === l.url ? <CheckIcon size={14} className="text-emerald-400" /> : <CopyIcon size={14} />}
                      </button>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 dark:text-gray-500 text-gray-400 text-xs">{l.created}</td>
                  <td className="px-5 py-3.5"><StatusBadge status={l.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center dark:bg-black/60 bg-black/40 backdrop-blur-sm p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-200 border rounded-2xl p-6 w-full max-w-md shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold dark:text-white text-gray-900">Create Quick Link</h2>
                <button onClick={() => setModalOpen(false)} className="dark:text-gray-500 text-gray-400 hover:text-red-400 transition-colors"><XIcon size={18} /></button>
              </div>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalOpen(false); }}>
                <div>
                  <label className="block text-xs font-semibold dark:text-gray-300 text-gray-700 mb-2">Link Name</label>
                  <input className={inputClass} placeholder="e.g. Product Payment" />
                </div>
                <div>
                  <label className="block text-xs font-semibold dark:text-gray-300 text-gray-700 mb-2">Amount (PKR)</label>
                  <input type="number" className={inputClass} placeholder="5000" />
                </div>
                <div>
                  <label className="block text-xs font-semibold dark:text-gray-300 text-gray-700 mb-2">Expiry Date</label>
                  <input type="date" className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-semibold dark:text-gray-300 text-gray-700 mb-2">Description</label>
                  <textarea className={inputClass + ' resize-none'} rows={3} placeholder="Optional description" />
                </div>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="w-full bg-gradient-to-r from-emerald-400 to-teal-500 text-white font-bold py-2.5 rounded-xl text-sm transition-all shadow-glow">
                  Generate Link
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
}

