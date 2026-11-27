import { fireEvent, render, screen } from "@testing-library/react";
import { createRoute, createRootRoute, createRouter, RouterProvider } from "@tanstack/react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ProjectItem } from "@/components/architecture";
import type { Project } from "@/lib/portfolio";

const project: Project = {
  slug: "lote-638",
  name: "Lote 638",
  category: "Viviendas",
  image: "/lote-638.jpg",
  gallery: ["/lote-638-interior.jpg"],
};

beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
});

afterEach(() => vi.unstubAllGlobals());

describe("Project image lightbox", () => {
  it("opens a card image in a modal and lets the visitor browse its gallery", async () => {
    const rootRoute = createRootRoute();
    const indexRoute = createRoute({
      getParentRoute: () => rootRoute,
      path: "/",
      component: () => <ProjectItem project={project} />,
    });
    const projectRoute = createRoute({
      getParentRoute: () => rootRoute,
      path: "/proyectos/$slug",
      component: () => null,
    });
    const router = createRouter({
      routeTree: rootRoute.addChildren([indexRoute, projectRoute]),
    });

    await router.load();
    render(<RouterProvider router={router} />);

    fireEvent.click(await screen.findByRole("button", { name: "Ampliar imágenes de Lote 638" }));

    expect(screen.getByRole("dialog")).toBeDefined();
    expect(screen.getByRole("img", { name: "Lote 638, vista 1" })).toBeDefined();

    fireEvent.click(screen.getByRole("button", { name: "Imagen siguiente" }));

    expect(screen.getByRole("img", { name: "Lote 638, vista 2" })).toBeDefined();

    fireEvent.click(screen.getByRole("button", { name: "Cerrar galería" }));

    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
