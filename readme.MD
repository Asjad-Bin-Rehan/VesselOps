# VesselOps - Advanced Maritime Compliance & Crew Management

VesselOps is a production-grade digital ecosystem for global fleet operations, compliance tracking (STCW/MLC/SOLAS), and AI-driven document digitization.

## 🚀 Quick Start

### 1. Database Setup
The application uses SQLite. Ensure you seed the database with production-grade data:
```bash
cd backend
npm run seed  # Populates vessels, users, and certificates
```

### 2. Start Backend
```bash
cd backend
npm run dev
```
Serving at: `http://localhost:3001`

### 3. Start Frontend
```bash
cd frontend
npm run dev
```
Serving at: `http://localhost:3000`

## 🛠️ Security & Authentication
- **JWT Cookies**: Authentication is handled via HTTP-only cookies.
- **CORS**: Configured for `localhost:3000` to allow cross-port credentials.
- **Cross-Port Issues**: We use `SameSite: Lax` to ensure cookies behave correctly on local dev environments with multiple ports.

## 🧠 Core Features
- **Intelligent Compliance**: AI-powered STCW/MLC lookups and risk assessments.
- **Port Operations**: Real-time traffic, clearance coordination, and harbor intelligence briefings.
- **Digital Wallet**: Encrypted document storage with **Tesseract.js OCR** for automated parsing.
- **Fleet Management**: Live tracking of 9 key stakeholder roles with dedicated analytics.

## 🎨 Design System
- **Typography**: Inter / Geist sans-serif for premium readability.
- **Aesthetics**: Midnight Navy (`#0a192f`) with Maritime Gold (`#ffcc00`) accents.
- **Interactivity**: Smooth transitions, real-time sync states, and high-contrast operational dashboards.
