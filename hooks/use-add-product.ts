import api from "@/lib/axios"
import { useMutation } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { useQueryClient } from "@tanstack/react-query"
import { queryKeys } from "@/lib/query-keys"
export const useAddProduct = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await api.post(`product/add_`, data)
      return response.data
    },
    onSuccess: () => {
      toast.success("შესრულებულია!")
      queryClient.invalidateQueries({
        queryKey: queryKeys.products.all,
      })
    },
    onError: (err: any) => {
      toast.error("რაღაც არასწორად წავიდა...სცადეთ მოგვიანებით")
    },
  })
  return mutation
}
