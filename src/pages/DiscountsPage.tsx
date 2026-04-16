import { useState } from 'react';
import { motion } from 'framer-motion';
import { SearchIcon, PlusIcon, TrashIcon } from 'lucide-react';
import { DashboardLayout } from '../components/DashboardLayout';

const mockDiscounts = [
  { id: 'DSC-001', code: 'LAUNCH2025', discount: '20%', type: 'Percentage', uses: '125 / 500', status: 'Active', expiry: 'Dec 31, 2025' },
  { id: 'DSC-002', code: 'FLAT500', discount: 'PKR 500', type: 'Fixed', uses: '89 / 1000', status: 'Active', expiry: 'Jun 30, 2025' },
  { id: 'DSC-003', code: 'SUMMER15', discount: '15%', type: 'Percentage', uses: '0 / 200', status: 'Scheduled', expiry: 'Aug 31, 2025' },
  { id: 'DSC-004', code: 'VIP50', discount: '50%', type: 'Percentage', uses: '12 / 50', status: 'Active', expiry: 'May 31, 2025' },
  { id: 'DSC-005', code: 'OLDCODE123', discount: '10%', type: 'Percentage', uses: '200 / 200', status: 'Expired', expiry: 'Mar 31, 2025' },
];

function getStatusColor(status: string) {
  switch (status) {
    case 'Active': return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400';
    case 'Scheduled': return 'bg-violet-500/10 text-violet-600 dark:text-violet-400';
    case 'Expired': return 'bg-red-500/10 text-red-600 dark:text-red-400';
    default: return 'bg-gray-500/10 text-gray-500';
  }
}

export function DiscountsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const filtered = mockDiscounts.filter((d) => d.code.toLowerCase().includes(searchQuery.toLowerCase()) || d.id.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <DashboardLayout title="Discounts">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 dark:text-gray-500 text-gray-400" size={16} />
            <input type="text" placeholder="Search discounts..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-300 border rounded-xl pl-10 pr-4 py-2.5 text-sm dark:text-white text-gray-900 dark:placeholder-gray-500 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400" />
          </div>
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="flex items-center gap-2 bg-gradient-to-r from-emerald-400 to-teal-500 text-white font-semibold px-5 py-2.5 rounded-xl text-sm shadow-glow hover:shadow-glow-lg">
            <PlusIcon size={16} /> Create Discount
          </motion.button>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-200 border rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="dark:border-navy-700 border-gray-200 border-b dark:bg-navy-900/50 bg-gray-50">
                  <th className="px-5 py-3.5 text-left text-xs font-semibold dark:text-gray-500 text-gray-400">Code</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold dark:text-gray-500 text-gray-400">Discount</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold dark:text-gray-500 text-gray-400">Type</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold dark:text-gray-500 text-gray-400">Usage</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold dark:text-gray-500 text-gray-400">Status</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold dark:text-gray-500 text-gray-400">Expiry</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold dark:text-gray-500 text-gray-400">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((d) => (
                  <tr key={d.id} className="dark:border-navy-700/50 border-gray-100 border-b dark:hover:bg-navy-700/30 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5 text-sm font-mono dark:text-white text-gray-900 font-semibold">{d.code}</td>
                    <td className="px-5 py-3.5 text-sm dark:text-gray-300 text-gray-600 font-medium">{d.discount}</td>
                    <td className="px-5 py-3.5 text-xs dark:text-gray-400 text-gray-500">{d.type}</td>
                    <td className="px-5 py-3.5 text-xs dark:text-gray-400 text-gray-500">{d.uses}</td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusColor(d.status)}`}>
                        <span className="w-1.5 h-1.5 rounded-full mr-1.5 bg-current" />{d.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-xs dark:text-gray-400 text-gray-500">{d.expiry}</td>
                    <td className="px-5 py-3.5"><button className="text-red-400 hover:text-red-300 transition-colors"><TrashIcon size={15} /></button></td>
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
