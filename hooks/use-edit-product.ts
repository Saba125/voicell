import api from '@/lib/axios';
import { queryKeys } from '@/lib/query-keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export const useEditProduct = () => {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: async (data: FormData) => {
            const response = await api.put('product/edit', data);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: queryKeys.products.all
            });

            toast.success("შესრულებულია!");
        },
        onError: () => {
            toast.error("რაღაც არასწორად წავიდა...სცადეთ მოგვიანებით");
        }
    });

    return mutation;
};