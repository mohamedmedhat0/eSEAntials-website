# Deploy eSEAntials to GitHub Pages with Custom Domain

This guide shows you how to deploy your website to GitHub Pages (FREE) and connect it to your eSEAntials.com domain.

## Why GitHub Pages?

- ✅ **FREE hosting**
- ✅ **Automatic HTTPS**
- ✅ **Custom domain support**
- ✅ **Easy updates** (just push to GitHub)
- ✅ **Fast CDN**
- ✅ **No server management**

## Prerequisites

- GitHub account (free at github.com)
- Git installed on your computer
- Your domain: eSEAntials.com

## Step 1: Create GitHub Repository

### Option A: Using GitHub Website

1. Go to [github.com](https://github.com) and sign in
2. Click the **"+"** icon (top right) → **"New repository"**
3. Repository settings:
   - **Name**: `eseantials-website` (or any name you prefer)
   - **Description**: "eSEAntials E-Commerce Website"
   - **Visibility**: Public (required for free GitHub Pages)
   - **DO NOT** initialize with README (we already have files)
4. Click **"Create repository"**

### Option B: Using Git Command Line

```bash
# This will be done in Step 2
```

## Step 2: Push Your Website to GitHub

Open your terminal/command prompt in your website folder and run:

```bash
# Initialize git repository (if not already done)
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit - eSEAntials website"

# Add your GitHub repository as remote
# Replace YOUR_USERNAME with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/eseantials-website.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Example:**
If your GitHub username is "johndoe":
```bash
git remote add origin https://github.com/johndoe/eseantials-website.git
```

## Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **"Settings"** tab
3. Scroll down to **"Pages"** in the left sidebar
4. Under **"Source"**:
   - Select branch: **main**
   - Select folder: **/ (root)**
5. Click **"Save"**

GitHub will now build your site. Wait 1-2 minutes.

Your site will be live at: `https://YOUR_USERNAME.github.io/eseantials-website/`

## Step 4: Connect Your Custom Domain (eSEAntials.com)

### A. Configure GitHub Pages for Custom Domain

1. Still in **Settings → Pages**
2. Under **"Custom domain"**, enter: `www.eseantials.com`
3. Click **"Save"**
4. Check **"Enforce HTTPS"** (wait a few minutes if not available yet)

### B. Configure Your Domain DNS

You need to add DNS records where you bought your domain (Google Domains, GoDaddy, Namecheap, etc.)

#### For Google Domains:

1. Go to [domains.google.com](https://domains.google.com)
2. Click on **eSEAntials.com**
3. Click **"DNS"** in the left menu
4. Scroll to **"Custom records"**

**Add these records:**

**Record 1 - CNAME for www:**
```
Type: CNAME
Host: www
Data: YOUR_USERNAME.github.io.
TTL: 1 hour
```

**Record 2-5 - A records for root domain:**
```
Type: A
Host: @
Data: 185.199.108.153
TTL: 1 hour
```

Add three more A records with the same settings but different IPs:
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

**Final DNS records should look like:**
```
Type    Host    Data
CNAME   www     YOUR_USERNAME.github.io.
A       @       185.199.108.153
A       @       185.199.109.153
A       @       185.199.110.153
A       @       185.199.111.153
```

#### For Other DNS Providers:

The records are the same, just use your provider's interface to add them.

### C. Add CNAME File to Repository

Create a file named `CNAME` (no extension) in your website root:

```bash
# In your website folder
echo "www.eseantials.com" > CNAME

# Commit and push
git add CNAME
git commit -m "Add custom domain"
git push
```

Or create it manually:
1. Create a new file named `CNAME` (no .txt extension)
2. Add one line: `www.eseantials.com`
3. Save in the root folder with your HTML files

## Step 5: Wait for DNS Propagation

- DNS changes can take **15 minutes to 48 hours** to propagate
- Usually works within 1-2 hours
- Check status: [whatsmydns.net](https://www.whatsmydns.net)

## Step 6: Verify Your Website

After DNS propagates, visit:
- http://www.eseantials.com
- https://www.eseantials.com (HTTPS may take a few hours)
- http://eseantials.com (should redirect to www)

## Updating Your Website

Whenever you make changes:

```bash
# Make your changes to files
# Then:

git add .
git commit -m "Description of changes"
git push

# GitHub Pages will automatically update in 1-2 minutes
```

## Troubleshooting

### Issue: "There isn't a GitHub Pages site here"

**Solution:**
- Wait 2-3 minutes after enabling Pages
- Check Settings → Pages shows green checkmark
- Verify branch is set to "main" and folder to "/ (root)"

### Issue: Custom domain not working

**Solution:**
```bash
# Check DNS records
nslookup www.eseantials.com

# Should show GitHub IPs (185.199.108-111.153)
```

- Verify CNAME file exists in repository
- Check DNS records are correct
- Wait longer (DNS can take 24-48 hours)

### Issue: HTTPS not available

**Solution:**
- Wait 15-30 minutes after adding custom domain
- Uncheck and recheck "Enforce HTTPS" in Settings
- Make sure DNS is fully propagated first

### Issue: CSS/JS not loading

**Solution:**
Your files use relative paths, so they should work fine. If issues occur:
- Check browser console for errors
- Verify all files are in the repository
- Clear browser cache

## Alternative: Deploy to Netlify (Even Easier!)

If GitHub Pages gives you trouble, try Netlify:

1. Go to [netlify.com](https://netlify.com)
2. Sign up (free)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub
5. Select your repository
6. Click "Deploy"
7. Add custom domain in Site settings

Netlify is often easier for custom domains and provides instant HTTPS.

## Alternative: Deploy to Vercel

Another great free option:

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"
4. Import your repository
5. Click "Deploy"
6. Add custom domain in Project Settings

## Cost Comparison

| Service | Cost | HTTPS | Custom Domain | Ease |
|---------|------|-------|---------------|------|
| GitHub Pages | FREE | ✅ Free | ✅ Yes | Medium |
| Netlify | FREE | ✅ Free | ✅ Yes | Easy |
| Vercel | FREE | ✅ Free | ✅ Yes | Easy |
| Google Cloud | ~$20-30/mo | ⚠️ Extra setup | ✅ Yes | Hard |

## Recommended Approach

**For beginners:** Use Netlify or Vercel (easiest)
**For GitHub users:** Use GitHub Pages (free, reliable)
**For enterprise:** Use Google Cloud (more control, costs money)

## Quick Commands Reference

```bash
# First time setup
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/eseantials-website.git
git push -u origin main

# Future updates
git add .
git commit -m "Update products"
git push

# Check status
git status

# View remote
git remote -v
```

## Need Help?

- **GitHub Pages Docs**: [docs.github.com/pages](https://docs.github.com/pages)
- **Custom Domain Help**: [docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site)
- **DNS Checker**: [whatsmydns.net](https://www.whatsmydns.net)

## Next Steps After Deployment

1. ✅ Test website on live URL
2. ✅ Verify all pages work
3. ✅ Test on mobile devices
4. ✅ Set up Google Analytics
5. ✅ Configure Stripe for payments
6. ✅ Set up EmailJS for notifications
7. ✅ Remove "Coming Soon" messages when ready
8. ✅ Announce your launch!

---

**Your website will be live at www.eseantials.com within 1-2 hours!** 🎉
