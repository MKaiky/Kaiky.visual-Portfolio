
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';

const whatsapp =
  'https://wa.me/5583981808017?text=Oi%2C%20Kaiky!%20Vi%20seu%20portf%C3%B3lio%20e%20quero%20conversar%20sobre%20um%20or%C3%A7amento.';

const instagram = 'https://www.instagram.com/kaiky.visual/';

function InstagramIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 px-5 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 md:grid-cols-2 md:gap-12">
          {/* IDENTIDADE E REDES */}
          <div>
            <Link
              to="/"
              aria-label="Kaiky.visual, página inicial"
              className="inline-block text-2xl font-bold tracking-tight text-[#181818] no-underline"
            >
              KAIKY<span className="text-[#C94A35]">.</span>Visual
            </Link>

            <p className="mt-3 text-sm text-neutral-600">
              O que acontece merece ser visto.
            </p>

            <div className="mt-6 flex items-center gap-5">
              <a
                href={whatsapp}
                aria-label="Conversar pelo WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#181818] transition-colors hover:text-[#C94A35]"
              >
                <MessageCircle size={24} strokeWidth={1.8} />
              </a>

              <a
                href={instagram}
                aria-label="Acessar Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#181818] transition-colors hover:text-[#C94A35]"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>

          {/* CONTATOS */}
          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Conversar pelo WhatsApp"
              className="group rounded-2xl border border-neutral-200 p-5 no-underline transition-all duration-200 hover:-translate-y-1 hover:border-[#C94A35]/50"
            >
              <span className="text-sm text-neutral-500">
                WhatsApp
              </span>

              <strong className="mt-2 block text-[#181818]">
                83 98180-8017
              </strong>

              <p className="mt-2 text-sm text-neutral-600 transition-colors group-hover:text-[#C94A35]">
                Vamos conversar sobre seu projeto.
              </p>
            </a>

            <a
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Acessar Instagram"
              className="group rounded-2xl border border-neutral-200 p-5 no-underline transition-all duration-200 hover:-translate-y-1 hover:border-[#C94A35]/50"
            >
              <span className="text-sm text-neutral-500">
                Instagram
              </span>

              <strong className="mt-2 block text-[#181818]">
                @kaiky.visual
              </strong>

              <p className="mt-2 text-sm text-neutral-600 transition-colors group-hover:text-[#C94A35]">
                Acompanhe meus trabalhos.
              </p>
            </a>
          </div>
        </div>

        {/* RODAPÉ INFERIOR */}
        <div className="mt-12 flex flex-col justify-between gap-5 border-t border-neutral-200 pt-6 text-sm text-neutral-500 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} Kaiky.visual. Todos os direitos reservados.
          </span>

          <nav aria-label="Navegação do rodapé" className="flex gap-6">
            <Link
              to="/#projetos"
              className="text-neutral-500 no-underline transition-colors hover:text-[#C94A35]"
            >
              Projetos
            </Link>

            <Link
              to="/contatos"
              className="text-neutral-500 no-underline transition-colors hover:text-[#C94A35]"
            >
              Contatos
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
