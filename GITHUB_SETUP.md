# GitHub Repository Setup Guide

## Step 1: Create Repository on GitHub

1. Go to https://github.com/new
2. Repository name: `evalca` (or your preferred name)
3. Description: "CA Answer Evaluator - AI-powered exam answer evaluation platform"
4. Choose Public or Private
5. **DO NOT** check "Initialize with README" (we already have files)
6. Click "Create repository"

## Step 2: Copy Your Repository URL

After creating, GitHub will show you a URL like:
- HTTPS: `https://github.com/YOUR_USERNAME/evalca.git`
- SSH: `git@github.com:YOUR_USERNAME/evalca.git`

## Step 3: Run These Commands (One at a time)

**Important:** Run each command separately, don't copy multiple lines at once!

```bash
# Navigate to project
cd /Users/rci/EvalCA

# Check current status
git status

# Add all files
git add .

# Commit files
git commit -m "Initial commit: CA Answer Evaluator application"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/evalca.git

# Or if using SSH:
# git remote add origin git@github.com:YOUR_USERNAME/evalca.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Troubleshooting

### If you get "remote origin already exists":
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/evalca.git
```

### If you get authentication errors:
- Use GitHub Personal Access Token instead of password
- Or set up SSH keys: https://docs.github.com/en/authentication/connecting-to-github-with-ssh

### If you get "parse error near `\n'":
- Make sure you're running commands one at a time
- Don't copy multiple lines together
- Check for hidden characters in your terminal

## After Pushing

Your repository will be available at:
`https://github.com/YOUR_USERNAME/evalca`

