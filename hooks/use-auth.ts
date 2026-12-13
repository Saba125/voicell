import api from '@/lib/axios';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
interface AuthProps {
    pin:string
}
export const useSignIn = () => {
    const mutation = useMutation({
        mutationFn: async (data: AuthProps ) => {
            const response = await api.post(`auth`, data);
            return response.data;
        },
        onSuccess: () => {
            toast.success("შესრულებულია!")
        },
        onError: (err: any) => {
            toast.error("რაღაც არასწორად წავიდა...სცადეთ მოგვიანებით")
        }
    });
    return mutation;
};
