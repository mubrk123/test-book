import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { z } from "zod";

// Fetch all practice sets
export function usePracticeSets() {
  return useQuery({
    queryKey: [api.practiceSets.list.path],
    queryFn: async () => {
      const res = await fetch(api.practiceSets.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch practice sets");
      return api.practiceSets.list.responses[200].parse(await res.json());
    },
  });
}

// Fetch a single practice set
export function usePracticeSet(id: number) {
  return useQuery({
    queryKey: [api.practiceSets.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.practiceSets.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch practice set");
      return api.practiceSets.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

// Fetch questions for a specific practice set
export function useQuestions(setId: number) {
  return useQuery({
    queryKey: [api.questions.listBySet.path, setId],
    queryFn: async () => {
      const url = buildUrl(api.questions.listBySet.path, { setId });
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch questions");
      return api.questions.listBySet.responses[200].parse(await res.json());
    },
    enabled: !!setId,
  });
}

// Upload/Process PDF Mutation
export function useProcessPdf() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('file', file);
      
      const res = await fetch(api.processPdf.upload.path, {
        method: api.processPdf.upload.method,
        body: formData,
        credentials: "include",
        // Do NOT set Content-Type header manually when using FormData
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.processPdf.upload.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to process PDF");
      }
      
      return api.processPdf.upload.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.practiceSets.list.path] });
    },
  });
}
