import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

const preloadReloadKey = "vite:preload-error-reloaded-at";

if (typeof window !== "undefined") {
  window.addEventListener("vite:preloadError", (event) => {
    event.preventDefault();

    const now = Date.now();
    const previousReload = Number(window.sessionStorage.getItem(preloadReloadKey));
    if (Number.isFinite(previousReload) && now - previousReload < 10_000) return;

    window.sessionStorage.setItem(preloadReloadKey, String(now));
    window.location.reload();
  });

  window.addEventListener(
    "load",
    () => {
      window.setTimeout(() => window.sessionStorage.removeItem(preloadReloadKey), 10_000);
    },
    { once: true },
  );
}

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });

  return router;
};
