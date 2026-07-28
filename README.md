<p align="center">
  <img src="https://img.shields.io/badge/Status-Hackathon%20Build-blueviolet?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Built%20With-React%2019%20%2B%20Vite-61DAFB?style=for-the-badge&logo=react" />
  <img src="https://img.shields.io/badge/AI-Gemini%20API-4285F4?style=for-the-badge&logo=google" />
  <img src="https://img.shields.io/badge/Vibe%20Coded-Yes%20🎵-ff69b4?style=for-the-badge" />
</p>

# 🏛️ CivicAI

> **AI-powered civic engagement platform built in a rush during a hackathon.**

CivicAI is a React-based web application that leverages Google's Gemini API to help citizens engage with civic processes more effectively. Built from scratch during a hackathon sprint — this project is an honest representation of what happens when you throw smart ideas, AI tools, and caffeine into a tight deadline.

---

## ✨ Features

- **🤖 AI-Powered Assistance** — Uses the Gemini API to generate intelligent civic-related insights and responses
- **📄 PDF Generation** — Export civic documents and reports as professional PDFs via `jspdf`
- **🎨 Smooth Animations** — Polished UI transitions powered by `framer-motion`
- **⚡ Lightning Fast** — Vite-powered development and build pipeline for near-instant HMR
- **📱 Responsive Design** — Clean, modern interface built with `lucide-react` icons

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, JSX |
| **Build Tool** | Vite |
| **AI Engine** | Google Gemini API |
| **Animations** | Framer Motion |
| **PDF Export** | jsPDF |
| **Icons** | Lucide React |
| **Linting** | ESLint |

---

## 📁 Project Structure

```
CivicAI/
├── public/              # Static assets
├── src/
│   ├── assets/          # Images and media
│   ├── components/      # Reusable UI components
│   ├── context/         # React Context providers
│   ├── hooks/           # Custom React hooks
│   ├── services/        # API service layer (Gemini integration)
│   ├── utils/           # Utility functions
│   ├── App.jsx          # Main application component
│   ├── App.css          # Application styles
│   ├── index.css        # Global styles
│   └── main.jsx         # Entry point
├── .env                 # Environment variables (API keys — see below)
├── package.json
├── vite.config.js
└── eslint.config.js
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+
- **npm** or **yarn**
- A **Google Gemini API Key** ([Get one here](https://aistudio.google.com/apikey))

### Installation

```bash
# Clone the repository
git clone https://github.com/kingping77777/CivicAI.git
cd CivicAI

# Install dependencies
npm install

# Set up environment variables
# Create a .env file in the root directory:
echo "VITE_GEMINI_API_KEY=your_gemini_api_key_here" > .env

# Start the development server
npm run dev
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_GEMINI_API_KEY` | Your Google Gemini API key | ✅ Yes |

> ⚠️ **Never commit real API keys to version control.** The `.env` file in this repo contains a placeholder value only. Always add `.env` to your `.gitignore`.

---

## 🎯 Transparency Note

**This project was vibe-coded during a hackathon.** That means:

- ✅ The core idea is solid and functional
- ✅ AI assistance (both Gemini integration and development tooling) was used extensively
- ✅ It was built under extreme time pressure — speed over perfection
- ⚠️ The codebase prioritizes "ship it" over "architect it"
- ⚠️ Some patterns reflect rapid prototyping rather than production best practices

This is exactly what hackathon projects should be — a proof of concept that demonstrates the vision. The code works, the idea is compelling, and there's a clear path to making it production-ready.

---

## 🤝 Contributing

This was a hackathon project, but contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit your changes (`git commit -m 'Add improvement'`)
4. Push to the branch (`git push origin feature/improvement`)
5. Open a Pull Request

---

## 📜 License

This project is open source. See the repository for license details.

---

<p align="center">
  <b>Built with 💡 and a deadline by <a href="https://github.com/kingping77777">@kingping77777</a></b>
</p>
