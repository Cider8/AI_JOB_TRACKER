import { Outlet } from 'react-router-dom';

export default function AppLayout() {
  return (
    <div className="bg-slate-50 dark:bg-slate-950">
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
