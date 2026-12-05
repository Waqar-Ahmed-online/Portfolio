"use client";

import { useEffect, useState } from "react";
import { profile, projects } from "../data";
import { DownloadIcon, GitHubIcon } from "./Icons";
import Portrait from "./Portrait";
const stats = [
  { value: "1+", label: "Year experience" },
  { value: `${projects.length}`, label: "Live projects" },
  { value: "MERN", label: "Full stack" },
];
// Texts yahan add ya change karo. Ye ek ke baad ek likhe jayenge.
const phrases = [
  "online stores",
  "billing systems",
  "full stack web apps",
  "fast Next.js websites",
  "REST APIs",
];

function Typewriter({ texts }: { texts: string[] }) {
  const [i, setI] = useState(0); // kaun sa text
  const [n, setN] = useState(0); // kitne letters dikh rahe hain
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setN(texts[0].length), 0);
      return () => clearTimeout(t);
    }
    const full = texts[i];
    let delay = deleting ? 35 : 75; // typing aur delete ki speed
    if (!deleting && n === full.length) delay = 1600; // poora likh ke ruko
    if (deleting && n === 0) delay = 350;

    const t = setTimeout(() => {
      if (!deleting && n === full.length) setDeleting(true);
      else if (deleting && n === 0) {
        setDeleting(false);
        setI((i + 1) % texts.length);
      } else setN(n + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(t);
  }, [n, i, deleting, texts]);

  return (
    <>
      <span className="sr-only">{texts.join(", ")}</span>
      <span aria-hidden="true">
        {texts[i].slice(0, n)}
        <span className="ml-0.5 inline-block w-[3px] translate-y-[0.08em] animate-pulse bg-cobalt align-baseline">
          &nbsp;
        </span>
      </span>
    </>
  );
}
export default function Hero() {
  return (
    <section id="top" className="mx-auto w-full max-w-6xl px-6 pb-16 pt-12 lg:pb-24 lg:pt-16">
      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-rule bg-white px-4 py-1.5 text-sm font-medium text-slate shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            Available for work
          </span>

                    <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.6rem]">
            I build
            <span className="block min-h-[2.1em] bg-gradient-to-r from-cobalt to-lens bg-clip-text text-transparent sm:min-h-[1.05em]">
              <Typewriter texts={phrases} />
            </span>
            that are live today.
          </h1>

          <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-slate">
            Hi, I&rsquo;m <strong className="font-semibold text-ink">{profile.name}</strong>, a{" "}
            <strong className="font-semibold text-ink">{profile.title}</strong>. I turn ideas into
            fast, working products with Next.js, React, Node.js and MongoDB, from product pages and
            checkout to POS billing.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center rounded-full bg-cobalt px-6 py-3 font-medium text-white shadow-[0_10px_24px_-10px_rgba(42,75,215,0.8)] transition hover:-translate-y-0.5 hover:bg-cobalt-deep"
            >
              See my projects
            </a>
            <a
              href={profile.cv}
              download
              className="inline-flex items-center gap-2 rounded-full border border-ink px-6 py-3 font-medium transition hover:-translate-y-0.5 hover:bg-ink hover:text-porcelain"
            >
              <DownloadIcon className="h-4 w-4" />
              Download CV
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-3 py-3 font-medium text-slate transition-colors hover:text-ink"
            >
              <GitHubIcon className="h-5 w-5" />
              GitHub
            </a>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-rule bg-white px-4 py-3 shadow-sm">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-semibold text-cobalt">{s.value}</dd>
                <p className="mt-0.5 text-xs text-slate">{s.label}</p>
              </div>
            ))}
          </dl>

          <p className="mt-8 text-sm text-slate">Open the live sites:</p>
          <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm font-medium">
            {projects.map((p) => (
              <li key={p.host}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-rule decoration-2 underline-offset-4 transition-colors hover:decoration-cobalt"
                >
                  {p.host}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Portrait />
      </div>
    </section>
  );
}