import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
const endpoints = [
  ["/", "/"],
  ["/about", "/about"],
  ["/contact", "/contact"],
  ["/disclaimer", "/disclaimer"],
  ["/privacy-policy", "/privacy-policy"],
  ["/terms-of-service", "/terms-of-service"],
] as const;

function makeRouter() {
  return createRouter({ routeTree, context: { queryClient: new QueryClient() } });
}

describe("App routing", () => {
  it.each(endpoints)("matches %s to its own route", (path, routeId) => {
    const matches = makeRouter().matchRoutes(path);
    const last = matches.at(-1);

    expect(last?.routeId).not.toBe(rootRouteId);
    expect(last?.routeId).toBe(routeId);
  });

  it("does not match an unknown path to a page route", () => {
    const last = makeRouter().matchRoutes("/does-not-exist").at(-1);

    expect(last?.routeId).toBe(rootRouteId);
  });
});
