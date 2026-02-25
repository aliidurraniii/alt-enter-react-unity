import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateUser } from '../store/usersStore';
import type { ApiUser, UpdateUserPayload } from './types/user';
import { USERS_QUERY_KEY } from './useGetUsers';

/** Dummy hook - swap for usePatchService when backend is ready. Uses usersStore for now. */
export const useUpdateUser = (userId: string) => {
  const queryClient = useQueryClient();

  return useMutation<ApiUser, Error, UpdateUserPayload>({
    mutationFn: async (payload) => {
      // TODO: Replace with usePatchService when backend is ready
      const result = updateUser(userId, payload);
      if (!result.success) throw new Error(result.error);
      return result.user as ApiUser;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY });
    },
  });
};
