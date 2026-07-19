import type {
  AnswerOption,
  AnswerStatus,
  ConversationMessageContract,
  SpeechStatus,
} from '../../contracts/domain';
import { AnswerControls } from './AnswerControls';
import { QuestionCard } from './QuestionCard';

type ConversationPanelProps = {
  currentQuestion: ConversationMessageContract | null;
  messages: ConversationMessageContract[];
  speechStatus: SpeechStatus | null;
  answerStatus: AnswerStatus | null;
  sttText: string | null;
  onRecord: () => void;
  onConfirm: () => void;
  onRetry: () => void;
  onOption: (option: AnswerOption) => void;
  onBackToDrawing: () => void;
  onNextQuestion: () => void;
};

export function ConversationPanel({
  currentQuestion,
  messages,
  speechStatus,
  answerStatus,
  sttText,
  onRecord,
  onConfirm,
  onRetry,
  onOption,
  onBackToDrawing,
  onNextQuestion,
}: ConversationPanelProps) {
  return (
    <aside className="space-y-4">
      <QuestionCard question={currentQuestion} />
      <AnswerControls
        answerStatus={answerStatus}
        options={currentQuestion?.options ?? []}
        speechStatus={speechStatus}
        sttText={sttText}
        voiceRecordingError={null}
        voiceRecordingSeconds={0}
        voiceRecordingStatus="IDLE"
        voiceRecordingUrl={null}
        onConfirm={onConfirm}
        onOption={onOption}
        onRetry={onRetry}
        onRetryVoice={onRecord}
        onSaveVoice={onConfirm}
        onStartRecording={onRecord}
        onStopRecording={onRecord}
      />
      <div className="grid grid-cols-2 gap-2">
        <button className="rounded-xl bg-slate-100 px-3 py-3 text-sm font-bold text-slate-700" type="button" onClick={onBackToDrawing}>
          다시 그리기
        </button>
        <button className="rounded-xl bg-[#ff7f32] px-3 py-3 text-sm font-bold text-white" type="button" onClick={onNextQuestion}>
          다음 질문
        </button>
      </div>
      <div className="rounded-2xl border border-[#e8e4da] bg-white p-4">
        <p className="text-sm font-bold text-slate-800">대화 기록</p>
        <div className="mt-3 space-y-2">
          {messages.map((message) => (
            <div className="rounded-xl bg-slate-50 p-2 text-xs text-slate-600" key={message.id}>
              <span className="font-bold">{message.senderType === 'AI' ? '친구' : '아이'}</span> ·{' '}
              {message.contentText ?? message.sttText ?? '임시 답변'}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
