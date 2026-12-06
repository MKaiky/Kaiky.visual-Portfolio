
import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      to={`/projetos/${project.slug}`}
      className="group block min-w-0 text-inherit no-underline"
      aria-label={`Ver projeto: ${project.title}`}
    >
      {/* CAPA DO PROJETO */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F2EFE8]">
        <img
          src={project.cover}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/[0.04]" />
      </div>

      {/* INFORMAÇÕES DO PROJETO */}
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C94A35]">
            {project.filterCategory}
          </p>

          <h3 className="text-base font-semibold tracking-tight text-[#181818] transition-colors duration-300 group-hover:text-[#C94A35] sm:text-lg">
            {project.title}
          </h3>
        </div>

        <span className="shrink-0 pt-1 text-sm tabular-nums text-neutral-500">
          {project.year}
        </span>
      </div>
    </Link>
  );
}
