import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { EmptyState, ErrorState, LoadingState } from '../components/common/AsyncState';
import { PlaceholderImage } from '../components/common/PlaceholderImage';
import { StatusBadge } from '../components/common/StatusBadge';
import { services } from '../services';
import { useAppStore } from '../stores/appStore';
import { reportStatusLabel } from '../utils/displayLabels';

export function GuardianHomePage() {
  const enterChildMode = useAppStore((state) => state.enterChildMode);
  const { data, isError, isLoading } = useQuery({
    queryKey: ['guardian-home'],
    queryFn: () => services.child.getGuardianHome(),
  });

  if (isLoading) {
    return <PageFrame><LoadingState title="보호자 홈을 불러오는 중" /></PageFrame>;
  }

  if (isError || !data) {
    return <PageFrame><ErrorState title="보호자 홈을 불러오지 못했어요" /></PageFrame>;
  }

  return (
    <PageFrame>
      <section className="grid gap-5 md:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm font-bold text-[#31925a]">안녕하세요, {data.guardian.nickname}님</p>
            <h1 className="mt-2 text-2xl font-black">오늘의 그림 활동을 확인해요</h1>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <SummaryCard label="등록 아동" value={`${data.children.length}명`} />
              <SummaryCard label="최근 리포트" value={`${data.recentReports.length}개`} />
              <SummaryCard label="확인 필요" value="1개" tone="orange" />
            </div>
          </div>
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-black">아동</h2>
              <Link className="text-sm font-bold text-[#31925a]" to="/children/child-1/sessions">
                활동 기록 보기
              </Link>
            </div>
            {data.children.length === 0 ? (
              <EmptyState title="등록된 아동이 없어요" description="아이를 등록하면 그림 활동을 시작할 수 있어요." />
            ) : (
              data.children.map((child) => (
                <Link
                  className="block rounded-2xl border border-white bg-white p-4 shadow-sm hover:border-emerald-300"
                  key={child.id}
                  to={`/child/${child.id}`}
                  onClick={() => enterChildMode(child.id)}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#fff2ce] text-sm font-black text-orange-700">
                        {child.preferredCharacter ?? '친구'}
                      </div>
                      <div>
                        <p className="text-lg font-black">{child.nickname}</p>
                        <p className="text-sm text-slate-500">태블릿을 아이에게 건네고 시작해요</p>
                      </div>
                    </div>
                    <span
                      className="rounded-full bg-[#ff7f32] px-4 py-3 text-sm font-black text-white"
                    >
                      {child.nickname} 활동 시작하기
                    </span>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
        <div className="rounded-2xl border border-white bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="font-black">최근 리포트</p>
            <Link className="text-sm font-bold text-[#31925a]" to="/children/child-1/sessions">
              전체
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {data.recentReports.map((report) => (
              <Link className="grid grid-cols-[88px_1fr] gap-3 rounded-xl border border-slate-100 p-2 hover:bg-slate-50" key={report.id} to={`/reports/${report.id}`}>
                <PlaceholderImage compact label="그림" />
                <div>
                  <p className="font-bold">{report.title ?? '제목 없음'}</p>
                  <div className="mt-2">
                    <StatusBadge
                      label={reportStatusLabel(report.status)}
                      tone={report.status === 'READY' ? 'green' : report.status === 'FAILED' ? 'red' : 'yellow'}
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageFrame>
  );
}

function SummaryCard({
  label,
  value,
  tone = 'green',
}: {
  label: string;
  value: string;
  tone?: 'green' | 'orange';
}) {
  return (
    <div className={tone === 'green' ? 'rounded-xl bg-[#eef7ef] p-4' : 'rounded-xl bg-[#fff2ce] p-4'}>
      <p className="text-xs font-bold text-slate-500">{label}</p>
      <p className="mt-1 text-xl font-black">{value}</p>
    </div>
  );
}

function PageFrame({ children }: { children: React.ReactNode }) {
  return <main className="mx-auto max-w-5xl px-4 py-5">{children}</main>;
}
