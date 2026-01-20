# 🔮 ValoFate

**AI-powered tactical horoscope for Valorant players — deterministic daily strategy based on rank, role, and agent.**

The Valorant Tactical Oracle is a modern full-stack web application that delivers a unique, daily “tactical destiny” for competitive Valorant players. Unlike traditional horoscope or RNG-based systems, every prediction is **deterministic**, consistent, and personalized.

---

## 🚀 Live Demo
👉 https://valofatefinal.vercel.app/

## 📦 GitHub Repository
👉 https://github.com/Harsh97005/VALO_FATE

---

## ✨ Key Features

### 🔐 Deterministic Tactical Forecasts
- No randomness or dice rolls
- Predictions are generated using a **Tactical Seed**:

- Same user → same prediction for the entire day

### 🤖 AI-Driven Strategy
- Powered by **Google Gemini 3 Flash**
- Generates:
- Recommended Agent
- Optimal Map
- Tactical Playstyle Advice
- In-character tactical quote

### 🎮 Player Personalization
Users define:
- Competitive Rank (Iron → Radiant)
- Preferred Role (Duelist, Initiator, Controller, Sentinel)
- Favorite Agent

The AI adapts its output accordingly.

### 🏆 Tactical Rarity System
Each prediction is classified into tiers:
- Common
- Rare
- Epic
- Legendary
- Radiant

Rarity is based on **meta alignment** and player profile synergy.

### 🗂 Tactical Archive
- Stores previous daily predictions
- Enables trend review and reflection
- Implemented using a custom localStorage data layer

---

## 🎨 UI / UX Highlights

- **Valorant-inspired cyber tactical aesthetic**
- Glassmorphism + neon contrast
- Animated scanlines and grid overlays
- Immersive multi-stage loading sequence (“Neural Link Initialization”)
- Fully responsive and accessible design (ARIA-friendly)

---

## 🧠 Tech Stack

### Frontend
- **React 19**
- **TypeScript**
- **Tailwind CSS**
- React Router

### AI
- **@google/genai**
- Gemini 3 Flash (Preview)

### State & Storage
- LocalStorage-based mock authentication
- Custom data service abstraction

### Deployment
- **Vercel**
