import { useMutation, useQueryClient } from '@tanstack/react-query';

import { deleteUser } from '../store/usersStore';
import { USERS_QUERY_KEY } from './useGetUsers';

/** Dummy hook - swap for useDeleteService when backend is ready. Uses usersStore for now. */
export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationFn: async (userId) => {
      // TODO: Replace with useDeleteService when backend is ready
      const result = deleteUser(userId);
      if (!result.success) throw new Error(result.error);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY });
    },
  });
};
