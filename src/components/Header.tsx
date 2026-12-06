
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';
  const isContacts = location.pathname === '/contatos';

  function goToProjects() {
    if (isHome) {
      document.getElementById('projetos')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    } else {
      navigate('/#projetos');
    }
  }

  return (
    <header className="mx-auto flex min-h-[78px] w-[calc(100%-40px)] max-w-[1440px] items-center justify-between gap-6 sm:min-h-[100px] sm:w-[calc(100%-96px)]">
      {/* LOGO */}
      <Link
        to="/"
        aria-label="Kaiky.visual, página inicial"
        className="block shrink-0"
      >
        <img
          src="/images/perfil/Logo-Kaiky(Icone).png"
          alt="KV. — Kaiky.visual"
          className="h-16 w-20 object-contain sm:h-20 sm:w-24"
        />
      </Link>

      {/* NAVEGAÇÃO */}
      <nav
        aria-label="Navegação principal"
        className="flex items-center gap-5 sm:gap-8"
      >
        <button
          type="button"
          onClick={goToProjects}
          aria-current={isHome ? 'location' : undefined}
          className={`cursor-pointer border-0 bg-transparent p-0 text-sm transition-colors hover:text-[#C94A35] ${
            isHome
              ? 'font-semibold text-[#C94A35]'
              : 'text-[#181818]'
          }`}
        >
          Projetos
        </button>

        <Link
          to="/contatos"
          aria-current={isContacts ? 'page' : undefined}
          className={`text-sm no-underline transition-colors hover:text-[#C94A35] ${
            isContacts
              ? 'font-semibold text-[#C94A35]'
              : 'text-[#181818]'
          }`}
        >
          Contatos
        </Link>
      </nav>
    </header>
  );
}
