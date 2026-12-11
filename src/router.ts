import { useEffect, useState } from "react";

export const routes = [
  { id: "overview", label: "Overview" },
  { id: "research", label: "Research" },
  { id: "timeline", label: "Timeline" },
  { id: "team", label: "Team" },
] as const;

export type RouteId = (typeof routes)[number]["id"];

const isRoute = (v: string): v is RouteId => routes.some((r) => r.id === v);

const read = (): RouteId => {
  const id = window.location.hash.replace(/^#\/?/, "");
  return isRoute(id) ? id : "overview";
};

/** Hash-based routing (#/research): views swap in place without a page reload, and links stay shareable. */
export function useRoute(): RouteId {
  const [route, setRoute] = useState<RouteId>(read);
  useEffect(() => {
    const onChange = () => setRoute(read());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

export const href = (id: RouteId): string => `#/${id}`;
