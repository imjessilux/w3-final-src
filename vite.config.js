import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "./",
  plugins: [tailwindcss()],
  build: {
    rolldownOptions: {
      input: {
        jeu: "jeu.html",
        contact: "contact.html",
        accueil: "index.html",
      },
    },
  },
});
