import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  // O projeto escreve JSX em arquivos .js, que o Vite não interpreta por padrão.
  oxc: {
    include: /\.[jt]sx?$/,
    exclude: /node_modules/,
    lang: "jsx",
  },
  test: {
    environment: "jsdom",
  },
});
