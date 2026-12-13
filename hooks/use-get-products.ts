
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import { queryKeys } from "@/lib/query-keys";
import { Product } from "@/types/shop";

export const useGetProducts = () => {
  return useQuery<Product[]>({
    queryKey: queryKeys.products.all,
    queryFn: async () => {
      const { data } = await api.get(`product/get_`);
      return data;
    },
  });
};
