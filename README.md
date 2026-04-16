# Tapsys Payment Gateway

> **One-Stop-Shop for all your Payment Acceptance Needs** 💳

A modern, professional payment gateway dashboard built with React, TypeScript, and Tailwind CSS. Tapsys provides seamless payment processing for Pakistani businesses with support for Sandbox and Production environments.

---

## 🚀 Features

### Core Capabilities
- **Dual Environment Support**: Sandbox for testing, Production for live transactions
- **Dark/Light Mode**: Full theme support with persistent user preferences
- **Responsive Design**: Mobile-first approach, works perfectly on all devices
- **Real-time Analytics**: Interactive dashboards with charts and KPIs
- **Secure Authentication**: Email OTP verification and account management
- **KYC Verification**: Complete onboarding workflow for production access
- **Payment Method Support**: Multiple payment options with visual management

### Dashboard Features
- Payment monitoring and transaction history
- Revenue analytics and performance metrics
- Invoice management and discount codes
- Subscription management
- Business account settings
- Quick links for common actions

### UI/UX Highlights
- Professional Tapsys blue branding (#0088CC)
- Smooth animations and transitions
- Intuitive form layouts optimized for desktop and mobile
- Color-coded status indicators
- Accessible component library

---

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | React 18 + TypeScript |
| **Build Tool** | Vite 5.4.21 |
| **Styling** | Tailwind CSS 3.4.17 |
| **Routing** | React Router v6 |
| **Animation** | Framer Motion |
| **Charts** | Recharts |
| **Icons** | Lucide React |
| **Post CSS** | PostCSS with Tailwind |

---

## 📋 Prerequisites

- **Node.js**: v16 or higher
- **npm** or **yarn**: Latest version
- **Git**: For version control

---

## 🏃 Quick Start

### Installation

```bash
# Clone the repository
git clone https://github.com/paysyslab/tapsys-paymentgateway.git
cd Tapsys-PaymentGateway/TPG

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will open at `http://localhost:3003` with hot module replacement enabled.

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

---

## 📁 Project Structure

```
src/
├── components/              # Reusable UI components
│   ├── DashboardLayout.tsx  # Main dashboard wrapper
│   ├── EnvironmentTabs.tsx  # Sandbox/Production switcher
│   ├── Navbar.tsx           # Top navigation bar
│   ├── Sidebar.tsx          # Left navigation menu
│   ├── Footer.tsx           # Footer component
│   ├── StatusBadge.tsx      # Status indicator
│   └── ...
│
├── context/                 # Global state management
│   ├── ThemeContext.tsx     # Dark/light mode provider
│   └── EnvironmentContext.tsx # Sandbox/Production provider
│
├── pages/                   # Page components
│   ├── LandingPage.tsx      # Public marketing page
│   ├── LoginPage.tsx        # Login form
│   ├── SignUpPage.tsx       # Registration form
│   ├── OTPVerificationPage.tsx  # Email verification
│   ├── AccountTypePage.tsx  # Sandbox/Production choice
│   ├── KYCPage.tsx         # Compliance documents
│   ├── DashboardPage.tsx   # Main dashboard
│   ├── PaymentsPage.tsx    # Payment transactions
│   ├── Payments2Page.tsx   # Risk scoring view
│   ├── QuickLinksPage.tsx  # Quick access shortcuts
│   └── ...
│
├── App.tsx                 # Main app component with routing
├── index.css               # Global styles
└── main.tsx                # Entry point
```

---

## 🎨 Theme Configuration

The project uses a professional blue color scheme aligned with Tapsys branding:

- **Primary Color**: `#0088CC` (Tapsys Blue)
- **Gradients**: Sky → Blue → Cyan spectrum
- **Dark Mode**: Navy background with gray text
- **Light Mode**: Clean white background with dark text

All theme variables are defined in `tailwind.config.js` for easy customization.

---

## 🌍 Environment Setup

### Available Environments

1. **Sandbox** 🧪
   - Test environment for development
   - Simulated transactions
   - Full feature access
   - No real money involved

2. **Production** 🚀
   - Live payment processing
   - KYC verification required
   - Real transaction handling
   - Full compliance support

Switch between environments using the EnvironmentTabs component in the dashboard.

---

## 🔐 Authentication Flow

```
Landing Page
    ↓
Sign Up → OTP Verification
    ↓
Account Type Selection (Sandbox/Production)
    ↓
Sandbox → Dashboard
Production → KYC Verification → Dashboard
    ↓
Dashboard (with persistent environment state)
```

---

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (all pages full-screen)
- **Tablet**: 640px - 1024px (optimized layouts)
- **Desktop**: > 1024px (split layouts with sidebars)

---

## 🚀 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI (optional)
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

**Or use GitHub integration:**
1. Push changes to GitHub
2. Go to [Vercel Dashboard](https://vercel.com)
3. Connect this repository
4. Vercel will automatically deploy on push

### Environment Variables

Create a `.env.local` file (for local development):
```
VITE_API_BASE_URL=http://localhost:3000
```

---

## 🧑‍💻 Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow React best practices
- Component names in PascalCase
- Use Tailwind utilities for styling
- Organize imports at top of files

### Component Creation
```tsx
import { useState } from 'react';
import { motion } from 'framer-motion';

export function MyComponent() {
  const [state, setState] = useState('');
  
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      {/* Component JSX */}
    </motion.div>
  );
}
```

### Dark Mode Usage
```tsx
// Tailwind classes automatically support dark mode
<div className="dark:bg-navy-900 bg-gray-50 dark:text-white text-gray-900">
  Content adapts to theme
</div>
```

---

## 🐛 Troubleshooting

### Port 3003 Already in Use
```bash
# Find process using port 3003
netstat -ano | findstr :3003

# Kill the process (Windows)
taskkill /PID <PID> /F
```

### Hot Module Replacement (HMR) Issues
```bash
# Clear cache and reinstall
rm -r node_modules
npm install
npm run dev
```

### Build Errors
```bash
# Clean build
npm run build -- --force

# Check for TypeScript errors
npx tsc --noEmit
```

---

## 📚 Available Scripts

| Command | Description |
|---------|------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint (if configured) |

---

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

---

## 📝 License

This project is proprietary software. All rights reserved by Tapsys.

---

## 👥 Team

- **Product Team**: Tapsys Payment Solutions
- **Development**: Full-stack team
- **Design**: UI/UX specialists

---

## 📞 Support & Contact

For issues, questions, or feature requests:
- **Email**: support@tapsys.net
- **GitHub Issues**: [Report a bug](https://github.com/paysyslab/tapsys-paymentgateway/issues)
- **Documentation**: [Tapsys Docs](https://www.tapsys.net)

---

## 🎯 Roadmap

- [ ] Payment Method Integrations (JazzCash, EasyPaisa)
- [ ] Advanced Analytics & Reporting
- [ ] Webhook Management
- [ ] API Key Generation
- [ ] Multi-currency Support
- [ ] Team Management & Permissions
- [ ] Mobile App
- [ ] Advanced Fraud Detection

---

**Made with ❤️ by Tapsys Team**

Last Updated: April 2026
