# Pouya Bakhshi | Portfolio

Personal portfolio website built with **React 19**, **TypeScript**, **Vite 8**, and **Tailwind CSS 4**.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **Routing:** React Router v7
- **Form Validation:** React Hook Form + Zod
- **Icons:** Lucide React
- **SEO:** React Helmet Async

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint
npm run lint
```

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_TELEGRAM_BOT_TOKEN=your_bot_token
VITE_TELEGRAM_CHAT_ID=your_chat_id
```

These are optional. The contact form works in demo mode without them.

## Project Structure

```
src/
├── components/
│   ├── common/       # Reusable components (SectionHeader, ProjectCard, etc.)
│   ├── layout/       # Layout components (Header, Footer, Layout)
│   ├── sections/     # Page sections (Hero, About, Skills, etc.)
│   └── ui/           # UI primitives (Button, Card, Input, etc.)
├── constants/        # Site-wide constants
├── data/             # Portfolio content data
├── hooks/            # Custom React hooks
├── lib/              # Utility functions
├── pages/            # Page components
├── providers/        # Context providers (ThemeProvider)
├── routes/           # Route definitions
├── styles/           # Global CSS
└── types/            # TypeScript type definitions
```

## Features

- Responsive design (mobile-first)
- Dark/Light mode with persistence
- Smooth scroll animations
- Contact form with validation
- SEO optimized with Open Graph and JSON-LD
- Performance optimized with lazy loading
- Accessible (ARIA labels, semantic HTML)
