
import { projects, type Project } from "../data";
import { ExternalIcon, GitHubIcon } from "./Icons";

function Preview({ project }: { project: Project }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.name} (${project.host})`}
      className="block overflow-hidden rounded-xl border border-rule bg-white shadow-[0_12px_32px_-18px_rgba(20,33,58,0.35)]"
    >
      <div className="flex items-center gap-3 border-b border-rule bg-paper px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-rule" />
          <span className="h-2.5 w-2.5 rounded-full bg-rule" />
          <span className="h-2.5 w-2.5 rounded-full bg-rule" />
        </span>
        <span className="truncate rounded-md bg-porcelain px-3 py-1 text-xs text-slate">
          {project.host}
        </span>
      </div>
            <div className="relative aspect-[16/10] w-full bg-porcelain">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image ?? `https://image.thum.io/get/width/1400/crop/875/noanimate/${project.url}`}
          alt={`${project.name} website screenshot`}
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
      </div>
    </a>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="border-t border-rule">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Projects that are live
        </h2>
        <p className="mt-3 max-w-[60ch] text-slate">
          Every project below is deployed. Open the site and try it.
        </p>

        <div className="mt-14 flex flex-col gap-20 lg:gap-28">
          {projects.map((project, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={project.name} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
                  <Preview project={project} />
                </div>
                <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                  <h3 className="font-display text-2xl font-semibold tracking-tight">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-slate">{project.kind}</p>
                  <ul className="mt-5 space-y-3 text-[0.95rem] leading-relaxed">
                    {project.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                    {project.stack.map((tech) => (
                      <li key={tech} className="rounded-full border border-rule bg-paper px-3 py-1 text-xs font-medium text-slate">
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-medium">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-cobalt transition-colors hover:text-cobalt-deep"
                    >
                      Open live site
                      <ExternalIcon className="h-4 w-4" />
                    </a>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate transition-colors hover:text-ink"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        Source code
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
