import type { CommunityPostListQuery } from '../../contracts/api';
import type { S071CommunityDetailData, S07CommunityListData } from '../../contracts/screens';

export interface CommunityService {
  getPosts(query: CommunityPostListQuery): Promise<S07CommunityListData>;
  getPostDetail(postId: string): Promise<S071CommunityDetailData>;
}
