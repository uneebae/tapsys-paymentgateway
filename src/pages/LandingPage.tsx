import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CreditCardIcon, ZapIcon, ShieldCheckIcon, ArrowRightIcon,
  SmartphoneIcon, TrendingUpIcon, LockIcon, Globe2Icon,
  CheckCircle2Icon, StarIcon, UsersIcon, BarChart3Icon,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const stats = [
  { label: 'Transactions Processed', value: '12M+' },
  { label: 'Businesses Onboarded', value: '8,500+' },
  { label: 'Uptime SLA', value: '99.99%' },
  { label: 'Countries Supported', value: '1' },
];

const paymentMethods = [
  { icon: CreditCardIcon, label: 'Card Payments', desc: 'Visa, Mastercard, UnionPay & more', color: 'from-blue-400 to-cyan-500' },
  { icon: SmartphoneIcon, label: 'Mobile Wallets', desc: 'JazzCash, Easypaisa & others', color: 'from-sky-400 to-blue-500' },
  { icon: TrendingUpIcon, label: 'Recurring Billing', desc: 'Subscriptions & installments', color: 'from-blue-500 to-indigo-500' },
  { icon: ZapIcon, label: 'QR & Tap to Pay', desc: 'Instant contactless payments', color: 'from-cyan-400 to-blue-500' },
];

const features = [
  { icon: ZapIcon, title: 'Easy Integration', desc: 'Simple REST APIs and ready-made SDKs for any tech stack. Go live in minutes.', color: 'text-blue-400' },
  { icon: BarChart3Icon, title: 'Revenue Analytics', desc: 'Real-time dashboards with deep transaction insights and smart reports.', color: 'text-sky-400' },
  { icon: LockIcon, title: 'Bank-Grade Security', desc: 'PCI DSS Level 1, 256-bit TLS, real-time fraud detection and 3DS2.', color: 'text-cyan-400' },
  { icon: UsersIcon, title: '24/7 Expert Support', desc: 'Dedicated account managers and round-the-clock technical support.', color: 'text-blue-500' },
  { icon: Globe2Icon, title: 'Multi-Currency', desc: 'Accept PKR and international currencies with real-time exchange rates.', color: 'text-indigo-400' },
  { icon: ShieldCheckIcon, title: 'SBP Licensed', desc: 'Fully regulated by the State Bank of Pakistan for your peace of mind.', color: 'text-sky-400' },
];

const testimonials = [
  { name: 'Ahmed Raza', role: 'CEO, TechMart PK', quote: 'Tapsys cut our payment failures by 40%. Integration was done in a single afternoon.', rating: 5 },
  { name: 'Sara Malik', role: 'Founder, StyleHouse', quote: 'The dashboard gives us real-time visibility into every transaction. Game changer.', rating: 5 },
  { name: 'Bilal Khan', role: 'CTO, LogiPak', quote: 'Best payment gateway in Pakistan. The API docs are incredibly clear and the support team is exceptional.', rating: 5 },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5, ease: 'easeOut' } }),
};

export function LandingPage() {
  return (
    <div className="min-h-screen dark:bg-navy-900 bg-white overflow-hidden">
      <Navbar />

      {/* Ambient BG */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ x: [0, 40, -40, 0], y: [0, -40, 40, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-60 -right-60 w-[500px] h-[500px] dark:bg-sky-400/5 bg-sky-400/8 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -40, 40, 0], y: [0, 40, -40, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear', delay: 3 }}
          className="absolute -bottom-60 -left-60 w-[500px] h-[500px] dark:bg-blue-400/5 bg-blue-400/8 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 20, -20, 0], y: [0, -20, 20, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear', delay: 6 }}
          className="absolute top-1/2 left-1/3 w-80 h-80 dark:bg-cyan-400/4 bg-cyan-400/5 rounded-full blur-3xl"
        />
      </div>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full dark:bg-sky-400/10 bg-sky-50 dark:border-sky-400/30 border-sky-200 border mb-8">
            <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" />
            <span className="text-xs font-semibold dark:text-sky-400 text-sky-600">One-Stop-Shop for all your Payment Acceptance Needs</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold dark:text-white text-gray-900 leading-[1.1] mb-6 tracking-tight">
            You do the
            <br />
            <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
              business, we'll
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-sky-400 bg-clip-text text-transparent">
              handle the money.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl dark:text-gray-300 text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            With Tapsys, streamline transactions, enhance security, and unlock seamless payment solutions—all designed to help your business grow effortlessly.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex gap-4 justify-center flex-wrap mb-16">
            <Link
              to="/signup"
              className="group inline-flex items-center gap-2 bg-gradient-to-r from-sky-400 to-blue-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold px-8 py-4 rounded-xl transition-all transform hover:scale-105 shadow-glow hover:shadow-glow-lg text-base">
              Start for Free
              <ArrowRightIcon size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center gap-2 dark:border-navy-600 border-gray-300 border-2 dark:text-gray-300 text-gray-700 hover:border-sky-400 hover:text-sky-500 font-semibold px-8 py-4 rounded-xl transition-all text-base">
              See How It Works
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center gap-6 flex-wrap">
            {[
              { icon: ShieldCheckIcon, label: 'PCI DSS Level 1' },
              { icon: LockIcon, label: '256-bit TLS' },
              { icon: Globe2Icon, label: 'SBP Licensed' },
              { icon: CheckCircle2Icon, label: 'Zero-fee Signup' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 dark:text-gray-400 text-gray-500">
                <Icon size={15} className="text-emerald-400" />
                <span className="text-xs font-medium">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 relative z-10 dark:border-navy-700/50 border-gray-100 border-y">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              variants={fadeUp}
              className="text-center">
              <p className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-1">
                {stat.value}
              </p>
              <p className="text-xs dark:text-gray-400 text-gray-500 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-3">Payment Methods</p>
            <h2 className="text-4xl font-bold dark:text-white text-gray-900 mb-4">Accept Every Payment Your Customers Love</h2>
            <p className="dark:text-gray-400 text-gray-500 text-lg max-w-2xl mx-auto">
              From classic cards to mobile wallets — one gateway, all options.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {paymentMethods.map((method, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className={`bg-gradient-to-br ${method.color} rounded-2xl p-6 text-white cursor-pointer shadow-lg hover:shadow-2xl transition-shadow`}>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                  <method.icon size={24} />
                </div>
                <h3 className="text-lg font-bold mb-1">{method.label}</h3>
                <p className="text-white/75 text-sm leading-relaxed">{method.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6 relative z-10 dark:bg-navy-800/30 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-3">Why Tapsys</p>
            <h2 className="text-4xl font-bold dark:text-white text-gray-900 mb-4">Everything You Need to Scale Payments</h2>
            <p className="dark:text-gray-400 text-gray-500 text-lg max-w-2xl mx-auto">
              Enterprise-grade infrastructure built for businesses of all sizes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                className="dark:bg-navy-800/60 bg-white dark:border-navy-700 border-gray-200 border rounded-2xl p-6 hover:border-emerald-400/40 transition-colors group">
                <div className={`w-10 h-10 rounded-xl dark:bg-navy-700 bg-gray-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon size={20} className={feature.color} />
                </div>
                <h3 className="text-base font-bold dark:text-white text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm dark:text-gray-400 text-gray-500 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-3xl p-12 text-center overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,255,255,0.15),transparent)]" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Ready to Go Cashless?</h2>
              <p className="text-emerald-50 text-lg mb-8 max-w-xl mx-auto">
                Join 8,500+ businesses already collecting payments on Tapsys. Free signup. No hidden fees.
              </p>
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 bg-white text-emerald-600 hover:bg-gray-50 font-bold px-8 py-4 rounded-xl transition-all transform hover:scale-105 shadow-xl text-base">
                Create Free Account
                <ArrowRightIcon size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 relative z-10 dark:bg-navy-800/30 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-3">Testimonials</p>
            <h2 className="text-4xl font-bold dark:text-white text-gray-900">Trusted by Digital Leaders</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                className="dark:bg-navy-800/60 bg-white dark:border-navy-700 border-gray-200 border rounded-2xl p-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <StarIcon key={j} size={14} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="dark:text-gray-300 text-gray-600 text-sm leading-relaxed mb-5 italic">"{t.quote}"</p>
                <div>
                  <p className="text-sm font-semibold dark:text-white text-gray-900">{t.name}</p>
                  <p className="text-xs dark:text-gray-500 text-gray-400">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="py-20 px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="dark:bg-navy-800/60 bg-white dark:border-navy-700 border-gray-200 border rounded-3xl p-10 text-center">
            <ShieldCheckIcon size={40} className="text-emerald-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold dark:text-white text-gray-900 mb-2">Security Is Our Foundation</h2>
            <p className="dark:text-gray-400 text-gray-500 mb-8 max-w-xl mx-auto">
              Your customers' data is protected by the same standards used by global banks.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {['PCI DSS Level 1', '256-bit TLS', 'Real-time Fraud Detection', '3D Secure 2.0'].map((item) => (
                <div key={item} className="flex flex-col items-center gap-2 dark:bg-navy-700/50 bg-gray-50 rounded-xl p-4">
                  <CheckCircle2Icon size={20} className="text-emerald-400" />
                  <span className="text-xs font-semibold dark:text-gray-300 text-gray-700 text-center">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-extrabold dark:text-white text-gray-900 mb-6 leading-tight">
              Start Accepting Payments
              <br />
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">in Minutes</span>
            </h2>
            <p className="dark:text-gray-400 text-gray-500 text-lg mb-10">
              Self-service signup. No paperwork. No waiting. Just powerful payments.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link
                to="/signup"
                className="group inline-flex items-center gap-2 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-teal-500 hover:to-emerald-400 text-white font-bold px-10 py-4 rounded-xl transition-all transform hover:scale-105 shadow-glow hover:shadow-glow-lg text-base">
                Get Started — It's Free
                <ArrowRightIcon size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 dark:border-navy-600 border-gray-300 border-2 dark:text-gray-300 text-gray-700 hover:border-emerald-400 hover:text-emerald-500 font-semibold px-8 py-4 rounded-xl transition-all text-base">
                Sign In
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
