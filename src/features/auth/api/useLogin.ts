import { useMutation } from '@tanstack/react-query';

import { getAuthUser } from '../../dashboard/users/store/usersStore';
import type { LoginData, LoginPayload } from './types/login';
import { LOGIN_URL } from './authEndpoints';

/** Dummy hook - swap for usePostService when backend is ready. Uses usersStore for now. */
export const useLogin = () => {
  return useMutation<LoginData, Error, LoginPayload>({
    mutationFn: async ({ email, password }) => {
      // TODO: Replace with usePostService when backend is ready
      // return usePostService({ route: LOGIN_URL, ... })
      const user = getAuthUser(email, password);
      if (!user) throw new Error('Invalid email or password');
      return { user, token: undefined };
    },
  });
};
