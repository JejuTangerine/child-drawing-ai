import type { AuthSession } from '../../contracts/api';
import type { CurrentUser } from '../../contracts/domain';

export interface AuthService {
  getCurrentUser(): Promise<CurrentUser>;
  loginWithDevUser(): Promise<AuthSession>;
  logout(): Promise<void>;
}
