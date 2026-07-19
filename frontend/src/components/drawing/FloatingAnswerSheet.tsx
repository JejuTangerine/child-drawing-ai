import type {
  AnswerOption,
  AnswerStatus,
  ConversationMessageContract,
  SpeechStatus,
} from '../../contracts/domain';
import type { VoiceRecordingStatus } from '../../services/contracts/voice-recording.service';
import { AnswerControls } from './AnswerControls';

type FloatingAnswerSheetProps = {
  question: ConversationMessageContract;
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
  onContinueDrawing: () => void;
};

export function FloatingAnswerSheet({
  question,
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
  onContinueDrawing,
}: FloatingAnswerSheetProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 px-3 pb-3 md:px-6 md:pb-6">
      <div className="mx-auto max-w-2xl rounded-[28px] border-2 border-[#ffe1c5] bg-white p-4 shadow-2xl">
        <div className="mb-3 flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fff2ce] text-sm font-black text-orange-700">
            도담
          </div>
          <div>
            <p className="text-xs font-black text-orange-700">도담이가 물어봤어요</p>
            <p className="mt-1 text-lg font-black leading-7 text-slate-900">{question.contentText}</p>
          </div>
        </div>
        <AnswerControls
          answerStatus={answerStatus}
          options={question.options}
          speechStatus={speechStatus}
          sttText={sttText}
          voiceRecordingError={voiceRecordingError}
          voiceRecordingSeconds={voiceRecordingSeconds}
          voiceRecordingStatus={voiceRecordingStatus}
          voiceRecordingUrl={voiceRecordingUrl}
          onConfirm={onConfirm}
          onOption={onOption}
          onRetry={onRetry}
          onRetryVoice={onRetryVoice}
          onSaveVoice={onSaveVoice}
          onStartRecording={onStartRecording}
          onStopRecording={onStopRecording}
        />
        <button
          className="mt-3 w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-black text-white"
          type="button"
          onClick={onContinueDrawing}
        >
          계속 그리기
        </button>
      </div>
    </div>
  );
}
