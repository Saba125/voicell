import api from "@/lib/axios"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
export const useChangePin = () => {
  const mutation = useMutation({
    mutationFn: async (data: { newPin: number; existingPin: number }) => {
      const response = await api.put(`admin/change_pin`, data)
      return response.data
    },
    onSuccess: () => {
      toast.success("შესრულებულია!")
    },
    onError: (err: any) => {
      toast.error("რაღაც არასწორად წავიდა...სცადეთ მოგვიანებით")
    },
  })
  return mutation
}
