# Deployment Guide

## 🚀 Quick Deploy to Vercel

### Option 1: Deploy Button (Easiest)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/whitehat-design-studio)

### Option 2: Manual Deploy

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Click "New Project"
   - Import your repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"

## 🌐 Other Deployment Options

### Netlify
1. Build: `npm run build`
2. Drag `dist/` folder to Netlify
3. Or connect GitHub repo for auto-deploy

### GitHub Pages
1. Build: `npm run build`
2. Push `dist/` contents to `gh-pages` branch
3. Enable GitHub Pages in repo settings

### Firebase Hosting
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Build: `npm run build`
3. Initialize: `firebase init hosting`
4. Deploy: `firebase deploy`

## ⚙️ Build Configuration

The project is pre-configured for Vercel with:
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

## 🔧 Environment Variables

No environment variables required for basic deployment.

## 📱 Custom Domain

After deployment, you can add a custom domain in your hosting platform's settings.

---

**Note**: The website is optimized for Vercel deployment with zero additional configuration required.
