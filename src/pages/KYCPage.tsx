import { useState } from 'react';
import { motion } from 'framer-motion';
import { UploadIcon, ShieldCheckIcon, CheckIcon } from 'lucide-react';
import { DashboardLayout } from '../components/DashboardLayout';

const steps = ['Business Info', 'Documents', 'Review'];
const documents = ['CNIC (Front)', 'CNIC (Back)', 'Business Registration Certificate', 'Bank Account Statement'];

export function KYCPage() {
  const [currentStep] = useState(1);
  const [uploaded, setUploaded] = useState<Record<string, boolean>>({});

  return (
    <DashboardLayout title="KYC Verification">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="max-w-2xl mx-auto">
        {/* Steps */}
        <div className="flex items-center justify-between mb-10">
          {steps.map((step, i) => (
            <div key={step} className="flex items-center gap-2 flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                i < currentStep ? 'bg-sky-500 text-white' : i === currentStep ? 'bg-gradient-to-r from-sky-400 to-blue-500 text-white shadow-glow' : 'dark:bg-navy-700 bg-gray-200 dark:text-gray-500 text-gray-400'
              }`}>
                {i < currentStep ? <CheckIcon size={14} /> : i + 1}
              </div>
              <span className={`text-xs font-semibold ${i <= currentStep ? 'dark:text-white text-gray-900' : 'dark:text-gray-500 text-gray-400'}`}>
                {step}
              </span>
              {i < steps.length - 1 && <div className={`flex-1 h-px mx-2 ${i < currentStep ? 'bg-sky-500' : 'dark:bg-navy-700 bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        <h2 className="text-lg font-bold dark:text-white text-gray-900 mb-6">Upload Documents</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {documents.map((doc) => (
            <button
              key={doc}
              onClick={() => setUploaded({ ...uploaded, [doc]: true })}
              className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all ${
                uploaded[doc]
                  ? 'border-sky-500/50 dark:bg-sky-500/5 bg-sky-50'
                  : 'dark:border-navy-700 border-gray-300 dark:hover:border-gray-600 hover:border-gray-400 dark:bg-navy-800 bg-white'
              }`}>
              <div className="flex flex-col items-center gap-2">
                {uploaded[doc] ? <ShieldCheckIcon size={24} className="text-sky-400" /> : <UploadIcon size={24} className="dark:text-gray-500 text-gray-400" />}
                <p className="text-sm font-semibold dark:text-white text-gray-900">{doc}</p>
                <p className="text-xs dark:text-gray-500 text-gray-400">{uploaded[doc] ? 'Uploaded successfully' : 'Click to upload or drag & drop'}</p>
                {!uploaded[doc] && <p className="text-[10px] dark:text-gray-600 text-gray-400">PDF, PNG, JPG up to 5MB</p>}
              </div>
            </button>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gradient-to-r from-sky-400 to-blue-500 text-white font-bold py-3 rounded-xl text-sm transition-all shadow-glow hover:shadow-glow-lg">
          Save & Continue
        </motion.button>

        <p className="text-xs dark:text-gray-500 text-gray-400 text-center mt-4 flex items-center justify-center gap-1.5">
          <ShieldCheckIcon size={12} /> All documents are encrypted and stored securely
        </p>
      </motion.div>
    </DashboardLayout>
  );
}
