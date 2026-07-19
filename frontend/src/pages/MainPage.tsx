import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { CrayonTitle } from '../components/common/CrayonTitle';
import { services } from '../services';

export function MainPage() {
  const navigate = useNavigate();
  const devLogin = useMutation({
    mutationFn: () => services.auth.loginWithDevUser(),
    onSuccess: () => navigate('/guardian'),
  });

  return (
    <main className="mx-auto flex min-h-[calc(100vh-65px)] max-w-5xl flex-col justify-center px-4 py-10">
      <section className="grid items-center gap-8 rounded-[32px] bg-white p-6 shadow-sm md:grid-cols-[1fr_360px] md:p-10">
        <div>
          <p className="text-lg font-black text-[#31925a]">도담</p>
          <h1 className="mt-4 text-4xl font-black leading-tight text-slate-900 md:text-5xl">
            아이의 그림에는
            <br />
            말로 표현하지 못한 이야기가 있습니다.
          </h1>
          <p className="mt-5 max-w-xl text-base font-medium leading-8 text-slate-600">
            그림을 그리고, 이야기를 나누고, 함께 기록합니다. 도담은 보호자가 아이의 표현을
            더 천천히 살펴볼 수 있도록 돕는 그림 활동 서비스입니다.
          </p>
          <button
            className="mt-8 rounded-2xl bg-[#ff7f32] px-6 py-4 text-lg font-black text-white shadow-sm disabled:bg-orange-200"
            disabled={devLogin.isPending}
            type="button"
            onClick={() => devLogin.mutate()}
          >
            {devLogin.isPending ? '준비 중' : '도담 시작하기'}
          </button>
        </div>
        <div className="rounded-[28px] bg-[#fff2ce] p-5">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <CrayonTitle align="center" title="오늘의 그림" />
            <div className="mt-6 h-56 rounded-2xl border-4 border-white bg-[#fffdf7] shadow-inner">
              <svg className="h-full w-full" role="img" aria-label="도담 그림 예시">
                <line x1="18%" x2="38%" y1="76%" y2="76%" stroke="#86efac" strokeWidth="10" strokeLinecap="round" />
                <rect x="34%" y="42%" width="24%" height="22%" fill="none" stroke="#fb923c" strokeWidth="5" />
                <circle cx="75%" cy="25%" r="24" fill="#fbbf24" />
              </svg>
            </div>
          </div>
        </div>
      </section>
      <section className="mt-5 grid gap-3 md:grid-cols-3">
        {[
          ['그리는 과정 기록', '선, 멈춤, 지우기 같은 활동 흐름을 함께 봅니다.'],
          ['아이와 AI의 대화', '그림을 방해하지 않는 짧은 질문으로 이야기를 듣습니다.'],
          ['보호자 관찰 리포트', '진단이 아닌 참고용 기록으로 차분히 정리합니다.'],
        ].map(([title, description]) => (
          <div className="rounded-2xl bg-white p-4 shadow-sm" key={title}>
            <p className="font-black">{title}</p>
            <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
