import { Link } from 'react-router-dom';
import { ZapIcon, ShieldCheckIcon, Globe2Icon } from 'lucide-react';

const footerSections = [
  {
    title: 'Products',
    links: ['Online Payments', 'Mobile Money', 'Invoicing', 'Subscriptions', 'Quick Links'],
  },
  {
    title: 'Developers',
    links: ['API Reference', 'SDKs', 'Webhooks', 'Sandbox', 'Changelog'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Pricing', 'Blog', 'Careers', 'Contact'],
  },
  {
    title: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Compliance', 'AML Policy'],
  },
];

export function Footer() {
  return (
    <footer className="dark:bg-navy-800 bg-gray-900 dark:border-navy-700 border-gray-800 border-t">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-glow">
                <ZapIcon size={16} className="text-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-sm font-bold text-white tracking-tight">Tapsys</span>
                <span className="text-[9px] text-emerald-400 font-semibold tracking-widest uppercase">Payment Gateway</span>
              </div>
            </Link>
            <p className="text-xs text-gray-400 leading-relaxed mb-4">
              Pakistan's leading payment gateway. Fast, secure, and reliable digital payments for every business.
            </p>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 bg-emerald-400/10 border border-emerald-400/20 rounded-full px-3 py-1">
                <ShieldCheckIcon size={11} className="text-emerald-400" />
                <span className="text-[10px] text-emerald-400 font-medium">PCI DSS</span>
              </div>
              <div className="flex items-center gap-1.5 bg-blue-400/10 border border-blue-400/20 rounded-full px-3 py-1">
                <Globe2Icon size={11} className="text-blue-400" />
                <span className="text-[10px] text-blue-400 font-medium">SBP Licensed</span>
              </div>
            </div>
          </div>

          {/* Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">{section.title}</h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-xs text-gray-400 hover:text-emerald-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Tapsys Payment Gateway. All rights reserved.
          </p>
          <p className="text-xs text-gray-600">Regulated by the State Bank of Pakistan (SBP)</p>
        </div>
      </div>
    </footer>
  );
}
