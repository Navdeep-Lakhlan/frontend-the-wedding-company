# Deployment Guide

This guide will help you deploy your quiz application to GitHub and Vercel.

## ✅ Local Testing Complete

Your application is running successfully at: **http://localhost:3000**

## 📦 Step 1: Push to GitHub

### Option A: Using GitHub CLI (if installed)

```bash
# Create a new repository on GitHub
gh repo create frontend-the-wedding-company --public --source=. --remote=origin --push
```

### Option B: Manual GitHub Setup

1. **Create a new repository on GitHub**
   - Go to https://github.com/new
   - Repository name: `frontend-the-wedding-company` (or your preferred name)
   - Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)

2. **Connect your local repository to GitHub**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/frontend-the-wedding-company.git
   git branch -M main
   git push -u origin main
   ```

   Replace `YOUR_USERNAME` with your GitHub username.

## 🚀 Step 2: Deploy to Vercel

### Option A: Using Vercel CLI

1. **Install Vercel CLI** (if not already installed)
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```
   
   Follow the prompts:
   - Set up and deploy? **Yes**
   - Which scope? (Select your account)
   - Link to existing project? **No**
   - Project name: `frontend-the-wedding-company` (or your preferred name)
   - Directory: `./` (current directory)
   - Override settings? **No**

4. **Deploy to production**
   ```bash
   vercel --prod
   ```

### Option B: Deploy via Vercel Dashboard (Recommended)

1. **Go to Vercel**
   - Visit https://vercel.com
   - Sign up or log in with your GitHub account

2. **Import your project**
   - Click "Add New..." → "Project"
   - Import your GitHub repository
   - Select the repository you just created

3. **Configure project**
   - Framework Preset: **Next.js** (auto-detected)
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)
   - Install Command: `npm install` (default)

4. **Deploy**
   - Click "Deploy"
   - Wait for the build to complete
   - Your app will be live at: `https://your-project-name.vercel.app`

## 🔄 Continuous Deployment

Once connected to Vercel:
- Every push to the `main` branch will automatically trigger a new deployment
- Pull requests will create preview deployments
- Production deployments happen automatically

## 📝 Environment Variables

Currently, no environment variables are needed. If you add any in the future:
1. Go to your Vercel project settings
2. Navigate to "Environment Variables"
3. Add your variables there

## 🎯 Quick Commands Reference

```bash
# Development
npm run dev          # Start dev server (http://localhost:3000)

# Production Build
npm run build        # Build for production
npm start            # Start production server

# Git
git add .            # Stage changes
git commit -m "msg"  # Commit changes
git push             # Push to GitHub

# Vercel
vercel               # Deploy to preview
vercel --prod        # Deploy to production
```

## ✨ Your Live URLs

After deployment, you'll have:
- **GitHub Repository**: `https://github.com/YOUR_USERNAME/frontend-the-wedding-company`
- **Vercel Production**: `https://your-project-name.vercel.app`
- **Vercel Preview**: `https://your-project-name-git-branch.vercel.app` (for each branch/PR)

## 🐛 Troubleshooting

### Build Fails on Vercel
- Check that all dependencies are in `package.json`
- Ensure `next.config.js` is properly configured
- Check build logs in Vercel dashboard

### Styles Not Loading
- Verify `tailwind.config.ts` includes all necessary paths
- Check that `globals.css` imports Tailwind directives

### TypeScript Errors
- Run `npm run build` locally first to catch errors
- Ensure `tsconfig.json` is properly configured

## 📧 Submission Checklist

- [x] GitHub repository created and code pushed
- [ ] Vercel deployment completed
- [ ] Live demo URL obtained
- [ ] README.md updated (already done)
- [ ] All features working in production
- [ ] Test the live deployment thoroughly

---

**Need Help?** Check the [Vercel Documentation](https://vercel.com/docs) or [Next.js Deployment Guide](https://nextjs.org/docs/deployment)

