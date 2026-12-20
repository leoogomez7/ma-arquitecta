// @ts-check
/// <reference types="vitest" />
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    tanstackStart({
      server: { entry: "server" },
    }),
    nitro({
      preset: "vercel",
      vercel: {
        config: {
          routes: [
            {
              src: "/assets/(.*)",
              headers: { "cache-control": "public, max-age=0, must-revalidate" },
              continue: true,
            },
            { handle: "filesystem" },
            {
              src: "/assets/(.*)",
              status: 404,
              headers: { "cache-control": "no-store" },
            },
          ],
        },
      },
    }),
    viteReact(),
    tailwindcss(),
  ],
});
