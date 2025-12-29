# HospitalGaja (호스피탈가자)

A multilingual hospital form plugin that helps foreigners navigate Korean hospital intake forms with real-time translation, contextual help, and automatic PDF generation.

## Features

- 🌐 Multi-language support (Korean, English, Vietnamese, Russian, Uzbek)
- 💡 Context-aware tooltips for medical/administrative fields
- 📄 Automatic Korean PDF form generation
- 🤖 OpenAI-powered translation
- 🔒 Privacy-first: submits data in Korean format to existing hospital backends

## Setup

### Prerequisites

- Node.js 18+
- OpenAI API key

### Installation

1. Clone and install dependencies:
```bash
npm install
```

2. Create `.env.local` file in the root directory:
```bash
OPENAI_API_KEY=your_openai_api_key_here
```

3. Run development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Tech Stack

- **Framework**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS
- **PDF**: @react-pdf/renderer
- **AI**: OpenAI GPT-3.5 Turbo
- **i18n**: Custom translation system
- **B2G**: Government contracts for public health systems
- **Integration**: Web widget, mobile SDK, kiosk API
- **Privacy**: No data storage, hospital retains full control

## 📝 License

Hackathon Demo Project - 2025

---

Built for Sejong Global Hackathon
