# Deploy Barclays Tonight to Vercel

## Quick Deploy (5 minutes)

### Step 1: Push to GitHub

1. Go to https://github.com/new
2. Create a new repository named "barclays-tonight"
3. Run these commands in your terminal:

```bash
git init
git add .
git commit -m "Initial commit - Barclays Tonight website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/barclays-tonight.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to https://vercel.com
2. Click "Add New Project"
3. Import your GitHub repository
4. Add Environment Variable:
   - Name: `TICKETMASTER_API_KEY`
   - Value: `E3rNQjHx6f0Uij2BpA9pxVtFNIBHaRMr`
5. Click "Deploy"

### Step 3: Add Custom Domain

1. In Vercel, go to your project settings
2. Click "Domains"
3. Add "BarclaysTonight.com"
4. Copy the DNS settings
5. Go to GoDaddy and update your DNS records
6. Wait 10-60 minutes for DNS to propagate

Done! Your site will be live at BarclaysTonight.com
