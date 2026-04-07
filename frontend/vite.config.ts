import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import { TanStackRouterVite } from "@tanstack/router-vite-plugin";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), TanStackRouterVite()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        // Code splitting: Separate vendor chunks for better caching
        manualChunks: {
          // React core
          "react-vendor": ["react", "react-dom"],
          // Router and query
          "tanstack": ["@tanstack/react-router", "@tanstack/react-query"],
          // UI utilities
          "ui-vendor": ["clsx", "tailwind-merge", "class-variance-authority"],
          // Form handling
          "forms": ["react-hook-form", "@hookform/resolvers", "zod"],
          // Date utilities
          "date": ["date-fns"],
        },
      },
    },
  },
});
