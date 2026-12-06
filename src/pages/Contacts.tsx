
import Header from '../components/Header';
import Footer from '../components/Footer';

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7"
      aria-hidden="true"
    >
      <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7A8.5 8.5 0 1 1 20.5 11.5Z" />
      <path d="M8.5 8.2c.3-.6.6-.6 1-.6h.4c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .4-.2 1.1-.7 1.5-.5.5-1.2.7-2 .5-1.1-.3-2.4-.9-3.7-2.2-1.3-1.3-2-2.7-2.2-3.7-.2-.8.1-1.5.5-1.9Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className="h-7 w-7"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.8" r=".8" fill="currentColor" />
    </svg>
  );
}

const contacts = [
  {
    title: 'WhatsApp',
    detail: '83 98180-8017',
    href: 'https://wa.me/5583981808017?text=Oi%2C%20Kaiky!%20Vi%20seu%20portf%C3%B3lio%20e%20quero%20conversar%20sobre%20um%20or%C3%A7amento.',
    icon: <WhatsAppIcon />,
    action: 'Conversar pelo WhatsApp',
  },
  {
    title: 'Instagram',
    detail: '@kaiky.visual',
    href: 'https://www.instagram.com/kaiky.visual/',
    icon: <InstagramIcon />,
    action: 'Ver perfil no Instagram',
  },
];

export default function Contacts() {
  return (
    <>
      <Header />

      <main className="mx-auto w-full max-w-[1440px] px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:px-12">
        {/* APRESENTAÇÃO */}
        <section>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
            Vamos conversar
          </p>

          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.05em] text-[#181818] sm:text-5xl lg:text-6xl">
            Seu próximo projeto começa com uma{' '}
            <span className="text-[#C94A35]">conversa.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-neutral-600 sm:text-lg sm:leading-8">
            Fotografia e audiovisual para eventos, esportes e marcas.
            Entre em contato para conversar sobre sua ideia, conhecer
            os serviços e solicitar um orçamento.
          </p>

          {/* CONTATOS */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:gap-6">
            {contacts.map((contact) => (
              <a
                key={contact.title}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={contact.action}
                className="group flex min-h-[220px] flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 shadow-[0_5px_18px_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#C94A35]/40 hover:shadow-[0_10px_25px_rgba(0,0,0,0.07)] sm:p-6"
              >
                <div>
                  <p className="text-sm font-medium text-neutral-500">
                    {contact.title}
                  </p>

                  <p className="mt-1 text-lg font-semibold text-[#181818]">
                    {contact.detail}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="shrink-0 text-[#181818] transition-colors group-hover:text-[#C94A35]">
                    {contact.icon}
                  </span>

                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#C94A35]">
                      Kaiky.Visual
                    </p>

                    <p className="mt-0.5 text-xs leading-4 text-neutral-500">
                      {contact.action}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* CHAMADA FINAL */}
        <section className="mt-20 border-t border-neutral-200 pt-10 sm:mt-28 sm:pt-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Kaiky.Visual
          </p>

          <h2 className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight text-[#181818] sm:text-3xl">
            O que acontece merece ser visto.
          </h2>

          <a
            href="https://wa.me/5583981808017?text=Oi%2C%20Kaiky!%20Quero%20solicitar%20um%20or%C3%A7amento."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-[#181818] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#C94A35]"
          >
            Solicitar orçamento
          </a>
        </section>
      </main>

      <Footer />
    </>
  );
}
