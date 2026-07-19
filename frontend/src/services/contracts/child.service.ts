import type { S04GuardianHomeData, S12ChildHomeData } from '../../contracts/screens';

export interface ChildService {
  getChildHome(childId: string): Promise<S12ChildHomeData>;
  getGuardianHome(): Promise<S04GuardianHomeData>;
}
