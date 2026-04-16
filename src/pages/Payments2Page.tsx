import { motion } from 'framer-motion';
import { DownloadIcon } from 'lucide-react';
import { DashboardLayout } from '../components/DashboardLayout';
import { EnvironmentTabs } from '../components/EnvironmentTabs';
import { StatusBadge } from '../components/StatusBadge';
import { useEnvironment } from '../context/EnvironmentContext';

const summaryCards = [
  { label: 'Avg Risk Score', value: '42', color: 'text-amber-400' },
  { label: 'High Risk Txns %', value: '8.3%', color: 'text-red-400' },
  { label: 'Settled Today', value: 'PKR 2,340,000', color: 'text-emerald-400' },
];

function RiskPill({ score }: { score: number }) {
  const cls = score < 30
    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
    : score < 70
    ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
    : 'bg-red-500/10 text-red-600 dark:text-red-400';
  return <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${cls}`}>{score}</span>;
}

const mockData = [
  { id: 'TXN-9A3F1B', customer: 'Ali Hassan', amount: 'PKR 12,500', risk: 15, tracker: 'Settled', method: 'Visa', scheme: 'Visa' },
  { id: 'TXN-7B2E4C', customer: 'Sara Ahmed', amount: 'PKR 8,200', risk: 42, tracker: 'Settled', method: 'Mastercard', scheme: 'Mastercard' },
  { id: 'TXN-5C1D8E', customer: 'Usman Khan', amount: 'PKR 45,000', risk: 78, tracker: 'Processing', method: 'Bank', scheme: 'Bank Transfer' },
  { id: 'TXN-3E9F2A', customer: 'Fatima Noor', amount: 'PKR 3,750', risk: 8, tracker: 'Settled', method: 'Wallet', scheme: 'JazzCash' },
  { id: 'TXN-1D7A6B', customer: 'Bilal Raza', amount: 'PKR 22,100', risk: 55, tracker: 'Initiated', method: 'Visa', scheme: 'Visa' },
  { id: 'TXN-8F4C3D', customer: 'Ayesha Malik', amount: 'PKR 6,800', risk: 91, tracker: 'Processing', method: 'Mastercard', scheme: 'Mastercard' },
  { id: 'TXN-2G5H7I', customer: 'Zain Ul Abdin', amount: 'PKR 15,300', risk: 22, tracker: 'Settled', method: 'Visa', scheme: 'Visa' },
  { id: 'TXN-6J8K1L', customer: 'Hira Batool', amount: 'PKR 9,900', risk: 65, tracker: 'Processing', method: 'Wallet', scheme: 'Easypaisa' },
];

export function Payments2Page() {
  const { environment } = useEnvironment();
  return (
    <DashboardLayout title="Payments 2.0">
      {/* Environment Tabs */}
      <div className="mb-6">
        <EnvironmentTabs />
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {summaryCards.map((c) => (
            <div key={c.label} className="dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-200 border rounded-2xl p-5">
              <p className="text-xs dark:text-gray-500 text-gray-400 font-semibold uppercase tracking-wider">{c.label}</p>
              <p className={`text-xl font-extrabold mt-2 ${c.color}`}>{c.value}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-end mb-4">
          <button className="flex items-center gap-2 dark:border-navy-700 border-gray-300 border dark:text-gray-300 text-gray-700 dark:hover:text-white hover:text-gray-900 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors">
            <DownloadIcon size={14} /> Export Report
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
                  <th className="text-left px-5 py-3.5 font-semibold">Risk Score</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Tracker</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Method</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Scheme</th>
                </tr>
              </thead>
              <tbody>
                {mockData.map((p) => (
                  <tr key={p.id} className="dark:border-navy-700/50 border-gray-100 border-b dark:hover:bg-navy-700/30 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5 font-mono text-xs dark:text-gray-300 text-gray-600">{p.id}</td>
                    <td className="px-5 py-3.5 dark:text-white text-gray-900 font-medium">{p.customer}</td>
                    <td className="px-5 py-3.5 dark:text-white text-gray-900 font-semibold">{p.amount}</td>
                    <td className="px-5 py-3.5"><RiskPill score={p.risk} /></td>
                    <td className="px-5 py-3.5"><StatusBadge status={p.tracker} /></td>
                    <td className="px-5 py-3.5 dark:text-gray-400 text-gray-500">{p.method}</td>
                    <td className="px-5 py-3.5 dark:text-gray-400 text-gray-500">{p.scheme}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
