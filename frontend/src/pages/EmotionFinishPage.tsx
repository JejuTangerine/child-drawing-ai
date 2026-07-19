import { useMutation, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ErrorState, LoadingState } from '../components/common/AsyncState';
import { services } from '../services';

const emotionOptions = [
  { code: 'HAPPY', label: '기쁨', emoji: '웃음' },
  { code: 'SAD', label: '슬픔', emoji: '눈물' },
  { code: 'ANGRY', label: '화남', emoji: '씩씩' },
  { code: 'SCARED', label: '무서움', emoji: '깜짝' },
  { code: 'CALM', label: '편안함', emoji: '포근' },
  { code: 'NOT_SURE', label: '모르겠어', emoji: '생각' },
];

export function EmotionFinishPage() {
  const { sessionId = 'session-1' } = useParams();
  const navigate = useNavigate();
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>(['CALM']);

  const { data, isError, isLoading } = useQuery({
    queryKey: ['child-home', 'child-1'],
    queryFn: () => services.child.getChildHome('child-1'),
  });

  const draftQuery = useQuery({
    queryKey: ['drawing-draft', sessionId],
    queryFn: () => services.drawingSession.loadDraft(sessionId),
  });

  const complete = useMutation({
    mutationFn: async () => {
      await services.drawingSession.saveEmotion(sessionId, {
        selectedEmotions,
        expressedEmotionText: null,
      });
      return services.drawingSession.completeSession(sessionId, {
        finalSnapshotDataUrl: draftQuery.data?.snapshotDataUrl,
        finalStrokes: draftQuery.data?.strokes,
        finalStrokeVersion: 1,
        lastBatchSeq: 1,
      });
    },
    onSuccess: () => navigate(`/handoff/${sessionId}`),
  });

  if (isLoading || draftQuery.isLoading) {
    return <PageFrame><LoadingState title="마무리 화면을 준비하는 중" /></PageFrame>;
  }

  if (isError || draftQuery.isError || !data) {
    return <PageFrame><ErrorState title="감정 선택 정보를 불러오지 못했어요" /></PageFrame>;
  }

  return (
    <PageFrame>
      <section className="rounded-[28px] bg-[#fff2ce] p-5 md:p-8">
        <div className="text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-2xl font-black text-orange-700 shadow-sm">
            {data.child.preferredCharacter ?? '친구'}
          </div>
          <h1 className="mt-4 text-3xl font-black">{data.child.nickname}아, 오늘 그림은 어떤 마음이야?</h1>
          <p className="mt-2 text-sm font-semibold text-orange-700">여러 개를 골라도 괜찮아요.</p>
        </div>
        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          {emotionOptions.map((emotion) => {
            const selected = selectedEmotions.includes(emotion.code);
            return (
              <button
                className={`rounded-2xl border-2 p-5 text-center shadow-sm transition ${
                  selected ? 'border-[#ff7f32] bg-white' : 'border-white bg-white/70'
                }`}
                key={emotion.code}
                type="button"
                onClick={() =>
                  setSelectedEmotions((current) =>
                    current.includes(emotion.code)
                      ? current.filter((item) => item !== emotion.code)
                      : [...current, emotion.code],
                  )
                }
              >
                <p className="text-xl font-black text-orange-700">{emotion.emoji}</p>
                <p className="mt-2 font-bold">{emotion.label}</p>
              </button>
            );
          })}
        </div>
        <div className="mt-7 rounded-2xl bg-white p-4 text-center shadow-sm">
          <p className="text-sm font-bold text-slate-600">
            {complete.isPending ? '리포트 생성을 준비하고 있어요.' : '완료하면 보호자 리포트가 만들어져요.'}
          </p>
          <button
            className="mt-4 w-full rounded-2xl bg-[#ff7f32] px-4 py-4 text-lg font-black text-white disabled:bg-orange-200"
            disabled={complete.isPending}
            type="button"
            onClick={() => complete.mutate()}
          >
            {complete.isPending ? '완료 중' : '활동 완료'}
          </button>
        </div>
      </section>
    </PageFrame>
  );
}

function PageFrame({ children }: { children: React.ReactNode }) {
  return <main className="mx-auto max-w-4xl px-4 py-6">{children}</main>;
}
