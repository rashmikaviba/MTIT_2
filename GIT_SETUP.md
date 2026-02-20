# Git Setup Instructions for FitTrack Pro

Follow these steps to push your project to GitHub:

## Step 1: Navigate to Project Root

```bash
cd B:\sliit\MTIT\Cursor\gym-app
```

## Step 2: Initialize Git Repository (if not already done)

```bash
git init
```

## Step 3: Add All Files

```bash
git add .
```

## Step 4: Create Initial Commit

```bash
git commit -m "Initial commit: FitTrack Pro Gym Management System"
```

## Step 5: Add Remote Repository

```bash
git remote add origin https://github.com/rashmikaviba/MTIT_2.git
```

## Step 6: Rename Branch to Main (if needed)

```bash
git branch -M main
```

## Step 7: Push to GitHub

```bash
git push -u origin main
```

## If You Get Authentication Error

If GitHub asks for authentication, you have two options:

### Option A: Use Personal Access Token
1. Go to GitHub Settings > Developer settings > Personal access tokens > Tokens (classic)
2. Generate a new token with `repo` permissions
3. Use the token as password when prompted

### Option B: Use GitHub CLI
```bash
gh auth login
git push -u origin main
```

## Verify Upload

After pushing, visit: https://github.com/rashmikaviba/MTIT_2

You should see all your project files!
