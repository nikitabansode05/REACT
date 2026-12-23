# EduCore — Subject Management System

> Industry-grade React + Vite application for managing academic subjects with full CRUD.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (opens at http://localhost:3000)
npm run dev

# 3. Build for production
npm run build
```

> **Requirements:** Node.js ≥ 16, npm ≥ 7

---

## 🗂 Project Structure

```
educore/
├── index.html                          ← Vite HTML entry
├── vite.config.js                      ← Vite config
├── package.json
│
└── src/
    ├── main.jsx                        ← React entry point
    ├── App.jsx                         ← Root component
    │
    ├── constants/
    │   └── index.js                    ← Categories, levels, colors, modal modes, seed data
    │
    ├── utils/
    │   └── index.js                    ← Pure functions: filter, sort, validate, format
    │
    ├── styles/
    │   └── globals.css                 ← CSS design tokens + reset + animations
    │
    ├── hooks/
    │   ├── useSubjects.js              ← Subject CRUD state + filter/sort
    │   ├── useToast.js                 ← Notification state
    │   └── useModal.js                 ← Modal open/close/payload
    │
    ├── context/
    │   └── SubjectContext.jsx          ← Global state + composed actions via Context
    │
    ├── pages/
    │   └── SubjectPage.jsx             ← Main page composition
    │
    └── components/
        ├── Layout/
        │   └── Header.jsx              ← Sticky header + brand + New Subject CTA
        │
        ├── UI/                         ← Reusable primitive components
        │   ├── Badge.jsx
        │   ├── Button.jsx              ← 4 variants × 3 sizes
        │   ├── Modal.jsx               ← Accessible overlay, Esc to close
        │   ├── Toast.jsx               ← Auto-dismiss notifications
        │   ├── Toggle.jsx              ← Animated boolean switch
        │   ├── FormField.jsx           ← Label + error wrapper
        │   └── index.js               ← Barrel export
        │
        └── Subject/                    ← Domain components
            ├── StatsBar.jsx            ← 4 metric cards
            ├── SubjectFilters.jsx      ← Search + filter + sort bar
            ├── SubjectGrid.jsx         ← Responsive card grid + empty state
            ├── SubjectCard.jsx         ← Card with inline CRUD actions
            ├── SubjectForm.jsx         ← Create/Edit form with validation
            ├── SubjectDetail.jsx       ← Read-only detail view
            ├── SubjectModals.jsx       ← Wires all 3 CRUD modals
            └── index.js               ← Barrel export
```

---

## ✨ Features

| Feature | Details |
|---------|---------|
| **Create** | "New Subject" button → validated modal form |
| **Read** | Card grid with search, filter, sort |
| **Update** | Edit icon → pre-filled form modal |
| **Delete** | Inline confirmation guard before delete |
| **View** | Detail modal with full subject info |
| **Stats** | Live count of total, active, categories, credits |
| **Toast notifications** | Success / error / info on every action |
| **Keyboard support** | Esc closes modals, Space/Enter on toggles |
| **Accessibility** | ARIA roles, labels, live regions |

---

## 🎨 Design Tokens (CSS Variables)

| Token | Value |
|-------|-------|
| `--bg-base` | `#020617` |
| `--bg-surface` | `#0f172a` |
| `--accent-teal` | `#0d9488` |
| `--accent-cyan` | `#0891b2` |
| `--font-display` | Syne |
| `--font-mono` | DM Mono |
