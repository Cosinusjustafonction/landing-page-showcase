# Landing Page Showcase

A multi-design landing page showcase built with React, TypeScript, Vite, and Tailwind CSS. Display and compare three different landing page designs in a single website.

## Features

- 🎨 Three stunning landing page designs
- 🚀 Built with React 18 & TypeScript
- ⚡ Vite for fast development
- 🎯 Tailwind CSS for styling
- 🎬 Framer Motion animations
- 📱 Fully responsive design
- 🌐 Easy deployment to Vercel

## Project Structure

```
showcase/
├── src/
│   ├── pages/
│   │   ├── Home.tsx          # Main showcase home page
│   │   ├── Design1.tsx       # Design 1 landing page
│   │   ├── Design2.tsx       # Design 2 landing page
│   │   └── Design3.tsx       # Design 3 landing page
│   ├── App.tsx              # Main app with routing
│   ├── index.tsx            # Entry point
│   └── index.css            # Global styles
├── index.html               # HTML template
├── package.json
├── vite.config.ts
├── tsconfig.json
└── tailwind.config.js
```

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository (or navigate to the project folder)

```bash
cd showcase
```

2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

## Build

To create a production build:

```bash
npm run build
```

The optimized build will be in the `dist` folder.

## Deployment to Vercel

### Option 1: Using Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to connect to your GitHub account and deploy.

### Option 2: GitHub Integration (Recommended)

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/landing-page-showcase.git
git push -u origin main
```

2. Go to [Vercel Dashboard](https://vercel.com)

3. Click "New Project"

4. Select your GitHub repository

5. Vercel will auto-detect Vite configuration and deploy

6. Your site will be live at `https://your-project.vercel.app`

### Option 3: Manual Deployment

1. Build the project:
```bash
npm run build
```

2. Drag and drop the `dist` folder to Vercel at [vercel.com/new](https://vercel.com/new)

## Customization

Each design page can be customized by:
- Modifying the component files in `src/pages/`
- Updating the Tailwind configuration in `tailwind.config.js`
- Adding new components in `src/components/`

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Utility-first CSS
- **React Router** - Client-side routing
- **Framer Motion** - Animations
- **Lucide React** - Icons

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Support

For issues or questions, please contact your development team.
