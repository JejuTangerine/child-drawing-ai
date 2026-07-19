import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppStore } from '../stores/appStore';

export function GuardianCheckPage() {
  const { sessionId = 'session-1' } = useParams();
  const navigate = useNavigate();
  const returnToGuardianMode = useAppStore((state) => state.returnToGuardianMode);
  const [pin, setPin] = useState('');
  const canContinue = pin === '0000' || pin.length === 0;

  return (
    <main className="mx-auto flex min-h-[calc(100vh-65px)] max-w-md items-center px-4 py-8">
      <section className="w-full rounded-[28px] bg-white p-6 shadow-sm">
        <p className="text-sm font-bold text-[#31925a]">보호자 확인</p>
        <h1 className="mt-2 text-2xl font-black">아이의 활동이 완료되었어요</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          보호자가 화면을 이어받았는지 간단히 확인해 주세요. 비밀번호를 입력하지 않아도 계속할 수 있어요.
        </p>
        <label className="mt-6 block text-sm font-bold text-slate-700" htmlFor="pin">
          보호자 확인 번호
        </label>
        <input
          className="mt-2 w-full rounded-2xl border border-slate-200 bg-[#f7f8f4] px-4 py-4 text-center text-xl font-black tracking-[0.4em] outline-none focus:border-[#31925a]"
          id="pin"
          inputMode="numeric"
          maxLength={4}
          placeholder="0000"
          value={pin}
          onChange={(event) => setPin(event.target.value.replace(/\D/g, ''))}
        />
        <button
          className="mt-5 w-full rounded-2xl bg-[#31925a] px-5 py-4 text-base font-black text-white disabled:bg-slate-200"
          disabled={!canContinue}
          type="button"
          onClick={() => {
            returnToGuardianMode();
            navigate(`/reports/${sessionId === 'session-1' ? 'report-1' : 'report-1'}`);
          }}
        >
          결과 확인하기
        </button>
      </section>
    </main>
  );
}
