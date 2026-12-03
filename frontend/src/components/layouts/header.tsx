import { Link } from 'react-router-dom';
import { Flag } from 'lucide-react';
import { useIsAdultArea } from '@/hooks/use-is-adult-area';

export function Header() {
  const isAdult = useIsAdultArea();
  return (
    <header className="bg-linear-to-r from-header-from via-header-via to-header-to shadow-sm">
      <div className="mx-auto max-w-3xl px-4 py-4">
        <Link to="/" className="inline-flex items-center gap-3">
          <span className="flex h-11 w-11 -rotate-6 items-center justify-center rounded-2xl bg-surface/80 text-link shadow-sm">
            <Flag className="h-6 w-6" />
          </span>
          <span>
            <span className="block text-2xl font-extrabold leading-none tracking-tight text-rose-900">
              Výzviště
            </span>
            <span className="mt-1 block text-sm text-rose-800/80">
              {isAdult ? 'Pro dva' : 'Zábavné výzvy, bez tlaku na výkon'}
            </span>
          </span>
        </Link>
      </div>
    </header>
  );
}
