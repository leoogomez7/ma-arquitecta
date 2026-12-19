// @ts-check
/// <reference types="vitest" />
import { defineConfig, loadEnv } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const localEnv = loadEnv(mode, process.cwd(), "");
  if (!process.env["GOOGLE_PLACES_API_KEY"] && localEnv["GOOGLE_PLACES_API_KEY"]) {
    process.env["GOOGLE_PLACES_API_KEY"] = localEnv["GOOGLE_PLACES_API_KEY"];
  }

  return {
    resolve: {
      tsconfigPaths: true,
    },
    plugins: [
      tanstackStart({
        server: { entry: "server" },
      }),
      nitro({ preset: "vercel" }),
      viteReact(),
      tailwindcss(),
    ],
  };
});
