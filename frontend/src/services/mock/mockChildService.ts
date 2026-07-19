import type { ChildService } from '../contracts/child.service';
import { mockChildHome, mockGuardianHome } from './mockData';
import { wait } from './mockUtils';

export const mockChildService: ChildService = {
  getChildHome() {
    return wait(mockChildHome);
  },
  getGuardianHome() {
    return wait(mockGuardianHome);
  },
};
