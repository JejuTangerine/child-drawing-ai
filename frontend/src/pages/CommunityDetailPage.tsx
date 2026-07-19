import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { ErrorState, LoadingState } from '../components/common/AsyncState';
import { StatusBadge } from '../components/common/StatusBadge';
import { services } from '../services';

export function CommunityDetailPage() {
  const { postId = 'post-1' } = useParams();
  const { data, isError, isLoading } = useQuery({
    queryKey: ['community-post', postId],
    queryFn: () => services.community.getPostDetail(postId),
  });

  if (isLoading) {
    return <PageFrame><LoadingState title="게시글을 불러오는 중" /></PageFrame>;
  }

  if (isError || !data) {
    return <PageFrame><ErrorState title="게시글을 불러오지 못했어요" /></PageFrame>;
  }

  return (
    <PageFrame>
      <article className="rounded-2xl border border-white bg-white p-6 shadow-sm">
        <StatusBadge label={data.post.postType} tone="green" />
        <h1 className="mt-3 text-2xl font-black">{data.post.title}</h1>
        <p className="mt-2 text-sm text-slate-500">
          {data.post.authorNickname} · 댓글 {data.post.commentCount}
        </p>
        <p className="mt-6 whitespace-pre-line text-sm leading-7 text-slate-700">{data.post.content}</p>
      </article>

      <section className="mt-5 rounded-2xl border border-white bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="font-bold">댓글</h2>
          <StatusBadge label="읽기 전용" tone="slate" />
        </div>
        <div className="mt-4 space-y-3">
          {data.comments.map((comment) => (
            <div className="rounded-md bg-slate-50 p-3" key={comment.id}>
              <p className="text-sm font-bold">{comment.authorNickname}</p>
              <p className="mt-1 text-sm text-slate-700">{comment.content}</p>
            </div>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}

function PageFrame({ children }: { children: React.ReactNode }) {
  return <main className="mx-auto max-w-4xl px-4 py-5">{children}</main>;
}
