---
description: Rollback or switch deployment versions on Vercel
---

# Vercel Rollback / Switch Version

There are two main ways to rollback or switch the active production deployment on Vercel:

## Method 1: Vercel Dashboard (Recommended & Easiest)
1. Go to your [Vercel Dashboard](https://vercel.com/dashboard).
2. Select your project (**sekebon-frontend**).
3. Click on the **Deployments** tab.
4. Find the deployment you want to rollback to.
5. Click the three dots (⋯) menu on that deployment.
6. Select **Instant Rollback** (or "Promote to Production").
7. Confirm the action. Vercel will instantly update the production domain to point to this deployment.

## Method 2: CLI (Advanced)
You can point your production domain to any specific deployment ID or URL using the CLI.

1. List your recent deployments to find the ID/URL:
   ```bash
   npx vercel list
   ```
   *Copy the Deployment URL or ID (e.g., `sekebon-frontend-Pc7...`)*

2. Assign the production domain to that deployment:
   ```bash
   npx vercel alias <DEPLOYMENT_URL_OR_ID> sekebon-frontend.vercel.app
   ```
   *Replace `<DEPLOYMENT_URL_OR_ID>` with your copied value.*

3. Verify by visiting `https://sekebon-frontend.vercel.app`.
