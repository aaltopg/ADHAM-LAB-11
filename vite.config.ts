import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { host: "0.0.0.0", port: 5173 },
  preview: { allowedHosts: [".loca.lt"] },
  base: process.env.GITHUB_ACTIONS ? "/ADHAM-LAB-11/" : "/",
  build: { target: "es2022", sourcemap: false },
});
