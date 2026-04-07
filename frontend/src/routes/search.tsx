import { createFileRoute } from "@tanstack/react-router";

// Define search params validation
type SearchParams = {
  q?: string;
  type?: string;
}

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>): SearchParams => {
    return {
      q: search.q as string || "",
      type: search.type as string || "all",
    }
  },
});
