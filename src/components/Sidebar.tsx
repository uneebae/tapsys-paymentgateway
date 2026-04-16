import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboardIcon,
  CreditCardIcon,
  SparklesIcon,
  FileTextIcon,
  LinkIcon,
  TagIcon,
  RepeatIcon,
  SettingsIcon,
  ZapIcon,
} from 'lucide-react';

const navGroups = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', icon: LayoutDashboardIcon, path: '/dashboard' },
    ],
  },
  {
    label: 'Payments',
    items: [
      { label: 'Payments', icon: CreditCardIcon, path: '/payments' },
      { label: 'Payments 2.0', icon: SparklesIcon, path: '/payments-2' },
      { label: 'Invoices', icon: FileTextIcon, path: '/invoices' },
      { label: 'Quick Links', icon: LinkIcon, path: '/quick-links' },
    ],
  },
  {
    label: 'Commerce',
    items: [
      { label: 'Discounts', icon: TagIcon, path: '/discounts' },
      { label: 'Subscriptions', icon: RepeatIcon, path: '/subscriptions' },
    ],
  },
  {
    label: 'Account',
    items: [
      { label: 'Settings', icon: SettingsIcon, path: '/settings' },
    ],
  },
];

export function Sidebar() {
  const location = useLocation();
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-60 dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-200 border-r flex flex-col z-40 shadow-card-lg">
      {/* Logo */}
      <div className="px-5 py-5 dark:border-navy-700 border-gray-200 border-b">
        <Link to="/dashboard" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform">
            <ZapIcon size={15} className="text-white" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-bold dark:text-white text-gray-900 tracking-tight">Tapsys</span>
            <span className="text-[9px] dark:text-emerald-400 text-emerald-600 font-semibold tracking-widest uppercase">Payment Gateway</span>
          </div>
        </Link>
      </div>

      {/* Navigation groups */}
      <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="text-[10px] font-semibold dark:text-navy-500 text-gray-400 uppercase tracking-widest px-3 mb-1.5">
              {group.label}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-emerald-400/15 to-teal-500/10 text-emerald-400 dark:text-emerald-300 border border-emerald-400/20'
                        : 'dark:text-gray-400 text-gray-600 hover:dark:text-white hover:text-gray-900 hover:dark:bg-navy-700/60 hover:bg-gray-100'
                    }`}>
                    <item.icon size={17} className={isActive ? 'text-emerald-400' : ''} />
                    {item.label}
                    {isActive && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 dark:border-navy-700 border-gray-200 border-t">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-xs font-bold">
            U
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold dark:text-white text-gray-900 truncate">Uneeb Ahmed</p>
            <p className="text-[10px] dark:text-gray-500 text-gray-400 truncate">Business Account</p>
          </div>
        </div>
      </div>
    </aside>
  );
}