import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { EmptyState, ErrorState, LoadingState } from '../components/common/AsyncState';
import { StatusBadge } from '../components/common/StatusBadge';
import { services } from '../services';

export function CommunityListPage() {
  const { data, isError, isLoading } = useQuery({
    queryKey: ['community-posts'],
    queryFn: () => services.community.getPosts({ page: 1, size: 20 }),
  });

  if (isLoading) {
    return <PageFrame><LoadingState title="커뮤니티 글을 불러오는 중" /></PageFrame>;
  }

  if (isError || !data) {
    return <PageFrame><ErrorState title="커뮤니티 목록을 불러오지 못했어요" /></PageFrame>;
  }

  return (
    <PageFrame>
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-black">도담 커뮤니티</h1>
        <div className="mt-4 rounded-xl border border-slate-200 bg-[#f7f8f4] px-4 py-3 text-sm text-slate-500">
          관심 있는 이야기를 검색해보세요
        </div>
        <div className="mt-4 flex gap-2">
          {['전체', '보호자 이야기', '전문가 Q&A', '공지'].map((tab) => (
            <span className="rounded-full bg-[#eef7ef] px-3 py-2 text-xs font-bold text-[#31925a]" key={tab}>
              {tab}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-6 space-y-3">
        {data.posts.length === 0 ? (
          <EmptyState title="아직 글이 없어요" />
        ) : (
          data.posts.map((post) => (
            <Link className="block rounded-2xl border border-white bg-white p-5 shadow-sm hover:border-emerald-300" key={post.id} to={`/community/${post.id}`}>
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge label={post.postType} tone="green" />
                <span className="text-xs text-slate-500">{post.authorNickname}</span>
              </div>
              <h2 className="mt-3 text-lg font-bold">{post.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{post.excerpt}</p>
              <p className="mt-3 text-xs text-slate-500">
                댓글 {post.commentCount} · 좋아요 {post.likeCount}
              </p>
            </Link>
          ))
        )}
      </div>
    </PageFrame>
  );
}

function PageFrame({ children }: { children: React.ReactNode }) {
  return <main className="mx-auto max-w-4xl px-4 py-5">{children}</main>;
}
