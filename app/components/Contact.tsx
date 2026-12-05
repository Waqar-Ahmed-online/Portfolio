import { profile } from "../data";
import { GitHubIcon, LinkedInIcon, MailIcon, WhatsAppIcon } from "./Icons";

export default function Contact() {
  const wa = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent("Hello Waqar, I saw your portfolio.")}`;

  return (
    <section id="contact" className="bg-ink text-porcelain">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <h2 className="max-w-[18ch] font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
          Hiring, or have a project in mind?
        </h2>
        <p className="mt-4 max-w-[52ch] text-porcelain/75">
          Email or WhatsApp, whichever is easier for you.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-10 inline-block break-all font-display text-2xl font-medium underline decoration-lens decoration-2 underline-offset-8 transition-colors hover:text-white sm:text-3xl"
        >
          {profile.email}
        </a>

              <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-3 font-medium text-ink transition-opacity hover:opacity-90"
          >
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp {profile.phone}
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-porcelain/40 px-6 py-3 font-medium transition-colors hover:bg-porcelain hover:text-ink"
          >
            <MailIcon className="h-5 w-5" />
            Send an email
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-porcelain/40 px-6 py-3 font-medium transition-colors hover:bg-porcelain hover:text-ink"
          >
            <GitHubIcon className="h-5 w-5" />
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-porcelain/40 px-6 py-3 font-medium transition-colors hover:bg-porcelain hover:text-ink"
          >
            <LinkedInIcon className="h-5 w-5" />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
