import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

import { getUsers, subscribeUsers } from '../store/usersStore';
import type { ApiUser } from './types/user';

const USERS_QUERY_KEY = ['users'];

/** Dummy hook - swap for useGetService when backend is ready. Uses usersStore for now. */
export const useGetUsers = () => {
  const queryClient = useQueryClient();
  const query = useQuery<ApiUser[]>({
    queryKey: USERS_QUERY_KEY,
    queryFn: () => {
      // TODO: Replace with useGetService when backend is ready
      // return useGetService({ route: USERS_LIST_URL, queryKey: USERS_QUERY_KEY, ... })
      return Promise.resolve(getUsers() as ApiUser[]);
    },
  });

  useEffect(() => {
    return subscribeUsers(() => {
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY });
    });
  }, [queryClient]);

  return query;
};

export { USERS_QUERY_KEY };
