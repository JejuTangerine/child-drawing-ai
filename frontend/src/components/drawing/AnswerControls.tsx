import type { AnswerOption, AnswerStatus, SpeechStatus } from '../../contracts/domain';
import type { VoiceRecordingStatus } from '../../services/contracts/voice-recording.service';

type AnswerControlsProps = {
  options: AnswerOption[];
  speechStatus: SpeechStatus | null;
  answerStatus: AnswerStatus | null;
  sttText: string | null;
  voiceRecordingStatus: VoiceRecordingStatus;
  voiceRecordingUrl: string | null;
  voiceRecordingSeconds: number;
  voiceRecordingError: string | null;
  onStartRecording: () => void;
  onStopRecording: () => void;
  onSaveVoice: () => void;
  onRetryVoice: () => void;
  onConfirm: () => void;
  onRetry: () => void;
  onOption: (option: AnswerOption) => void;
};

export function AnswerControls({
  options,
  speechStatus,
  answerStatus,
  sttText,
  voiceRecordingStatus,
  voiceRecordingUrl,
  voiceRecordingSeconds,
  voiceRecordingError,
  onStartRecording,
  onStopRecording,
  onSaveVoice,
  onRetryVoice,
  onConfirm,
  onRetry,
  onOption,
}: AnswerControlsProps) {
  const hasConfirmedAnswer = answerStatus === 'CONFIRMED';
  const hasSavedVoice = voiceRecordingStatus === 'SAVED' && !sttText;

  return (
    <div className="space-y-3 rounded-2xl border border-[#e8e4da] bg-white p-4">
      <div>
        <p className="text-sm font-black text-slate-800">어떻게 이야기할래?</p>
        <p className="mt-1 text-xs font-semibold text-slate-500">골라도 되고, 말로 들려줘도 좋아</p>
      </div>

      {!hasConfirmedAnswer ? (
        <div className="grid grid-cols-1 gap-2">
          {options.map((option) => (
            <button
              className="rounded-xl border border-slate-200 bg-[#fffdf7] px-3 py-3 text-left text-sm font-bold text-slate-700 hover:border-emerald-300 hover:bg-emerald-50"
              key={option.id}
              type="button"
              onClick={() => onOption(option)}
            >
              {option.label}
            </button>
          ))}
        </div>
      ) : null}

      {!hasConfirmedAnswer ? (
        <button
          className="inline-flex w-full items-center justify-center rounded-xl border border-[#d8eadc] bg-[#f2fbf4] px-4 py-3 text-sm font-black text-[#277548]"
          type="button"
          onClick={onStartRecording}
        >
          직접 이야기할래요
        </button>
      ) : null}

      {voiceRecordingStatus === 'REQUESTING_PERMISSION' ? (
        <div className="rounded-xl bg-sky-50 p-3 text-sm font-bold text-sky-700">
          마이크를 준비하고 있어요...
        </div>
      ) : null}

      {voiceRecordingStatus === 'RECORDING' ? (
        <div className="rounded-xl border border-orange-100 bg-orange-50 p-3">
          <p className="text-sm font-black text-orange-700">도담이가 듣고 있어요...</p>
          <p className="mt-1 text-xs font-bold text-orange-600">{voiceRecordingSeconds}초째 이야기 중</p>
          <button
            className="mt-3 w-full rounded-xl bg-[#ff7f32] px-3 py-3 text-sm font-black text-white"
            type="button"
            onClick={onStopRecording}
          >
            말 다 했어요
          </button>
        </div>
      ) : null}

      {voiceRecordingStatus === 'RECORDED' && voiceRecordingUrl ? (
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3">
          <p className="text-sm font-black text-emerald-700">내가 한 이야기 들어보기</p>
          <audio className="mt-2 w-full" controls src={voiceRecordingUrl}>
            <track kind="captions" />
          </audio>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button className="rounded-xl bg-[#31925a] px-3 py-3 text-sm font-bold text-white" type="button" onClick={onSaveVoice}>
              이대로 남길래요
            </button>
            <button className="rounded-xl bg-white px-3 py-3 text-sm font-bold text-slate-700" type="button" onClick={onRetryVoice}>
              다시 말할래요
            </button>
          </div>
        </div>
      ) : null}

      {voiceRecordingError ? (
        <div className="rounded-xl bg-rose-50 p-3 text-sm font-bold text-rose-700">
          마이크를 사용할 수 없어요. 아래 답변을 골라도 괜찮아요.
        </div>
      ) : null}

      {hasSavedVoice ? (
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-sm font-black text-emerald-700">
          이야기를 잘 간직해둘게!
        </div>
      ) : null}

      {speechStatus === 'FAILED' ? (
        <div className="rounded-xl bg-rose-50 p-3 text-sm font-bold text-rose-700">
          음성을 남기지 못했어요. 아래 답변을 골라도 괜찮아요.
        </div>
      ) : null}

      {sttText ? (
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3">
          <p className="text-xs font-semibold text-emerald-700">내가 고른 답</p>
          <p className="mt-1 text-sm text-slate-800">{sttText}</p>
          {!hasConfirmedAnswer ? (
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button className="rounded-xl bg-[#31925a] px-3 py-3 text-sm font-bold text-white" type="button" onClick={onConfirm}>
                맞아요
              </button>
              <button className="rounded-xl bg-slate-100 px-3 py-3 text-sm font-bold text-slate-700" type="button" onClick={onRetry}>
                다시 말하기
              </button>
            </div>
          ) : null}
          {hasConfirmedAnswer ? (
            <p className="mt-2 text-xs font-bold text-emerald-700">도담이에게 전했어요.</p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
