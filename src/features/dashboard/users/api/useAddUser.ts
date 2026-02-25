import { useMutation, useQueryClient } from '@tanstack/react-query';

import { addUser } from '../store/usersStore';
import type { AddUserPayload, ApiUser } from './types/user';
import { USERS_QUERY_KEY } from './useGetUsers';

/** Dummy hook - swap for usePostService when backend is ready. Uses usersStore for now. */
export const useAddUser = () => {
  const queryClient = useQueryClient();

  return useMutation<ApiUser, Error, AddUserPayload>({
    mutationFn: async (payload) => {
      // TODO: Replace with usePostService when backend is ready
      // return usePostService({ route: USERS_LIST_URL, ... })
      const result = addUser(payload);
      if (!result.success) throw new Error(result.error);
      return result.user as ApiUser;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY });
    },
  });
};
