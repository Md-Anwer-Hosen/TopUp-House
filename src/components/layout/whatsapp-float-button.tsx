import { MessageCircle } from "lucide-react";
import { directChatLink } from "@/lib/whatsapp";

export function WhatsAppFloatButton() {
  return (
    <a
      href={directChatLink("Assalamualaikum, I need help with a top-up order.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/30 transition-transform hover:scale-105 active:scale-95"
    >
      <MessageCircle className="size-6" fill="white" />
    </a>
  );
}
