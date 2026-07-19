import { Link, Outlet } from 'react-router-dom';
import { useAppStore } from '../../stores/appStore';

export function AppShell() {
  const appMode = useAppStore((state) => state.appMode);

  return (
    <div className="min-h-screen bg-[#f4f5f0] text-slate-900">
      <header className="sticky top-0 z-20 border-b border-[#e3e6dc] bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2 text-base font-black text-slate-800">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ffe9dc] text-lg">
              /
            </span>
            도담
          </Link>
          {appMode === 'GUARDIAN' ? (
            <div className="flex gap-1 text-sm font-semibold text-slate-600">
              <Link className="rounded-full px-3 py-2 hover:bg-[#eef7ef]" to="/guardian">
                보호자 홈
              </Link>
              <Link className="rounded-full px-3 py-2 hover:bg-[#eef7ef]" to="/community">
                커뮤니티
              </Link>
            </div>
          ) : null}
        </nav>
      </header>
      <Outlet />
    </div>
  );
}
