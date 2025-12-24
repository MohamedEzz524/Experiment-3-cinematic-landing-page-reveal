import { defineConfig } from "vite";

// Update this to match your GitHub repository name
const REPO_NAME = "Experiment-3-cinematic-landing-page-reveal";

export default defineConfig({
  base: process.env.NODE_ENV === "production" ? `/${REPO_NAME}/` : "/",
  build: {
    outDir: "dist",
    assetsDir: "assets",
  },
});
