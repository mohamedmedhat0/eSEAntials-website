# Git Commands Cheat Sheet

Quick reference for deploying and updating your website with Git.

## 🚀 First Time Setup

```bash
# 1. Navigate to your website folder
cd path/to/eseantials-website

# 2. Initialize Git
git init

# 3. Add all files
git add .

# 4. Create first commit
git commit -m "Initial commit - eSEAntials website"

# 5. Connect to GitHub (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/eseantials-website.git

# 6. Push to GitHub
git branch -M main
git push -u origin main
```

## 🔄 Updating Your Website

After making changes to any files:

```bash
# 1. Check what changed
git status

# 2. Add all changes
git add .

# 3. Commit with a message
git commit -m "Updated product prices"

# 4. Push to GitHub (and deploy)
git push
```

Your website will update automatically in 1-2 minutes!

## 📝 Common Commands

### Check Status
```bash
git status
# Shows what files have changed
```

### Add Specific Files
```bash
git add index.html
git add css/main.css
git add js/products.js
```

### Add All Changes
```bash
git add .
# Adds everything that changed
```

### Commit with Message
```bash
git commit -m "Your message here"
# Always use clear messages like:
# "Added new products"
# "Fixed cart bug"
# "Updated about page"
```

### Push to GitHub
```bash
git push
# Uploads your changes and deploys
```

### View Commit History
```bash
git log
# Shows all your commits
```

### Undo Last Commit (before push)
```bash
git reset --soft HEAD~1
# Keeps your changes, undoes commit
```

## 🔧 Fixing Common Issues

### "Repository not found"
```bash
# Check your remote URL
git remote -v

# Fix it (replace with correct URL)
git remote set-url origin https://github.com/YOUR_USERNAME/eseantials-website.git
```

### "Permission denied"
```bash
# You need to authenticate with GitHub
# Use GitHub Desktop app (easier)
# Or set up SSH keys
```

### "Merge conflict"
```bash
# Pull latest changes first
git pull

# Fix conflicts in files
# Then:
git add .
git commit -m "Fixed conflicts"
git push
```

### Start Over (nuclear option)
```bash
# Remove git
rm -rf .git

# Start fresh
git init
git add .
git commit -m "Fresh start"
git remote add origin YOUR_REPO_URL
git push -u origin main --force
```

## 📦 Useful Workflows

### Update Products
```bash
# 1. Edit js/products.js
# 2. Save file
git add js/products.js
git commit -m "Updated product catalog"
git push
```

### Change Styling
```bash
# 1. Edit css/main.css
# 2. Save file
git add css/main.css
git commit -m "Updated colors and styling"
git push
```

### Add New Page
```bash
# 1. Create new-page.html
# 2. Save file
git add new-page.html
git commit -m "Added new page"
git push
```

### Remove "Coming Soon" Messages
```bash
# 1. Edit all HTML files
# 2. Remove banners and badges
git add .
git commit -m "Removed coming soon messages - LAUNCH!"
git push
```

## 🎯 Best Practices

### Good Commit Messages
✅ "Added floating tray product images"
✅ "Fixed cart total calculation bug"
✅ "Updated contact email address"
❌ "changes"
❌ "update"
❌ "asdf"

### Commit Often
- Make small, focused commits
- Commit after each logical change
- Don't wait until you've changed 50 files

### Before You Push
```bash
# Always check what you're pushing
git status
git diff

# Make sure it looks right
# Then push
git push
```

## 🆘 Emergency: Undo Everything

### Undo Changes (before commit)
```bash
# Undo all changes since last commit
git reset --hard HEAD

# Undo changes to specific file
git checkout -- filename.html
```

### Revert to Previous Commit
```bash
# See commit history
git log

# Revert to specific commit (copy the hash)
git reset --hard abc123def

# Force push (careful!)
git push --force
```

## 🔐 Authentication

### Using HTTPS (easier)
GitHub will ask for username/password when you push.

**Better:** Use a Personal Access Token
1. GitHub → Settings → Developer settings → Personal access tokens
2. Generate new token
3. Use token as password

### Using SSH (advanced)
```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "your_email@example.com"

# Add to GitHub
# Settings → SSH Keys → Add new

# Change remote to SSH
git remote set-url origin git@github.com:YOUR_USERNAME/eseantials-website.git
```

## 📱 GitHub Desktop (No Commands Needed!)

**Easiest option:** Download GitHub Desktop
- [desktop.github.com](https://desktop.github.com)
- Visual interface
- No command line needed
- Drag & drop files
- Click to commit and push

## 🎓 Learning Resources

- **Git Basics**: [git-scm.com/book](https://git-scm.com/book)
- **GitHub Guides**: [guides.github.com](https://guides.github.com)
- **Interactive Tutorial**: [learngitbranching.js.org](https://learngitbranching.js.org)

## ⚡ Quick Reference Card

```bash
git status          # What changed?
git add .           # Stage all changes
git commit -m "msg" # Save changes
git push            # Upload & deploy
git pull            # Download updates
git log             # View history
```

---

**Pro Tip:** Bookmark this file for quick reference! 📌
