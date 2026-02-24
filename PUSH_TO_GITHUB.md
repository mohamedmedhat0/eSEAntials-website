# 🚀 Push Your Website to GitHub - Step by Step

You've created your GitHub repository. Now let's upload your website!

## 📍 What You Need

- ✅ GitHub repository created
- ✅ Your website files (you have them!)
- ✅ Terminal/Command Prompt

## 🎯 Quick Commands (Copy & Paste)

### Step 1: Open Terminal in Your Website Folder

**Windows:**
- Open your website folder in File Explorer
- Type `cmd` in the address bar and press Enter
- OR right-click in the folder → "Open in Terminal"

**Mac:**
- Open your website folder in Finder
- Right-click → "New Terminal at Folder"

### Step 2: Run These Commands

Replace `YOUR_USERNAME` with your actual GitHub username!

```bash
# Initialize Git
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit - eSEAntials website"

# Connect to your GitHub repository
git remote add origin https://github.com/YOUR_USERNAME/eseantials-website.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Example:** If your username is "johndoe":
```bash
git remote add origin https://github.com/johndoe/eseantials-website.git
```

### Step 3: Enter GitHub Credentials

When prompted:
- **Username:** Your GitHub username
- **Password:** Your GitHub password OR Personal Access Token

**Note:** GitHub now requires a Personal Access Token instead of password.

## 🔑 Get Personal Access Token (If Needed)

If it asks for a token:

1. Go to GitHub.com
2. Click your profile picture → **Settings**
3. Scroll down → **Developer settings** (bottom left)
4. Click **Personal access tokens** → **Tokens (classic)**
5. Click **Generate new token** → **Generate new token (classic)**
6. Settings:
   - Note: "eSEAntials website"
   - Expiration: 90 days (or longer)
   - Check: ✅ **repo** (all repo permissions)
7. Click **Generate token**
8. **COPY THE TOKEN** (you won't see it again!)
9. Use this token as your password

## ✅ Success! What Next?

After pushing, your files are on GitHub. Now enable GitHub Pages:

### Enable GitHub Pages

1. Go to your repository on GitHub.com
2. Click **Settings** tab
3. Click **Pages** in left sidebar
4. Under **Source**:
   - Branch: Select **main**
   - Folder: Select **/ (root)**
5. Click **Save**

Wait 2-3 minutes, then your site will be live at:
```
https://YOUR_USERNAME.github.io/eseantials-website/
```

### Add Custom Domain (Optional)

1. Still in Settings → Pages
2. Under **Custom domain**, enter: `www.eseantials.com`
3. Click **Save**
4. Check **Enforce HTTPS** (after DNS propagates)

Then configure DNS (see GITHUB_DEPLOYMENT.md for details).

## 🆘 Troubleshooting

### Error: "remote origin already exists"

```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/eseantials-website.git
git push -u origin main
```

### Error: "Permission denied"

You need a Personal Access Token (see section above).

### Error: "Repository not found"

Check your repository URL:
```bash
git remote -v
```

Should show:
```
origin  https://github.com/YOUR_USERNAME/eseantials-website.git (fetch)
origin  https://github.com/YOUR_USERNAME/eseantials-website.git (push)
```

If wrong, fix it:
```bash
git remote set-url origin https://github.com/YOUR_USERNAME/correct-repo-name.git
```

### Error: "fatal: not a git repository"

Make sure you're in the correct folder:
```bash
# Check current directory
pwd  # Mac/Linux
cd   # Windows

# Navigate to your website folder
cd path/to/eseantials-website

# Then run git init again
git init
```

## 🎉 Alternative: Use GitHub Desktop (No Commands!)

**Easiest way - No terminal needed:**

1. Download [GitHub Desktop](https://desktop.github.com)
2. Install and sign in
3. Click **File** → **Add Local Repository**
4. Select your website folder
5. Click **Publish repository**
6. Done!

## 📱 Verify It Worked

1. Go to your repository on GitHub.com
2. You should see all your files listed
3. Click on any file to view it

## 🔄 Future Updates

After making changes to your website:

```bash
git add .
git commit -m "Description of changes"
git push
```

Your website will update automatically in 1-2 minutes!

## 📞 Quick Help

**Can't find terminal?**
- Windows: Press `Win + R`, type `cmd`, press Enter
- Mac: Press `Cmd + Space`, type "terminal", press Enter

**Don't want to use terminal?**
- Use GitHub Desktop (download from desktop.github.com)
- Or upload files directly on GitHub.com (click "Add file" → "Upload files")

**Still stuck?**
- Check GIT_COMMANDS.md for more help
- Or use the GitHub Desktop app (much easier!)

---

**Ready? Copy the commands above and paste them in your terminal!** 🚀
