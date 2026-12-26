// @ts-check
/// <reference types="vitest" />
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

type HostRedirectRoute = {
  src: string;
  has: { type: "host"; value: string }[];
  status: number;
  headers: Record<string, string>;
};

const vercelHostRedirect = (src: string, destination: string): HostRedirectRoute => ({
  src,
  has: [{ type: "host", value: "ma-arquitecta.vercel.app" }],
  status: 308,
  headers: { Location: destination },
});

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
          version: 3,
          routes: [
            vercelHostRedirect("^/(.*)$", "https://www.madesignarq.com.ar/$1"),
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
