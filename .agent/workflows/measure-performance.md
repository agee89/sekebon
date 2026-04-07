---
description: Measure performance metrics (FCP, LCP, TTI) using Lighthouse
---

# Measure Performance

1. **Prepare Environment**
   - Ensure the app is running (Local: `npm run dev`) or deployed (Production URL).
   - Expected URL: `https://sekebon-frontend.vercel.app` (Production) or `http://localhost:5173` (Local).

2. **Run Lighthouse**
   - **Option A: Chrome DevTools (Recommended for Visuals)**
     1. Open the URL in Chrome Incognito.
     2. Right-click > Inspect > **Lighthouse** tab.
     3. Select **Mode**: Navigation.
     4. Select **Device**: Mobile (or Desktop as needed).
     5. Categories: **Performance**.
     6. Click **Analyze page load**.

   - **Option B: Lighthouse CLI (Headless/CI)**
     ```bash
     npx lighthouse https://sekebon-frontend.vercel.app --view --output html --output-path ./lighthouse-report.html
     ```

3. **Extract Metrics**
   Note values for:
   - **FCP** (First Contentful Paint) - Target: < 1.5s
   - **LCP** (Largest Contentful Paint) - Target: < 2.5s
   - **TTI** (Time to Interactive) - *Note: If TTI is not shown (deprecated in newer Lighthouse), use TBT (Total Blocking Time) as a proxy.*

4. **Update Log**
   - Open `.agent/context/performance-log.md`.
   - Add a new row in the History table:
     ```markdown
     | YYYY-MM-DD | [FCP] | [LCP] | [TTI/TBT] | [Bundle Size] | [Notes] |
     ```
   - Bundle size can be checked via `npm run build` output.

5. **Commit Changes**
   - If performance log was updated:
     ```bash
     git add .agent/context/performance-log.md
     git commit -m "docs: update performance metrics"
     ```
