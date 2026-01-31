# Giang Ha - Product Manager Landing Page

A modern, beautiful landing page for giangha.net built with Next.js 14 and Tailwind CSS.

![Landing Page Screenshot](public/screenshot.png)

## Features

- Responsive design with mobile-first approach
- Smooth animations and transitions
- Modern gradient accents
- Fully typed with TypeScript
- SEO-optimized with proper metadata

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Fonts**: Inter (via next/font)

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The app will be available at [http://localhost:3000](http://localhost:3000).

## Project Structure

```
giangha-landing-next/
├── app/
│   ├── globals.css      # Global styles and Tailwind imports
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Home page component
├── public/              # Static assets
├── next.config.js       # Next.js configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── postcss.config.js    # PostCSS configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Project dependencies
```

## Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:

```js
colors: {
  primary: '#1a1a2e',
  secondary: '#16213e',
  accent: '#0f3460',
  highlight: '#e94560',
}
```

### Content
Edit `app/page.tsx` to modify the page content.

## License

MIT