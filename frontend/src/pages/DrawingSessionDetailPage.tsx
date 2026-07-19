import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { ErrorState, LoadingState } from '../components/common/AsyncState';
import { PlaceholderImage } from '../components/common/PlaceholderImage';
import { services } from '../services';

export function DrawingSessionDetailPage() {
  const { sessionId = 'session-1' } = useParams();
  const { data, isError, isLoading } = useQuery({
    queryKey: ['drawing-session-detail', sessionId],
    queryFn: () => services.drawingSession.getSessionDetail(sessionId),
  });

  if (isLoading) {
    return <PageFrame><LoadingState title="완료한 그림을 불러오는 중" /></PageFrame>;
  }

  if (isError || !data) {
    return <PageFrame><ErrorState title="완료한 그림을 불러오지 못했어요" /></PageFrame>;
  }

  return (
    <PageFrame>
      <section className="rounded-[28px] bg-white p-5 shadow-sm">
        <p className="text-sm font-bold text-[#31925a]">완료한 그림</p>
        <h1 className="mt-2 text-2xl font-black">완성한 그림</h1>
        <div className="mt-5 overflow-hidden rounded-2xl border border-[#e8e4da] bg-[#fffdf7]">
          {data.finalImageUrl ? (
            <img className="max-h-[480px] w-full object-contain" src={data.finalImageUrl} alt="완료한 그림" />
          ) : (
            <PlaceholderImage label="완료한 그림" />
          )}
        </div>
        <p className="mt-4 text-sm font-semibold text-slate-500">아이의 활동이 마무리되었어요. 관찰 기록에서 그림과 이야기를 함께 확인할 수 있어요.</p>
        {data.reportId ? (
          <Link className="mt-4 inline-flex rounded-xl bg-slate-900 px-4 py-3 text-sm font-black text-white" to={`/reports/${data.reportId}`}>
            관찰 리포트 보기
          </Link>
        ) : null}
      </section>
    </PageFrame>
  );
}

function PageFrame({ children }: { children: React.ReactNode }) {
  return <main className="mx-auto max-w-4xl px-4 py-6">{children}</main>;
}
