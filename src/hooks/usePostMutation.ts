import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { BlogPost } from '../api';

interface UsePostMutationOptions {
  onSuccess?: () => void;
}

export function usePostMutation<TData = BlogPost, TVariables = BlogPost>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options?: UsePostMutationOptions
) {
  const queryClient = useQueryClient();
  
  return useMutation<TData, Error, TVariables>({
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blog', '12345'] });
      if (options?.onSuccess) {
        options.onSuccess();
      }
    },
  });
}