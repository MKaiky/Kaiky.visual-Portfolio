
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { projects } from '../data/projects';

function ArrowLeftIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="m18 6-12 12M6 6l12 12" />
    </svg>
  );
}

function ChevronLeftIcon() {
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
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ChevronRightIcon() {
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
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export default function ProjectPage() {
  const { slug } = useParams();

  const project = projects.find((item) => item.slug === slug);

  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const images = project?.images ?? [];

  // CONTROLES DO LIGHTBOX
  useEffect(() => {
    if (selectedImage === null) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedImage(null);
      }

      if (event.key === 'ArrowRight' && images.length > 1) {
        setSelectedImage((current) =>
          current === null ? null : (current + 1) % images.length
        );
      }

      if (event.key === 'ArrowLeft' && images.length > 1) {
        setSelectedImage((current) =>
          current === null
            ? null
            : (current - 1 + images.length) % images.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedImage, images.length]);

  // PROJETO NÃO ENCONTRADO
  if (!project) {
    return (
      <>
        <Header />

        <main className="mx-auto flex min-h-[60vh] w-full max-w-[1440px] flex-col items-start justify-center px-5 py-20 sm:px-8 lg:px-12">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
            Ops, algo deu errado
          </p>

          <h1 className="max-w-4xl text-3xl font-semibold tracking-tight text-[#181818] sm:text-5xl">
            Projeto não encontrado.
          </h1>

          <Link
            to="/"
            className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[#C94A35] transition-colors hover:text-[#181818]"
          >
            <ArrowLeftIcon />
            Voltar ao portfólio
          </Link>
        </main>

        <Footer />
      </>
    );
  }

  // NAVEGAÇÃO ENTRE FOTOGRAFIAS
  const previousImage = () => {
    setSelectedImage((current) =>
      current === null
        ? null
        : (current - 1 + images.length) % images.length
    );
  };

  const nextImage = () => {
    setSelectedImage((current) =>
      current === null ? null : (current + 1) % images.length
    );
  };

  return (
    <>
      <Header />

      <main className="mx-auto w-full max-w-[1440px] px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:px-12">
        {/* VOLTAR AO PORTFÓLIO */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-[#C94A35]"
        >
          <ArrowLeftIcon />
          Voltar ao portfólio
        </Link>

        {/* APRESENTAÇÃO DO PROJETO */}
        <section className="mt-12 border-b border-neutral-200 pb-10 sm:mt-16 sm:pb-14">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                <span className="text-[#C94A35]">
                  {project.filterCategory}
                </span>
                <span className="px-2">·</span>
                {project.category}
                <span className="px-2">·</span>
                {project.year}
              </p>

              <h1 className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-[#181818] sm:text-6xl lg:text-7xl">
                {project.title}
              </h1>
            </div>

            <a
              href="https://wa.me/5583981808017"
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[#181818] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#C94A35]"
            >
              Falar sobre um projeto
              <ArrowUpRightIcon />
            </a>
          </div>

          <p className="mt-7 max-w-3xl text-base leading-7 text-neutral-600 sm:text-lg sm:leading-8">
            {project.description}
          </p>
        </section>

        {/* GALERIA DE VÍDEO E FOTOGRAFIAS */}
        <section
          aria-label={`Galeria do projeto ${project.title}`}
          className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-7"
        >
          {/* PLAYER DE VÍDEO */}
          {project.video && (
            <figure className="min-w-0 sm:col-span-2">
              <div className="overflow-hidden rounded-xl bg-[#181818]">
                <iframe
                  src={project.video}
                  title={project.title}
                  className="block aspect-video w-full"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  loading="lazy"
                />
              </div>

              <figcaption className="mt-3 text-xs tracking-wide text-neutral-500">
                DOCUMENTÁRIO · VÍDEO
              </figcaption>
            </figure>
          )}

          {/* FOTOGRAFIAS */}
          {images.map((src, index) => (
            <figure
              key={`${src}-${index}`}
              className={`min-w-0 ${
                index === 0 && images.length > 2
                  ? 'sm:col-span-2'
                  : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setSelectedImage(index)}
                aria-label={`Ampliar imagem ${index + 1}`}
                className="group block w-full cursor-zoom-in overflow-hidden rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C94A35]"
              >
                <img
                  src={src}
                  alt={`${project.title} — imagem ${index + 1}`}
                  loading={index > 1 ? 'lazy' : 'eager'}
                  decoding="async"
                  className="block h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                />
              </button>

              <figcaption className="mt-3 text-xs tracking-wide text-neutral-500">
                {String(index + 1).padStart(2, '0')} /{' '}
                {String(images.length).padStart(2, '0')}
              </figcaption>
            </figure>
          ))}

          {/* PROJETO SEM FOTOGRAFIAS */}
          {!project.video && images.length === 0 && (
            <div className="py-16 text-center sm:col-span-2">
              <p className="text-sm text-neutral-500">
                As imagens deste projeto serão adicionadas em breve.
              </p>
            </div>
          )}
        </section>

        {/* CHAMADA FINAL */}
        <section className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-neutral-200 pt-10 sm:mt-28 sm:flex-row sm:items-center sm:pt-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Próximo passo
            </span>

            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#181818] sm:text-3xl">
              Gostou do trabalho?
            </h2>
          </div>

          <a
            href="https://wa.me/5583981808017"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-6 py-3.5 text-sm font-medium text-[#181818] transition-colors hover:border-[#C94A35] hover:text-[#C94A35]"
          >
            Vamos conversar
            <ArrowUpRightIcon />
          </a>
        </section>
      </main>

      {/* LIGHTBOX */}
      {selectedImage !== null && images[selectedImage] && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Visualização ampliada da fotografia"
          onClick={() => setSelectedImage(null)}
        >
          {/* FECHAR */}
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Fechar imagem ampliada"
            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-7 sm:top-7"
          >
            <CloseIcon />
          </button>

          {/* CONTADOR */}
          <span className="absolute left-5 top-6 z-20 text-xs tracking-widest text-white/70 sm:left-8 sm:top-8">
            {String(selectedImage + 1).padStart(2, '0')} /{' '}
            {String(images.length).padStart(2, '0')}
          </span>

          {/* FOTO AMPLIADA */}
          <div
            className="flex h-full w-full items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={images[selectedImage]}
              alt={`${project.title} — imagem ${selectedImage + 1}`}
              className="max-h-[85vh] max-w-[92vw] select-none object-contain"
            />
          </div>

          {/* NAVEGAÇÃO */}
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  previousImage();
                }}
                aria-label="Fotografia anterior"
                className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-7 sm:h-12 sm:w-12"
              >
                <ChevronLeftIcon />
              </button>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  nextImage();
                }}
                aria-label="Próxima fotografia"
                className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-7 sm:h-12 sm:w-12"
              >
                <ChevronRightIcon />
              </button>
            </>
          )}

          {/* INSTRUÇÕES */}
          <p className="absolute bottom-5 left-0 right-0 text-center text-xs text-white/50">
            Use as setas do teclado para navegar · ESC para fechar
          </p>
        </div>
      )}

      <Footer />
    </>
  );
}
