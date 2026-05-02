import { authClient } from './api';
import { User } from '@/store/useAuthStore';

interface LoginPayload {
  username: string;
  password: string;
}

interface LoginResponse extends User {
  token: string;
}

/**
 * Authenticates via DummyJSON /auth/login.
 *
 * DummyJSON test credentials (any user from /users works):
 *   username: emilys  |  password: emilyspass
 *
 * On success returns a User object that gets passed to useAuthStore.setUser().
 */
export const loginUser = async (payload: LoginPayload): Promise<User> => {
  const { data } = await authClient.post<LoginResponse>('/auth/login', {
    username:         payload.username,
    password:         payload.password,
    expiresInMins:    60,
  });

  return {
    id:        data.id,
    username:  data.username,
    email:     data.email,
    firstName: data.firstName,
    lastName:  data.lastName,
    image:     data.image,
    token:     data.token,
  };
};