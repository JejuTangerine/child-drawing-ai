import { useMutation, useQuery } from '@tanstack/react-query';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { EmptyState, ErrorState, LoadingState } from '../components/common/AsyncState';
import { PlaceholderImage } from '../components/common/PlaceholderImage';
import { StatusBadge } from '../components/common/StatusBadge';
import { services } from '../services';
import type { DrawingSessionSummary } from '../contracts/domain';
import { drawingSessionStatusLabel, reportStatusLabel } from '../utils/displayLabels';

export function ChildHomePage() {
  const { childId = 'child-1' } = useParams();
  const navigate = useNavigate();
  const { data, isError, isLoading } = useQuery({
    queryKey: ['child-home', childId],
    queryFn: () => services.child.getChildHome(childId),
  });

  const createSession = useMutation({
    mutationFn: (drawingTypeId: string) =>
      services.drawingSession.createSession({
        childId,
        drawingTypeId,
        inputMethod: 'CANVAS',
      }),
    onSuccess: (response) => navigate(`/sessions/${response.sessionId}/draw`),
  });

  if (isLoading) {
    return <PageFrame><LoadingState title="아동 홈을 불러오는 중" /></PageFrame>;
  }

  if (isError || !data) {
    return <PageFrame><ErrorState title="아동 홈을 불러오지 못했어요" /></PageFrame>;
  }

  return (
    <PageFrame>
      <section className="rounded-[28px] bg-[#fff2ce] p-5 shadow-sm md:p-8">
        <div className="grid items-center gap-6 md:grid-cols-[0.9fr_1.1fr]">
          <div className="text-center">
            <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-white text-5xl shadow-sm ring-8 ring-[#ffe5ae]">
              {data.child.preferredCharacter ?? '친구'}
            </div>
            <h1 className="mt-5 text-3xl font-black text-slate-900">
              {data.child.nickname}아,
              <br />
              오늘은 무엇을 그려볼까?
            </h1>
            <p className="mt-3 text-sm font-semibold text-orange-700">
              그림을 고르면 바로 그리기 화면으로 이동해요.
            </p>
          </div>
          <div className="grid gap-4">
            {data.availableDrawingTypes.map((drawingType) => (
              <button
                className="rounded-2xl border-2 border-white bg-white p-5 text-left shadow-sm transition hover:border-orange-300 hover:shadow-md disabled:opacity-60"
                disabled={createSession.isPending}
                key={drawingType.id}
                type="button"
                onClick={() => createSession.mutate(drawingType.id)}
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ffe9dc] text-2xl font-black text-orange-600">
                    /
                  </span>
                  <div>
                    <p className="text-xl font-black">{drawingType.name}</p>
                    <p className="mt-1 text-sm font-medium text-slate-500">{drawingType.guideText}</p>
                  </div>
                </div>
              </button>
            ))}
            {createSession.isPending ? (
              <p className="rounded-full bg-white px-4 py-3 text-center text-sm font-bold text-orange-700">
                그림 활동을 준비하고 있어요...
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <section className="mt-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black">최근 그린 그림</h2>
          <Link className="rounded-full bg-white px-4 py-2 text-sm font-bold text-[#31925a] shadow-sm" to={`/children/${childId}/sessions`}>
            모두 보기
          </Link>
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {data.recentSessions.length === 0 ? (
            <EmptyState title="아직 그린 그림이 없어요" />
          ) : (
            data.recentSessions.map((session) =>
              session.status === 'COMPLETED' ? (
                <Link className="rounded-2xl border border-white bg-white p-3 shadow-sm" key={session.id} to={`/sessions/${session.id}`}>
                  <RecentSessionContent session={session} />
                </Link>
              ) : (
                <article className="rounded-2xl border border-white bg-white p-3 shadow-sm" key={session.id}>
                  <RecentSessionContent session={session} />
                </article>
              ),
            )
          )}
        </div>
      </section>
    </PageFrame>
  );
}

function RecentSessionContent({ session }: { session: DrawingSessionSummary }) {
  return (
    <>
      <PlaceholderImage compact label="그림 미리보기" />
      <div className="mt-3 flex items-center justify-between gap-2">
        <div>
          <p className="font-bold">{session.title ?? session.drawingTypeName}</p>
          <p className="text-xs text-slate-500">{drawingSessionStatusLabel(session.status)}</p>
        </div>
        {session.reportStatus ? (
          <StatusBadge label={reportStatusLabel(session.reportStatus)} tone="green" />
        ) : null}
      </div>
    </>
  );
}

function PageFrame({ children }: { children: React.ReactNode }) {
  return <main className="mx-auto max-w-4xl px-4 py-5">{children}</main>;
}
