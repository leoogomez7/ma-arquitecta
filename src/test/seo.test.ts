import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { projects, projectPath, siteOrigin } from "@/lib/portfolio";

const sitemap = readFileSync(resolve(process.cwd(), "public", "sitemap.xml"), "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url);
const robots = readFileSync(resolve(process.cwd(), "public", "robots.txt"), "utf8");

describe("Search engine indexing", () => {
  it("includes the main pages and all portfolio detail routes in the sitemap", () => {
    expect(sitemapUrls).toEqual(
      expect.arrayContaining([
        `${siteOrigin}/`,
        `${siteOrigin}/estudio`,
        `${siteOrigin}/proyectos`,
        `${siteOrigin}/interiores`,
        `${siteOrigin}/madesign`,
        `${siteOrigin}/contacto`,
        ...projects.map((project) => `${siteOrigin}${projectPath(project)}`),
      ]),
    );
    expect(new Set(sitemapUrls).size).toBe(sitemapUrls.length);
  });

  it("allows crawlers and declares the sitemap without a site-wide block", () => {
    expect(robots).toContain("Allow: /");
    expect(robots).toContain(`Sitemap: ${siteOrigin}/sitemap.xml`);
    expect(robots).not.toMatch(/Disallow:\s*\/\s*(?:\r?\n|$)/);
  });
});
