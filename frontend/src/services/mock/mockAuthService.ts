import type { AuthService } from '../contracts/auth.service';
import { mockCurrentUser } from './mockData';
import { wait } from './mockUtils';

export const mockAuthService: AuthService = {
  getCurrentUser() {
    return wait(mockCurrentUser);
  },
  loginWithDevUser() {
    return wait({
      accessToken: 'dev-access-token',
      userId: mockCurrentUser.id,
    });
  },
  logout() {
    return wait(undefined);
  },
};
