
import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

const categories = [
  'Todos',
  'Eventos',
  'Esportes',
  'Marcas',
] as const;

type Category = (typeof categories)[number];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>('Todos');

  const filteredProjects = projects.filter((project) =>
    activeCategory === 'Todos'
      ? true
      : project.filterCategory === activeCategory
  );

  return (
    <>
      <Header />

      <main className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* APRESENTAÇÃO */}
        <section className="grid min-h-[620px] grid-cols-1 items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Fotografia · Vídeo · Campina Grande/PB
            </p>

            <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.05em] text-[#181818] sm:text-5xl lg:text-7xl">
              Seu evento acontece uma vez.{' '}
              <span className="text-[#C94A35]">
                O registro fica.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-7 text-neutral-600 sm:text-lg sm:leading-8">
              Fotografia e vídeo para eventos, confraternizações e projetos.
              Registros reais, com cuidado em cada detalhe, prontos para
              guardar e compartilhar.
            </p>

            <p className="mt-4 text-sm font-medium text-[#181818]">
              O que acontece merece ser visto.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/5583981808017?text=Oi%2C%20Kaiky!%20Vi%20seu%20trabalho%20e%20quero%20um%20or%C3%A7amento."
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#181818] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#183B56]"
              >
                Solicitar orçamento
              </a>

              <a
                href="#projetos"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-neutral-300 px-7 py-3 text-sm font-medium text-[#181818] transition-colors hover:border-[#C94A35] hover:text-[#C94A35]"
              >
                Ver trabalhos
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-[#F2EFE8]">
              <img
                src="/images/perfil/kaiky-camera.jpg"
                alt="Kaiky segurando sua câmera fotográfica"
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </div>

            <p className="mt-3 text-right text-xs tracking-wide text-neutral-500">
              Campina Grande, Paraíba — Brasil
            </p>
          </div>
        </section>

        {/* PORTFÓLIO E FILTROS */}
        <section
          id="projetos"
          className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
        >
          <div className="mb-8 sm:mb-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Trabalhos selecionados
            </p>

            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-[#181818] sm:text-5xl">
              Portf<span className="text-[#C94A35]">ólio</span>
            </h2>
          </div>

          <div
            className="mb-8 flex gap-2 overflow-x-auto pb-2"
            aria-label="Filtrar projetos por categoria"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`min-h-11 shrink-0 rounded-full border px-5 py-2.5 text-sm transition-colors ${
                    isActive
                      ? 'border-[#181818] bg-[#181818] text-white'
                      : 'border-neutral-200 bg-white text-[#181818] hover:border-[#C94A35] hover:text-[#C94A35]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          ) : (
            <div className="py-12 text-center">
              <p className="text-base font-medium text-[#181818]">
                Ainda não há projetos nesta categoria.
              </p>
              <p className="mt-2 text-sm text-neutral-500">
                Em breve, novos trabalhos por aqui.
              </p>
            </div>
          )}
        </section>

        {/* CONTATOS */}
        <section
          id="contatos"
          className="scroll-mt-24 border-t border-neutral-200 py-16 sm:py-20 lg:py-24"
        >
          <div className="mb-9">
            <h2 className="text-3xl font-semibold tracking-[-0.05em] text-[#181818] sm:text-5xl">
              Cont<span className="text-[#C94A35]">atos</span>
            </h2>

            <p className="mt-3 text-sm text-neutral-500 sm:text-base">
              Tem evento chegando? Me manda a data.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-2 lg:gap-6">
            <a
              href="https://wa.me/5583981808017"
              target="_blank"
              rel="noreferrer"
              className="group flex min-h-48 flex-col justify-between rounded-xl border border-neutral-200 p-5 transition-all hover:-translate-y-1 hover:border-[#C94A35]/50 hover:shadow-lg sm:p-6"
            >
              <div>
                <p className="text-sm font-medium text-[#181818]">
                  WhatsApp:
                </p>
                <p className="text-sm text-neutral-600">
                  83 98180-8017
                </p>
              </div>

              <div>
                <p className="text-sm font-medium text-[#C94A35]">
                  Kaiky.Visual
                </p>
                <p className="mt-1 text-xs text-neutral-500">
                  Vamos conversar sobre seu evento.
                </p>
              </div>
            </a>

            <a
              href="https://www.instagram.com/kaiky.visual/"
              target="_blank"
              rel="noreferrer"
              className="group flex min-h-48 flex-col justify-between rounded-xl border border-neutral-200 p-5 transition-all hover:-translate-y-1 hover:border-[#C94A35]/50 hover:shadow-lg sm:p-6"
            >
              <div>
                <p className="text-sm font-medium text-[#181818]">
                  Instagram:
                </p>
                <p className="text-sm text-neutral-600">
                  @kaiky.visual
                </p>
              </div>

              <div>
                <p className="text-sm font-medium text-[#C94A35]">
                  Kaiky.Visual
                </p>
                <p className="mt-1 text-xs text-neutral-500">
                  Fotografia, vídeo e bastidores.
                </p>
              </div>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
