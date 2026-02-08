#!/bin/bash

# Quick Start Script for Landing Page Showcase
# This script automates the setup and deployment process

set -e

echo "🚀 Landing Page Showcase - Quick Setup"
echo "========================================"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found"
    echo "Please run this script from the showcase directory"
    exit 1
fi

echo "✅ Found project files"
echo ""

# Ask what user wants to do
echo "What would you like to do?"
echo "1) Install dependencies"
echo "2) Start development server"
echo "3) Build for production"
echo "4) All of the above (1 → 2)"
echo ""
read -p "Choose (1-4): " choice

case $choice in
    1)
        echo "📦 Installing dependencies..."
        npm install
        echo "✅ Done! Run 'npm run dev' to start"
        ;;
    2)
        echo "🔥 Starting development server..."
        npm run dev
        ;;
    3)
        echo "🏗️  Building for production..."
        npm run build
        echo "✅ Build complete! Dist folder is ready for deployment"
        echo "📤 Deploy with: vercel deploy"
        ;;
    4)
        echo "📦 Installing dependencies..."
        npm install
        echo "✅ Dependencies installed!"
        echo ""
        echo "🔥 Starting development server..."
        npm run dev
        ;;
    *)
        echo "❌ Invalid choice"
        exit 1
        ;;
esac

echo ""
echo "📚 For more info, see:"
echo "   - README.md for overview"
echo "   - DEPLOYMENT.md for deployment steps"
echo "   - SETUP.md for setup guide"
