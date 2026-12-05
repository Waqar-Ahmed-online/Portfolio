import { education, profile } from "../data";

export default function About() {
  return (
    <section id="about" className="sec-3d border-t border-rule" style={{ animationDelay: "-10s" }}>
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 lg:grid-cols-12 lg:py-28">
        <h2 className="sec-3d-title font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:col-span-4">
          About
        </h2>
        <div className="grid gap-6 lg:col-span-8">
          <div className="card-3d">
            <p className="max-w-[62ch] text-lg leading-relaxed">{profile.summary}</p>
          </div>
          <div className="card-3d">
            <h3 className="font-display text-lg font-semibold">Education</h3>
            <p className="mt-2">{education.degree}</p>
            <p className="muted">
              {education.school}, {education.board}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}