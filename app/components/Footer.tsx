import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="bg-ink text-porcelain/60">
      <div className="mx-auto max-w-6xl border-t border-porcelain/15 px-6 py-6 text-sm">
        {profile.name}, {profile.title}
      </div>
    </footer>
  );
}
