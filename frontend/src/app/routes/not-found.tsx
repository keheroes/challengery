import { Link } from 'react-router-dom';
import { paths } from '@/config/paths';

export function NotFoundRoute() {
  return (
    <div className="rounded-3xl bg-surface p-6 text-center ring-1 ring-rose-100">
      <p className="mb-4 text-lg font-semibold">Tuhle stránku jsme nenašli 🧭</p>
      <Link to={paths.home.getHref()} className="text-link underline">
        Zpět na výzvy
      </Link>
    </div>
  );
}
