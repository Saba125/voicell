// hooks/use-texts.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { TEXT_DEFAULTS, TextKey } from "@/lib/text-defaults";
import api from "@/lib/axios";
export function useTexts() {
  return useQuery<Record<string, string>>({
    queryKey: ["texts"],
    queryFn: async () => (await api.get("/texts")).data,
    staleTime: 60_000,
  });
}

export function useText(key: TextKey) {
  const { data } = useTexts();
  return data?.[key] ?? TEXT_DEFAULTS[key];
}

export function useIsAdmin() {
  const { data } = useQuery<{ admin: boolean }>({
    queryKey: ["admin-me"],
    queryFn: async () => (await api.get("/admin/me")).data,
    staleTime: 60_000,
  });
  return !!data?.admin;
}

export function useSaveText() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ key, value }: { key: TextKey; value: string }) =>
      api.put("/texts", { key, value }),
    onMutate: async ({ key, value }) => {
      await qc.cancelQueries({ queryKey: ["texts"] });
      const prev = qc.getQueryData<Record<string, string>>(["texts"]);
      qc.setQueryData(["texts"], { ...(prev ?? {}), [key]: value });
      return { prev };
    },
    onError: (_e, _v, ctx) => qc.setQueryData(["texts"], ctx?.prev),
    onSettled: () => qc.invalidateQueries({ queryKey: ["texts"] }),
  });
}