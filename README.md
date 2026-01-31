# Luna Platform

**Luna** is a premium client-facing workflow automation platform. It combines a secure, read-only **Client Dashboard** for monitoring performance and metrics with a powerful **Admin Editor** for building complex automation flows using Python-powered "Astro-Blocks".

The platform features a modern, cinematic dark UI ("Luna High-End") designed to impress clients while providing meaningful insights into their automated processes.

## Features

### 🔐 Secure Access & Roles
- **Mock Authentication**: Secure-style login screen with cinematic animations.
- **Role Separation**: Distinct views for Clients (Dashboard) and Admins (Editor).

### 📊 Client Dashboard (Read-Only)
- **Visual Metrics**: Beautiful charts and cards showing workflow performance, success rates, and active runs.
- **Activity Log**: Real-time status updates of recent automation tasks.
- **Premium UX**: Glassmorphism, smooth transitions (Framer Motion), and responsive design.

### 🛠 Admin Editor (The "Orbit Canvas")
- **Visual Workflow Builder**: connect modular nodes with smooth curves.
- **Python-Powered**: Each node runs Python code (via Pyodide) with JSON inputs/outputs.
- **Test & Debug**: Run individual nodes or full flows in-browser.
- **Scheduler**: Trigger flows at specific times.

## Tech Stack

- **Frontend**: React + Vite
- **Styling**: Tailwind CSS + Custom "Luna" Palette
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Code Editor**: Monaco Editor
- **Runtime**: Pyodide (Python in the browser)

## Project Structure

```
luna_platform/
├─ luna-ui/
│  ├─ src/
│  │  ├─ components/
│  │  │  ├─ dashboard/      # New dashboard widgets and layout
│  │  │  ├─ LunaCanvas.jsx  # The workflow editor canvas
│  │  │  └─ ...
│  │  ├─ pages/
│  │  │  ├─ Login.jsx       # Secure entry point
│  │  │  ├─ Dashboard.jsx   # Main client view
│  │  │  └─ ...
│  └─ ...
└─ README.md
```

## Quick Start

### 1. Prerequisites
- Node.js (v18+)
- npm

### 2. Installation
```bash
cd luna-ui
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Sample Login
> **Note**: The current version runs in **Demo Mode**.
> You can enter **any** username and password on the login screen to access the dashboard.

## Development Notes

- **Pyodide**: The Python runtime downloads from a CDN on the first load. Ensure you have an internet connection.
- **Styling**: The theme uses a deep "Space Blue" / "Void Black" palette. See `tailwind.config.js` for color definitions.
- **Backend**: Currently utilizing a browser-local mock backend. Real persistence and authentication should be integrated via a separate backend service for production.

## License
Proprietary / Closed Source.
