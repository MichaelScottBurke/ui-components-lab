# Git & GitHub Cheat Sheet
_UI Components Lab_

> **Golden Rule:** `main` is always stable. All work happens on a **branch**, goes through a **Pull Request (PR)**, then merges into `main`.

Note: The initial commit may be made directly to `main`.  
All subsequent changes must go through a Pull Request.

---

## Core Concepts

| Term | What It Means | Think of It As |
|------|---------------|----------------|
| **Repository (repo)** | Your project folder tracked by Git | The whole project |
| **Commit** | A snapshot of your changes | A save point |
| **Branch** | A separate workspace for one task | A sandbox to experiment |
| **Push** | Send your commits to GitHub | Upload your work |
| **Pull** | Get the latest changes from GitHub | Download updates |
| **Merge** | Combine one branch into another | Bringing work back together |
| **Pull Request (PR)** | A formal request to merge changes | "Please review and add this to main" |
| **Clone** | Copy a repo to work with directly | "I want to work with this repo" |
| **Fork** | Make your own copy of someone's repo | "I want my own version to experiment" |
| **Stash** | Temporarily save uncommitted changes | "Hold this, I'll come back to it" |

---

## Daily Workflow

### 🌅 Morning Routine
Start each day with a clean slate:

```bash
git checkout main
git pull origin main
```

### 🌿 Create a Feature Branch
One branch = one focused task:

```bash
git checkout -b feature/my-task
```

**Branch Naming Examples:**
- `feat/button-base` — new feature
- `fix/modal-focus-trap` — bug fix
- `chore/repo-scaffold` — maintenance
- `docs/button-usage` — documentation

### ✍️ Work & Commit Often
Make small, clear commits as you work:

```bash
# Check what's changed
git status

# See unstaged changes
git diff

# See staged changes
git diff --staged

# Stage your changes
git add .

# Commit with a clear message
git commit -m "feat(button): add base structure and states"
```

**Commit Message Tips:**
- Keep it short and descriptive
- Start with a verb: "Add", "Fix", "Update", "Remove"
- Examples: "Add hero section", "Fix navbar alignment", "Update button styles"

### 📤 Push to GitHub

```bash
# First time pushing a new branch
git push -u origin feature/my-task

# After that, just
git push
```

### 🌙 End of Day
Save your progress:

```bash
git add .
git commit -m "WIP: progress on task"
git push origin feature/my-task
```

### 🔄 Keep Your Branch Up to Date
Regularly sync with main to avoid conflicts:

```bash
git checkout main
git pull origin main
git checkout feature/my-task
git merge main
```

---

## Pull Requests (PRs)

### 👩‍💻 Creating a PR

1. **Finish your work**
   - Commit and push all changes
   - Make sure your branch is up to date with main

2. **Open the PR on GitHub**
   - Go to your repo on GitHub
   - Click "Compare & Pull Request"
   - Write a clear title: `feat: Add button component with hover states`
   - Add description: what changed, why, how to test
   - Assign reviewers (if applicable)

3. **Respond to feedback**
   - Make edits in your branch
   - Push new commits — they appear automatically in the PR

4. **Merge when ready**
   - Once approved, merge to main
   - Use "Squash and Merge" for clean history
   - Delete the branch after merging

```bash
# After merging, clean up locally
git checkout main
git pull
git branch -d feature/my-task
```

### 👀 Reviewing a PR

1. **Read the description** — understand what and why
2. **Review the code** — check for clarity, consistency, errors
3. **Test locally** (if needed):
   ```bash
   git fetch origin feature/their-branch
   git checkout feature/their-branch
   ```
4. **Give feedback** — comment, approve, or request changes
5. **Approve & merge** (if authorized)

### 🧠 Why PRs Matter
- Creates a review step before code hits main
- Documents why changes were made
- Keeps main stable and reliable
- Builds good habits even for solo work

---

## Common Commands Quick Reference

### Setup (One-Time)
```bash
# Configure your identity
git config --global user.name "Your Name"
git config --global user.email "your@email.com"

# Start a new project
mkdir my-project
cd my-project
git init

# Connect to GitHub
git remote add origin https://github.com/yourusername/repo-name.git
git push -u origin main
```

### Branching
```bash
# Create and switch to new branch
git checkout -b feature/new-feature

# Switch between branches
git checkout main
git checkout feature/my-task

# List all branches
git branch

# Delete a branch
git branch -d feature/old-branch
```

### Viewing Changes
```bash
# See what's changed
git status

# See unstaged changes
git diff

# See staged changes
git diff --staged

# View commit history
git log
git log --oneline
```

### Common Fixes

```bash
# Change the last commit message
git commit --amend

# Unstage a file (keep changes)
git restore --staged <file>

# Discard local changes in a file (⚠️ destructive)
git restore <file>

# Temporarily save uncommitted work
git stash

# Restore stashed work
git stash pop
```

---

## GitHub Desktop (GUI Alternative)

- **New Repo:** File → New Repository → Create
- **Publish:** Click "Publish Repository"
- **Commit:** Add summary → Commit to main
- **Sync:** Push (send) / Pull (receive)
- **Branch:** Current Branch → New Branch → Make changes → Merge

---

## Best Practices

### ✅ Do This
- Work in a branch, never directly on main
- Commit often with clear messages
- One branch = one focused task
- Pull latest from main regularly
- Delete merged branches to stay clean
- Use PRs even when working solo

### ❌ Avoid This
- No direct commits to main
- Don't mix multiple features in one branch
- Don't commit commented-out code or debug logs
- Don't use vague commit messages like "updates" or "fixes"

---

## Repo Rules (UI Components Lab)

1. **No direct commits to main**
2. **One branch = one intention**
3. **Every merge goes through a PR**
4. **PRs reference acceptance criteria** (from component brief)
5. **AI usage is noted briefly and truthfully**

---

## When You're Confused

Run these commands:
```bash
git status
git branch
```

Then ask yourself:
- Am I on the right branch?
- Are my changes staged?
- What is my next small step?

---

## Visual Workflow

```
Pull latest → Create branch → Do work → Commit often → Push → Open PR → Merge → Delete branch → Repeat
```

---

## Quick Actions Reference

| Action | Command | What You're Saying |
|--------|---------|-------------------|
| Clone | `git clone <url>` | "Let me work with this repo" |
| Fork | (Use GitHub UI) | "I want my own copy" |
| Branch | `git checkout -b feat/name` | "I'll work on this separately" |
| Status | `git status` | "What's changed?" |
| Diff | `git diff` | "Show me what I changed" |
| Add | `git add .` | "Stage these changes" |
| Commit | `git commit -m "message"` | "Save this snapshot" |
| Push | `git push` | "Send to GitHub" |
| Pull | `git pull` | "Get latest updates" |
| Merge | `git merge branch-name` | "Bring this work together" |
| Stash | `git stash` | "Hold this temporarily" |

