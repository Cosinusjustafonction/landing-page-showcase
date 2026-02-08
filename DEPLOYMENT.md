# Deployment Guide for Vercel

This document contains step-by-step instructions for deploying the Landing Page Showcase to Vercel.

## Prerequisites

- GitHub account
- Vercel account (free at vercel.com)
- Git installed locally
- Node.js and npm installed

## Quick Start (5 minutes)

### Step 1: Initialize Git Repository

```bash
cd showcase
git init
git add .
git commit -m "Initial commit: Landing page showcase"
```

### Step 2: Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Create a new repository called `landing-page-showcase`
3. Don't initialize with README (we already have one)
4. Click "Create repository"

### Step 3: Push to GitHub

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/landing-page-showcase.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### Step 4: Deploy to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click "Continue with GitHub"
3. Authorize Vercel to access your GitHub account
4. Search for `landing-page-showcase`
5. Click Import
6. Vercel will auto-detect the Vite configuration
7. Click "Deploy"

That's it! Your site will be live in 1-2 minutes.

## Access Your Deployed Site

After deployment, Vercel will provide you with a URL like:
```
https://landing-page-showcase.vercel.app
```

## Updating Your Deployment

Any time you push changes to the `main` branch on GitHub, Vercel will automatically rebuild and redeploy your site.

```bash
# Make changes, then:
git add .
git commit -m "Update design"
git push
```

## Environment Variables (if needed)

If you need environment variables:

1. Go to your Vercel project dashboard
2. Click "Settings"
3. Go to "Environment Variables"
4. Add your variables
5. Redeploy

## Vercel Configuration

Your `vite.config.ts` is already optimized for Vercel. No additional configuration needed!

## Troubleshooting

### Build Fails
- Check that all dependencies are in `package.json`
- Ensure Node version is compatible (14+ recommended)
- Check Vercel build logs for specific errors

### Site Shows 404
- Make sure `dist` folder is being generated
- Verify `vite.config.ts` is correct

### Slow Performance
- Check that TypeScript compilation errors don't prevent build
- Consider enabling Vercel Analytics in dashboard

## Advanced: Custom Domain

1. Go to your Vercel project settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS instructions from your domain registrar

## Help

- Vercel Docs: https://vercel.com/docs
- Vite Docs: https://vitejs.dev
- React Docs: https://react.dev

