import { Zap, Tag, MessageCircle, Lock } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/config/site";

const features = [
  {
    icon: Zap,
    title: "Instant Delivery",
    description: "Diamonds land in your account within 5–10 minutes, 24 hours a day.",
  },
  {
    icon: Tag,
    title: "Cheapest Price",
    description: "The lowest, most honest prices in BD — no hidden charges, ever.",
  },
  {
    icon: MessageCircle,
    title: "24/7 Support",
    description: "Real humans on WhatsApp & Messenger whenever you need a hand.",
  },
  {
    icon: Lock,
    title: "Secure Payment",
    description: "Pay safely with bKash, Nagad & Rocket. Your money is protected.",
  },
];

export function WhyUs() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <SectionHeading
        eyebrow={`Why ${siteConfig.name}`}
        title="Trusted by thousands of gamers"
        align="center"
      />

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-2xl border border-border/60 bg-card p-5"
          >
            <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-brand text-white">
              <feature.icon className="size-5" />
            </div>
            <h3 className="mt-4 font-semibold text-foreground">{feature.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
