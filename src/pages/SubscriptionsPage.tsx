import { useState } from 'react';
import { motion } from 'framer-motion';
import { SearchIcon, PlusIcon, PauseIcon, PlayIcon } from 'lucide-react';
import { DashboardLayout } from '../components/DashboardLayout';
import { StatusBadge } from '../components/StatusBadge';

const mockSubscriptions = [
  { id: 'SUB-001', customer: 'TechCorp Ltd', plan: 'Premium Monthly', amount: 'PKR 5,000', status: 'Active', startDate: 'Apr 1, 2025', nextBilling: 'May 1, 2025' },
  { id: 'SUB-002', customer: 'Digital Solutions', plan: 'Enterprise Annual', amount: 'PKR 120,000', status: 'Active', startDate: 'Jan 15, 2025', nextBilling: 'Jan 15, 2026' },
  { id: 'SUB-003', customer: 'StartUp Hub', plan: 'Basic Monthly', amount: 'PKR 1,500', status: 'Paused', startDate: 'Mar 1, 2025', nextBilling: '-' },
  { id: 'SUB-004', customer: 'Creative Studio', plan: 'Professional Quarterly', amount: 'PKR 12,000', status: 'Active', startDate: 'Feb 1, 2025', nextBilling: 'May 1, 2025' },
  { id: 'SUB-005', customer: 'E-Commerce Pro', plan: 'Premium Monthly', amount: 'PKR 5,000', status: 'Cancelled', startDate: 'Dec 1, 2024', nextBilling: '-' },
];

export function SubscriptionsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const filtered = mockSubscriptions.filter(
    (s) => s.customer.toLowerCase().includes(searchQuery.toLowerCase()) || s.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout title="Subscriptions">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 dark:text-gray-500 text-gray-400" size={16} />
            <input type="text" placeholder="Search subscriptions..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-300 border rounded-xl pl-10 pr-4 py-2.5 text-sm dark:text-white text-gray-900 dark:placeholder-gray-500 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400" />
          </div>
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="flex items-center gap-2 bg-gradient-to-r from-emerald-400 to-teal-500 text-white font-semibold px-5 py-2.5 rounded-xl text-sm shadow-glow hover:shadow-glow-lg">
            <PlusIcon size={16} /> New Subscription
          </motion.button>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-200 border rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="dark:border-navy-700 border-gray-200 border-b dark:bg-navy-900/50 bg-gray-50">
                  <th className="px-5 py-3.5 text-left text-xs font-semibold dark:text-gray-500 text-gray-400">Customer</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold dark:text-gray-500 text-gray-400">Plan</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold dark:text-gray-500 text-gray-400">Amount</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold dark:text-gray-500 text-gray-400">Started</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold dark:text-gray-500 text-gray-400">Next Billing</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold dark:text-gray-500 text-gray-400">Status</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold dark:text-gray-500 text-gray-400">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s) => (
                  <tr key={s.id} className="dark:border-navy-700/50 border-gray-100 border-b dark:hover:bg-navy-700/30 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5 text-sm font-medium dark:text-white text-gray-900">{s.customer}</td>
                    <td className="px-5 py-3.5 text-sm dark:text-gray-300 text-gray-600">{s.plan}</td>
                    <td className="px-5 py-3.5 text-sm font-semibold dark:text-white text-gray-900">{s.amount}</td>
                    <td className="px-5 py-3.5 text-xs dark:text-gray-400 text-gray-500">{s.startDate}</td>
                    <td className="px-5 py-3.5 text-xs dark:text-gray-400 text-gray-500">{s.nextBilling}</td>
                    <td className="px-5 py-3.5"><StatusBadge status={s.status} /></td>
                    <td className="px-5 py-3.5">
                      {s.status === 'Active' && <button className="text-amber-400 hover:text-amber-300 transition-colors"><PauseIcon size={15} /></button>}
                      {s.status === 'Paused' && <button className="text-emerald-400 hover:text-emerald-300 transition-colors"><PlayIcon size={15} /></button>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}

