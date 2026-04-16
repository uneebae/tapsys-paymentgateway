import { useState } from 'react';
import { motion } from 'framer-motion';
import { SaveIcon, BellIcon, ShieldIcon, UserIcon } from 'lucide-react';
import { DashboardLayout } from '../components/DashboardLayout';

const inputCls = 'w-full dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-300 border rounded-xl px-4 py-2.5 dark:text-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-colors';
const labelCls = 'block text-sm font-semibold dark:text-gray-300 text-gray-600 mb-2';
const cardCls = 'dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-200 border rounded-2xl p-6';

export function SettingsPage() {
  const [settings, setSettings] = useState({
    businessName: 'TechCorp Solutions',
    email: 'contact@techcorp.com',
    phone: '+92 300 1234567',
    website: 'https://techcorp.com',
    timezone: 'PKT',
    currency: 'PKR',
    notifications: true,
    emailUpdates: true,
    smsAlerts: false
  });

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <DashboardLayout title="Settings">
      <div className="space-y-6 max-w-3xl">
        {/* Account Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cardCls}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <UserIcon className="text-emerald-400" size={20} />
            </div>
            <h3 className="text-lg font-bold dark:text-white text-gray-900">Account Settings</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className={labelCls}>Business Name</label>
              <input
                type="text"
                value={settings.businessName}
                onChange={(e) => setSettings({ ...settings, businessName: e.target.value })}
                className={inputCls}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Email</label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Phone</label>
                <input
                  type="tel"
                  value={settings.phone}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Website</label>
              <input
                type="url"
                value={settings.website}
                onChange={(e) => setSettings({ ...settings, website: e.target.value })}
                className={inputCls}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Timezone</label>
                <select
                  value={settings.timezone}
                  onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                  className={inputCls}>
                  <option>PKT</option>
                  <option>UTC</option>
                  <option>EST</option>
                  <option>GMT</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Currency</label>
                <select
                  value={settings.currency}
                  onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
                  className={inputCls}>
                  <option>PKR</option>
                  <option>USD</option>
                  <option>EUR</option>
                  <option>GBP</option>
                </select>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={cardCls}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
              <BellIcon className="text-blue-400" size={20} />
            </div>
            <h3 className="text-lg font-bold dark:text-white text-gray-900">Notifications</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium dark:text-white text-gray-900">Email Notifications</p>
                <p className="text-xs dark:text-gray-400 text-gray-500 mt-1">Receive updates via email</p>
              </div>
              <button
                onClick={() => setSettings({ ...settings, emailUpdates: !settings.emailUpdates })}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  settings.emailUpdates ? 'bg-emerald-500' : 'dark:bg-navy-700 bg-gray-300'
                }`}>
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                    settings.emailUpdates ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium dark:text-white text-gray-900">SMS Alerts</p>
                <p className="text-xs dark:text-gray-400 text-gray-500 mt-1">Get immediate alerts via SMS</p>
              </div>
              <button
                onClick={() => setSettings({ ...settings, smsAlerts: !settings.smsAlerts })}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  settings.smsAlerts ? 'bg-emerald-500' : 'dark:bg-navy-700 bg-gray-300'
                }`}>
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                    settings.smsAlerts ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium dark:text-white text-gray-900">Push Notifications</p>
                <p className="text-xs dark:text-gray-400 text-gray-500 mt-1">Enable browser push notifications</p>
              </div>
              <button
                onClick={() => setSettings({ ...settings, notifications: !settings.notifications })}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  settings.notifications ? 'bg-emerald-500' : 'dark:bg-navy-700 bg-gray-300'
                }`}>
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                    settings.notifications ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Security */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={cardCls}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
              <ShieldIcon className="text-red-400" size={20} />
            </div>
            <h3 className="text-lg font-bold dark:text-white text-gray-900">Security</h3>
          </div>

          <div className="space-y-3">
            <button className="w-full dark:bg-navy-900 bg-gray-50 dark:hover:bg-navy-700/50 hover:bg-gray-100 dark:border-navy-700 border-gray-200 border rounded-xl px-4 py-3 text-left font-medium dark:text-white text-gray-900 transition-colors">
              Change Password
            </button>
            <button className="w-full dark:bg-navy-900 bg-gray-50 dark:hover:bg-navy-700/50 hover:bg-gray-100 dark:border-navy-700 border-gray-200 border rounded-xl px-4 py-3 text-left font-medium dark:text-white text-gray-900 transition-colors">
              Two-Factor Authentication
            </button>
            <button className="w-full dark:bg-navy-900 bg-gray-50 dark:hover:bg-navy-700/50 hover:bg-gray-100 dark:border-navy-700 border-gray-200 border rounded-xl px-4 py-3 text-left font-medium dark:text-white text-gray-900 transition-colors">
              View Active Sessions
            </button>
          </div>
        </motion.div>

        {/* Save Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-end gap-4">
          {saved && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-emerald-400 text-sm font-medium">
              Changes saved successfully!
            </motion.p>
          )}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSave}
            className="flex items-center gap-2 bg-gradient-to-r from-emerald-400 to-teal-500 text-white font-bold px-6 py-2.5 rounded-xl transition-all shadow-glow hover:shadow-glow-lg">
            <SaveIcon size={18} />
            Save Changes
          </motion.button>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
