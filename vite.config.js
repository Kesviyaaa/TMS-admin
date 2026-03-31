import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import purgeCss from "vite-plugin-purgecss"

export default defineConfig({
  // 👇 ADD THIS
  base: process.env.NODE_ENV === "production" ? "/TMS-admin/" : "/",

  plugins: [
    react(),
    purgeCss({
      content: [
        "./index.html",
        "./src/**/*.{js,jsx,ts,tsx}"
      ],
      safelist: [
        /^dt-/,
        /^dataTables/,
        /^modal/,
        /^dropdown/,
        "show",
        "active"
      ]
    })
  ]
})