import type { CompleteRequestStatus } from '../../contracts/domain';

type CompleteActionProps = {
  status: CompleteRequestStatus;
  buttonLabel?: string;
  description?: string;
  onComplete: () => void;
};

export function CompleteAction({
  status,
  buttonLabel = '그림 완료',
  description = '감정 선택 후 완료하면 리포트 생성이 예약됩니다.',
  onComplete,
}: CompleteActionProps) {
  return (
    <div className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm">
      <p className="text-sm font-bold text-slate-800">활동 마무리</p>
      <p className="mt-1 text-xs text-slate-500">{description}</p>
      <button
        className="mt-3 w-full rounded-xl bg-[#ff7f32] px-4 py-4 text-base font-black text-white disabled:bg-orange-200"
        disabled={status === 'SUBMITTING'}
        type="button"
        onClick={onComplete}
      >
        {status === 'SUBMITTING' ? '완료 처리 중' : buttonLabel}
      </button>
      {status === 'FAILED' ? <p className="mt-2 text-xs font-semibold text-red-600">완료 요청 실패 · 다시 시도 가능</p> : null}
    </div>
  );
}
