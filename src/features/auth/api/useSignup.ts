import { useMutation } from '@tanstack/react-query';

import { addUser } from '../../dashboard/users/store/usersStore';
import type { SignupData, SignupPayload } from './types/signup';
import { SIGNUP_URL } from './authEndpoints';

/** Dummy hook - swap for usePostService when backend is ready. Uses usersStore for now. */
export const useSignup = () => {
  return useMutation<SignupData, Error, SignupPayload>({
    mutationFn: async (payload) => {
      // TODO: Replace with usePostService when backend is ready
      // return usePostService({ route: SIGNUP_URL, ... })
      const result = addUser({
        email: payload.email,
        password: payload.password,
        name: payload.name,
        role: payload.role,
        tier: payload.tier,
        customerId: payload.customerId,
      });
      if (!result.success) throw new Error(result.error);
      return { user: result.user as SignupData['user'], token: undefined };
    },
  });
};
