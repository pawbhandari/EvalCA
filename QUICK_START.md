# Quick Start Guide

## To Open the App:

### Step 1: Open Terminal
- On Mac: Press `Cmd + Space`, type "Terminal", press Enter
- On Windows: Press `Win + R`, type "cmd", press Enter

### Step 2: Navigate to Project Folder
```bash
cd /Users/rci/EvalCA
```

### Step 3: Start the Development Server
```bash
npm run dev
```

### Step 4: Wait for Server to Start
You should see output like:
```
  VITE v7.2.7  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 5: Open in Browser
Copy the URL shown (usually `http://localhost:5173`) and paste it into your browser, OR:

**Just click this link:** http://localhost:5173

---

## Troubleshooting

### If port 5173 is already in use:
```bash
# Kill the process using port 5173
lsof -ti:5173 | xargs kill -9

# Then start again
npm run dev
```

### If you see "command not found: npm":
1. Install Node.js from https://nodejs.org/
2. Restart your terminal
3. Try again

### If the page is blank:
1. Open browser Developer Tools (F12 or Cmd+Option+I)
2. Check the Console tab for errors
3. Try hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)

### If nothing happens:
1. Make sure you're in the correct folder: `/Users/rci/EvalCA`
2. Check if node_modules exists: `ls node_modules`
3. If not, run: `npm install`
4. Then run: `npm run dev`

---

## What You Should See:

When the app opens, you should see:
- A form titled "CA Answer Evaluator"
- Step 1: Level & Paper selection
- Three radio buttons: CA Foundation, CA Intermediate, CA Final
- A "Next: Upload Question" button (disabled until you select level and paper)

---

## Need Help?

If you're still having issues:
1. Check the terminal output for error messages
2. Check browser console (F12) for errors
3. Make sure Node.js is installed: `node --version` (should show v18 or higher)

