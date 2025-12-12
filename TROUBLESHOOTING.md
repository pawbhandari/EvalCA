# Troubleshooting Guide

## Cannot View the App

### 1. Check if the dev server is running

Open a terminal and run:
```bash
cd /Users/rci/EvalCA
npm run dev
```

You should see output like:
```
  VITE v7.2.7  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### 2. Open the correct URL

Open your web browser and navigate to:
```
http://localhost:5173
```

### 3. Check browser console for errors

1. Open browser developer tools (F12 or Cmd+Option+I on Mac)
2. Go to the "Console" tab
3. Look for any red error messages
4. Share the error messages if you see any

### 4. Common Issues

#### Port 5173 is already in use
```bash
# Kill the process using port 5173
lsof -ti:5173 | xargs kill -9

# Then restart
npm run dev
```

#### Dependencies not installed
```bash
npm install
```

#### Build errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

#### Browser cache issues
- Hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
- Or open in incognito/private mode

### 5. Verify the app is working

You should see:
- A form with "CA Answer Evaluator" heading
- Step 1: Level & Paper selection
- Radio buttons for Foundation, Intermediate, Final
- A "Next: Upload Question" button (disabled until level/paper selected)

### 6. Still having issues?

Check:
- Node.js version: `node --version` (should be 18+)
- npm version: `npm --version`
- Browser compatibility (Chrome, Firefox, Safari, Edge - latest versions)

### 7. Test the build

If dev server doesn't work, try building:
```bash
npm run build
npm run preview
```

Then open the URL shown in the preview output.

