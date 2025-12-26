import { useQuery } from "@tanstack/react-query";
import { api, type ContentResponse } from "@shared/routes";

export function useContent() {
  return useQuery({
    queryKey: [api.content.getAll.path],
    queryFn: async () => {
      const res = await fetch(api.content.getAll.path);
      if (!res.ok) throw new Error("Failed to fetch content");
      return api.content.getAll.responses[200].parse(await res.json());
    },
  });
}
