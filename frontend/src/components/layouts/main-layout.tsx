import { Outlet } from 'react-router-dom';
import { useIsAdultArea } from '@/hooks/use-is-adult-area';
import {Header} from "@/components/layouts/header";
import {Footer} from "@/components/layouts/footer";

export function MainLayout() {
  const isAdult = useIsAdultArea();
  return (
    <div className={`flex min-h-screen flex-col bg-rose-50 text-slate-800 ${isAdult ? 'theme-adult' : ''}`}>
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
