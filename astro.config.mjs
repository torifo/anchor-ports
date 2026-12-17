import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Astro 7 の既定（jsx）は行をまたぐ要素の間の空白を消すので、以前の挙動に固定する
  compressHTML: true,
  site: "https://torifo.github.io",
  base: "/anchor-ports",
  vite: {
    plugins: [tailwindcss()],
  },
});
