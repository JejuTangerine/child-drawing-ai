import { Link, useParams } from 'react-router-dom';

export function HandoffPage() {
  const { sessionId = 'session-1' } = useParams();

  return (
    <main className="mx-auto flex min-h-[calc(100vh-65px)] max-w-3xl items-center px-4 py-8">
      <section className="w-full rounded-[32px] bg-[#fff2ce] p-6 text-center shadow-sm md:p-10">
        <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-white text-3xl font-black text-orange-700 shadow-sm">
          완성
        </div>
        <h1 className="mt-6 text-4xl font-black">오늘 활동이 끝났어요!</h1>
        <p className="mt-4 text-lg font-bold leading-8 text-slate-700">
          멋진 이야기를 들려줘서 고마워.
          <br />
          이제 보호자에게 화면을 보여주세요.
        </p>
        <Link
          className="mt-8 inline-flex w-full justify-center rounded-2xl bg-[#31925a] px-6 py-4 text-lg font-black text-white md:w-auto"
          to={`/guardian-check/${sessionId}`}
        >
          보호자가 확인할게요
        </Link>
      </section>
    </main>
  );
}
