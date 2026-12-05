import { experience } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="sec-3d border-t border-rule">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 lg:grid-cols-12 lg:py-28">
        <h2 className="sec-3d-title font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:col-span-4">
          Experience
        </h2>
        <div className="lg:col-span-8">
          <div className="card-3d">
            <h3 className="font-display text-2xl font-semibold tracking-tight">{experience.role}</h3>
            <p className="muted mt-1">
              {experience.company}, {experience.length}
            </p>
            <ul className="mt-6 space-y-3 leading-relaxed">
              {experience.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}