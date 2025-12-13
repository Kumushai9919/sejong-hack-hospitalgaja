# HospitalGaja (호스피탈가자)

A B2B/B2G healthcare plugin demo that helps foreigners navigate Korean hospital forms while maintaining privacy and using the hospital's original Korean data schema.

## 🎯 Concept

HospitalGaja is a drop-in UI plugin that hospitals and government healthcare sites can integrate into their existing web/app/kiosk forms. It provides:

- 🌐 **Language Selector**: Switch between Korean, English, Chinese
- 💡 **Field Explanations**: Context-aware tooltips for confusing fields
- ✅ **Validation Helpers**: Real-time format guidance
- 🔒 **Privacy-First**: No user data stored - submits to hospital's original Korean backend

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the demo.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
.
├── app/
│   ├── page.tsx           # Landing page with Demo/Pitch buttons
│   ├── demo/page.tsx      # Before/After toggle demo
│   ├── pitch/page.tsx     # Pitch summary page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── src/
│   └── components/
│       ├── Navbar.tsx     # Top navigation with "Plugin Active" badge
│       └── DemoToggle.tsx # Before/After form comparison
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 🎨 Features Demonstrated

### Landing Page (`/`)
- Clean hero section with branding
- Two main CTAs: Demo and Pitch
- Quick feature highlights

### Demo Page (`/demo`)
- **Before Mode**: Traditional Korean-only hospital form
- **After Mode**: HospitalGaja-enhanced form with:
  - Language selector (Korean/English/Chinese)
  - Helpful tooltips in selected language
  - Enhanced validation messages
  - "Plugin Active" badge in navbar

### Pitch Page (`/pitch`)
- Problem statement
- Target audience (B2B hospitals, B2G government)
- Solution overview
- Business model
- Why now?

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **No external UI libraries** (pure Tailwind components)

## 🎭 Demo Flow

1. Start at landing page
2. Click "Demo (Before/After)" to see the transformation
3. Toggle between "Before" (Korean-only) and "After" (plugin-enhanced)
4. In "After" mode, test language switching
5. Navigate to "Pitch Summary" to understand the business case

## 💼 Business Model

- **B2B**: SaaS subscription for hospitals and clinics
- **B2G**: Government contracts for public health systems
- **Integration**: Web widget, mobile SDK, kiosk API
- **Privacy**: No data storage, hospital retains full control

## 📝 License

Hackathon Demo Project - 2025

---

Built for Sejong Global Hackathon
