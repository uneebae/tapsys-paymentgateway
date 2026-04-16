import { useState } from 'react';
import { motion } from 'framer-motion';
import { SearchIcon, DownloadIcon } from 'lucide-react';
import { DashboardLayout } from '../components/DashboardLayout';
import { EnvironmentTabs } from '../components/EnvironmentTabs';
import { StatusBadge } from '../components/StatusBadge';
import { useEnvironment } from '../context/EnvironmentContext';

const mockPayments = [
  { id: 'TXN-9A3F1B', customer: 'Ali Hassan', amount: 'PKR 12,500', method: 'Visa', status: 'Captured', date: 'Apr 14, 2025 14:32' },
  { id: 'TXN-7B2E4C', customer: 'Sara Ahmed', amount: 'PKR 8,200', method: 'Mastercard', status: 'Captured', date: 'Apr 14, 2025 13:15' },
  { id: 'TXN-5C1D8E', customer: 'Usman Khan', amount: 'PKR 45,000', method: 'Bank', status: 'Failed', date: 'Apr 13, 2025 18:44' },
  { id: 'TXN-3E9F2A', customer: 'Fatima Noor', amount: 'PKR 3,750', method: 'Wallet', status: 'Refunded', date: 'Apr 13, 2025 11:20' },
  { id: 'TXN-1D7A6B', customer: 'Bilal Raza', amount: 'PKR 22,100', method: 'Visa', status: 'Captured', date: 'Apr 12, 2025 09:55' },
  { id: 'TXN-8F4C3D', customer: 'Ayesha Malik', amount: 'PKR 6,800', method: 'Mastercard', status: 'Disputed', date: 'Apr 12, 2025 08:30' },
  { id: 'TXN-2G5H7I', customer: 'Zain Ul Abdin', amount: 'PKR 15,300', method: 'Visa', status: 'Captured', date: 'Apr 11, 2025 16:12' },
  { id: 'TXN-6J8K1L', customer: 'Hira Batool', amount: 'PKR 9,900', method: 'Wallet', status: 'Pending', date: 'Apr 11, 2025 14:48' },
  { id: 'TXN-4M2N5O', customer: 'Tariq Jameel', amount: 'PKR 31,200', method: 'Bank', status: 'Captured', date: 'Apr 10, 2025 10:05' },
  { id: 'TXN-0P3Q8R', customer: 'Nadia Shah', amount: 'PKR 4,500', method: 'Mastercard', status: 'Failed', date: 'Apr 10, 2025 07:22' },
];

export function PaymentsPage() {
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const { environment } = useEnvironment();

  const filtered = mockPayments.filter((p) => {
    if (statusFilter !== 'All' && p.status !== statusFilter) return false;
    if (search && !p.id.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const inputClass = 'dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-300 border rounded-xl px-3 py-2.5 text-sm dark:text-white text-gray-900 dark:placeholder-gray-500 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all';

  return (
    <DashboardLayout title="Payments">
      {/* Environment Tabs */}
      <div className="mb-6">
        <EnvironmentTabs />
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-3">
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={inputClass}>
              <option>All</option>
              <option>Captured</option>
              <option>Refunded</option>
              <option>Failed</option>
              <option>Disputed</option>
            </select>
            <input type="date" className={inputClass} />
            <input type="date" className={inputClass} />
            <div className="relative">
              <SearchIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 dark:text-gray-500 text-gray-400" />
              <input
                type="text"
                placeholder="Search Txn ID"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={inputClass + ' pl-8'}
              />
            </div>
          </div>
          <button className="flex items-center gap-2 dark:border-navy-700 border-gray-300 border dark:text-gray-300 text-gray-700 dark:hover:text-white hover:text-gray-900 dark:hover:border-gray-600 hover:border-gray-400 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors">
            <DownloadIcon size={14} /> Export CSV
          </button>
        </div>

        <div className="dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-200 border rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs dark:text-gray-500 text-gray-400 dark:border-navy-700 border-gray-200 border-b dark:bg-navy-900/50 bg-gray-50">
                  <th className="text-left px-5 py-3.5 font-semibold">Txn ID</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Customer</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Amount</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Method</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Status</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Date & Time</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="dark:border-navy-700/50 border-gray-100 border-b dark:hover:bg-navy-700/30 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5 font-mono text-xs dark:text-gray-300 text-gray-600">{p.id}</td>
                    <td className="px-5 py-3.5 dark:text-white text-gray-900 font-medium">{p.customer}</td>
                    <td className="px-5 py-3.5 dark:text-white text-gray-900 font-semibold">{p.amount}</td>
                    <td className="px-5 py-3.5 dark:text-gray-400 text-gray-500">{p.method}</td>
                    <td className="px-5 py-3.5"><StatusBadge status={p.status} /></td>
                    <td className="px-5 py-3.5 dark:text-gray-500 text-gray-400 text-xs">{p.date}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <button className="text-xs text-emerald-500 hover:text-emerald-400 font-medium">View</button>
                        <button className="text-xs dark:text-gray-500 text-gray-400 hover:text-amber-400 font-medium">Refund</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between px-5 py-3.5 dark:border-navy-700 border-gray-200 border-t">
            <p className="text-xs dark:text-gray-500 text-gray-400 font-medium">{filtered.length} results</p>
            <div className="flex items-center gap-2">
              <button onClick={() => setPage(Math.max(1, page - 1))} className="text-xs dark:text-gray-400 text-gray-500 hover:text-emerald-500 px-3 py-1.5 rounded-lg dark:border-navy-700 border-gray-200 border dark:hover:border-gray-600 hover:border-gray-400 transition-colors font-medium">Previous</button>
              <span className="text-xs text-white bg-emerald-500 px-3 py-1.5 rounded-lg font-bold">{page}</span>
              <button onClick={() => setPage(page + 1)} className="text-xs dark:text-gray-400 text-gray-500 hover:text-emerald-500 px-3 py-1.5 rounded-lg dark:border-navy-700 border-gray-200 border dark:hover:border-gray-600 hover:border-gray-400 transition-colors font-medium">Next</button>
            </div>
          </div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
