import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { ErrorState, LoadingState } from '../components/common/AsyncState';
import { PlaceholderImage } from '../components/common/PlaceholderImage';
import { StatusBadge } from '../components/common/StatusBadge';
import { services } from '../services';
import { reportStatusLabel } from '../utils/displayLabels';

export function ReportDetailPage() {
  const { reportId = 'report-1' } = useParams();
  const { data, isError, isLoading } = useQuery({
    queryKey: ['report-detail', reportId],
    queryFn: () => services.report.getReportDetail(reportId),
    refetchInterval: (query) => (query.state.data?.status === 'GENERATING' ? 2000 : false),
  });

  if (isLoading) {
    return <PageFrame><LoadingState title="관찰 기록을 불러오는 중" description="리포트 생성 상태를 확인하고 있어요." /></PageFrame>;
  }

  if (isError || !data) {
    return <PageFrame><ErrorState title="기록을 불러오지 못했어요" /></PageFrame>;
  }

  const activityDate = new Date().toLocaleDateString('ko-KR', {
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  });
  const drawingMinutes = Math.round(data.drawingDurationSeconds / 60);
  const totalMinutes = Math.round(data.totalDurationSeconds / 60);

  return (
    <PageFrame>
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-black text-[#31925a]">도담 관찰 기록</p>
          <h1 className="mt-2 text-3xl font-black tracking-normal md:text-4xl">민준이의 오늘 그림</h1>
          <p className="mt-2 text-sm font-semibold text-slate-500">{activityDate} · 자유 그림</p>
        </div>
        <StatusBadge
          label={reportStatusLabel(data.status)}
          tone={data.status === 'READY' ? 'green' : data.status === 'FAILED' ? 'red' : 'yellow'}
        />
      </header>

      <section className="mt-7 overflow-hidden rounded-[28px] border border-white bg-[#fffdf7] shadow-sm">
        <div className="bg-[#fff2ce] px-5 py-4">
          <p className="text-sm font-black text-orange-700">아이가 완성한 그림</p>
        </div>
        <div className="p-4 md:p-6">
          {data.finalImageUrl ? (
            <img className="max-h-[560px] w-full object-contain" src={data.finalImageUrl} alt="아이가 완성한 그림" />
          ) : (
            <div className="min-h-[360px]">
              <PlaceholderImage label="아이가 완성한 그림" />
            </div>
          )}
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl bg-white px-4 py-3">
            <span className="text-sm font-black text-slate-700">오늘의 기분</span>
            {data.selectedEmotions.map((emotion) => (
              <span className="rounded-full bg-[#eef7ef] px-3 py-1 text-sm font-black text-[#31925a]" key={emotion}>
                {emotion}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <StorySection summary={data.conversationSummary} />
          <GuideSection />
        </div>

        <div className="space-y-5">
          <ActivityRecord
            drawingMinutes={drawingMinutes}
            eraseCount={data.eraseCount}
            longPauseCount={data.longPauseCount}
            totalMinutes={totalMinutes}
          />
          <ReferenceInfo
            detectedObjects={data.detectedObjects}
            pressure={data.pressure}
          />
        </div>
      </section>

      <section className="mt-6 rounded-2xl bg-white/70 px-4 py-4 text-sm font-semibold leading-6 text-slate-500">
        {data.limitationsText}
      </section>

      <div className="mt-6 flex justify-center">
        <Link className="w-full max-w-sm rounded-2xl bg-[#31925a] px-5 py-4 text-center text-base font-black text-white shadow-sm" to="/guardian">
          확인했어요 · 보호자 홈으로
        </Link>
      </div>
    </PageFrame>
  );
}

function StorySection({ summary }: { summary: string }) {
  return (
    <section className="rounded-[24px] bg-white p-5 shadow-sm">
      <p className="text-sm font-black text-[#31925a]">아이의 이야기</p>
      <blockquote className="mt-4 border-l-4 border-[#ffb06b] pl-4 text-lg font-bold leading-8 text-slate-800">
        {summary}
      </blockquote>
      <p className="mt-4 text-sm font-semibold leading-6 text-slate-500">
        향후 도담과 나눈 질문과 답변이 연결되면, 이 영역에서 아이가 직접 들려준 말을 함께 볼 수 있어요.
      </p>
    </section>
  );
}

function ActivityRecord({
  drawingMinutes,
  eraseCount,
  longPauseCount,
  totalMinutes,
}: {
  drawingMinutes: number;
  eraseCount: number;
  longPauseCount: number;
  totalMinutes: number;
}) {
  return (
    <section className="rounded-[24px] bg-white p-5 shadow-sm">
      <p className="text-sm font-black text-slate-800">그림을 그리는 동안</p>
      <dl className="mt-4 space-y-3">
        <RecordRow label="전체 활동 시간" value={`${totalMinutes}분`} />
        <RecordRow label="그림을 그린 시간" value={`${drawingMinutes}분`} />
        <RecordRow label="오래 멈춘 순간" value={`${longPauseCount}번`} />
        <RecordRow label="지우고 다시 그린 순간" value={`${eraseCount}번`} />
      </dl>
    </section>
  );
}

function ReferenceInfo({
  detectedObjects,
  pressure,
}: {
  detectedObjects: { label: string; confidence: number | null }[];
  pressure: {
    supported: boolean;
    average: number | null;
    max: number | null;
    min: number | null;
  };
}) {
  return (
    <section className="rounded-[24px] border border-[#e8e4da] bg-white/75 p-5">
      <p className="text-sm font-black text-slate-700">분석 참고 정보</p>
      <div className="mt-4">
        <p className="text-xs font-bold text-slate-500">그림에서 확인된 요소</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {detectedObjects.map((object) => (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-bold text-slate-600" key={object.label}>
              {object.label}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-5 border-t border-slate-100 pt-4">
        <p className="text-xs font-bold text-slate-500">세부 활동 정보</p>
        <dl className="mt-2 space-y-2 text-sm">
          <RecordRow label="평균 필압" value={pressure.supported ? String(pressure.average) : '측정 불가'} muted />
          <RecordRow label="가장 강한 필압" value={pressure.supported ? String(pressure.max) : '측정 불가'} muted />
          <RecordRow label="가장 약한 필압" value={pressure.supported ? String(pressure.min) : '측정 불가'} muted />
        </dl>
      </div>
    </section>
  );
}

function GuideSection() {
  return (
    <section className="rounded-[24px] bg-[#fff2ce] p-5">
      <p className="text-sm font-black text-orange-700">함께 살펴보세요</p>
      <p className="mt-3 text-sm font-semibold leading-7 text-slate-700">
        아이가 그림과 함께 들려준 이야기를 부담 없이 이어서 물어봐 주세요.
        “누구와 있을 때 가장 즐거웠어?”처럼 그림 속 장면을 따라 자연스럽게 대화할 수 있어요.
      </p>
    </section>
  );
}

function RecordRow({ label, muted = false, value }: { label: string; muted?: boolean; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className={`text-sm font-semibold ${muted ? 'text-slate-500' : 'text-slate-600'}`}>{label}</dt>
      <dd className={`text-sm font-black ${muted ? 'text-slate-600' : 'text-slate-900'}`}>{value}</dd>
    </div>
  );
}

function PageFrame({ children }: { children: React.ReactNode }) {
  return <main className="mx-auto max-w-5xl px-4 py-6 md:py-8">{children}</main>;
}
