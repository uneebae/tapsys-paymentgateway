import { Routes, Route } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { SignUpPage } from './pages/SignUpPage';
import { OTPVerificationPage } from './pages/OTPVerificationPage';
import { LoginPage } from './pages/LoginPage';
import { AccountTypePage } from './pages/AccountTypePage';
import { DashboardPage } from './pages/DashboardPage';
import { PaymentsPage } from './pages/PaymentsPage';
import { Payments2Page } from './pages/Payments2Page';
import { QuickLinksPage } from './pages/QuickLinksPage';
import { KYCPage } from './pages/KYCPage';
import { InvoicesPage } from './pages/InvoicesPage';
import { DiscountsPage } from './pages/DiscountsPage';
import { SubscriptionsPage } from './pages/SubscriptionsPage';
import { SettingsPage } from './pages/SettingsPage';
export function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/verify" element={<OTPVerificationPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/account-type" element={<AccountTypePage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/payments" element={<PaymentsPage />} />
      <Route path="/payments-2" element={<Payments2Page />} />
      <Route path="/quick-links" element={<QuickLinksPage />} />
      <Route path="/kyc" element={<KYCPage />} />
      <Route path="/invoices" element={<InvoicesPage />} />
      <Route path="/discounts" element={<DiscountsPage />} />
      <Route path="/subscriptions" element={<SubscriptionsPage />} />
      <Route path="/settings" element={<SettingsPage />} />
    </Routes>);

}