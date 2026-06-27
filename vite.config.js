import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-512-maskable.png"],
      manifest: {
        name: "ชั้นหนังสือของฉัน",
        short_name: "ชั้นหนังสือ",
        description: "พอร์ตหนังสือส่วนตัว — มังงะ นิยาย และหนังสือทั่วไป",
        lang: "th",
        start_url: "/",
        display: "standalone",
        orientation: "portrait",
        background_color: "#F2ECE0",
        theme_color: "#F2ECE0",
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "icon-512-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
        ]
      }
    })
  ]
});
