---
description: Deploy the frontend application to Vercel
---

1. Navigate to the frontend directory
// turbo
2. Create or verify vercel.json exists for SPA routing (already created)
3. Run Vercel deployment
   - Command: `npx vercel`
   - Follow the interactive prompts:
     - Set up and deploy? [Y]
     - Which scope? [Select your account]
     - Link to existing project? [N] (or Y if updating)
     - Project Name? [sekebon-frontend]
     - In which directory? [./]
     - Want to modify settings? [N] (Auto-detects Vite usually works, or ensure Output Directory is `dist`)
