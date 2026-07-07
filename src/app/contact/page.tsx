import type { Metadata } from "next";
import { MessageCircle, Mail, MapPin } from "lucide-react";
import { FacebookIcon } from "@/components/icons/facebook-icon";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/config/site";
import { directChatLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name} on WhatsApp, Messenger or email.`,
};

const channels = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: siteConfig.whatsapp.number,
    href: directChatLink("Assalamualaikum, I have a question."),
    cta: "Chat now",
  },
  {
    icon: Mail,
    title: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    cta: "Send email",
  },
  {
    icon: MapPin,
    title: "Location",
    value: siteConfig.location,
    href: undefined,
    cta: undefined,
  },
];

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <SectionHeading eyebrow="Contact" title="We're here to help, 24/7" align="center" />
      <p className="mx-auto mt-3 max-w-lg text-center text-sm text-muted-foreground">
        Questions about an order, payment, or a package? Reach out on any of
        these channels — real humans, no bots.
      </p>

      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {channels.map((channel) => (
          <div
            key={channel.title}
            className="flex flex-col items-start gap-3 rounded-2xl border border-border/60 bg-card p-6"
          >
            <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-brand text-white">
              <channel.icon className="size-5" />
            </span>
            <div>
              <h3 className="font-semibold text-foreground">{channel.title}</h3>
              <p className="mt-0.5 text-sm text-muted-foreground">{channel.value}</p>
            </div>
            {channel.href && (
              <a
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto text-sm font-medium text-primary hover:underline"
              >
                {channel.cta} →
              </a>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-3 rounded-2xl border border-border/60 bg-card p-6">
        <FacebookIcon className="size-5 text-muted-foreground" />
        <a
          href={siteConfig.social.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-foreground hover:text-primary"
        >
          Follow us on Facebook
        </a>
      </div>
    </section>
  );
}
