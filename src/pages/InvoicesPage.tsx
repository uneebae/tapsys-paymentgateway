import { useState } from 'react';
import { motion } from 'framer-motion';
import { SearchIcon, DownloadIcon, PlusIcon } from 'lucide-react';
import { DashboardLayout } from '../components/DashboardLayout';
import { StatusBadge } from '../components/StatusBadge';

const mockInvoices = [
  { id: 'INV-001', client: 'TechCorp Solutions', amount: 'PKR 125,000', status: 'Paid', dueDate: 'Apr 15, 2025', issueDate: 'Apr 1, 2025' },
  { id: 'INV-002', client: 'Digital Innovations Ltd', amount: 'PKR 85,500', status: 'Pending', dueDate: 'Apr 20, 2025', issueDate: 'Apr 5, 2025' },
  { id: 'INV-003', client: 'StartUp Ventures', amount: 'PKR 45,000', status: 'Overdue', dueDate: 'Apr 10, 2025', issueDate: 'Mar 25, 2025' },
  { id: 'INV-004', client: 'Enterprise Systems', amount: 'PKR 200,000', status: 'Paid', dueDate: 'Apr 18, 2025', issueDate: 'Apr 3, 2025' },
  { id: 'INV-005', client: 'Creative Agency Pro', amount: 'PKR 65,750', status: 'Pending', dueDate: 'Apr 25, 2025', issueDate: 'Apr 10, 2025' },
];

export function InvoicesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const filteredInvoices = mockInvoices.filter(
    (invoice) => invoice.client.toLowerCase().includes(searchQuery.toLowerCase()) || invoice.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout title="Invoices">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 dark:text-gray-500 text-gray-400" size={16} />
            <input
              type="text" placeholder="Search invoices..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-300 border rounded-xl pl-10 pr-4 py-2.5 text-sm dark:text-white text-gray-900 dark:placeholder-gray-500 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
          </div>
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="flex items-center gap-2 bg-gradient-to-r from-emerald-400 to-teal-500 text-white font-semibold px-5 py-2.5 rounded-xl text-sm shadow-glow hover:shadow-glow-lg">
            <PlusIcon size={16} /> Create Invoice
          </motion.button>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-200 border rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="dark:border-navy-700 border-gray-200 border-b dark:bg-navy-900/50 bg-gray-50">
                  <th className="px-5 py-3.5 text-left text-xs font-semibold dark:text-gray-500 text-gray-400">Invoice ID</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold dark:text-gray-500 text-gray-400">Client</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold dark:text-gray-500 text-gray-400">Amount</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold dark:text-gray-500 text-gray-400">Issue Date</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold dark:text-gray-500 text-gray-400">Due Date</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold dark:text-gray-500 text-gray-400">Status</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold dark:text-gray-500 text-gray-400">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredInvoices.map((invoice) => (
                  <tr key={invoice.id} className="dark:border-navy-700/50 border-gray-100 border-b dark:hover:bg-navy-700/30 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5 text-sm font-semibold dark:text-white text-gray-900">{invoice.id}</td>
                    <td className="px-5 py-3.5 text-sm dark:text-gray-300 text-gray-600">{invoice.client}</td>
                    <td className="px-5 py-3.5 text-sm font-semibold dark:text-white text-gray-900">{invoice.amount}</td>
                    <td className="px-5 py-3.5 text-xs dark:text-gray-400 text-gray-500">{invoice.issueDate}</td>
                    <td className="px-5 py-3.5 text-xs dark:text-gray-400 text-gray-500">{invoice.dueDate}</td>
                    <td className="px-5 py-3.5"><StatusBadge status={invoice.status} /></td>
                    <td className="px-5 py-3.5"><button className="text-emerald-500 hover:text-emerald-400 transition-colors"><DownloadIcon size={16} /></button></td>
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

