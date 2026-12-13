import api from '@/lib/axios';
import { queryKeys } from '@/lib/query-keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
export const useDeleteProduct = () => {
        const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn: async (data: {id:string} ) => {
            const response = await api.post(`product/delete`, data);
            return response.data;
        },
        onSuccess: () => {
            toast.success("შესრულებულია!")
                queryClient.invalidateQueries({
                            queryKey: queryKeys.products.all
                        });
        },
        onError: (err: any) => {
            toast.error("რაღაც არასწორად წავიდა...სცადეთ მოგვიანებით")
        }
    });
    return mutation;
};
