import { profile } from "../data";
import { WhatsAppIcon } from "./Icons";

export default function WhatsAppButton() {
  const href = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent("Hello Waqar, I saw your portfolio.")}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Waqar on WhatsApp"
      className="fixed bottom-5 left-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)] transition-transform hover:scale-105 focus-visible:outline-offset-4"
    >
      <WhatsAppIcon className="h-8 w-8" />
    </a>
  );
}
