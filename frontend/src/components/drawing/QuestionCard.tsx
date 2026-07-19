import type { ConversationMessageContract } from '../../contracts/domain';

type QuestionCardProps = {
  question: ConversationMessageContract | null;
};

export function QuestionCard({ question }: QuestionCardProps) {
  if (!question) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-500">
        아직 질문이 없어요.
      </div>
    );
  }

  return (
    <div className="rounded-2xl border-2 border-[#ffe1c5] bg-[#fff8ec] p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-2xl shadow-sm">
          곰
        </div>
        <div>
          <p className="text-xs font-bold text-orange-700">도담이가 물어봐요</p>
          <p className="mt-2 text-lg font-black leading-7 text-slate-900">{question.contentText}</p>
          <p className="mt-3 text-xs font-semibold text-slate-500">질문 듣기 준비됨 · 다시 듣기 가능</p>
        </div>
      </div>
    </div>
  );
}
