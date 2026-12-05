import Image from "next/image";
import { skills } from "../data";

// Icons /public/skills-icons.png se aate hain (5 columns x 4 rows). Number = sheet mein position.
const RING_1 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const RING_2 = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19];

function Ring({ icons, className }: { icons: number[]; className: string }) {
  return (
    <div className={`orbit-ring ${className}`}>
      {icons.map((icon, k) => (
        <div
          key={icon}
          className="orbit-icon"
          style={{ "--a": `${(360 / icons.length) * k}deg` } as React.CSSProperties}
        >
          <span style={{ "--c": icon % 5, "--w": Math.floor(icon / 5) } as React.CSSProperties} />
        </div>
      ))}
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="sec-3d border-t border-rule" style={{ animationDelay: "-5s" }}>
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-6">
          <h2 className="sec-3d-title font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Skills
          </h2>
          {/* Globe par hover: icons globe ke aas paas background mein ghoomne lagte hain. */}
          <div className="globe-stage mx-auto mt-6 w-full max-w-[540px]">
            <div className="orbit" aria-hidden="true">
              <Ring icons={RING_1} className="orbit-ring-1" />
              <Ring icons={RING_2} className="orbit-ring-2" />
            </div>
            <div className="globe-hover relative aspect-square w-full rounded-full">
              <Image
                src="/skills-globe.png"
                alt="Globe with the technologies I work with"
                width={760}
                height={760}
                className="globe-spin h-full w-full select-none rounded-full object-cover"
                draggable={false}
              />
            </div>
          </div>
        </div>
        <div className="grid gap-6 lg:col-span-6">
          {skills.map((row) => (
            <div key={row.group} className="card-3d">
              <h3 className="font-display text-lg font-semibold">{row.group}</h3>
              <ul className="mt-3 flex flex-wrap gap-3">
                {row.items.map((item) => (
                  <li key={item} className="chip-3d">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}