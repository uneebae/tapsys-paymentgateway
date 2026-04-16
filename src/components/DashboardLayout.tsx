import { Sidebar } from './Sidebar';
import { BellIcon, SunIcon, MoonIcon, ChevronDownIcon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useEnvironment } from '../context/EnvironmentContext';

interface DashboardLayoutProps {
  title: string;
  children: React.ReactNode;
}

export function DashboardLayout({ title, children }: DashboardLayoutProps) {
  const { theme, toggleTheme } = useTheme();
  const { environment } = useEnvironment();

  return (
    <div className="min-h-screen dark:bg-navy-900 bg-gray-50 flex">
      <Sidebar />
      <div className="flex-1 ml-60 flex flex-col min-h-screen">
        {/* Header */}
        <header className="flex items-center justify-between px-6 py-3.5 dark:border-navy-700 border-gray-200 border-b dark:bg-navy-900/90 bg-white/90 backdrop-blur-md sticky top-0 z-30">
          <div>
            <h1 className="text-base font-semibold dark:text-white text-gray-900">{title}</h1>
            <p className="text-[11px] dark:text-gray-500 text-gray-400">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Environment indicator */}
            <div className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 ${
              environment === 'sandbox'
                ? 'dark:bg-amber-500/10 bg-amber-100 dark:text-amber-400 text-amber-700'
                : 'dark:bg-emerald-500/10 bg-emerald-100 dark:text-emerald-400 text-emerald-700'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${environment === 'sandbox' ? 'bg-amber-400' : 'bg-emerald-400 animate-pulse'}`} />
              {environment === 'sandbox' ? 'Sandbox' : 'Live'}
            </div>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-lg dark:bg-navy-800 bg-gray-100 dark:border-navy-700 border-gray-200 border flex items-center justify-center dark:text-gray-400 text-gray-600 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
              aria-label="Toggle theme">
              {theme === 'dark' ? <SunIcon size={16} /> : <MoonIcon size={16} />}
            </button>

            {/* Notifications */}
            <button className="w-9 h-9 rounded-lg dark:bg-navy-800 bg-gray-100 dark:border-navy-700 border-gray-200 border flex items-center justify-center dark:text-gray-400 text-gray-600 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors relative">
              <BellIcon size={16} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-400" />
            </button>

            {/* User */}
            <button className="flex items-center gap-2 pl-2 pr-3 py-1.5 dark:bg-navy-800 bg-gray-100 dark:border-navy-700 border-gray-200 border rounded-lg dark:hover:bg-navy-700 hover:bg-gray-200 transition-colors">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-xs font-bold">
                U
              </div>
              <span className="text-xs font-medium dark:text-gray-300 text-gray-700">Uneeb</span>
              <ChevronDownIcon size={12} className="dark:text-gray-400 text-gray-500" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
