/// <reference types="vitest/config" />
import { readFileSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Version of the library actually installed (not the semver range in package.json).
const validatorVersion: string = JSON.parse(
  readFileSync(
    new URL(
      "./node_modules/nist-password-validator/package.json",
      import.meta.url,
    ),
    "utf8",
  ),
).version;

// Strict CSP for the production build. Only applied at build time because the
// Vite dev server relies on inline scripts for HMR / React Refresh.
// The only third-party origin the app talks to is the HIBP range API.
const CSP = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  "connect-src https://api.pwnedpasswords.com",
  "base-uri 'none'",
  "form-action 'none'",
  "object-src 'none'",
].join("; ");

const cspPlugin = (): Plugin => ({
  name: "inject-csp",
  apply: "build",
  transformIndexHtml: () => [
    {
      tag: "meta",
      attrs: { "http-equiv": "Content-Security-Policy", content: CSP },
      injectTo: "head",
    },
    {
      tag: "meta",
      attrs: { name: "referrer", content: "no-referrer" },
      injectTo: "head",
    },
  ],
});

export default defineConfig({
  plugins: [react(), tailwindcss(), cspPlugin()],
  define: {
    __VALIDATOR_VERSION__: JSON.stringify(validatorVersion),
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    restoreMocks: true,
  },
});
