import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches all portfolio collection and detail routes", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    for (const path of ["/proyectos", "/interiores", "/madesign"]) {
      expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
    }

    expect(router.matchRoutes("/proyectos/lote-379").at(-1)?.routeId).toBe("/proyectos/$slug");
    expect(router.matchRoutes("/interiores/cocinas").at(-1)?.routeId).toBe("/interiores/$slug");
    expect(router.matchRoutes("/interiores/banos").at(-1)?.routeId).toBe("/interiores/$slug");
    expect(router.matchRoutes("/madesign/lamparas-de-diseno").at(-1)?.routeId).toBe(
      "/madesign/$slug",
    );
  });
});
