import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { EmptyState, ErrorState, LoadingState } from '../components/common/AsyncState';
import { PlaceholderImage } from '../components/common/PlaceholderImage';
import { StatusBadge } from '../components/common/StatusBadge';
import { services } from '../services';
import { drawingSessionStatusLabel, reportStatusLabel } from '../utils/displayLabels';

export function ActivityListPage() {
  const { childId = 'child-1' } = useParams();
  const { data, isError, isLoading } = useQuery({
    queryKey: ['activity-list', childId],
    queryFn: () => services.drawingSession.getActivityList(childId, { page: 1, size: 20 }),
  });

  if (isLoading) {
    return <PageFrame><LoadingState title="활동 기록을 불러오는 중" /></PageFrame>;
  }

  if (isError || !data) {
    return <PageFrame><ErrorState title="활동 기록을 불러오지 못했어요" /></PageFrame>;
  }

  return (
    <PageFrame>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-[#31925a]">{data.child.nickname}의 활동</p>
          <h1 className="mt-2 text-2xl font-black">그림 활동 기록</h1>
        </div>
        <StatusBadge label={`${data.pageInfo.totalItems}개`} tone="slate" />
      </div>

      <div className="mt-6 grid gap-3">
        {data.sessions.length === 0 ? (
          <EmptyState title="활동 기록이 없어요" />
        ) : (
          data.sessions.map((session) => (
            <Link
              className="grid gap-4 rounded-2xl border border-white bg-white p-3 shadow-sm hover:border-emerald-300 sm:grid-cols-[120px_1fr_auto]"
              key={session.id}
              to={session.status === 'COMPLETED' ? `/sessions/${session.id}` : `/sessions/${session.id}/draw`}
            >
              <PlaceholderImage compact label="그림" />
              <div>
                <p className="font-bold">{session.title ?? session.drawingTypeName}</p>
                <p className="mt-1 text-sm text-slate-500">{new Date(session.startedAt).toLocaleDateString()}</p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge
                  label={drawingSessionStatusLabel(session.status)}
                  tone={session.status === 'COMPLETED' ? 'green' : 'yellow'}
                />
                {session.reportStatus ? (
                  <StatusBadge
                    label={reportStatusLabel(session.reportStatus)}
                    tone={session.reportStatus === 'READY' ? 'green' : 'yellow'}
                  />
                ) : null}
              </div>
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
