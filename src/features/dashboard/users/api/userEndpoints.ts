// TODO: Replace with actual backend URLs when backend is ready
const USERS_BASE = '/api/users';

export const USERS_LIST_URL = USERS_BASE;
export const getUserUrl = (id: string) => `${USERS_BASE}/${id}`;
