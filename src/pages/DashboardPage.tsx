import { motion } from 'framer-motion';
import { DashboardLayout } from '../components/DashboardLayout';
import { EnvironmentTabs } from '../components/EnvironmentTabs';
import { StatusBadge } from '../components/StatusBadge';
import { TrendingUpIcon, TrendingDownIcon, ArrowUpRightIcon } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { useTheme } from '../context/ThemeContext';
import { useEnvironment } from '../context/EnvironmentContext';

const kpis = [
  { label: "Today's Volume", value: 'PKR 1,245,000', change: '+12.3%', trend: 'up' as const },
  { label: 'Gross Volume (MTD)', value: 'PKR 45,230,000', change: '+8.7%', trend: 'up' as const },
  { label: 'Net Volume (MTD)', value: 'PKR 43,100,000', change: '+6.2%', trend: 'up' as const },
  { label: 'Success Rate', value: '97.2%', change: '-0.3%', trend: 'down' as const },
];

const barData = Array.from({ length: 30 }, (_, i) => ({
  day: `${i + 1}`,
  volume: Math.floor(Math.random() * 800000 + 200000),
}));

const recentTxns = [
  { id: 'TXN-9A3F1', amount: 'PKR 12,500', status: 'Captured', method: 'Visa', date: 'Apr 14, 2025' },
  { id: 'TXN-7B2E4', amount: 'PKR 8,200', status: 'Captured', method: 'Mastercard', date: 'Apr 14, 2025' },
  { id: 'TXN-5C1D8', amount: 'PKR 45,000', status: 'Failed', method: 'Bank', date: 'Apr 13, 2025' },
  { id: 'TXN-3E9F2', amount: 'PKR 3,750', status: 'Refunded', method: 'Wallet', date: 'Apr 13, 2025' },
  { id: 'TXN-1D7A6', amount: 'PKR 22,100', status: 'Captured', method: 'Visa', date: 'Apr 12, 2025' },
];

const pieData = [
  { name: 'Visa', value: 42, color: '#4ade80' },
  { name: 'Mastercard', value: 28, color: '#14b8a6' },
  { name: 'Wallet', value: 18, color: '#3b82f6' },
  { name: 'Bank', value: 12, color: '#a78bfa' },
];

const fadeIn = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06, duration: 0.4 } }),
};

export function DashboardPage() {
  const { isDark } = useTheme();
  const { environment } = useEnvironment();

  const gridStroke = isDark ? '#1E293B' : '#E2E8F0';
  const tickFill = isDark ? '#9CA3AF' : '#64748B';
  const tooltipBg = isDark ? '#111827' : '#FFFFFF';
  const tooltipBorder = isDark ? '#1E293B' : '#E2E8F0';
  const tooltipColor = isDark ? '#F9FAFB' : '#0F172A';
  const barFill = '#4ade80';

  return (
    <DashboardLayout title="Dashboard">
      {/* Environment Tabs */}
      <div className="mb-6">
        <EnvironmentTabs />
      </div>

      {/* Environment badge */}
      <div className="mb-4 flex items-center gap-2">
        <span className="text-xs font-semibold dark:text-gray-400 text-gray-500">Currently viewing:</span>
        <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
          environment === 'sandbox'
            ? 'dark:bg-amber-500/20 bg-amber-100 dark:text-amber-300 text-amber-700'
            : 'dark:bg-emerald-500/20 bg-emerald-100 dark:text-emerald-300 text-emerald-700 shadow-glow'
        }`}>
          <span className={`w-2 h-2 rounded-full ${environment === 'sandbox' ? 'bg-amber-400' : 'bg-emerald-400 animate-pulse'}`} />
          {environment === 'sandbox' ? 'Sandbox (Test Data)' : 'Live (Production Data)'}
        </span>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpis.map((kpi, i) => (
          <motion.div
            key={kpi.label}
            custom={i}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-200 border rounded-2xl p-5 hover:shadow-card-lg transition-shadow">
            <p className="text-xs dark:text-gray-500 text-gray-400 font-semibold uppercase tracking-wider">{kpi.label}</p>
            <div className="flex items-end justify-between mt-2">
              <p className="text-xl font-extrabold dark:text-white text-gray-900">{kpi.value}</p>
              <span className={`flex items-center gap-0.5 text-xs font-semibold ${kpi.trend === 'up' ? 'text-emerald-500' : 'text-red-400'}`}>
                {kpi.trend === 'up' ? <TrendingUpIcon size={13} /> : <TrendingDownIcon size={13} />}
                {kpi.change}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Chart */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-200 border rounded-2xl p-5 mb-6">
        <h2 className="text-sm font-semibold dark:text-white text-gray-900 mb-4">Transaction Volume — Last 30 Days</h2>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
            <XAxis dataKey="day" tick={{ fill: tickFill, fontSize: 10 }} axisLine={{ stroke: gridStroke }} tickLine={false} />
            <YAxis tick={{ fill: tickFill, fontSize: 10 }} axisLine={{ stroke: gridStroke }} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
            <Tooltip
              contentStyle={{ backgroundColor: tooltipBg, border: `1px solid ${tooltipBorder}`, borderRadius: 12, color: tooltipColor, fontSize: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              formatter={(value: number) => [`PKR ${value.toLocaleString()}`, 'Volume']}
            />
            <Bar dataKey="volume" fill={barFill} radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Bottom grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-200 border rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold dark:text-white text-gray-900">Recent Transactions</h2>
            <button className="text-xs text-emerald-500 font-medium flex items-center gap-1 hover:text-emerald-400">
              View All <ArrowUpRightIcon size={12} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs dark:text-gray-500 text-gray-400 dark:border-navy-700 border-gray-200 border-b">
                  <th className="text-left pb-3 font-semibold">Txn ID</th>
                  <th className="text-left pb-3 font-semibold">Amount</th>
                  <th className="text-left pb-3 font-semibold">Status</th>
                  <th className="text-left pb-3 font-semibold">Method</th>
                  <th className="text-left pb-3 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentTxns.map((txn) => (
                  <tr key={txn.id} className="dark:border-navy-700/50 border-gray-100 border-b dark:hover:bg-navy-700/30 hover:bg-gray-50 transition-colors">
                    <td className="py-3 dark:text-gray-300 text-gray-700 font-mono text-xs">{txn.id}</td>
                    <td className="py-3 dark:text-white text-gray-900 font-semibold">{txn.amount}</td>
                    <td className="py-3"><StatusBadge status={txn.status} /></td>
                    <td className="py-3 dark:text-gray-400 text-gray-500">{txn.method}</td>
                    <td className="py-3 dark:text-gray-500 text-gray-400 text-xs">{txn.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-200 border rounded-2xl p-5">
          <h2 className="text-sm font-semibold dark:text-white text-gray-900 mb-4">Payment Methods</h2>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={85} dataKey="value" stroke="none">
                {pieData.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
              </Pie>
              <Legend formatter={(value) => <span style={{ color: tickFill, fontSize: 12, fontWeight: 500 }}>{value}</span>} />
              <Tooltip
                contentStyle={{ backgroundColor: tooltipBg, border: `1px solid ${tooltipBorder}`, borderRadius: 12, color: tooltipColor, fontSize: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                formatter={(value: number) => [`${value}%`, 'Share']}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}

