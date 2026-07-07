import { siteConfig } from "@/lib/config/site";
import type { Game, Package } from "@/lib/data/games";

// Order flow has no real payment gateway: customers pay via bKash/Nagad/Rocket
// on their own, then send a screenshot as proof in our WhatsApp order group.
export function orderWhatsAppLink() {
  return siteConfig.whatsapp.groupLink;
}

export function orderMessage(game: Game, pkg: Package) {
  return `Assalamualaikum, I want to order:\n\nGame: ${game.name}\nPackage: ${pkg.label} - ৳${pkg.price}\n\nMy Player ID/UID: \nMy WhatsApp number: \n\n(Payment screenshot attached)`;
}

// Converts a local BD number ("01706027955") to the international digits
// wa.me expects ("8801706027955").
function toInternational(number: string) {
  const digits = number.replace(/[^0-9]/g, "");
  return digits.startsWith("0") ? `88${digits}` : digits;
}

export function directChatLink(message?: string) {
  const number = toInternational(siteConfig.whatsapp.number);
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
