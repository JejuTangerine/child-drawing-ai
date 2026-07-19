import type { CommunityService } from '../contracts/community.service';
import { mockCommunityDetail, mockCommunityList } from './mockData';
import { wait } from './mockUtils';

export const mockCommunityService: CommunityService = {
  getPosts() {
    return wait(mockCommunityList);
  },
  getPostDetail() {
    return wait(mockCommunityDetail);
  },
};
