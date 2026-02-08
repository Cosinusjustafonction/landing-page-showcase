# 🚀 Deploy to GitHub & Vercel - CLI Commands

## Step 1: Create GitHub Repository

```bash
gh repo create landing-page-showcase \
  --source=. \
  --remote=origin \
  --push \
  --private=false \
  --description="Landing page showcase with 3 design options"
```

**What this does:**
- Creates a new public repo named `landing-page-showcase`
- Sets it as the remote origin
- Automatically pushes all files
- Complete in 30 seconds!

---

## Step 2: Deploy to Vercel

### Option A: Interactive Deploy (Recommended)

```bash
vercel
```

**Follow the prompts:**
1. Link to existing project? → **No**
2. What's your project's name? → **landing-page-showcase**
3. In which directory is your code? → **. (current)**
4. Want to modify vercel.json? → **No**
5. It will deploy and give you a live URL!

### Option B: Automated Deploy

```bash
vercel --prod
```

This skips all prompts and deploys directly to production.

---

## Step 3: Verify Deployment

```bash
# Check Vercel deployment status
vercel status

# Open your live site in browser
vercel inspect
```

---

## Complete One-Liner (Do Everything at Once)

```bash
cd /Users/elmesbahiilyass/Desktop/khoayman/showcase && \
gh repo create landing-page-showcase --source=. --remote=origin --push --private=false && \
vercel --prod
```

Run this one command and walk away - it does everything! ✨

---

## What Happens After

1. **GitHub Repo Created**
   - URL: `https://github.com/YOUR_USERNAME/landing-page-showcase`

2. **Code Pushed**
   - All your files on GitHub

3. **Vercel Deployment**
   - Live site: `https://landing-page-showcase.vercel.app`
   - Auto-rebuilds when you push to GitHub
   - Updates live instantly

---

## Managing Your Deployment

### View live site
```bash
vercel inspect
```

### See deployment history
```bash
vercel list
```

### Rollback to previous deployment
```bash
vercel rollback
```

### View logs
```bash
vercel logs
```

### Set environment variables
```bash
vercel env add VARIABLE_NAME
```

---

## Update Your Site Later

After initial deployment, to make changes:

```bash
# Make changes to your code...

# Push to GitHub (Vercel auto-deploys)
git add .
git commit -m "Update design"
git push origin main

# Or deploy manually
vercel --prod
```

---

## Share With Customer

After deployment, share this URL:
```
https://landing-page-showcase.vercel.app
```

They can view all 3 designs!

---

## Useful Vercel Commands

```bash
# View project info
vercel projects

# View domains
vercel domains

# Add custom domain
vercel domains add yourdomain.com

# View analytics
vercel analytics

# View environments
vercel env list

# See all available commands
vercel --help
```

---

## Troubleshooting

### "Not authenticated"
```bash
vercel login
```

### "Repository already exists"
```bash
gh repo delete landing-page-showcase  # Delete first, then create
```

### "Can't connect to GitHub"
```bash
gh auth login  # Re-authenticate GitHub
```

### "Build failed on Vercel"
Check logs:
```bash
vercel logs
```

---

## Next Step

Run this command now:

```bash
cd /Users/elmesbahiilyass/Desktop/khoayman/showcase && gh repo create landing-page-showcase --source=. --remote=origin --push --private=false && vercel --prod
```

Your site will be live in < 2 minutes! 🎉

