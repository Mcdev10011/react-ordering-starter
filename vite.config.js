// vite.config.js
console.log(">> Loading Vite config...");
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "http://127.0.0.1:3000",
        changeOrigin: true,
        configure(proxy) {
          proxy.on("proxyReq", (_req, req) => {
            console.log("[proxy] ->", req.method, req.url);
          });
          proxy.on("proxyRes", (res, req) => {
            console.log("[proxy] <-", res.statusCode, req.url);
          });
          proxy.on("error", (err, req) => {
            console.error("[proxy:error]", req.url, err.message);
          });
        },
      },
      "/public": {
        target: "http://127.0.0.1:3000",
        changeOrigin: true,
      },
    },
  },
});
