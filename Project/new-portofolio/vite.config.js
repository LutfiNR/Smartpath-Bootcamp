import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import prerender from "vite-plugin-prerender-spa";

const categories = ["game", "web", "network"];
const subRoutes = [
  "",
  "/about",
  "/experiences",
  "/educations",
  "/skills",
  "/projects",
  "/contact",
];

const routes = [
  "/",
  ...categories.flatMap((cat) => subRoutes.map((sub) => `/${cat}${sub}`)),
];

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    prerender({
      routes,
    }),
  ],
});
