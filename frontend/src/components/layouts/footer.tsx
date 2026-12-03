import { Link } from 'react-router-dom';
import { paths } from '@/config/paths';
import { useIsAdultArea } from '@/hooks/use-is-adult-area';

const linkClass = 'text-link underline';

export function Footer() {
  const isAdult = useIsAdultArea();
  return (
    <footer className="border-t border-rose-200 py-6 text-center text-sm text-slate-500">
      <p>
        Vytvořil{' '}
        <a href="https://github.com/keheroes" target="_blank" rel="noopener noreferrer" className={linkClass}>
          keheroes
        </a>
        {' · '}
        <a
          href="https://github.com/keheroes/challengery"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          Zdrojový kód
        </a>
        {' · '}
        {isAdult ? (
          <Link to={paths.home.getHref()} className={linkClass}>
            Zpět na rodinné výzvy
          </Link>
        ) : (
          <Link to={paths.adult.getHref()} className={linkClass}>
            Pro dospělé 18+
          </Link>
        )}
      </p>
      <p className="mt-1">Postup se ukládá jen ve vašem prohlížeči.</p>
    </footer>
  );
}
